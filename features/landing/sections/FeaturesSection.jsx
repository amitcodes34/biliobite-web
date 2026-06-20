import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { featuresData } from "@/features/landing/data/landing-data";
import Image from "next/image";
import featureImg1 from "@/assets/images/feature-img1.png";
import featureImg2 from "@/assets/images/feature-img2.jpg";

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-[#f8f9fa] overflow-hidden py-16 lg:py-0">
      <Container className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[664px] items-center gap-8 lg:gap-16 xl:gap-24">
        {/* ─── Left: Image Grid Panel ─── */}
        <div className="py-8 lg:py-12 grid grid-cols-2 gap-4 h-full">
          {/* Left Column */}
          <div className="flex flex-col gap-4 h-full">
            {/* Card 1: Man Image */}
            <div className="bg-[#f2fee4] rounded-[24px] p-4 sm:p-5 lg:p-8 flex flex-col relative overflow-hidden flex-1 min-h-[340px]">
              <p className="text-[#398835] font-medium text-[14px] sm:text-[15px] lg:text-[18px] leading-[1.5] relative z-10 w-[125%] -mr-10">
                <span className="whitespace-nowrap tracking-tighter">We turn ad budgets into</span><br />
                growth engines.
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-[65%]">
                <Image 
                  src={featureImg1} 
                  alt="Marketing Expert" 
                  fill
                  className="object-contain object-bottom grayscale" 
                />
              </div>
            </div>
            
            {/* Card 2: 4x Faster Growth */}
            <div className="bg-[#398835] rounded-[24px] p-4 sm:p-6 lg:p-8 flex flex-col justify-center items-center text-center h-auto min-h-[220px] sm:h-[260px] py-8 shrink-0">
              <h3 className="text-white text-[22px] sm:text-[26px] font-bold mb-4 tracking-tight leading-tight">4x Faster Growth</h3>
              <p className="text-[#a4d49e] text-[13px] sm:text-[15px] font-medium leading-relaxed px-1 sm:px-2">
                Performance-driven<br className="hidden sm:block" /> marketing engineered to<br className="hidden sm:block" /> fuel long-term business<br className="hidden sm:block" /> growth.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4 h-full">
            {/* Card 3: +312% */}
            <div className="bg-[#8be44a] rounded-[24px] p-4 sm:p-6 lg:p-8 flex flex-col justify-center h-auto min-h-[160px] sm:h-[180px] shrink-0 relative overflow-hidden py-6">
              <svg className="absolute -right-2 -top-2 w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] text-black/[0.04]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17l9.2-9.2M17 17V7H7" />
              </svg>
              <h3 className="text-[#111111] text-[32px] sm:text-[40px] font-black mb-2 sm:mb-3 z-10 leading-none">+312%</h3>
              <p className="text-[#111111] text-[13px] sm:text-[15px] font-medium z-10 leading-snug w-full sm:w-[95%]">
                Increase in Organic Traffic<br className="hidden sm:block" /> For an E-commerce Brand
              </p>
            </div>

            {/* Card 4: Hallway Image */}
            <div className="rounded-[24px] overflow-hidden relative flex-1 min-h-[420px]">
              <Image 
                src={featureImg2} 
                alt="Team working" 
                fill
                className="object-cover scale-[1.05]" 
              />
            </div>
          </div>
        </div>

        {/* ─── Right: Features Panel ─── */}
        <div className="py-8 lg:py-14 flex flex-col justify-center">
          <SectionHeader
            badge="Our Features"
            title="We're Not Just Good."
            titleHighlight="We're Built Different."
            centered={false}
          />
          <p className="text-gray-500 text-sm leading-relaxed mb-8 -mt-4 max-w-md">
            We&apos;re a digital marketing agency built on one simple belief:
            marketing should create growth, not confusion. Our team blends
            strategy, creativity, and data to deliver results.
          </p>

          {/* 2×2 Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
            {featuresData.map((feature) => (
              <div key={feature.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm group hover:shadow-md transition-shadow">
                <h4 className="text-base font-bold text-[#398835] mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-gray-800 font-medium leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
