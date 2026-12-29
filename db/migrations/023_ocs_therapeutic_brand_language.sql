UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  title = 'Together, We Create a Brighter Tomorrow.',
  intro = 'Personalized care and support to help you live with dignity, build independence, and feel connected every day.',
  updated_at = now()
WHERE slug = 'home';
