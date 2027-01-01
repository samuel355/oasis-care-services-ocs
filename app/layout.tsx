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
    default: "Oasis Care Services | Compassionate care and support",
    template: "%s | Oasis Care Services",
  },
  description:
    "Oasis Care Services provides compassionate care and support for children, adults and families through Children & Youth, Adults, Families, Respite Care and Transportation Services.",
  keywords: [
    "foster care Edmonton",
    "group care Edmonton",
    "family support Edmonton",
    "respite care Edmonton",
    "transportation services Edmonton",
    "supervised transportation Edmonton",
    "Oasis Care Services",
  ],
  openGraph: {
    type: "website",
    siteName: "Oasis Care Services",
    title: "Oasis Care Services | Compassionate care and support",
    description:
      "Compassionate support for children, adults and families through Children & Youth, Adults, Families, Respite Care and Transportation Services.",
    images: [{ url: "/brand/oasis-full.png", alt: "Oasis Care Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oasis Care Services | Compassionate care and support",
    description:
      "Compassionate support for children, adults and families through Children & Youth, Adults, Families, Respite Care and Transportation Services.",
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
