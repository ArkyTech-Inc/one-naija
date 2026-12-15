CREATE TYPE public.administrative_area_type AS ENUM (
  'state',
  'fct',
  'lga',
  'area_council',
  'ward',
  'polling_unit'
);

CREATE TABLE public.administrative_areas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_key TEXT NOT NULL UNIQUE CHECK (length(btrim(source_key)) > 0),
  name TEXT NOT NULL CHECK (length(btrim(name)) > 0),
  area_type public.administrative_area_type NOT NULL,
  catalogue_code TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT administrative_areas_id_type_key UNIQUE (id, area_type),
  CONSTRAINT administrative_areas_catalogue_code_key
    UNIQUE (area_type, catalogue_code)
);

COMMENT ON TABLE public.administrative_areas IS
  'Typed physical administrative geography. source_key preserves application catalogue IDs; UUIDs are internal.';

CREATE TABLE public.reference_data_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_key TEXT NOT NULL UNIQUE CHECK (length(btrim(source_key)) > 0),
  publisher TEXT NOT NULL CHECK (length(btrim(publisher)) > 0),
  title TEXT NOT NULL CHECK (length(btrim(title)) > 0),
  source_url TEXT,
  dataset_version TEXT,
  licence TEXT,
  provenance_status TEXT NOT NULL
    CHECK (provenance_status IN ('unresolved', 'reviewed')),
  notes TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.reference_data_sources IS
  'Reference-data provenance registry. The current catalog lineage and reuse rights remain unresolved.';

CREATE TABLE public.administrative_area_memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_area_id UUID NOT NULL,
  parent_area_type public.administrative_area_type NOT NULL,
  child_area_id UUID NOT NULL UNIQUE,
  child_area_type public.administrative_area_type NOT NULL,
  source_id UUID NOT NULL
    REFERENCES public.reference_data_sources (id) ON DELETE RESTRICT,
  source_version TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT administrative_area_memberships_parent_area_type_fkey
    FOREIGN KEY (parent_area_id, parent_area_type)
    REFERENCES public.administrative_areas (id, area_type),
  CONSTRAINT administrative_area_memberships_child_area_type_fkey
    FOREIGN KEY (child_area_id, child_area_type)
    REFERENCES public.administrative_areas (id, area_type),
  CONSTRAINT administrative_area_memberships_parent_child_key
    UNIQUE (parent_area_id, child_area_id),
  CONSTRAINT administrative_area_memberships_not_self
    CHECK (parent_area_id <> child_area_id),
  CONSTRAINT administrative_area_memberships_allowed_edge
    CHECK (
      (parent_area_type = 'state' AND child_area_type = 'lga')
      OR (parent_area_type = 'fct' AND child_area_type = 'area_council')
      OR (
        parent_area_type IN ('lga', 'area_council')
        AND child_area_type = 'ward'
      )
      OR (
        parent_area_type = 'ward'
        AND child_area_type = 'polling_unit'
      )
    )
);

COMMENT ON TABLE public.administrative_area_memberships IS
  'Current-snapshot parentage only. Each child has at most one parent; no validity dates are inferred.';

CREATE INDEX administrative_area_memberships_parent_idx
  ON public.administrative_area_memberships (parent_area_id, child_area_id);

CREATE INDEX administrative_area_memberships_source_idx
  ON public.administrative_area_memberships (source_id, child_area_id);

CREATE TABLE public.administrative_area_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  area_id UUID NOT NULL
    REFERENCES public.administrative_areas (id) ON DELETE RESTRICT,
  source_id UUID NOT NULL
    REFERENCES public.reference_data_sources (id) ON DELETE RESTRICT,
  source_record_key TEXT,
  source_version TEXT,
  relationship TEXT NOT NULL CHECK (length(btrim(relationship)) > 0),
  notes TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT administrative_area_sources_area_source_relation_key
    UNIQUE (area_id, source_id, relationship)
);

CREATE INDEX administrative_area_sources_source_idx
  ON public.administrative_area_sources (source_id, area_id);

ALTER TABLE public.administrative_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.administrative_area_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reference_data_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.administrative_area_sources ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE
  public.administrative_areas,
  public.administrative_area_memberships,
  public.reference_data_sources,
  public.administrative_area_sources
FROM PUBLIC, anon, authenticated;

GRANT SELECT (
  id,
  source_key,
  name,
  area_type,
  catalogue_code,
  is_active
) ON TABLE public.administrative_areas TO anon, authenticated;

GRANT SELECT (
  id,
  parent_area_id,
  parent_area_type,
  child_area_id,
  child_area_type
) ON TABLE public.administrative_area_memberships TO anon, authenticated;

CREATE POLICY administrative_areas_public_active_read
  ON public.administrative_areas
  FOR SELECT
  TO anon, authenticated
  USING (is_active);

CREATE POLICY administrative_area_memberships_public_active_read
  ON public.administrative_area_memberships
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.administrative_areas AS parent
      WHERE parent.id = parent_area_id
        AND parent.is_active
    )
    AND EXISTS (
      SELECT 1
      FROM public.administrative_areas AS child
      WHERE child.id = child_area_id
        AND child.is_active
    )
  );
