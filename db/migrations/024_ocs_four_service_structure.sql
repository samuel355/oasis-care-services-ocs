UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  intro = replace(
    intro,
    'Group care, respite care, and transportation services',
    'Group care, respite care, transportation services, and supervised transportation'
  ),
  content = replace(
    replace(
      content::text,
      'Three clear ways to connect.',
      'Four clear ways to connect.'
    ),
    'Oasis Care Services focuses on group care, respite care, and transportation services across the Edmonton region.',
    'Oasis Care Services offers four focused services: group care, respite care, transportation services, and supervised transportation across the Edmonton region.'
  )::jsonb,
  updated_at = now()
WHERE slug = 'home';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  content = replace(
    content::text,
    'Oasis Care Services is focused on three clear pathways: group care, respite care, and transportation services.',
    'Oasis Care Services offers four clear pathways: group care, respite care, transportation services, and supervised transportation.'
  )::jsonb,
  updated_at = now()
WHERE slug = 'about';
