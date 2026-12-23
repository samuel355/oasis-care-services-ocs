INSERT INTO "alberta".ocs_page_content (slug, eyebrow, title, intro, content)
VALUES
  ('home', 'GOOD CARE, GOOD PEOPLE', 'More room for a life that feels like yours.', 'From personalized home care and supported living to children’s respite, we help people and families find more ease, connection, and choice in everyday life.', jsonb_build_object(
    'introTitle', 'Care isn’t a checklist. It’s a relationship.',
    'introBody', 'Oasis Care Services is a locally owned Edmonton provider of home care, group living and disability supports. We listen first, learn what matters, and build a plan that fits real life.',
    'offerLabel', 'WAYS WE CAN HELP',
    'offerTitle', 'Support for the whole picture.',
    'offerBody', 'Every family’s story is different. Our services meet you where you are and can shift as life changes.',
    'kidsTitle', 'More breathing room for everyone.',
    'kidsBody', 'Kids Without Limits schedules respite for children ages 3–17, connecting each family with a qualified worker who plans enjoyable, age-appropriate activities around the child’s interests and needs.',
    'kidsBullets', jsonb_build_array('In-home personal care & hourly respite', 'Flexible child care for working families', 'Support at lessons, camps & outings'),
    'cardsText', jsonb_build_array('HOME & COMMUNITY | A little help. A lot more living. | Personal care, nursing, medication help, companionship, and transportation, planned around everyday life. | /services', 'CHILDREN & FAMILIES | Room for kids to be kids. | Individualized respite for children ages 3–17, with trained workers, playful activities, and community outings. | /programs', 'DISABILITY SUPPORT | More choice in every day. | Group living, transition homes, and steady disability support that honour each person’s goals and pace. | /services')
  )),
  ('about', 'A little about us', 'People first. Every single day.', 'We’re a locally owned Edmonton care provider built on a simple belief: everyone deserves support that feels respectful, personal, and full of possibility.', jsonb_build_object(
    'storyLabel', 'OUR STORY',
    'storyTitle', 'Good support makes more life possible.',
    'story', jsonb_build_array('Oasis Care Services began in Edmonton to meet the needs of people living with disability, complex behaviours, changing health, or the everyday challenges that call for a helping hand.', 'Today, our team brings experience across FSCD, PDD and Alberta Health Services. We take time to know each person and family, then shape supports around their preferences, culture, strengths, and goals.', 'We believe care should feel like a partnership. It should make people feel safe, valued, and more at home in their own lives.'),
    'valuesTitle', 'Our values, in practice.',
    'valuesText', jsonb_build_array('01 | Compassion | Meet each person with empathy, patience, and care.', '02 | Respect | Honour personal, cultural, and family values.', '03 | Integrity | Be honest, clear, and accountable in every interaction.', '04 | Excellence | Keep learning so our support keeps getting better.')
  )),
  ('services', 'Care & support', 'Made for your life. Not the other way round.', 'From a few hours of practical help to steady daily support, we tailor care around the person, their home, and what matters most.', jsonb_build_object(
    'introLabel', 'PERSONAL, PRACTICAL, FLEXIBLE',
    'introTitle', 'Support that fits your everyday.',
    'intro', 'Our Edmonton team supports people and families through different seasons of life. Tell us what would help and we’ll explore the right next step together.',
    'servicesText', jsonb_build_array('01 | Assistance with daily living | Help with personal care, bathing, dressing, grooming, mobility, meals, housekeeping, and the routines that make home feel like home.', '02 | Nursing & medication support | Registered nurses and licensed practical nurses can assist with medication, wound and foot care, glucose checks, insulin, vital signs, and oxygen monitoring.', '03 | Specialized health support | Personalized support for people living with dementia, Parkinson’s, arthritis, diabetes, cancer, heart disease, ALS, MS, or recovery and palliative care needs.', '04 | Companionship & transportation | Friendly company and safe rides to appointments, errands, family events, and activities that help people stay connected.', '05 | Social work & community connections | Practical help with PDD, CPP, AISH, Alberta Works, and Income Support applications, plus referrals to community resources through social prescribing.', '06 | Group living & 24/7 respite | Structured, welcoming homes for people who need daily living assistance, including disability, mental health, trauma, and complex support needs.', '07 | Transition homes & family reunification | Temporary housing and coordinated services for families moving from unstable circumstances toward a more secure home and working toward reunification.', '08 | Travel care aide | A care aide can accompany someone on local or out-of-province trips, helping make travel safer and more comfortable.'),
    'fundingTitle', 'Let’s make the options clearer.',
    'fundingBody', 'Oasis Care Services is an approved Alberta Blue Cross provider for client-directed home care invoicing. Depending on eligibility, support may also be arranged through self-managed care, WCB, Veterans Affairs, insurance, or private funding.'
  )),
  ('programs', 'Kids Without Limits', 'Care for them. Breathing room for you.', 'Flexible, family-centred respite for children ages 3–17. Find the kind of support that makes the day work better for your child and your whole family.', jsonb_build_object(
    'heroNote', 'Serving Greater Edmonton and Calgary · Direct billing to FSCD',
    'programsText', jsonb_build_array('Personal care | A little more help with the everyday, delivered with care and respect. | Personal care workers can support your child with hygiene, medication routines, bathing, toileting, dressing, meal preparation, and feeding, shaped around their individual needs.', 'Extraordinary child care | Care that makes room for the rhythms of family and work. | Flexible child care can support working parents in the home, with scheduling options for early mornings, afternoons, and later evenings.', 'Hourly respite | A chance for kids to enjoy something new and caregivers to catch their breath. | A qualified respite worker can spend time with your child at home or head out together for an enjoyable activity, giving caregivers time for errands, appointments, or a well-earned pause.', 'Community support | Helping your child take part in the activities they love. | A support worker can accompany your child to registered lessons and recreation, including swimming, soccer, taekwondo, and day camps, helping them stay safe and involved.'),
    'questionsText', jsonb_build_array('Who can access these programs? | Kids Without Limits coordinates respite for Level 1 and Level 2 children ages 3–17.', 'Can support happen at home or in the community? | Yes. Depending on the program and your family’s needs, support can be arranged at home or during community activities.', 'Can you bill FSCD directly? | Kids Without Limits offers direct billing to FSCD. Get in touch to talk through your family’s funding and service needs.')
  )),
  ('resources', 'A place to begin', 'A few helpful next steps.', 'Choosing care can bring up a lot of questions. We’ll help make the conversation clear and the next step manageable.', jsonb_build_object(
    'featureLabel', 'START WITH A CONVERSATION',
    'featureTitle', 'Not sure where to begin?',
    'featureBody', 'That’s completely okay. Tell us a little about what’s happening and we’ll help point you toward the support that could fit.',
    'linksText', jsonb_build_array('/contact | FAMILY SUPPORT | Family Support for Children with Disabilities | Talk with our team about family supports, funding, and the questions to ask next.', '/contact | ADULT SUPPORT | Persons with Developmental Disabilities | Connect with our team to discuss PDD-related support and service planning.', '/programs | CHILDREN AND FAMILIES | Children’s support programs | Explore respite, child care, and community support options.')
  )),
  ('contact', 'We’re listening', 'Let’s find your next right step.', 'Tell us what kind of support you’re looking for. A real person from our Edmonton team will help you explore what could work.', jsonb_build_object(
    'contactLabel', 'REACH OUT DIRECTLY',
    'contactTitle', 'We’re here to help.',
    'phone', '587 594 8586',
    'email', 'info@olhc.ca',
    'hours', 'Edmonton, Alberta\nMonday–Friday · 9:00 am–5:00 pm',
    'kidsLabel', 'KIDS WITHOUT LIMITS · CHILDREN’S RESPITE'
  ))
ON CONFLICT (slug) DO UPDATE
SET eyebrow = EXCLUDED.eyebrow,
    title = EXCLUDED.title,
    intro = EXCLUDED.intro,
    content = EXCLUDED.content,
    updated_at = now(),
    updated_by = 'system seed'
WHERE "alberta".ocs_page_content.content = '{}'::jsonb;

UPDATE "alberta".ocs_page_content
SET content = jsonb_set(content, '{cardsText}', jsonb_build_array(
  'HOME & COMMUNITY | A little help. A lot more living. | Personal care, nursing, medication help, companionship, and transportation, planned around everyday life. | /services',
  'CHILDREN & FAMILIES | Room for kids to be kids. | Individualized respite for children ages 3–17, with trained workers, playful activities, and community outings. | /programs',
  'DISABILITY SUPPORT | More choice in every day. | Group living, transition homes, and steady disability support that honour each person’s goals and pace. | /services'
))
WHERE slug = 'home' AND NOT (content ? 'cardsText');
