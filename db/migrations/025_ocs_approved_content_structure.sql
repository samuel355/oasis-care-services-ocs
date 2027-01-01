UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  eyebrow = 'ABOUT OASIS CARE SERVICES',
  title = 'Care With Purpose. Support With Understanding.',
  intro = 'At Oasis Care Services, meaningful care starts with understanding people, respecting their experiences and recognising their individual strengths. Our approach is built around compassionate relationships, personalised support and environments where individuals feel valued, included and encouraged to grow.',
  content = content || jsonb_build_object(
    'valuesTitle', 'Our philosophy, in practice.',
    'values', jsonb_build_array(
      jsonb_build_object('number', '01', 'title', 'Compassion', 'copy', 'Approaching every individual with kindness, patience and genuine concern.'),
      jsonb_build_object('number', '02', 'title', 'Respect', 'copy', 'Recognising the dignity, individuality, choices and experiences of every person.'),
      jsonb_build_object('number', '03', 'title', 'Belonging', 'copy', 'Creating environments where individuals feel accepted, included and connected.'),
      jsonb_build_object('number', '04', 'title', 'Growth', 'copy', 'Encouraging confidence, personal development and opportunities to build on individual strengths.')
    ),
    'story', jsonb_build_array(
      'Oasis Care Services offers five service categories: Children & Youth, Adults, Families, Respite Care and Transportation Services.',
      'We work with individuals, families, guardians and relevant professionals to create support around safety, choice, relationships and participation.',
      'Our approach is guided by dignity, emotional wellbeing, personal strengths and the importance of belonging.'
    )
  ),
  updated_at = now()
WHERE slug = 'about';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  eyebrow = 'LET’S START A CONVERSATION',
  title = 'Let’s Start a Conversation.',
  intro = 'Understanding your circumstances is the first step towards identifying meaningful support. Whether you are enquiring for yourself, a family member or someone you work with, Oasis Care Services welcomes the opportunity to listen and explore available support options.',
  content = content || jsonb_build_object(
    'contactTitle', 'How Can We Support You?',
    'availability', 'Online enquiries can be submitted at any time. Our team will follow up as soon as possible; this does not necessarily mean 24-hour staffed support.'
  ),
  updated_at = now()
WHERE slug = 'contact';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  eyebrow = 'JOIN OUR TEAM',
  title = 'Be Part of Care That Makes a Difference.',
  intro = 'Meaningful care begins with people who value compassion, patience and genuine human connection. At Oasis Care Services, we appreciate individuals who are committed to supporting others with understanding, professionalism and respect.',
  content = content || jsonb_build_object(
    'introTitle', 'More Than a Job. An Opportunity to Make a Difference.',
    'introBody', 'The quality of care is shaped by the people who provide it. Working in a supportive care environment requires empathy, responsibility, communication and an appreciation of individual differences. We value people who understand the importance of positive relationships and creating meaningful experiences for others.'
  ),
  updated_at = now()
WHERE slug = 'careers';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  content = content || jsonb_build_object(
    'links', jsonb_build_array(
      jsonb_build_object('href', '/contact', 'label', 'FAMILY SUPPORT', 'title', 'Family Support', 'copy', 'Talk with our team about family relationships, support needs and the questions to ask next.'),
      jsonb_build_object('href', '/services/adults', 'label', 'ADULTS', 'title', 'Adult Group Care', 'copy', 'Explore residential support shaped around individual abilities, wellbeing and meaningful everyday experiences.'),
      jsonb_build_object('href', '/services/children-youth', 'label', 'CHILDREN & YOUTH', 'title', 'Support for children and young people', 'copy', 'Explore Foster Care and Group Care support for children and young people.')
    )
  ),
  updated_at = now()
WHERE slug = 'resources';
