import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Family Support" };

export default function FamilySupportPage() {
  return <CoreServicePage service={{
    eyebrow: "FAMILY SUPPORT",
    title: "Encouraging Stronger and Healthier Family Relationships.",
    intro: "Family support focuses on helping families navigate challenges, strengthen relationships and create a more supportive home environment.",
    image: "/families-care.png",
    imageAlt: "Family members speaking together with a supportive care professional",
    overview: "The approach recognises individual family circumstances and encourages communication, understanding and positive interactions between family members. Support is guided by respect, collaboration and the importance of maintaining meaningful family connections.",
    audience: "families who may benefit from practical, relationship-focused support and a thoughtful referral conversation.",
    includes: [
      "Listening to family circumstances and priorities.",
      "Encouragement of positive communication.",
      "Support for respectful family interactions.",
      "Attention to emotional wellbeing.",
      "Consistency, reassurance and collaborative planning.",
      "Respect for family relationships and experiences.",
    ],
    sections: [
      {
        eyebrow: "OUR APPROACH",
        title: "Understanding the family behind the need.",
        copy: "Family support begins by listening and understanding. We work within the approved scope of support and collaborate with families and relevant professionals around practical, respectful next steps.",
      },
    ],
    referralTitle: "Start a family support conversation.",
    referralCopy: "Every family has its own circumstances. Contact us to share what support you are exploring.",
  }} />;
}
