import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedTours } from "@/components/home/FeaturedTours";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";
 
export const metadata: Metadata = {
  title: "Namsa Prestige Tours – Luxury African Travel Experiences",
  description:
    "Discover breathtaking safaris, pristine beaches, and rich cultural heritage with Namsa Prestige Tours.",
};
 
export default function HomePage() {
  return (
    <>
      {/* <a href="#main-content" className="skip-link">
        Skip to main content
      </a> */}
      <main id="main-content">
        <HeroSection />
       <FeaturedTours />
         {/* <WhyChooseUs />
        <PopularDestinations />
        <Testimonials />
        <Newsletter /> */}
      </main>
    </>
  );
}
 