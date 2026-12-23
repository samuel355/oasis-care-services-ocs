UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'coverageLabel', 'WHERE WE SERVE',
    'coverageTitle', 'Support close to home.',
    'coverageBody', 'Our team works with people and families throughout the Edmonton metropolitan region, bringing practical support closer to the places they know.',
    'coverageRegion', 'Edmonton Metropolitan Region',
    'locations', jsonb_build_array(
      jsonb_build_object('name', 'Beaumont'),
      jsonb_build_object('name', 'Edmonton'),
      jsonb_build_object('name', 'Fort Saskatchewan'),
      jsonb_build_object('name', 'Leduc'),
      jsonb_build_object('name', 'Sherwood Park'),
      jsonb_build_object('name', 'St. Albert')
    )
  ),
  updated_at = now()
WHERE slug = 'home' AND NOT (content ? 'locations');

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'additionalServices', jsonb_build_array(
      jsonb_build_object('title', 'Appointment support', 'copy', 'Help coordinating and attending medical, community, and family appointments.'),
      jsonb_build_object('title', 'Respite and overnight care', 'copy', 'Short-term and overnight options that give caregivers time to rest while their loved one remains supported.'),
      jsonb_build_object('title', 'Palliative support', 'copy', 'Comfort-focused care delivered alongside the client’s family and health professionals.'),
      jsonb_build_object('title', 'Pet and home support', 'copy', 'Practical help with small household routines and pet care when health or mobility makes them difficult.')
    ),
    'fundingOptions', jsonb_build_array(
      jsonb_build_object('title', 'Public and program funding', 'copy', 'Depending on eligibility, care may be arranged through client-directed home care, self-managed care, WCB, Veterans Affairs, Alberta Blue Cross, or other approved programs.'),
      jsonb_build_object('title', 'Private or family funded', 'copy', 'Families can arrange services directly using common payment methods. We can talk through a practical plan, including options for people living on a fixed income.'),
      jsonb_build_object('title', 'Insurance and partners', 'copy', 'We work with applicable disability and long-term-care insurance plans, retirement communities, group homes, subcontractors, and injury-law partners.')
    )
  ),
  updated_at = now()
WHERE slug = 'services' AND NOT (content ? 'additionalServices');

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'groupPrograms', jsonb_build_array(
      jsonb_build_object('title', 'Group living', 'copy', 'Structured residential support for people who benefit from shared living, consistent routines, and help with daily life.'),
      jsonb_build_object('title', '24/7 respite beds', 'copy', 'Short-term overnight support that gives caregivers a reliable break while maintaining comfort, safety, and continuity.'),
      jsonb_build_object('title', 'Transition homes', 'copy', 'Time-limited housing and support for people moving from unstable circumstances toward a more secure long-term arrangement.'),
      jsonb_build_object('title', 'Family reunification', 'copy', 'Practical, coordinated support that helps families strengthen relationships and work toward a safe return home.'),
      jsonb_build_object('title', 'Community outreach', 'copy', 'Professional workers who connect clients with resources, advocacy, crisis support, and community-based services.'),
      jsonb_build_object('title', 'Supportive roommate', 'copy', 'Shared living with practical or emotional support such as meal preparation, reminders, light housekeeping, and outings.')
    ),
    'careSteps', jsonb_build_array(
      jsonb_build_object('number', '01', 'title', 'Meet and understand', 'copy', 'We speak with the client, family, guardians, and the people already involved in their support.'),
      jsonb_build_object('number', '02', 'title', 'Plan the admission', 'copy', 'We review needs, expectations, policies, and the information required before services begin.'),
      jsonb_build_object('number', '03', 'title', 'Welcome and settle in', 'copy', 'Clients receive an orientation, a tour, practical information, and access to support when it is needed.'),
      jsonb_build_object('number', '04', 'title', 'Build the next plan', 'copy', 'We work together on goals, routines, and a support plan that can change as circumstances change.')
    )
  ),
  updated_at = now()
WHERE slug = 'programs' AND NOT (content ? 'groupPrograms');

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'roles', jsonb_build_array(
      jsonb_build_object('number', '01', 'title', 'Health Care Aide', 'summary', 'Part-time evening and weekend work supporting personal care, comfort, and daily routines for people who are aging, recovering, or living with disability.', 'requirement', 'A recognized Health Care Aide certificate is required.'),
      jsonb_build_object('number', '02', 'title', 'Child and Youth Care Worker', 'summary', 'Support children and youth in group-care settings through safe routines, relationship-building, activities, and day-to-day encouragement.', 'requirement', 'A post-secondary Human Services diploma is required.'),
      jsonb_build_object('number', '03', 'title', 'Indigenous Support Worker', 'summary', 'Help Indigenous clients and families connect with culturally responsive supports, practical resources, and community services.', 'requirement', 'A post-secondary Human Services diploma is required.')
    )
  ),
  updated_at = now()
WHERE slug = 'careers' AND NOT (content ? 'roles');

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = replace(replace(content::text, 'https://oasiscare.ca', '/'), 'http://oasiscare.ca', '/')::jsonb,
    updated_at = now()
WHERE content::text ILIKE '%oasiscare.ca%';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = replace(
    replace(content::text, 'https://www.alberta.ca/fscd', '/contact'),
    'https://www.alberta.ca/pdd',
    '/contact'
  )::jsonb,
  updated_at = now()
WHERE content::text ILIKE '%alberta.ca%';
