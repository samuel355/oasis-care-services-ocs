import { NextRequest, NextResponse } from "next/server";
import { getEnquiryDatabase } from "../../lib/database";
import { hasAdminSession, isAdmin } from "../../lib/admin-auth";

const allowedServices = new Set([
  "Home care and daily living",
  "Nursing or medication support",
  "Group living or 24/7 respite",
  "Youth transition homes or family support",
  "Children’s respite",
  "Community support or transportation",
  "Social work or funding guidance",
  "Other",
]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  }

  // Quietly discard bot submissions without storing them.
  if (typeof body.website === "string" && body.website.trim())
    return NextResponse.json({ ok: true }, { status: 201 });

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const services = Array.isArray(body.services)
    ? body.services.filter(
        (item): item is string =>
          typeof item === "string" && allowedServices.has(item),
      )
    : [];
  const otherService =
    typeof body.otherService === "string" ? body.otherService.trim() : "";

  if (
    !name ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    (phone &&
      (!/^\+?[0-9\s().-]+$/.test(phone) ||
        phone.replace(/\D/g, "").length < 7 ||
        phone.length > 25)) ||
    message.length > 3000 ||
    services.length === 0
  ) {
    return NextResponse.json(
      { error: "Please check your details and choose at least one service." },
      { status: 400 },
    );
  }
  if (services.includes("Other") && !otherService)
    return NextResponse.json(
      { error: "Please describe the other service you’re looking for." },
      { status: 400 },
    );

  try {
    const { pool, table } = getEnquiryDatabase();
    const result = await pool.query(
      `INSERT INTO ${table} (name, email, phone, services, other_service, message) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [
        name,
        email,
        phone || null,
        services,
        services.includes("Other") ? otherService : null,
        message || null,
      ],
    );
    return NextResponse.json(
      { ok: true, id: result.rows[0].id },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "We couldn’t save your enquiry just now. Please call our team instead.",
      },
      { status: 503 },
    );
  }
}

export async function GET(request: NextRequest) {
  if (!hasAdminSession(request) && !isAdmin(request))
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  try {
    const { pool, table } = getEnquiryDatabase();
    const result = await pool.query(
      `SELECT id, name, email, phone, services, other_service, message, status, internal_notes, created_at, updated_at FROM ${table} ORDER BY created_at DESC LIMIT 200`,
    );
    return NextResponse.json({ enquiries: result.rows });
  } catch {
    return NextResponse.json(
      { error: "The enquiry inbox is unavailable." },
      { status: 503 },
    );
  }
}
