import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Group Care" };

export default function GroupCarePage() {
  return <CoreServicePage service={{
    eyebrow: "GROUP CARE",
    title: "A stable home. More room to grow.",
    intro: "Structured residential support for people who benefit from a safe, consistent home and a team that respects their goals, relationships, culture, and pace.",
    image: "/community-cultural-participation.png",
    imageAlt: "People sharing time together in a welcoming community setting",
    overview: "Our group care service creates a dependable home environment with thoughtful routines, individualized planning, and support that builds confidence and participation in everyday life.",
    audience: "adults and young adults who need ongoing residential support, including post-majority transition homes.",
    includes: [
      "Safe, stable accommodation and consistent routines.",
      "Daily living and independent-living skill development.",
      "Individualized transition planning and goal setting.",
      "Trauma-informed emotional and social support.",
      "Cultural connection and community participation.",
      "Support accessing health, mental health, education, and community resources.",
    ],
  }} />;
}
