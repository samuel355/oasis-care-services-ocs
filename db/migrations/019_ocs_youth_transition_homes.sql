UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{groupPrograms}',
  (
    SELECT jsonb_agg(
      CASE
        WHEN value->>'title' = 'Transition homes'
          THEN jsonb_set(
            jsonb_set(value, '{title}', '"Youth transition homes"'),
            '{copy}',
            '"Time-limited housing and support for youth moving from unstable circumstances toward a more secure next step."'
          )
        ELSE value
      END
    )
    FROM jsonb_array_elements(content->'groupPrograms')
  ),
  true
),
updated_at = now()
WHERE slug = 'programs'
  AND jsonb_typeof(content->'groupPrograms') = 'array';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{services}',
  (
    SELECT jsonb_agg(
      CASE
        WHEN value->>'title' = 'Transition homes & family reunification'
          THEN jsonb_set(
            jsonb_set(value, '{title}', '"Youth transition homes & family reunification"'),
            '{copy}',
            '"Temporary housing and coordinated services for youth moving from unstable circumstances toward greater stability, connection, and family reunification when appropriate."'
          )
        ELSE value
      END
    )
    FROM jsonb_array_elements(content->'services')
  ),
  true
),
updated_at = now()
WHERE slug = 'services'
  AND jsonb_typeof(content->'services') = 'array';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{servicesText}',
  (
    SELECT jsonb_agg(
      CASE
        WHEN value #>> '{}' LIKE '%Youth transition homes%'
          THEN value
        ELSE to_jsonb(replace(value #>> '{}', 'Transition homes', 'Youth transition homes'))
      END
    )
    FROM jsonb_array_elements(content->'servicesText')
  ),
  true
),
updated_at = now()
WHERE slug = 'services'
  AND jsonb_typeof(content->'servicesText') = 'array';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{cardsText}',
  (
    SELECT jsonb_agg(
      CASE
        WHEN value #>> '{}' ILIKE '%youth transition homes%'
          THEN value
        ELSE to_jsonb(replace(value #>> '{}', 'transition homes', 'youth transition homes'))
      END
    )
    FROM jsonb_array_elements(content->'cardsText')
  ),
  true
),
updated_at = now()
WHERE slug = 'home'
  AND jsonb_typeof(content->'cardsText') = 'array';
