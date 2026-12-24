import { NextRequest, NextResponse } from "next/server";
import { getEnquiryDatabase } from "../../../lib/database";
import { hasAdminSession, isAdmin } from "../../../lib/admin-auth";

const validId =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const allowedStatuses = new Set(["new", "contacted", "in_progress", "closed"]);

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  if (!hasAdminSession(request) && !isAdmin(request))
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  if (!validId.test(params.id))
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid update." }, { status: 400 });
  }

  const updates: string[] = [];
  const values: unknown[] = [];
  if (typeof body.status === "string") {
    if (!allowedStatuses.has(body.status))
      return NextResponse.json(
        { error: "Choose a valid status." },
        { status: 400 },
      );
    values.push(body.status);
    updates.push(`status = $${values.length}`);
  }
  if (typeof body.internalNotes === "string") {
    if (body.internalNotes.length > 2000)
      return NextResponse.json(
        { error: "Notes are too long." },
        { status: 400 },
      );
    values.push(body.internalNotes.trim());
    updates.push(`internal_notes = $${values.length}`);
  }
  if (!updates.length)
    return NextResponse.json(
      { error: "No updates were provided." },
      { status: 400 },
    );

  try {
    const { pool, table } = getEnquiryDatabase();
    values.push(params.id);
    const result = await pool.query(
      `UPDATE ${table} SET ${updates.join(", ")}, updated_at = now() WHERE id = $${values.length} RETURNING id`,
      values,
    );
    return result.rowCount
      ? NextResponse.json({ ok: true })
      : NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  } catch {
    return NextResponse.json(
      { error: "The enquiry couldn’t be updated." },
      { status: 503 },
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  if (!hasAdminSession(request) && !isAdmin(request))
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  if (!validId.test(params.id))
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  try {
    const { pool, table } = getEnquiryDatabase();
    const result = await pool.query(
      `DELETE FROM ${table} WHERE id = $1 RETURNING id`,
      [params.id],
    );
    return result.rowCount
      ? NextResponse.json({ ok: true })
      : NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  } catch {
    return NextResponse.json(
      { error: "The enquiry couldn’t be deleted." },
      { status: 503 },
    );
  }
}
