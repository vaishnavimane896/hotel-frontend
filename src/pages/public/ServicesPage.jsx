import PageContainer from "@/components/common/PageContainer";
import ServicesHero from "@/components/pages/public/services/ServicesHero";
import CoreServicesSection from "@/components/pages/public/services/CoreServicesSection";
import ContactBand from "@/components/pages/public/services/ContactBand";

/** Customer services page — composition only; all UI lives in components/pages/public/services. */
export default function ServicesPage() {
  return (
    <div className="pb-12 pt-4 sm:pt-6">
      <PageContainer className="space-y-10">
        <ServicesHero />
        <CoreServicesSection />
        <ContactBand />
      </PageContainer>
    </div>
  );
}
