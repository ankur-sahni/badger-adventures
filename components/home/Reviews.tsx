import Image from "next/image";
import type { Review } from "@/types";
import { reviews } from "@/data/reviews";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

function ReviewerPhoto({ review }: { review: Review }) {
  if (review.photo) {
    return (
      <Image
        src={review.photo.src}
        alt={review.photo.alt}
        width={96}
        height={96}
        className="size-12 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden
      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ice font-display text-lg text-navy"
    >
      {initials(review.name)}
    </span>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="section-y bg-ice/25">
      <div className="container-page">
        <SectionHeading id="reviews-title" eyebrow="Reviews" title="From the trail" />
        {/* Swipeable row on phones so three long quotes don't stack into a tall column. */}
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-1 pb-6 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {reviews.map((review, index) => (
            <li key={review.name} className="w-[86%] shrink-0 snap-start sm:w-[60%] lg:w-1/3 lg:shrink">
              <Reveal delay={index * 90} className="h-full">
                <figure className="flex h-full flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-snow p-6 shadow-[var(--shadow-card)]">
                  <blockquote className="font-display text-xl leading-snug font-light">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <ReviewerPhoto review={review} />
                    <span>
                      <span className="block text-sm font-medium">{review.name}</span>
                      <span className="eyebrow mt-1 block text-slate">{review.trip}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
