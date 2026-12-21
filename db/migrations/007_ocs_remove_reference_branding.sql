UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  eyebrow = replace(eyebrow, 'Kids Without Limits', 'Children & families'),
  title = replace(title, 'Kids Without Limits', 'Children & families'),
  intro = replace(intro, 'Kids Without Limits', 'Oasis Care Services'),
  content = replace(
    replace(
      replace(content::text, 'Kids Without Limits', 'Oasis Care Services'),
      'kidswithoutlimits.ca/programs/',
      '/programs'
    ),
    'kidswithoutlimits.ca',
    'oasiscare.ca'
  )::jsonb
WHERE eyebrow ILIKE '%Kids Without Limits%'
   OR title ILIKE '%Kids Without Limits%'
   OR intro ILIKE '%Kids Without Limits%'
   OR content::text ILIKE '%Kids Without Limits%'
   OR content::text ILIKE '%kidswithoutlimits.ca%';
