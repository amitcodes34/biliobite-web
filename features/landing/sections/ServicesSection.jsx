import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { servicesData } from "@/features/landing/data/landing-data";
import ServiceCard from "@/features/landing/components/ServiceCard";

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white min-h-[860px] flex items-center">
      <Container>
        <SectionHeader
          badge="Our Services"
          title="Services Designed to Scale Your Business"
          centered
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
