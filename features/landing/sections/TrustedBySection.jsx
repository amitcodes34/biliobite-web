import Container from "@/components/shared/Container";
import { trustedByLogos } from "@/features/landing/data/landing-data";

export default function TrustedBySection() {
  return (
    <section className="bg-[#F6FFDD] border-b border-gray-100 min-h-[232px] flex items-center py-8">
      <Container className="w-full">
        <p className="text-center text-xs font-bold text-gray-800 uppercase tracking-widest mb-8">
          Used By World Leading Companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {trustedByLogos.map((logo) => (
            <div
              key={logo.id}
              className="flex items-center transition-opacity text-[#398835]"
            >
              <span
                className={`font-bold tracking-tight current-color ${
                  logo.name === "KEVINMURPHY"
                    ? "text-sm uppercase tracking-widest"
                    : "text-xl italic"
                }`}
              >
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
