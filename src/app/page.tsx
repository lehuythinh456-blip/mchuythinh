import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import Portfolio from "@/components/sections/Portfolio";
import Showreel from "@/components/sections/Showreel";
import Testimonials from "@/components/sections/Testimonials";
import Partners from "@/components/sections/Partners";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Portfolio />
      <Showreel />
      <Testimonials />
      <Partners />
      <Gallery />
      <Contact />
    </>
  );
}
