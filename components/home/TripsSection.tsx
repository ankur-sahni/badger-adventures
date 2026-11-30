import Link from "next/link";
import type { TripCategory } from "@/types";
import { getTrips, tripCategories } from "@/lib/trips";
import { outlineButtonClass } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TripCard } from "@/components/trips/TripCard";
import { TripSlider } from "@/components/trips/TripSlider";

type TripsSectionProps = {
  category: TripCategory;
  eyebrow: string;
  title: string;
  subtitle: string;
  className?: string;
};

export function TripsSection({ category, eyebrow, title, subtitle, className = "" }: TripsSectionProps) {
  const trips = getTrips(category, { featuredOnly: true });
  const { path, plural } = tripCategories[category];
  const titleId = `${category}-title`;

  return (
    <section aria-labelledby={titleId} className={`section-y ${className}`}>
      <div className="container-page">
        <TripSlider
          label={plural}
          header={<SectionHeading id={titleId} eyebrow={eyebrow} title={title} subtitle={subtitle} />}
        >
          {trips.map((trip, index) => (
            <Reveal key={trip.slug} delay={Math.min(index, 2) * 90} className="h-full">
              <TripCard trip={trip} />
            </Reveal>
          ))}
        </TripSlider>
        <Link href={path} className={`${outlineButtonClass} mt-2`}>
          View all {plural}
        </Link>
      </div>
    </section>
  );
}
