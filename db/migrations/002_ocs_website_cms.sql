ALTER TABLE IF EXISTS "alberta".ocs_page_content
  DROP CONSTRAINT IF EXISTS ocs_page_content_slug_check;

CREATE TABLE IF NOT EXISTS "alberta".ocs_admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL UNIQUE CHECK (char_length(username) BETWEEN 3 AND 80),
  password_hash text NOT NULL,
  role text NOT NULL DEFAULT 'editor' CHECK (role IN ('admin', 'editor')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "alberta".ocs_page_content (
  slug text PRIMARY KEY,
  eyebrow text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  intro text NOT NULL DEFAULT '',
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by text NOT NULL DEFAULT ''
);

ALTER TABLE "alberta".ocs_page_content
  ADD COLUMN IF NOT EXISTS content jsonb NOT NULL DEFAULT '{}'::jsonb;

-- Temporary first admin account. Change this password after first sign-in.
INSERT INTO "alberta".ocs_admin_users (username, password_hash, role)
VALUES (
  'admin@oasiscare.ca',
  '641099442654c69a8404312e87b9f0b0:364e0e821ac9c4d525d76e7419bf59aebc7dd086ca1b2221bc2efeda2b23851c371ee9d8e651ee3bbd91743215efc716ebeccd50e663098150df96b69c2c69b4',
  'admin'
)
ON CONFLICT (username) DO NOTHING;
