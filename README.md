# OCSS public website

A standalone Next.js app for the Oasis Care Services public website.

## Run locally

From this directory:

```bash
npm install
npm run dev
```

The app includes the home, about, services, programs, resources, and contact pages. Website editors and admins can sign in at `/admin` to update page headings, introductions, and page-specific details through normal form fields, preview changes, save drafts, publish updates, manage the enquiry inbox, change their passwords, and manage accounts. The form values are stored as JSONB in `ocs_page_content.content` behind the scenes and are used by the public pages for cards, service lists, programs, FAQs, resource links, and contact details.

## Website enquiries

The contact form stores enquiries in `ocs_website_enquiries` in the schema selected by `DATABASE_URL`. Apply the additive migrations after the database password has been rotated:

```bash
npm run db:migrate
```

Set a long random `OCS_ADMIN_TOKEN` in `.env.local` before using `/admin`, then apply the database migration with `npm run db:migrate`. The migration creates a temporary admin account. Change its password immediately after signing in. Admins can add editor or admin accounts and reset passwords. Users can change their own password after signing in. Password resets are issued by an admin; there is no email-based reset flow.

This project uses the `alberta` schema (`OCS_DATABASE_SCHEMA=alberta`) and the Supabase pooler on port `6543`. If Node does not trust the Supabase CA by default, download it from **Database Settings → SSL Configuration** and set `OCS_DATABASE_CA_CERT_PATH` in `.env.local`. Both the app and migration verify the server certificate.

Optionally set a separate long random `OCS_SESSION_SECRET` for signing admin sessions. If it is not set, `OCS_ADMIN_TOKEN` is used. Admin sessions are stored in an HTTP-only cookie and expire after 12 hours.

For encrypted pooler connections without a CA file, set `OCS_DATABASE_SSL_REJECT_UNAUTHORIZED=false`. Prefer configuring the CA file and leaving this unset (or setting it to `true`) in production.
