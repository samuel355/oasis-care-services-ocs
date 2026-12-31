import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import "./forms.css";
import "./programs.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "Oasis Care Services | Group, respite, transportation, and supervised support",
    template: "%s | Oasis Care Services",
  },
  description:
    "Oasis Care Services provides four focused services: group care, respite care, transportation services, and supervised transportation for people, families, and referring professionals.",
  keywords: [
    "group care Edmonton",
    "respite care Edmonton",
    "transportation services Edmonton",
    "supervised transportation Edmonton",
    "Oasis Care Services",
  ],
  openGraph: {
    type: "website",
    siteName: "Oasis Care Services",
    title: "Oasis Care Services | Group, respite, transportation, and supervised support",
    description:
      "Four focused services: group care, respite care, transportation services, and supervised transportation for people, families, and referring professionals.",
    images: [{ url: "/brand/oasis-full.png", alt: "Oasis Care Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oasis Care Services | Group, respite, transportation, and supervised support",
    description:
      "Four focused services: group care, respite care, transportation services, and supervised transportation for people, families, and referring professionals.",
    images: ["/brand/oasis-full.png"],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "652x710" }],
    shortcut: [{ url: "/icon.png", type: "image/png", sizes: "652x710" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "652x710" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
