import Image from "next/image";
import {Hero} from "@/components/Hero";
import {Services} from "@/components/Services";
import {Transformations} from "@/components/BeforeAfter";
import {About} from "@/components/About";
import {Testimonials} from "@/components/Testimonials";
import {Process} from "@/components/Process";
import {FAQ} from "@/components/FAQ";
import {CTA} from "@/components/CTA";
import {Booking} from "@/components/Booking";
import {StickyButton} from "@/components/StickyButton";
import {Footer} from "@/components/Footer";

export default function Home() {
  return (
      <div className="bg-black min-h-screen">
          <Hero />
          <Services />
          <Transformations />
          <About />
          <Testimonials />
          <Process />
          <FAQ />
          <CTA />
          <Booking />
          <StickyButton />
          <Footer />
      </div>
  );
}
