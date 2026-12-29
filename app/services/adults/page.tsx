import type { Metadata } from "next";
import { ServiceAudiencePage } from "../../components/service-audience-page";

export const metadata: Metadata = { title: "Services for Adults" };

export default function AdultServicesPage() {
  return <ServiceAudiencePage page={{
    eyebrow: "SERVICES FOR ADULTS",
    title: "A supportive home for the next chapter.",
    intro: "Group care and transportation services for adults and young adults who are building confidence, connection, daily rhythms, and independence.",
    audience: "Adults and young adults who need residential support, transition planning, or practical transportation coordination.",
    services: [
      ["01", "Group Care", "Safe, stable residential support with daily living skills, individualized planning, cultural connection, and community participation."],
      ["02", "Transportation Services", "Coordinated travel to appointments, education, work, programs, and other essential destinations."],
    ],
  }} />;
}
