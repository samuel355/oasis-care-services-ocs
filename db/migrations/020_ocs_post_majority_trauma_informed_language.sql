UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{groupPrograms}',
  (
    SELECT jsonb_agg(
      CASE
        WHEN value->>'title' IN ('Transition homes', 'Youth transition homes')
          THEN jsonb_set(
            jsonb_set(value, '{title}', '"Post-majority transition homes"'),
            '{copy}',
            '"Supported residential living for young adults 18 and older who are building life skills, confidence, and greater independence."'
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
  '{careSteps}',
  '[
    {"number":"01","title":"Start with safety and choice","copy":"We listen to each young adult’s goals, preferences, culture, relationships, and experiences, building trust at their pace."},
    {"number":"02","title":"Plan a stable transition","copy":"Together, we create an individualized transition plan with clear goals, routines, relationships, and the supports needed for a steady start."},
    {"number":"03","title":"Build everyday independence","copy":"Young adults are supported to practice cooking, cleaning, budgeting, personal care, and other life skills in ways that respect their strengths and choices."},
    {"number":"04","title":"Connect and move forward","copy":"Support can include education, employment, emotional and social wellbeing, cultural connections, community engagement, and access to health and community resources."}
  ]'::jsonb,
  true
),
updated_at = now()
WHERE slug = 'programs';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = jsonb_set(
  content,
  '{services}',
  (
    SELECT jsonb_agg(
      CASE
        WHEN value->>'title' IN ('Transition homes & family reunification', 'Youth transition homes & family reunification')
          THEN jsonb_set(
            jsonb_set(value, '{title}', '"Post-majority transition homes"'),
            '{copy}',
            '"Supported residential living for young adults 18 and older, with guidance, life-skills development, cultural connection, and individualized transition planning."'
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
        WHEN value #>> '{}' LIKE '%Youth transition homes & family reunification%'
          THEN to_jsonb(replace(
            value #>> '{}',
            'Youth transition homes & family reunification',
            'Post-majority transition homes'
          ))
        ELSE value
      END
    )
    FROM jsonb_array_elements(content->'servicesText')
  ),
  true
),
updated_at = now()
WHERE slug = 'services'
  AND jsonb_typeof(content->'servicesText') = 'array';
