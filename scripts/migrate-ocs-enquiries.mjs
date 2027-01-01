import { readFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import pg from "pg";

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl)
  throw new Error("DATABASE_URL is missing. Check the local environment file.");
const connection = new URL(databaseUrl);
const isSupabasePooler = connection.hostname.endsWith(".pooler.supabase.com");
if (
  isSupabasePooler &&
  connection.port === "5432" &&
  process.env.DATABASE_POOL_MODE !== "session"
) {
  connection.port = process.env.DATABASE_POOL_PORT || "6543";
}
connection.searchParams.delete("sslmode");
const schema =
  process.env.OCS_DATABASE_SCHEMA ||
  process.env.DATABASE_SCHEMA ||
  connection.searchParams.get("schema") ||
  "alberta";
if (!/^[a-z_][a-z0-9_]*$/i.test(schema))
  throw new Error("The schema name in DATABASE_URL is invalid.");
connection.searchParams.delete("schema");
if (isSupabasePooler) connection.searchParams.set("uselibpqcompat", "true");
const certPath = process.env.OCS_DATABASE_CA_CERT_PATH;
const ca = certPath ? readFileSync(certPath, "utf8") : undefined;
const rejectUnauthorized =
  process.env.OCS_DATABASE_SSL_REJECT_UNAUTHORIZED !== "false";
const pool = new Pool({
  connectionString: connection.toString(),
  ssl:
    process.env.SSL === "false"
      ? false
      : { ...(ca ? { ca } : {}), rejectUnauthorized },
  options: `-c search_path=${schema},public`,
  connectionTimeoutMillis: Number(process.env.CONNECTION_TIMEOUT || 10) * 1000,
  keepAlive: true,
  max: 1,
});
try {
  for (const filename of [
    "001_ocs_website_enquiries.sql",
    "002_ocs_website_cms.sql",
    "003_ocs_page_content_details.sql",
    "004_ocs_page_content_seed.sql",
    "005_ocs_page_content_status.sql",
    "006_ocs_media_revisions.sql",
    "007_ocs_remove_reference_branding.sql",
    "008_ocs_update_contact_phone.sql",
    "009_ocs_update_contact_email.sql",
    "010_ocs_expand_source_content.sql",
    "011_ocs_crud_content_defaults.sql",
    "012_ocs_remove_unverified_external_links.sql",
    "013_ocs_add_transportation_service.sql",
    "014_ocs_home_resource_experience.sql",
    "015_ocs_contact_availability.sql",
    "016_ocs_remove_contact_transport_block.sql",
    "017_ocs_refresh_children_hero_copy.sql",
    "018_ocs_community_cultural_participation.sql",
    "019_ocs_youth_transition_homes.sql",
    "020_ocs_post_majority_trauma_informed_language.sql",
    "021_ocs_post_majority_guidance.sql",
    "022_ocs_core_services_home_content.sql",
    "023_ocs_therapeutic_brand_language.sql",
    "024_ocs_four_service_structure.sql",
    "025_ocs_approved_content_structure.sql",
    "026_ocs_three_service_structure.sql",
  ]) {
    const migration = (
      await readFile(
        new URL(`../db/migrations/${filename}`, import.meta.url),
        "utf8",
      )
    ).replaceAll("{{OCS_SCHEMA}}", schema);
    await pool.query(migration);
    process.stdout.write(`Applied ${filename}.\n`);
  }
} finally {
  await pool.end();
}
