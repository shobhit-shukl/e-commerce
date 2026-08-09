import MotionProviders from "@/components/ui/MotionProviders";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Pain from "@/components/Pain";
import Solution from "@/components/Solution";
import Method from "@/components/Method";
import Proof from "@/components/Proof";
import Drop from "@/components/Drop";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionProviders>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Pain />
        <Solution />
        <Method />
        <Proof />
        <Drop />
        <FinalCta />
      </main>
      <Footer />
    </MotionProviders>
  );
}