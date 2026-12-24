UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{programsText}',
  COALESCE(
    (
      SELECT jsonb_agg(
        to_jsonb(replace(value #>> '{}', 'Community participation', 'Community and cultural participation'))
      )
      FROM jsonb_array_elements(content->'programsText')
    ),
    content->'programsText'
  ),
  true
),
updated_at = now()
WHERE slug = 'programs'
  AND content ? 'programsText';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{servicesText}',
  COALESCE(
    (
      SELECT jsonb_agg(
        to_jsonb(replace(value #>> '{}', 'Community participation', 'Community and cultural participation'))
      )
      FROM jsonb_array_elements(content->'servicesText')
    ),
    content->'servicesText'
  ),
  true
),
updated_at = now()
WHERE slug = 'services'
  AND content ? 'servicesText';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{services}',
  COALESCE(
    (
      SELECT jsonb_agg(
        CASE
          WHEN value->>'title' = 'Community participation'
            THEN jsonb_set(value, '{title}', '"Community and cultural participation"')
          ELSE value
        END
      )
      FROM jsonb_array_elements(content->'services')
    ),
    content->'services'
  ),
  true
),
updated_at = now()
WHERE slug = 'services'
  AND content ? 'services';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{services}',
  (content->'services') || jsonb_build_array(
    jsonb_build_object(
      'number', '10',
      'title', 'Community and cultural participation',
      'copy', 'Support to take part in cultural, social, recreational, and community activities that strengthen connection, confidence, and belonging.'
    )
  ),
  true
),
updated_at = now()
WHERE slug = 'services'
  AND jsonb_typeof(content->'services') = 'array'
  AND NOT EXISTS (
    SELECT 1
    FROM jsonb_array_elements(content->'services') AS service
    WHERE service->>'title' = 'Community and cultural participation'
  );

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{servicesText}',
  (content->'servicesText') || jsonb_build_array(
    '10 | Community and cultural participation | Support to take part in cultural, social, recreational, and community activities that strengthen connection, confidence, and belonging.'
  ),
  true
),
updated_at = now()
WHERE slug = 'services'
  AND jsonb_typeof(content->'servicesText') = 'array'
  AND NOT EXISTS (
    SELECT 1
    FROM jsonb_array_elements_text(content->'servicesText') AS service
    WHERE service LIKE '%Community and cultural participation%'
  );
