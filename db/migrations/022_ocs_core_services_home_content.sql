UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  title = 'Focused support for real life.',
  intro = 'Group care, respite care, and transportation services for people, families, and referring professionals.',
  content = content || jsonb_build_object(
    'coverageTitle', 'Three clear ways to connect.',
    'coverageBody', 'Oasis Care Services focuses on group care, respite care, and transportation services across the Edmonton region.'
  ),
  updated_at = now()
WHERE slug = 'home';
