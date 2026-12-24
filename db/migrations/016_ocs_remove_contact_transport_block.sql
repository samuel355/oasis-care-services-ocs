UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content - 'transportTitle' - 'transportBody',
    updated_at = now()
WHERE slug = 'contact';
