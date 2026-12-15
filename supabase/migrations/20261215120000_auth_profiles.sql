BEGIN;

CREATE TABLE public.profiles (
  user_id UUID PRIMARY KEY
    REFERENCES auth.users (id) ON DELETE CASCADE,
  full_name TEXT
    CHECK (
      full_name IS NULL
      OR char_length(btrim(full_name)) BETWEEN 2 AND 100
    ),
  verified_area_id UUID,
  verified_area_type public.administrative_area_type,
  area_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT profiles_verified_area_pair_check
    CHECK (
      (verified_area_id IS NULL) = (verified_area_type IS NULL)
      AND (verified_area_id IS NULL) = (area_verified_at IS NULL)
    ),
  CONSTRAINT profiles_verified_area_type_check
    CHECK (verified_area_type IS NULL OR verified_area_type = 'lga'),
  CONSTRAINT profiles_verified_area_fk
    FOREIGN KEY (verified_area_id, verified_area_type)
    REFERENCES public.administrative_areas (id, area_type)
    ON DELETE RESTRICT
);

COMMENT ON TABLE public.profiles IS
  'Minimal application profile. Verified geography remains null until an approved process assigns a State LGA.';

CREATE TABLE public.declared_geography_claims (
  user_id UUID PRIMARY KEY
    REFERENCES auth.users (id) ON DELETE CASCADE,
  declared_area_id UUID NOT NULL,
  declared_area_type public.administrative_area_type NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT declared_geography_claims_area_type_check
    CHECK (declared_area_type IN ('lga', 'area_council')),
  CONSTRAINT declared_geography_claims_area_fk
    FOREIGN KEY (declared_area_id, declared_area_type)
    REFERENCES public.administrative_areas (id, area_type)
    ON DELETE RESTRICT
);

COMMENT ON TABLE public.declared_geography_claims IS
  'One current unverified location claim per Auth user. This claim never establishes eligibility.';

CREATE INDEX declared_geography_claims_area_idx
  ON public.declared_geography_claims (declared_area_id);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.declared_geography_claims ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.profiles
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.declared_geography_claims
  FROM PUBLIC, anon, authenticated;

GRANT SELECT (
  user_id,
  full_name,
  verified_area_id,
  verified_area_type,
  area_verified_at,
  created_at,
  updated_at
) ON TABLE public.profiles TO authenticated;

GRANT SELECT (
  user_id,
  declared_area_id,
  declared_area_type,
  created_at,
  updated_at
) ON TABLE public.declared_geography_claims TO authenticated;
GRANT INSERT (
  user_id,
  declared_area_id,
  declared_area_type
) ON TABLE public.declared_geography_claims TO authenticated;
GRANT UPDATE (
  declared_area_id,
  declared_area_type
) ON TABLE public.declared_geography_claims TO authenticated;

CREATE POLICY profiles_read_own
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY declared_geography_claims_read_own
  ON public.declared_geography_claims
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY declared_geography_claims_insert_own
  ON public.declared_geography_claims
  FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1
      FROM public.administrative_areas AS area
      WHERE area.id = declared_area_id
        AND area.area_type = declared_area_type
        AND area.is_active
        AND area.area_type IN ('lga', 'area_council')
    )
  );

CREATE POLICY declared_geography_claims_update_own
  ON public.declared_geography_claims
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1
      FROM public.administrative_areas AS area
      WHERE area.id = declared_area_id
        AND area.area_type = declared_area_type
        AND area.is_active
        AND area.area_type IN ('lga', 'area_council')
    )
  );

CREATE FUNCTION public.touch_declared_geography_claim()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER declared_geography_claims_touch_updated_at
  BEFORE UPDATE ON public.declared_geography_claims
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_declared_geography_claim();

CREATE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_full_name TEXT;
  v_declared_area_source_key TEXT;
  v_declared_area_id UUID;
  v_declared_area_type public.administrative_area_type;
BEGIN
  v_full_name := nullif(btrim(NEW.raw_user_meta_data ->> 'full_name'), '');
  v_declared_area_source_key := nullif(
    btrim(NEW.raw_user_meta_data ->> 'declared_area_source_key'),
    ''
  );

  IF v_full_name IS NOT NULL
    AND char_length(v_full_name) NOT BETWEEN 2 AND 100
  THEN
    RAISE EXCEPTION 'Invalid full name supplied during account creation';
  END IF;

  IF v_declared_area_source_key IS NOT NULL THEN
    SELECT area.id, area.area_type
      INTO v_declared_area_id, v_declared_area_type
      FROM public.administrative_areas AS area
     WHERE area.source_key = v_declared_area_source_key
       AND area.is_active
       AND area.area_type IN ('lga', 'area_council');

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Invalid declared geography supplied during account creation';
    END IF;
  END IF;

  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, v_full_name);

  IF v_declared_area_id IS NOT NULL THEN
    INSERT INTO public.declared_geography_claims (
      user_id,
      declared_area_id,
      declared_area_type
    )
    VALUES (
      NEW.id,
      v_declared_area_id,
      v_declared_area_type
    );
  END IF;

  UPDATE auth.users
     SET raw_user_meta_data =
       coalesce(raw_user_meta_data, '{}'::jsonb)
       - 'full_name'
       - 'declared_area_source_key'
   WHERE id = NEW.id;

  RETURN NEW;
END;
$$;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM auth.users AS auth_user
    WHERE nullif(
        btrim(auth_user.raw_user_meta_data ->> 'declared_area_source_key'),
        ''
      ) IS NOT NULL
      AND NOT EXISTS (
        SELECT 1
        FROM public.administrative_areas AS area
        WHERE area.source_key = btrim(
            auth_user.raw_user_meta_data ->> 'declared_area_source_key'
          )
          AND area.is_active
          AND area.area_type IN ('lga', 'area_council')
      )
  ) THEN
    RAISE EXCEPTION
      'Existing Auth metadata contains an invalid declared geography claim';
  END IF;
END;
$$;

INSERT INTO public.profiles (user_id, full_name)
SELECT
  auth_user.id,
  CASE
    WHEN char_length(nullif(btrim(auth_user.raw_user_meta_data ->> 'full_name'), ''))
      BETWEEN 2 AND 100
    THEN nullif(btrim(auth_user.raw_user_meta_data ->> 'full_name'), '')
    ELSE NULL
  END
FROM auth.users AS auth_user
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.declared_geography_claims (
  user_id,
  declared_area_id,
  declared_area_type
)
SELECT
  auth_user.id,
  area.id,
  area.area_type
FROM auth.users AS auth_user
JOIN public.administrative_areas AS area
  ON area.source_key = btrim(
    auth_user.raw_user_meta_data ->> 'declared_area_source_key'
  )
 AND area.is_active
 AND area.area_type IN ('lga', 'area_council')
WHERE nullif(
    btrim(auth_user.raw_user_meta_data ->> 'declared_area_source_key'),
    ''
  ) IS NOT NULL
ON CONFLICT (user_id) DO NOTHING;

UPDATE auth.users
   SET raw_user_meta_data =
     coalesce(raw_user_meta_data, '{}'::jsonb)
     - 'full_name'
     - 'declared_area_source_key'
 WHERE raw_user_meta_data ? 'full_name'
    OR raw_user_meta_data ? 'declared_area_source_key';

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_auth_user();

REVOKE ALL ON FUNCTION public.touch_declared_geography_claim()
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.handle_new_auth_user()
  FROM PUBLIC, anon, authenticated;

COMMIT;
