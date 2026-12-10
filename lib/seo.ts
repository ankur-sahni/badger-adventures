import type { Metadata } from "next";
import type { Faq, ImageAsset, Trip } from "@/types";
import { site } from "@/config/site";
import { images } from "@/config/images";
import { omPrakash, rahulNegi } from "@/data/founders";
import type { TripCategory } from "@/types";
import { allTrips, getTrips, itineraryLabel, tripCategories, tripHref } from "./trips";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: ImageAsset;
  absoluteTitle?: boolean;
};

// Child metadata replaces openGraph/twitter wholesale, so every page builds the full set here.
export function pageMetadata({ title, description, path, image = images.hero, absoluteTitle = false }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.src],
    },
  };
}

export function tripMetadata(trip: Trip): Metadata {
  const isDayHike = trip.durationDays === 1;
  const days = `${trip.durationDays} days`;
  const altitude =
    trip.category !== "expedition"
      ? `${trip.maxAltitudeFt.toLocaleString("en-IN")} ft`
      : `${trip.maxAltitudeM.toLocaleString("en-IN")} m`;
  // Day hikes are all in Manali; multi-day trips only say so when they start there (not Kasol, Fancha or Tosh).
  const fromManali = isDayHike || trip.route.startsWith("Manali") ? " from Manali" : "";
  return pageMetadata({
    title: isDayHike ? `${trip.name}${fromManali}` : `${trip.name}${fromManali} (${days}, ${altitude})`,
    description: isDayHike
      ? `${trip.shortDescription} ${trip.difficulty} guided day hike with timings, inclusions and price.`
      : `${trip.shortDescription} ${trip.difficulty} · ${days} · day-by-day itinerary, inclusions and price.`,
    path: tripHref(trip),
    image: trip.heroImage,
  });
}

const absolute = (path: string) => new URL(path, site.url).toString();

const prices = allTrips.map((trip) => trip.pricePerPersonINR);
const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export function travelAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": absolute("/#organization"),
    name: site.name,
    url: absolute("/"),
    description: site.description,
    logo: absolute("/apple-icon.png"),
    image: images.hero.src,
    telephone: site.phones[0].tel,
    priceRange: `${inr(Math.min(...prices))} to ${inr(Math.max(...prices))} per person`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: 32.2432, longitude: 77.1892 },
    areaServed: ["Manali", "Kullu Valley", "Parvati Valley", "Lahaul", "Spiti Valley", "Himachal Pradesh"].map(
      (name) => ({ "@type": "Place", name }),
    ),
    knowsAbout: ["Himalayan trekking", "Mountaineering expeditions", "Day hikes in Manali", "High-altitude acclimatisation"],
    sameAs: [site.instagram.url],
    founder: [
      {
        "@type": "Person",
        name: omPrakash.name,
        jobTitle: omPrakash.role,
        hasCredential: omPrakash.credentials.map((credential) => ({
          "@type": "EducationalOccupationalCredential",
          name: credential.course,
          credentialCategory: "certificate",
          dateCreated: String(credential.year),
          recognizedBy: { "@type": "Organization", name: credential.institute },
        })),
      },
      {
        "@type": "Person",
        name: rahulNegi.name,
        jobTitle: rahulNegi.role,
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: rahulNegi.qualification,
          credentialCategory: "degree",
        },
      },
    ],
  };
}

// One self-contained factual sentence that answer engines can quote without the rest of the page.
export function tripSummary(trip: Trip) {
  const { singular } = tripCategories[trip.category];
  const article = /^(8|11|18)/.test(String(trip.durationDays)) ? "an" : "a";
  const length = trip.durationDays === 1 ? `a guided ${singular}` : `${article} ${trip.durationDays}-day ${singular}`;
  const height = `${trip.maxAltitudeM.toLocaleString("en-IN")} m (${trip.maxAltitudeFt.toLocaleString("en-IN")} ft)`;
  return `${trip.name} is ${length} in ${trip.region} (${trip.route}), reaching ${height}. Difficulty: ${trip.difficulty}. Price: ${inr(trip.pricePerPersonINR)} per person.`;
}

// Gives Google the brand name to show in results instead of the bare domain.
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absolute("/#website"),
    name: site.name,
    url: absolute("/"),
    inLanguage: "en-IN",
    publisher: { "@id": absolute("/#organization") },
  };
}

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}

export function tripListSchema(category: TripCategory) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} ${tripCategories[category].plural}`,
    itemListElement: getTrips(category).map((trip, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: trip.name,
      url: absolute(tripHref(trip)),
    })),
  };
}

export function tripBreadcrumbSchema(trip: Trip) {
  const { path, plural } = tripCategories[trip.category];
  const listName = plural.charAt(0).toUpperCase() + plural.slice(1);
  return breadcrumbSchema([
    { name: listName, path },
    { name: trip.name, path: tripHref(trip) },
  ]);
}

export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function touristTripSchema(trip: Trip) {
  const url = absolute(tripHref(trip));
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trip.name,
    description: `${tripSummary(trip)} ${trip.shortDescription}`,
    url,
    image: [trip.heroImage.src, ...trip.galleryImages.map((image) => image.src)],
    touristType: { "day-hike": "Hiking", trek: "Trekking", expedition: "Mountaineering" }[trip.category],
    itinerary: {
      "@type": "ItemList",
      numberOfItems: trip.itinerary.length,
      itemListElement: trip.itinerary.map((day) => ({
        "@type": "ListItem",
        position: day.day,
        name: `${itineraryLabel(day)}: ${day.title}`,
        description: day.description,
      })),
    },
    offers: {
      "@type": "Offer",
      price: trip.pricePerPersonINR,
      priceCurrency: "INR",
      url,
    },
    provider: { "@id": absolute("/#organization") },
  };
}
