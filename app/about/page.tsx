import { images } from "@/config/images";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { About } from "@/components/about/About";
import { Founders } from "@/components/about/Founders";

export const metadata = pageMetadata({
  title: "About Us: A Manali Trekking Company Run by Its Founders",
  description:
    "Badger Adventures is a Manali trekking and expedition company run by its two founders, who plan every route, with certified guides leading every group.",
  path: "/about",
  image: images.about,
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="The people behind Badger Adventures"
        intro="A Manali company that plans every trek itself, with certified guides leading the groups on the trail."
      />
      <About />
      <Founders />
    </>
  );
}
