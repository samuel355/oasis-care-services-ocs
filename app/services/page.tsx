import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "Care and support" };

const services = [
  ["01", "Assistance with daily living", "Help with personal care, bathing, dressing, grooming, mobility, meals, housekeeping, and the routines that make home feel like home."],
  ["02", "Nursing & medication support", "Registered nurses and licensed practical nurses can assist with medication, wound and foot care, glucose checks, insulin, vital signs, and oxygen monitoring."],
  ["03", "Specialized health support", "Personalized support for people living with dementia, Parkinson’s, arthritis, diabetes, cancer, heart disease, ALS, MS, or recovery and palliative care needs."],
  ["04", "Companionship & transportation", "Friendly company and safe rides to appointments, errands, family events, and activities that help people stay connected."],
  ["05", "Social work & community connections", "Practical help with PDD, CPP, AISH, Alberta Works, and Income Support applications, plus referrals to community resources through social prescribing."],
  ["06", "Group living & 24/7 respite", "Structured, welcoming homes for people who need daily living assistance, including disability, mental health, trauma, and complex support needs."],
  ["07", "Transition homes & family reunification", "Temporary housing and coordinated services for families moving from unstable circumstances toward a more secure home and working toward reunification."],
  ["08", "Travel care aide", "A care aide can accompany someone on local or out-of-province trips, helping make travel safer and more comfortable."],
];

export default async function ServicesPage() {
  const content = await getPageContent("services");
  const details = content.content || {};
  const textServices = Array.isArray(details.servicesText) ? details.servicesText.filter((item): item is string => typeof item === "string").map(item => item.split("|").map(value => value.trim())).filter(item => item.length === 3) : [];
  const configuredServices = Array.isArray(details.services) ? details.services.map((item, index) => { const value = item && typeof item === "object" ? item as Record<string, unknown> : {}; return [String(value.number || services[index]?.[0] || String(index + 1).padStart(2, "0")), String(value.title || ""), String(value.copy || "")] as [string, string, string]; }) : textServices.length ? textServices : services;
  const serviceIntro = typeof details.intro === "string" ? details.intro : "Our Edmonton team supports people and families through different seasons of life. Tell us what would help and we’ll explore the right next step together.";
  const fundingTitle = typeof details.fundingTitle === "string" ? details.fundingTitle : "Let’s make the options clearer.";
  const fundingBody = typeof details.fundingBody === "string" ? details.fundingBody : "Oasis Care Services is an approved Alberta Blue Cross provider for client-directed home care invoicing. Depending on eligibility, support may also be arranged through self-managed care, WCB, Veterans Affairs, insurance, or private funding.";
  return <SiteShell><PageHero eyebrow={content.eyebrow || "Care & support"} title={content.title || <>Made for your life.<br /><em>Not the other way round.</em></>} intro={content.intro || "From a few hours of practical help to steady daily support, we tailor care around the person, their home, and what matters most."} />
    <section className="service-list-wrap"><div className="service-list-intro"><p className="eyebrow"><span />{typeof details.introLabel === "string" ? details.introLabel : "PERSONAL, PRACTICAL, FLEXIBLE"}</p><h2>{typeof details.introTitle === "string" ? details.introTitle : <>Support that fits<br />your <em>everyday.</em></>}</h2><p>{serviceIntro}</p><Link className="button button-dark" href="/contact">Talk with our team <span>↗</span></Link></div><div className="service-list">{configuredServices.map(([num,title,copy])=><article key={num}><span className="service-number">{num}</span><div><h3>{title}</h3><p>{copy}</p></div><Link href="/contact" aria-label={`Ask about ${title}`}>↗</Link></article>)}</div></section>
    <section className="funding-strip"><div><p className="eyebrow"><span />SUPPORT WITH THE DETAILS</p><h2>{fundingTitle}</h2></div><p>{fundingBody}</p><Link className="text-link" href="/contact">Ask about funding <span>→</span></Link></section>
  </SiteShell>;
}
