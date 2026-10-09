import { Hero } from "@/components/sections/hero/hero";
import { ServicesSection } from "@/components/sections/services-section";
import { BmiSection } from "@/components/sections/bmi-section";
import { AboutSection } from "@/components/sections/about-section";
import { BlogSection } from "@/components/sections/blog-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <BmiSection />
      <AboutSection />
      <BlogSection />
      <ContactSection />
    </>
  );
}
