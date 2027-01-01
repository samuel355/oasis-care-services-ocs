import type { Metadata } from "next";
import { ServiceAudiencePage } from "../../components/service-audience-page";

export const metadata: Metadata = { title: "Services for Families" };

export default function FamilyServicesPage() {
  return <ServiceAudiencePage page={{
    eyebrow: "SERVICES FOR FAMILIES",
    title: "Supporting Individuals. Strengthening Families.",
    intro: "Families play an important role in the wellbeing and development of individuals. Oasis Care Services recognises the importance of family relationships and provides support that values understanding, collaboration and positive connections.",
    audience: "Care that understands the whole family.",
    introCopy: "Every family has its own experiences, responsibilities and circumstances. At different stages, families may benefit from additional support, guidance and opportunities to strengthen their relationships. Our approach listens to families, understands their needs and encourages positive experiences that contribute to family wellbeing.",
    heroImage: "/families-care.png",
    heroImageAlt: "Family spending time together with a supportive care professional",
    approach: [
      "Understanding individual family circumstances.",
      "Encouraging positive communication.",
      "Respecting family relationships and experiences.",
      "Supporting emotional wellbeing.",
      "Promoting consistency and reassurance.",
      "Working collaboratively towards positive outcomes.",
    ],
    closingTitle: "Stronger support begins with understanding.",
    closingCopy: "Every family deserves to feel heard, respected and supported. Through compassionate care and meaningful collaboration, Oasis Care Services seeks to contribute to positive family experiences.",
    services: [
      {
        number: "01",
        title: "Family Support",
        heading: "Encouraging Stronger and Healthier Family Relationships.",
        copy: "Family support focuses on helping families navigate challenges, strengthen relationships and create a more supportive home environment. Support is guided by respect, collaboration and the importance of maintaining meaningful family connections.",
        href: "/family-support",
      },
      {
        number: "02",
        title: "Family Reunification",
        heading: "Supporting the Journey Towards Family Reconnection.",
        copy: "Family reunification focuses on rebuilding and strengthening relationships between children and their families when reunification is an appropriate and approved care objective. The approach recognises that reconnection requires patience, preparation, communication and consideration of the child's wellbeing.",
        href: "/family-reunification",
      },
    ],
  }} />;
}
