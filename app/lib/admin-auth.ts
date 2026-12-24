import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { getCmsDatabase } from "./database";

const cookieName = "ocs_admin_session";
const sessionAge = 60 * 60 * 12;
export type AdminUser = {
  id: string;
  username: string;
  role: "admin" | "editor";
};

function sessionSecret() {
  const secret = process.env.OCS_SESSION_SECRET || process.env.OCS_ADMIN_TOKEN;
  if (!secret)
    throw new Error(
      "Set OCS_SESSION_SECRET (or OCS_ADMIN_TOKEN) on the server.",
    );
  return secret;
}
function sign(value: string) {
  return createHmac("sha256", sessionSecret())
    .update(value)
    .digest("base64url");
}
export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}
export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, 64);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
export function createSession(user: AdminUser) {
  const payload = Buffer.from(
    JSON.stringify({ ...user, exp: Date.now() + sessionAge * 1000 }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}
function decodeSession(token?: string | null): AdminUser | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload));
  const provided = Buffer.from(signature);
  if (
    expected.length !== provided.length ||
    !timingSafeEqual(expected, provided)
  )
    return null;
  try {
    const value = JSON.parse(
      Buffer.from(payload, "base64url").toString(),
    ) as AdminUser & { exp: number };
    return value.exp > Date.now() && ["admin", "editor"].includes(value.role)
      ? value
      : null;
  } catch {
    return null;
  }
}
export function getRequestUser(request: NextRequest) {
  return decodeSession(request.cookies.get(cookieName)?.value);
}
export function hasAdminSession(request: NextRequest) {
  return getRequestUser(request) !== null;
}
export async function getPageUser() {
  return decodeSession(cookies().get(cookieName)?.value);
}
export function setSessionCookie(token: string) {
  cookies().set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionAge,
  });
}
export function clearSessionCookie() {
  cookies().set(cookieName, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
export function isAdmin(request: Request) {
  // Legacy bearer-token access remains available while accounts are being provisioned.
  const expected = process.env.OCS_ADMIN_TOKEN;
  const provided =
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || "";
  if (!expected || !provided) return false;
  const a = createHmac("sha256", "ocs-legacy").update(expected).digest();
  const b = createHmac("sha256", "ocs-legacy").update(provided).digest();
  return timingSafeEqual(a, b);
}
export function cmsTables() {
  return getCmsDatabase();
}
