import Hero from "@/components/sections/Hero";
import Featured from "@/components/sections/Featured";
import Programs from "@/components/sections/Programs";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <Programs />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
}
