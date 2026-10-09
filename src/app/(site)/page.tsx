import { Hero } from "@/components/sections/hero/hero";
import { AboutSection } from "@/components/sections/about-section";
import { ServicesSection } from "@/components/sections/services-section";
import { BlogSection } from "@/components/sections/blog-section";
import { BmiSection } from "@/components/sections/bmi-section";
import { LocationSection } from "@/components/sections/location-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <BlogSection />
      <BmiSection />
      <LocationSection />
    </>
  );
}
