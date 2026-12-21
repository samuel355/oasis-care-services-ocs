UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = replace(content::text, 'info@olhc.ca', 'info@oasiscareservices.ca')::jsonb
WHERE content::text ILIKE '%info@olhc.ca%';
