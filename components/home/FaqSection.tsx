import { homeFaqs } from "@/data/faqs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqHelpCard } from "@/components/FaqHelpCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="section-y">
      {/* Grid so the help card sits under the heading on desktop but after the questions on phones. */}
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14">
        <div className="lg:col-span-5">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions before you go" />
        </div>
        <Reveal delay={120} className="lg:col-span-7 lg:row-span-2">
          <FaqAccordion items={homeFaqs} />
        </Reveal>
        <Reveal delay={200} className="lg:col-span-5 lg:self-start">
          <FaqHelpCard />
        </Reveal>
      </div>
    </section>
  );
}
