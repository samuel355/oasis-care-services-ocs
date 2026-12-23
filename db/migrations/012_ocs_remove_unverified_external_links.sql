UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = replace(
    replace(content::text, 'https://www.alberta.ca/fscd', '/contact'),
    'https://www.alberta.ca/pdd',
    '/contact'
  )::jsonb,
  updated_at = now()
WHERE content::text ILIKE '%alberta.ca%';
