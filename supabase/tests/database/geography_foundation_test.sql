BEGIN;

SELECT plan(19);

SELECT has_table('public', 'administrative_areas');
SELECT has_table('public', 'administrative_area_memberships');
SELECT has_table('public', 'reference_data_sources');
SELECT has_table('public', 'administrative_area_sources');

SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.administrative_areas'::regclass),
  'RLS is enabled on administrative_areas'
);
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.administrative_area_memberships'::regclass),
  'RLS is enabled on administrative_area_memberships'
);
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.reference_data_sources'::regclass),
  'RLS is enabled on reference_data_sources'
);
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.administrative_area_sources'::regclass),
  'RLS is enabled on administrative_area_sources'
);

SELECT is(
  (SELECT count(*)::INTEGER FROM public.administrative_areas WHERE area_type = 'state'),
  36,
  '36 State rows are seeded'
);
SELECT is(
  (SELECT count(*)::INTEGER FROM public.administrative_areas WHERE area_type = 'fct'),
  1,
  'FCT is a separate jurisdiction type'
);
SELECT is(
  (SELECT count(*)::INTEGER FROM public.administrative_areas WHERE area_type = 'lga'),
  768,
  '768 State LGA rows are seeded'
);
SELECT is(
  (SELECT count(*)::INTEGER FROM public.administrative_areas WHERE area_type = 'area_council'),
  6,
  'six FCT Area Council rows are seeded'
);
SELECT is(
  (SELECT count(*)::INTEGER FROM public.administrative_areas WHERE area_type IN ('ward', 'polling_unit')),
  0,
  'no Ward or Polling Unit records are fabricated'
);
SELECT is(
  (SELECT count(*)::INTEGER FROM public.administrative_area_memberships),
  774,
  'all 774 local areas have one parent membership'
);
SELECT is(
  (
    SELECT count(*)::INTEGER
    FROM public.administrative_area_memberships AS membership
    JOIN public.administrative_areas AS parent
      ON parent.id = membership.parent_area_id
    JOIN public.administrative_areas AS child
      ON child.id = membership.child_area_id
    WHERE (parent.area_type = 'state' AND child.area_type = 'lga')
       OR (parent.area_type = 'fct' AND child.area_type = 'area_council')
  ),
  774,
  'State-to-LGA and FCT-to-Area-Council relationships are valid'
);

SELECT throws_like(
  $$
    INSERT INTO public.administrative_area_memberships (
      parent_area_id,
      parent_area_type,
      child_area_id,
      child_area_type,
      source_id,
      source_version
    )
    SELECT parent.id, parent.area_type, child.id, child.area_type, source.id, source.dataset_version
    FROM public.administrative_areas AS parent
    CROSS JOIN public.administrative_areas AS child
    CROSS JOIN public.reference_data_sources AS source
    WHERE parent.source_key = 'ng-abia'
      AND child.source_key = 'ng-adamawa'
      AND source.source_key = 'one-naija-local-catalogue-2026-12-14.1'
  $$,
  '%administrative_area_memberships_allowed_edge%',
  'reject an invalid State-to-State membership'
);

SELECT throws_like(
  $$
    INSERT INTO public.administrative_area_memberships (
      parent_area_id,
      parent_area_type,
      child_area_id,
      child_area_type,
      source_id,
      source_version
    )
    SELECT
      parent_area_id,
      parent_area_type,
      child_area_id,
      child_area_type,
      source_id,
      source_version
    FROM public.administrative_area_memberships
    LIMIT 1
  $$,
  '%administrative_area_memberships_child_area_id_key%',
  'reject duplicate membership for the same child'
);

SELECT throws_like(
  $$
    INSERT INTO public.administrative_area_memberships (
      parent_area_id,
      parent_area_type,
      child_area_id,
      child_area_type,
      source_id,
      source_version
    )
    SELECT
      other_parent.id,
      other_parent.area_type,
      membership.child_area_id,
      membership.child_area_type,
      membership.source_id,
      membership.source_version
    FROM public.administrative_area_memberships AS membership
    JOIN public.administrative_areas AS current_parent
      ON current_parent.id = membership.parent_area_id
    JOIN public.administrative_areas AS other_parent
      ON other_parent.area_type = current_parent.area_type
     AND other_parent.id <> current_parent.id
    WHERE membership.child_area_type = 'lga'
    LIMIT 1
  $$,
  '%administrative_area_memberships_child_area_id_key%',
  'reject a contradictory second parent for a child'
);

SELECT throws_like(
  $$
    INSERT INTO public.administrative_areas (source_key, name, area_type)
    VALUES ('ng-abia', 'Conflicting replacement', 'state')
  $$,
  '%administrative_areas_source_key_key%',
  'reject duplicate source keys'
);

SELECT * FROM finish();
ROLLBACK;
