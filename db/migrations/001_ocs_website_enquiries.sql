-- Website enquiry table in the alberta schema.
CREATE TABLE IF NOT EXISTS "alberta".ocs_website_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) <= 254),
  phone text,
  services text[] NOT NULL DEFAULT '{}',
  other_service text,
  message text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'closed')),
  internal_notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS ocs_website_enquiries_created_at_idx
  ON "alberta".ocs_website_enquiries (created_at DESC);
