ALTER TABLE "alberta".ocs_page_content
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'published';

ALTER TABLE "alberta".ocs_page_content
  DROP CONSTRAINT IF EXISTS ocs_page_content_status_check;

ALTER TABLE "alberta".ocs_page_content
  ADD CONSTRAINT ocs_page_content_status_check
  CHECK (status IN ('draft', 'published'));
