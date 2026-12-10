import { images } from "@/config/images";
import { breadcrumbSchema, pageMetadata, travelAgencySchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { About } from "@/components/about/About";
import { Founders } from "@/components/about/Founders";

export const metadata = pageMetadata({
  title: "About Us: A Manali Trekking Company Run by Its Founders",
  description:
    "Unscaled Himalaya is a Manali trekking and expedition company run by its two founders, who plan every route, with certified guides leading every group.",
  path: "/about",
  image: images.about,
});

export default function AboutPage() {
  return (
    <>
      {/* The founders and their credentials live on this page, so the organisation entity is repeated here. */}
      <JsonLd data={travelAgencySchema()} />
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHeader
        eyebrow="About us"
        title="The people behind Unscaled Himalaya"
        intro="A Manali company that plans every trek itself, with certified guides leading the groups on the trail."
      />
      <About />
      <Founders />
    </>
  );
}
