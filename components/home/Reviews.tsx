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
        <ul className="mt-8 flex flex-col gap-5 lg:flex-row">
          {reviews.map((review, index) => (
            <li key={review.name} className="lg:w-1/3">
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
