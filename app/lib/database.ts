import { Pool } from "pg";
import { readFileSync } from "node:fs";

const globalForDatabase = globalThis as typeof globalThis & {
  ocsWebsitePool?: Pool;
};

function resolveSchema() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not configured.");
  const requested =
    process.env.OCS_DATABASE_SCHEMA ||
    process.env.DATABASE_SCHEMA ||
    new URL(url).searchParams.get("schema") ||
    "alberta";
  if (!/^[a-z_][a-z0-9_]*$/i.test(requested))
    throw new Error("Database schema name is invalid.");
  return requested;
}

export function getEnquiryDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not configured.");
  const schema = resolveSchema();
  const databaseUrl = new URL(connectionString);
  const isSupabasePooler = databaseUrl.hostname.endsWith(
    ".pooler.supabase.com",
  );
  if (
    isSupabasePooler &&
    databaseUrl.port === "5432" &&
    process.env.DATABASE_POOL_MODE !== "session"
  ) {
    databaseUrl.port = process.env.DATABASE_POOL_PORT ?? "6543";
  }
  databaseUrl.searchParams.delete("sslmode");
  databaseUrl.searchParams.delete("schema");
  if (isSupabasePooler) databaseUrl.searchParams.set("uselibpqcompat", "true");
  const certPath = process.env.OCS_DATABASE_CA_CERT_PATH;
  const ca = certPath ? readFileSync(certPath, "utf8") : undefined;
  const rejectUnauthorized =
    process.env.OCS_DATABASE_SSL_REJECT_UNAUTHORIZED !== "false";
  const pool =
    globalForDatabase.ocsWebsitePool ??
    new Pool({
      connectionString: databaseUrl.toString(),
      ssl:
        process.env.SSL === "false"
          ? false
          : { ...(ca ? { ca } : {}), rejectUnauthorized },
      options: `-c search_path=${schema},public`,
      connectionTimeoutMillis:
        Number(process.env.CONNECTION_TIMEOUT ?? 10) * 1000,
      idleTimeoutMillis: 10_000,
      keepAlive: true,
      max: Number(process.env.DB_POOL_MAX ?? 3),
    });
  globalForDatabase.ocsWebsitePool = pool;
  return { pool, table: `"${schema}"."ocs_website_enquiries"` };
}

export function getCmsDatabase() {
  const { pool } = getEnquiryDatabase();
  const schema = resolveSchema();
  return {
    pool,
    users: `"${schema}"."ocs_admin_users"`,
    pages: `"${schema}"."ocs_page_content"`,
    revisions: `"${schema}"."ocs_page_revisions"`,
    media: `"${schema}"."ocs_media"`,
  };
}
