ALTER TABLE "alberta".ocs_page_content
  DROP CONSTRAINT IF EXISTS ocs_page_content_slug_check;

ALTER TABLE "alberta".ocs_page_content
  ADD CONSTRAINT ocs_page_content_slug_check
  CHECK (slug IN ('home', 'about', 'services', 'programs', 'resources', 'careers', 'contact'));
