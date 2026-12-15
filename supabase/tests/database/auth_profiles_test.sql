BEGIN;

SELECT plan(13);

SELECT has_table('public', 'profiles');
SELECT has_table('public', 'declared_geography_claims');

SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.profiles'::regclass),
  'RLS is enabled on profiles'
);
SELECT ok(
  (
    SELECT relrowsecurity
    FROM pg_class
    WHERE oid = 'public.declared_geography_claims'::regclass
  ),
  'RLS is enabled on declared_geography_claims'
);

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'profiles'
      AND policyname = 'profiles_read_own'
      AND cmd = 'SELECT'
  ),
  'profiles has an owner-only read policy'
);
SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'declared_geography_claims'
      AND policyname = 'declared_geography_claims_read_own'
      AND cmd = 'SELECT'
  ),
  'declared claims have an owner-only read policy'
);
SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'declared_geography_claims'
      AND policyname = 'declared_geography_claims_insert_own'
      AND cmd = 'INSERT'
  ),
  'declared claims have an owner-only insert policy'
);
SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'declared_geography_claims'
      AND policyname = 'declared_geography_claims_update_own'
      AND cmd = 'UPDATE'
  ),
  'declared claims have an owner-only update policy'
);

SELECT ok(
  NOT has_table_privilege('authenticated', 'public.profiles', 'INSERT'),
  'authenticated clients cannot insert profiles'
);
SELECT ok(
  NOT has_column_privilege(
    'authenticated',
    'public.profiles',
    'verified_area_id',
    'UPDATE'
  ),
  'authenticated clients cannot update verified geography'
);
SELECT ok(
  has_column_privilege(
    'authenticated',
    'public.declared_geography_claims',
    'declared_area_id',
    'UPDATE'
  ),
  'authenticated clients can update only their declared-area claim'
);
SELECT ok(
  NOT has_table_privilege(
    'authenticated',
    'public.declared_geography_claims',
    'DELETE'
  ),
  'authenticated clients cannot delete claim rows directly'
);
SELECT ok(
  EXISTS (
    SELECT 1
    FROM pg_trigger
    WHERE tgname = 'on_auth_user_created'
      AND tgrelid = 'auth.users'::regclass
      AND NOT tgisinternal
  ),
  'Auth user creation provisions a profile and optional declared claim'
);

SELECT * FROM finish();
ROLLBACK;
