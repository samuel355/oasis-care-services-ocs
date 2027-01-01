import type { MetadataRoute } from "next";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/services/children-youth",
  "/services/adults",
  "/services/families",
  "/group-care",
  "/foster-care",
  "/family-support",
  "/family-reunification",
  "/respite-care",
  "/transportation-services",
  "/supervised-transportation",
  "/resources",
  "/careers",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const lastModified = new Date();

  return publicRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
