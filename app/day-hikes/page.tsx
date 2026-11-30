import { pageMetadata } from "@/lib/seo";
import { TripListing } from "@/components/trips/TripListing";

export const metadata = pageMetadata({
  title: "Day Hikes in Manali: Guided One-Day Himalayan Walks",
  description:
    "Guided day hikes from Manali, like the Kanyal to Dhungri trail and Lama Dugh, with timings, inclusions and prices. No camping and no experience needed.",
  path: "/day-hikes",
});

export default function DayHikesPage() {
  return (
    <TripListing
      category="day-hike"
      eyebrow="Day hikes"
      title="Day hikes from Manali"
      intro="Guided one-day walks above Manali. Back in town by evening, no camping needed."
    />
  );
}
