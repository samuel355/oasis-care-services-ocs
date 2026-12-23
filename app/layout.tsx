import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import "./forms.css";
import "./programs.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Oasis Care Services | Care that makes room for life",
    template: "%s | Oasis Care Services",
  },
  description:
    "Personalized home care, disability support, group living and children’s respite from Edmonton teams who put people first.",
  keywords: ["home care Edmonton", "disability support", "group living", "children's respite", "Oasis Care Services"],
  openGraph: {
    type: "website",
    siteName: "Oasis Care Services",
    title: "Oasis Care Services | Care that makes room for life",
    description: "Personalized home care, disability support, group living and children’s respite from Edmonton teams who put people first.",
    images: [{ url: "/brand/oasis-full.png", alt: "Oasis Care Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oasis Care Services | Care that makes room for life",
    description: "Personalized home care, disability support, group living and children’s respite from Edmonton teams who put people first.",
    images: ["/brand/oasis-full.png"],
  },
  icons: {
    icon: "/brand/oasis-logo-s.png",
    shortcut: "/brand/oasis-logo-s.png",
    apple: "/brand/oasis-logo-s.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
