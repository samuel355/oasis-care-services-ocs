import { getCmsDatabase } from "./database";
import { unstable_noStore as noStore } from "next/cache";
export type PageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  content: Record<string, unknown>;
  status: "draft" | "published";
};
export async function getPageContent(
  slug: string,
): Promise<Partial<PageContent>> {
  noStore();
  try {
    const { pool, pages } = getCmsDatabase();
    const result = await pool.query(
      `SELECT eyebrow,title,intro,content,status FROM ${pages} WHERE slug=$1 AND status='published'`,
      [slug],
    );
    return result.rows[0] || { content: {}, status: "published" };
  } catch {
    return {};
  }
}
