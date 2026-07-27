import Nav      from "@/components/layout/Nav";
import Hero     from "@/components/sections/home/Hero";
import WorkGrid from "@/components/sections/home/WorkGrid";
import Results  from "@/components/sections/home/Results";
import Pillars  from "@/components/sections/home/Pillars";
import Editorial     from "@/components/sections/home/Editorial";
import Testimonials  from "@/components/sections/home/Testimonials";
import Gallery        from "@/components/sections/home/Gallery";
import Collage        from "@/components/sections/home/Collage";
import FooterContact  from "@/components/sections/home/FooterContact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WorkGrid />
        <Pillars />
        <Editorial />
        <Results />
        <Testimonials />
        <Collage />
        <Gallery />
        <FooterContact />
      </main>
    </>
  );
}
