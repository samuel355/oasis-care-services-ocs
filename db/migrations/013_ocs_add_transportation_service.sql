UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'transportTitle', 'Transportation support',
    'transportBody', 'We can help coordinate safe transportation to appointments, care, community programs, and other essential destinations. Contact us to discuss what support may be available.'
  ),
  updated_at = now()
WHERE slug = 'contact'
  AND NOT (content ? 'transportTitle');

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{services}',
  COALESCE(content->'services', '[]'::jsonb) || jsonb_build_array(
    jsonb_build_object(
      'number', '09',
      'title', 'Coordinated transportation',
      'copy', 'When transportation is a barrier, we can help coordinate safe travel to care, appointments, community programs, and other essential destinations.'
    )
  )
),
updated_at = now()
WHERE slug = 'services'
  AND NOT EXISTS (
    SELECT 1
    FROM jsonb_array_elements(COALESCE(content->'services', '[]'::jsonb)) AS service
    WHERE service->>'title' = 'Coordinated transportation'
  );
