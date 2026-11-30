export type Difficulty = "Easy" | "Moderate" | "Challenging" | "Technical";

export type ImageAsset = {
  src: string;
  alt: string;
};

export type ItineraryDay = {
  day: number;
  // Replaces "Day N" in headings, e.g. a time of day on single-day hikes.
  label?: string;
  title: string;
  description: string;
  facts?: string[];
};

export type Faq = {
  q: string;
  a: string;
};

export type TripCategory = "day-hike" | "trek" | "expedition";

export type Trip = {
  slug: string;
  name: string;
  category: TripCategory;
  featured: boolean;
  order: number;
  region: string;
  route: string;
  durationDays: number;
  maxAltitudeM: number;
  maxAltitudeFt: number;
  difficulty: Difficulty;
  pricePerPersonINR: number;
  shortDescription: string;
  overview: string[];
  bestSeason: string;
  fitnessLevel: string;
  howToReach: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  notes?: string[];
  faqs: Faq[];
  heroImage: ImageAsset;
  galleryImages: ImageAsset[];
};

export type Review = {
  quote: string;
  name: string;
  trip: string;
  // Reviewer's own photo, shared with their consent. Initials show until one is supplied.
  photo?: ImageAsset;
};
