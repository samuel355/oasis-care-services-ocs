UPDATE "{{OCS_SCHEMA}}".ocs_page_content
SET content = content
  || jsonb_build_object(
    'postMajorityTitle', 'Post-majority group home',
    'postMajorityBody', 'A supported residential living environment for young adults 18 and older who need continued guidance, supervision, life-skills development, and supportive services as they transition into independent adulthood.',
    'postMajorityPurpose', 'The purpose is to provide a safe, stable, and structured home environment where young adults can develop independence, build confidence, strengthen life skills, and work toward long-term personal and social stability.',
    'postMajorityServices', jsonb_build_array(
      'Safe and stable accommodation.',
      'Daily living skills, including cooking, cleaning, budgeting, and personal care.',
      'Education, employment, and career development support.',
      'Emotional and social support using trauma-informed approaches.',
      'Cultural connections and community engagement.',
      'Support accessing health, mental health, and community resources.',
      'Individualized transition planning and goal setting.',
      'Positive relationship building and independent-living preparation.'
    )
  ),
  updated_at = now()
WHERE slug = 'programs';
