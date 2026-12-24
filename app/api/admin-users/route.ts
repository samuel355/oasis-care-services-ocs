import { NextRequest, NextResponse } from "next/server";
import { cmsTables, getRequestUser, hashPassword } from "../../lib/admin-auth";

export const runtime = "nodejs";
export async function GET(request: NextRequest) {
  const user = getRequestUser(request);
  if (!user || user.role !== "admin")
    return NextResponse.json(
      { error: "Admin access required." },
      { status: 403 },
    );
  const { pool, users } = cmsTables();
  const result = await pool.query(
    `SELECT id,username,role,created_at FROM ${users} ORDER BY created_at`,
  );
  return NextResponse.json({ users: result.rows });
}
export async function POST(request: NextRequest) {
  const user = getRequestUser(request);
  if (!user || user.role !== "admin")
    return NextResponse.json(
      { error: "Admin access required." },
      { status: 403 },
    );
  try {
    const body = await request.json();
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const role = body.role === "admin" ? "admin" : "editor";
    const validUser =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username) ||
      /^[a-zA-Z0-9._-]{3,80}$/.test(username);
    if (!validUser || username.length > 80 || password.length < 12)
      return NextResponse.json(
        {
          error:
            "Use a valid email or username and a password of at least 12 characters.",
        },
        { status: 400 },
      );
    const { pool, users } = cmsTables();
    const result = await pool.query(
      `INSERT INTO ${users}(username,password_hash,role) VALUES($1,$2,$3) RETURNING id,username,role,created_at`,
      [username, hashPassword(password), role],
    );
    return NextResponse.json({ user: result.rows[0] }, { status: 201 });
  } catch (error) {
    if ((error as { code?: string })?.code === "23505")
      return NextResponse.json(
        { error: "That username is already in use." },
        { status: 409 },
      );
    return NextResponse.json(
      { error: "Could not add the user." },
      { status: 503 },
    );
  }
}
export async function PATCH(request: NextRequest) {
  const actor = getRequestUser(request);
  if (!actor || actor.role !== "admin")
    return NextResponse.json(
      { error: "Admin access required." },
      { status: 403 },
    );
  const body = await request.json();
  const password = String(body.password || "");
  if (!body.id || password.length < 12)
    return NextResponse.json(
      {
        error: "A user and a password of at least 12 characters are required.",
      },
      { status: 400 },
    );
  const { pool, users } = cmsTables();
  const result = await pool.query(
    `UPDATE ${users} SET password_hash=$2 WHERE id=$1 RETURNING id`,
    [body.id, hashPassword(password)],
  );
  return result.rowCount
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "User not found." }, { status: 404 });
}

export async function DELETE(request: NextRequest) {
  const actor = getRequestUser(request);
  if (!actor || actor.role !== "admin")
    return NextResponse.json(
      { error: "Admin access required." },
      { status: 403 },
    );
  const body = await request.json();
  if (!body.id || body.id === actor.id)
    return NextResponse.json(
      { error: "You cannot delete your own account." },
      { status: 400 },
    );
  const { pool, users } = cmsTables();
  const result = await pool.query(
    `DELETE FROM ${users} WHERE id=$1 RETURNING id`,
    [body.id],
  );
  return result.rowCount
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "User not found." }, { status: 404 });
}
