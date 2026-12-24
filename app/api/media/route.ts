import {
  DeleteObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { NextRequest, NextResponse } from "next/server";
import { cmsTables, getRequestUser } from "../../lib/admin-auth";

export const runtime = "nodejs";

function storageClient() {
  if (
    !process.env.R2_ACCOUNT_ID ||
    !process.env.R2_ACCESS_KEY_ID ||
    !process.env.R2_SECRET_ACCESS_KEY ||
    !process.env.R2_BUCKET ||
    !process.env.R2_PUBLIC_URL
  ) {
    throw new Error("R2 storage is not configured.");
  }
  return new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
  });
}

function safeFilename(value: string) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(-120) || "image"
  );
}

export async function GET(request: NextRequest) {
  if (!getRequestUser(request))
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    const { pool, media } = cmsTables();
    const result = await pool.query(
      `SELECT id,filename,storage_key,public_url,alt_text,created_by,created_at FROM ${media} ORDER BY created_at DESC LIMIT 200`,
    );
    return NextResponse.json({ media: result.rows });
  } catch {
    return NextResponse.json(
      { error: "The media library is unavailable." },
      { status: 503 },
    );
  }
}

export async function POST(request: NextRequest) {
  const user = getRequestUser(request);
  if (!user)
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    const form = await request.formData();
    const file = form.get("file");
    const altText = String(form.get("altText") || "").trim();
    if (!(file instanceof File) || !file.type.startsWith("image/"))
      return NextResponse.json(
        { error: "Choose an image file." },
        { status: 400 },
      );
    if (file.size > 8 * 1024 * 1024)
      return NextResponse.json(
        { error: "Images must be 8 MB or smaller." },
        { status: 400 },
      );
    if (altText.length > 200)
      return NextResponse.json(
        { error: "Alt text must be 200 characters or fewer." },
        { status: 400 },
      );
    const filename = safeFilename(file.name);
    const storageKey = `website/${Date.now()}-${crypto.randomUUID()}-${filename}`;
    const client = storageClient();
    await client.send(
      new PutObjectCommand({
        Bucket: process.env.R2_BUCKET,
        Key: storageKey,
        Body: Buffer.from(await file.arrayBuffer()),
        ContentType: file.type,
        CacheControl: "public, max-age=31536000, immutable",
      }),
    );
    const publicUrl = `${process.env.R2_PUBLIC_URL!.replace(/\/$/, "")}/${storageKey}`;
    const { pool, media } = cmsTables();
    const result = await pool.query(
      `INSERT INTO ${media}(filename,storage_key,public_url,alt_text,created_by) VALUES($1,$2,$3,$4,$5) RETURNING id,filename,storage_key,public_url,alt_text,created_by,created_at`,
      [filename, storageKey, publicUrl, altText, user.username],
    );
    return NextResponse.json({ media: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error(
      "Media upload failed.",
      error instanceof Error ? error.message : "unknown error",
    );
    return NextResponse.json(
      { error: "The image could not be uploaded." },
      { status: 503 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  const user = getRequestUser(request);
  if (!user || user.role !== "admin")
    return NextResponse.json(
      { error: "Administrator access required." },
      { status: 403 },
    );
  try {
    const body = await request.json();
    const { pool, media } = cmsTables();
    const result = await pool.query(
      `DELETE FROM ${media} WHERE id=$1 RETURNING storage_key`,
      [body.id],
    );
    if (!result.rowCount)
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    await storageClient().send(
      new DeleteObjectCommand({
        Bucket: process.env.R2_BUCKET,
        Key: result.rows[0].storage_key,
      }),
    );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "The image could not be deleted." },
      { status: 503 },
    );
  }
}
