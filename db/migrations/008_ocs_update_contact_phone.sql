UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(content, '{phone}', to_jsonb('+1 780 289 1187'::text), true)
WHERE slug = 'contact';
