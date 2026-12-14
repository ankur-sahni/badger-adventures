import { site } from "@/config/site";
import { homeFaqs } from "@/data/faqs";
import { omPrakash, rahulNegi } from "@/data/founders";
import { tripSummary } from "@/lib/seo";
import { getTrips, tripCategories, tripHref } from "@/lib/trips";
import type { TripCategory } from "@/types";

// llms.txt (llmstxt.org): a plain summary of the business for AI assistants and answer engines.
const url = (path: string) => new URL(path, site.url).toString();

function tripSection(category: TripCategory) {
  const { plural, path } = tripCategories[category];
  const heading = plural.charAt(0).toUpperCase() + plural.slice(1);
  const lines = getTrips(category).map(
    (trip) => `- [${trip.name}](${url(tripHref(trip))}): ${tripSummary(trip)} Best season: ${trip.bestSeason}`,
  );
  return [`## ${heading}`, "", `All ${plural}: ${url(path)}`, "", ...lines].join("\n");
}

export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a trekking and mountaineering company based in ${site.address.display}, India. It runs guided day hikes, multi-day treks and peak expeditions in the Kullu Valley, Parvati Valley, Lahaul and Spiti. The founders, ${omPrakash.name} and ${rahulNegi.name}, plan every trip, and certified guides lead every group on the trail. ${omPrakash.name} is a qualified mountaineering instructor (Method of Instruction, ABVIMAS Manali) who has also completed the Advanced Mountaineering Course at ABVIMAS and the Search and Rescue Course at NIM Uttarkashi.`,
    "",
    "Prices are per person in Indian rupees. Dates are confirmed on enquiry, and private or custom departures are available.",
    "",
    "## Contact",
    "",
    `- Phone and WhatsApp: ${site.phones[0].display}`,
    `- Enquiry form: ${url("/#contact")}`,
    `- Instagram: ${site.instagram.handle} (${site.instagram.url})`,
    `- About the company and founders: ${url("/about")}`,
    "",
    tripSection("day-hike"),
    "",
    tripSection("trek"),
    "",
    tripSection("expedition"),
    "",
    "## Frequently asked questions",
    "",
    ...homeFaqs.flatMap((faq) => [`### ${faq.q}`, "", faq.a, ""]),
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
