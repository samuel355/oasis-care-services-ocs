import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import "./forms.css";
import "./programs.css";
import "./programs.css";

export const metadata: Metadata = {
  title: {
    default: "Oasis Care Services | Care that makes room for life",
    template: "%s | Oasis Care Services",
  },
  description:
    "Personalized home care, disability support, group living and children’s respite from Edmonton teams who put people first.",
  icons: {
    icon: "/brand/oasis-logo-s.png",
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
