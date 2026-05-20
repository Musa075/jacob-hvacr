import Hero from "@/components/sections/Hero";
import TrustBadges from "@/components/sections/TrustBadges";
import ServicesOverview from "@/components/sections/ServicesOverview";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import ServiceAreas from "@/components/sections/ServiceAreas";
import PromoBanner from "@/components/sections/PromoBanner";
import { getHVACBusinessSchema } from "@/lib/schema";

export default function Home() {
  const schema = getHVACBusinessSchema();

  return (
    <>
      {/* Inject Structured Local SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Homepage Sections */}
      <Hero />
      <TrustBadges />
      <ServicesOverview />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <ServiceAreas />
      <PromoBanner />
    </>
  );
}
