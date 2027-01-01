import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Group Care" };

export default function GroupCarePage() {
  return <CoreServicePage service={{
    eyebrow: "GROUP CARE",
    title: "A Welcoming Home With Support and Belonging.",
    intro: "Group care provides a structured and supportive residential environment for children, young people and adults who require care outside their family home.",
    image: "/community-cultural-participation.png",
    imageAlt: "People sharing time together in a welcoming community setting",
    overview: "Through consistent support, positive relationships and everyday experiences, residents are encouraged to develop confidence, maintain meaningful connections and participate in home and community life. Support is shaped around individual needs, personal preferences and the pace of each person.",
    audience: "children, young people and adults who benefit from a stable residential environment and consistent person-centred support.",
    includes: [
      "Safe, stable accommodation and supportive routines.",
      "Positive relationships and respectful communication.",
      "Individualised planning around strengths and preferences.",
      "Support for emotional and social wellbeing.",
      "Cultural, family and community connections.",
      "Opportunities for confidence and personal development.",
    ],
    sections: [
      {
        eyebrow: "FOR CHILDREN & YOUTH",
        title: "A supportive environment where young people can grow.",
        copy: "Children and young people receive consistent care in an environment that recognises their experiences, encourages positive relationships and creates opportunities for confidence, social development and belonging.",
        bullets: ["Supportive routines and reassurance.", "Age-appropriate activities and positive interactions.", "Respect for family and personal connections."],
      },
      {
        eyebrow: "FOR ADULTS",
        title: "A stable home for meaningful everyday living.",
        copy: "Adults receive personalised assistance in a shared residential environment that values choice, dignity, wellbeing and participation. Support encourages meaningful relationships and everyday experiences shaped around individual abilities and interests.",
        bullets: ["Respect for individual choices and dignity.", "Encouragement of confidence and personal development.", "Comfortable, welcoming spaces and relationships."],
      },
    ],
  }} />;
}
