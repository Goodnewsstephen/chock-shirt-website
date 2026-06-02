import { Hero } from "@/src/components/Hero";
import { BestSelling } from "@/src/components/BestSelling";
import { Styling } from "@/src/components/Styling";
import { AboutServices } from "@/src/components/AboutServices";
import { ContactSection } from "@/src/components/ContactSection";
import { Testimonials } from "@/src/components/Testimonials";

export function Home() {
  return (
    <main>
      <Hero />
      <BestSelling />
      <AboutServices />
      <Styling />
      <Testimonials />
      <ContactSection />
    </main>
  );
}
