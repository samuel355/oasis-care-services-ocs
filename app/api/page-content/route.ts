import { NextRequest, NextResponse } from "next/server";
import { cmsTables, getRequestUser } from "../../lib/admin-auth";
const allowed = new Set([
  "home",
  "about",
  "services",
  "programs",
  "resources",
  "contact",
]);
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug") || "";
  if (!allowed.has(slug))
    return NextResponse.json({ error: "Unknown page." }, { status: 400 });
  try {
    const { pool, pages, revisions } = cmsTables();
    const viewer = getRequestUser(request);
    if (request.nextUrl.searchParams.get("history") === "true") {
      if (!viewer)
        return NextResponse.json({ error: "Please sign in." }, { status: 401 });
      const history = await pool.query(
        `SELECT id,eyebrow,title,intro,content,status,created_by,created_at FROM ${revisions} WHERE slug=$1 ORDER BY created_at DESC LIMIT 30`,
        [slug],
      );
      return NextResponse.json({ history: history.rows });
    }
    const result = await pool.query(
      `SELECT eyebrow,title,intro,content,status FROM ${pages} WHERE slug=$1`,
      [slug],
    );
    return NextResponse.json({
      content: result.rows[0] || {
        eyebrow: "",
        title: "",
        intro: "",
        content: {},
        status: "published",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Page content is unavailable." },
      { status: 503 },
    );
  }
}
export async function PUT(request: NextRequest) {
  const user = getRequestUser(request);
  if (!user)
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const body = await request.json();
  if (!allowed.has(body.slug))
    return NextResponse.json({ error: "Unknown page." }, { status: 400 });
  const fields = [body.eyebrow, body.title, body.intro].map((value) =>
    String(value || "").trim(),
  );
  if (fields.some((value) => value.length > 500))
    return NextResponse.json(
      { error: "Each field must be 500 characters or fewer." },
      { status: 400 },
    );
  if (
    body.content !== undefined &&
    (!body.content ||
      typeof body.content !== "object" ||
      Array.isArray(body.content))
  )
    return NextResponse.json(
      { error: "Page details must be a JSON object." },
      { status: 400 },
    );
  const status = body.status === "draft" ? "draft" : "published";
  if (status === "published" && user.role !== "admin")
    return NextResponse.json(
      { error: "Only an administrator can publish changes." },
      { status: 403 },
    );
  try {
    const { pool, pages, revisions } = cmsTables();
    await pool.query(
      `INSERT INTO ${revisions}(slug,eyebrow,title,intro,content,status,created_by) VALUES($1,$2,$3,$4,$5,$6,$7)`,
      [body.slug, ...fields, body.content || {}, status, user.username],
    );
    const result = await pool.query(
      `INSERT INTO ${pages}(slug,eyebrow,title,intro,content,status,updated_at,updated_by) VALUES($1,$2,$3,$4,$5,$6,now(),$7) ON CONFLICT(slug) DO UPDATE SET eyebrow=EXCLUDED.eyebrow,title=EXCLUDED.title,intro=EXCLUDED.intro,content=EXCLUDED.content,status=EXCLUDED.status,updated_at=now(),updated_by=EXCLUDED.updated_by RETURNING eyebrow,title,intro,content,status`,
      [body.slug, ...fields, body.content || {}, status, user.username],
    );
    return NextResponse.json({ content: result.rows[0] });
  } catch {
    return NextResponse.json(
      { error: "Could not save page changes." },
      { status: 503 },
    );
  }
}
