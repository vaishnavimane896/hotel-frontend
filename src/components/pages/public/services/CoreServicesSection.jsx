import { CORE_SERVICES } from "@/data/public/servicesData";
import ServiceHeading from "./ServiceHeading";
import ServiceCard from "./ServiceCard";

export default function CoreServicesSection() {
  return (
    <section id="core-services" className="scroll-mt-24">
      <ServiceHeading title="Ways to enjoy your meal" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {CORE_SERVICES.map((service, index) => <ServiceCard key={service.id} service={service} index={index} />)}
      </div>
    </section>
  );
}
