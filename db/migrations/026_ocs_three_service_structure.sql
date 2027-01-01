UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  content = content || jsonb_build_object(
    'story', jsonb_build_array(
      'Oasis Care Services offers three service categories: Children & Youth, Respite Care and Transportation Services.',
      'We work with children, youth, families, guardians and referring professionals to create support around safety, choice, culture, relationships and participation.',
      'Our approach is guided by dignity, emotional wellbeing, personal strengths and the importance of belonging.'
    )
  ),
  updated_at = now()
WHERE slug = 'about';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  content = content || jsonb_build_object(
    'roles', jsonb_build_array(
      jsonb_build_object(
        'number', '01',
        'title', 'Casual Support Worker',
        'summary', 'Provide flexible, person-centred support for children and youth during routines, activities, transportation and community participation.',
        'requirement', 'Experience supporting children or youth is an asset. Role details and requirements will be discussed during the hiring process.'
      )
    )
  ),
  updated_at = now()
WHERE slug = 'careers';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  content = content || jsonb_build_object(
    'links', jsonb_build_array(
      jsonb_build_object('href', '/services/children-youth', 'label', 'CHILDREN & YOUTH', 'title', 'Support for children and young people', 'copy', 'Explore Foster Care and Group Care support for children and young people.'),
      jsonb_build_object('href', '/respite-care', 'label', 'RESPITE CARE', 'title', 'Planned support for children and caregivers', 'copy', 'Learn about temporary respite support shaped around children and youth.'),
      jsonb_build_object('href', '/transportation-services', 'label', 'TRANSPORTATION', 'title', 'Journeys across Alberta', 'copy', 'Explore transportation for family visits, connections, activities and after-hours arrangements.')
    )
  ),
  updated_at = now()
WHERE slug = 'resources';
