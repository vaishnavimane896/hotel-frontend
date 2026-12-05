import PageContainer from "@/components/common/PageContainer";
import ContactHero from "@/components/pages/public/contact/ContactHero";
import ContactCards from "@/components/pages/public/contact/ContactCards";
import FindUsSection from "@/components/pages/public/home/FindUsSection";

/** Contact: the restaurant's real details (call, email, directions) and a map. */
export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <PageContainer className="py-8">
        <ContactCards />
      </PageContainer>
      <FindUsSection />
    </>
  );
}
