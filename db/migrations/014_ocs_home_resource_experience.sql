UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'impactNote', 'We focus on thoughtful relationships, clear communication, and practical support that respects each person’s choices.',
    'supportPathways', jsonb_build_array(
      jsonb_build_object('label', 'FOR INDIVIDUALS', 'title', 'Daily life and independence', 'copy', 'Practical help, health support, transportation, and companionship shaped around the routines that matter to you.', 'href', '/services'),
      jsonb_build_object('label', 'FOR FAMILIES', 'title', 'More breathing room', 'copy', 'Respite, children’s support, and coordinated care that helps families feel steadier through changing seasons.', 'href', '/programs'),
      jsonb_build_object('label', 'FOR REFERRERS', 'title', 'A thoughtful next step', 'copy', 'A clear conversation about needs, goals, funding, and the supports that may be appropriate.', 'href', '/contact')
    ),
    'trustPoints', jsonb_build_array(
      jsonb_build_object('title', 'Person-centred planning', 'copy', 'Support begins with listening to the person, their family, and the people already involved.'),
      jsonb_build_object('title', 'Qualified, supported teams', 'copy', 'We value training, accountability, respectful communication, and ongoing learning.'),
      jsonb_build_object('title', 'Clear next steps', 'copy', 'We explain options, availability, and funding conversations in plain language.'),
      jsonb_build_object('title', 'Care that can adapt', 'copy', 'Plans can change as goals, routines, and circumstances change.')
    )
  ),
  updated_at = now()
WHERE slug = 'home'
  AND NOT (content ? 'supportPathways');

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'audiences', jsonb_build_array(
      jsonb_build_object('label', 'FOR FAMILIES', 'title', 'Planning care for someone you love', 'copy', 'A practical place to start when you are comparing options, arranging respite, or supporting a changing need.', 'href', '/contact'),
      jsonb_build_object('label', 'FOR PROFESSIONALS', 'title', 'Make a referral conversation', 'copy', 'Share the context you have and we will help clarify possible next steps, information, and availability.', 'href', '/contact'),
      jsonb_build_object('label', 'BEFORE YOU REACH OUT', 'title', 'Explore the support areas', 'copy', 'Review our services and transportation support before starting an enquiry.', 'href', '/services')
    )
  ),
  updated_at = now()
WHERE slug = 'resources'
  AND NOT (content ? 'audiences');
