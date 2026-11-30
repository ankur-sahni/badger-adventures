import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TripPage } from "@/components/trips/TripPage";
import { getTrip, getTrips } from "@/lib/trips";
import { tripMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getTrips("day-hike").map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({ params }: PageProps<"/day-hikes/[slug]">): Promise<Metadata> {
  const trip = getTrip("day-hike", (await params).slug);
  return trip ? tripMetadata(trip) : { title: "Page not found" };
}

export default async function DayHikePage({ params }: PageProps<"/day-hikes/[slug]">) {
  const trip = getTrip("day-hike", (await params).slug);
  if (!trip) notFound();
  return <TripPage trip={trip} />;
}
