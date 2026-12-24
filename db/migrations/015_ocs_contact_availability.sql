UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'availability', 'Submit an enquiry anytime. Our team will follow up as soon as possible.'
  ),
  updated_at = now()
WHERE slug = 'contact'
  AND NOT (content ? 'availability');
