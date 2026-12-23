ALTER TABLE "{{OCS_SCHEMA}}".ocs_page_content
  DROP CONSTRAINT IF EXISTS ocs_page_content_slug_check;

ALTER TABLE "{{OCS_SCHEMA}}".ocs_page_content
  ADD CONSTRAINT ocs_page_content_slug_check
  CHECK (slug IN ('home', 'about', 'services', 'programs', 'resources', 'careers', 'contact'));

INSERT INTO "{{OCS_SCHEMA}}".ocs_page_content (slug, eyebrow, title, intro, content, status)
VALUES (
  'careers',
  'Join our team',
  'Bring your care to meaningful work.',
  'We are building a thoughtful team of people who believe support should be practical, respectful, and grounded in real relationships.',
  jsonb_build_object(
    'introTitle', 'Good care starts with good people.',
    'introBody', 'Our team supports people across home care, disability services, group living, children’s programs, and community-based care. We value patience, accountability, cultural awareness, and a willingness to keep learning.'
  ),
  'published'
)
ON CONFLICT (slug) DO UPDATE
SET eyebrow = EXCLUDED.eyebrow,
    title = EXCLUDED.title,
    intro = EXCLUDED.intro,
    content = CASE
      WHEN "{{OCS_SCHEMA}}".ocs_page_content.content = '{}'::jsonb THEN EXCLUDED.content
      ELSE "{{OCS_SCHEMA}}".ocs_page_content.content || EXCLUDED.content
    END,
    updated_at = now()
WHERE "{{OCS_SCHEMA}}".ocs_page_content.status = 'published';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  eyebrow = 'Children & families',
  content = jsonb_set(
    jsonb_set(
      jsonb_set(content, '{heroNote}', '"Serving Edmonton and surrounding communities · Direct billing to FSCD"'),
      '{questionsText}',
      '["Who can access these programs? | We coordinate respite and family support for children and youth ages 3–17, based on each family’s needs and available funding.", "Can support happen at home or in the community? | Yes. Depending on the plan, support can take place at home, in the community, or during activities your child already enjoys.", "Can you bill FSCD directly? | We can discuss direct billing and help your family understand the available funding and service options."]'::jsonb
    ),
    '{programsText}',
    '["Personal care | Practical help with hygiene, dressing, meals, medication routines, and other daily activities. | Support is shaped around the child’s routines, abilities, preferences, and comfort.", "Flexible child care | Reliable in-home support that helps families manage work, appointments, and the changing rhythm of the week. | Scheduling can be discussed around early mornings, afternoons, evenings, and other family needs.", "Hourly respite | A qualified worker spends time with your child while caregivers take a break, attend to errands, or simply recharge. | Activities can happen at home or out in the community.", "Community participation | Support for lessons, recreation, camps, appointments, and other activities that help children remain connected and involved. | Plans are built around safety, confidence, and the child’s interests."]'::jsonb
  ),
  updated_at = now()
WHERE slug = 'programs';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  content = jsonb_set(
    jsonb_set(
      jsonb_set(
        jsonb_set(content, '{servicesText}',
          '["01 | Assistance with daily living | Support with personal care, mobility, meals, housekeeping, errands, and the routines that help someone remain comfortable at home.", "02 | Nursing and medication support | Registered nurses and licensed practical nurses may assist with medication routines, wound and foot care, vital signs, glucose checks, insulin, and oxygen monitoring.", "03 | Specialized health support | Individualized care for people living with dementia, Parkinson’s, arthritis, diabetes, cancer, heart disease, ALS, MS, recovery needs, or palliative care needs.", "04 | Companionship and transportation | Friendly connection and safe travel to appointments, errands, family events, and community activities.", "05 | Social work and community connections | Practical support with PDD, CPP, AISH, Alberta Works, Income Support applications, and referrals to local resources.", "06 | Group living and 24/7 respite | Structured, welcoming support for people living with disability, mental health concerns, trauma, complex behaviours, or other ongoing needs.", "07 | Transition homes and family reunification | Time-limited housing and coordinated support for people moving toward stability or working to rebuild family connections.", "08 | Travel care aide | Accompaniment for local, out-of-province, and international travel when extra help with health, safety, or comfort is needed."]'::jsonb
        ),
        '{fundingBody}',
        '"Depending on eligibility, support may be arranged through client-directed home care, self-managed care, WCB, Veterans Affairs, Alberta Blue Cross, other insurance, or private funding. We can help make the options easier to understand."'
      ),
      '{intro}',
      '"Our Edmonton team supports people and families through different seasons of life. From daily routines and nursing needs to housing, respite, and community connection, we will explore the right next step with you."'
    ),
    '{additionalServices}',
    '["Medical and community appointments", "Overnight and respite support", "Palliative and comfort-focused care", "Pet and light household support", "Head lice removal", "Glucose, wound, foot, insulin, and oxygen monitoring"]'::jsonb
  ),
  updated_at = now()
WHERE slug = 'services';

UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET
  content = jsonb_set(
    jsonb_set(content, '{linksText}',
      '["/contact | FAMILY SUPPORT | Family Support for Children with Disabilities | Talk with our team about family supports, funding, and the questions to ask next.", "/contact | ADULT SUPPORT | Persons with Developmental Disabilities | Connect with our team to discuss PDD-related support and service planning.", "/programs | CHILDREN AND FAMILIES | Children’s support programs | Explore respite, child care, and community support options.", "/careers | WORK WITH US | Careers at Oasis Care Services | Explore current opportunities with our care and support team."]'::jsonb
    ),
    '{featureBody}',
    '"Choosing care can bring up a lot of questions. Tell us what is happening, and we will help you understand the services, funding conversations, and next steps that may fit."'
  ),
  updated_at = now()
WHERE slug = 'resources';
