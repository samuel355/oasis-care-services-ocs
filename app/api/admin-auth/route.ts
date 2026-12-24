import { NextRequest, NextResponse } from "next/server";
import {
  clearSessionCookie,
  cmsTables,
  createSession,
  getRequestUser,
  hashPassword,
  setSessionCookie,
  verifyPassword,
} from "../../lib/admin-auth";

export const runtime = "nodejs";
export async function GET(request: NextRequest) {
  const user = getRequestUser(request);
  return NextResponse.json({ user });
}
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { pool, users } = cmsTables();
    if (body.action === "login") {
      const result = await pool.query(
        `SELECT id,username,role,password_hash FROM ${users} WHERE lower(username)=lower($1)`,
        [String(body.username || "").trim()],
      );
      const account = result.rows[0];
      if (
        !account ||
        !verifyPassword(String(body.password || ""), account.password_hash)
      )
        return NextResponse.json(
          { error: "Username or password is incorrect." },
          { status: 401 },
        );
      const user = {
        id: account.id,
        username: account.username,
        role: account.role,
      };
      setSessionCookie(createSession(user));
      return NextResponse.json({ user });
    }
    if (body.action === "change-password") {
      const user = getRequestUser(request);
      if (!user)
        return NextResponse.json(
          { error: "Please sign in again." },
          { status: 401 },
        );
      const result = await pool.query(
        `SELECT password_hash FROM ${users} WHERE id=$1`,
        [user.id],
      );
      if (
        !result.rowCount ||
        !verifyPassword(
          String(body.currentPassword || ""),
          result.rows[0].password_hash,
        )
      )
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 401 },
        );
      if (String(body.newPassword || "").length < 12)
        return NextResponse.json(
          { error: "Use a password of at least 12 characters." },
          { status: 400 },
        );
      await pool.query(`UPDATE ${users} SET password_hash=$2 WHERE id=$1`, [
        user.id,
        hashPassword(body.newPassword),
      ]);
      setSessionCookie(createSession(user));
      return NextResponse.json({ ok: true });
    }
    if (body.action === "logout") {
      clearSessionCookie();
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? String(error.code)
        : "UNKNOWN";
    console.error("Admin authentication failed.", code);
    return NextResponse.json(
      {
        error:
          "We couldn’t sign you in right now. Please try again shortly. If the problem continues, contact your site administrator.",
      },
      { status: 503 },
    );
  }
}
