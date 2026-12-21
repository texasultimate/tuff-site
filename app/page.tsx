import { About } from "@/components/About/About";
import { Hero } from "@/components/Hero/Hero";
import { Schedule } from "@/components/Schedule/Schedule";
import { site } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero hero={site.hero} nextSectionId="about" />
      <About id="about" about={site.about} />
      <Schedule id="schedule" />
    </>
  );
}
