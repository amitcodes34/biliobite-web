"use client";

import { useState } from "react";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { faqData } from "@/features/landing/data/landing-data";
import { cn } from "@/lib/utils";

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="faq-item">
      <button
        suppressHydrationWarning
        className="w-full flex items-center justify-between py-6 text-left group"
        onClick={onToggle}
        id={`faq-btn-${item.id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
      >
        <span
          className={cn(
            "text-base md:text-lg font-bold transition-colors pr-4",
            "text-gray-900 group-hover:text-[#398835]"
          )}
        >
          {item.question}
        </span>
        <div
          className={cn(
            "flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all border-[#398835]",
          )}
        >
          {isOpen ? (
            <svg className="w-3 h-3 text-[#398835]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          ) : (
            <svg className="w-3 h-3 text-[#398835]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          )}
        </div>
      </button>
      <div
        id={`faq-answer-${item.id}`}
        className={cn(
          "overflow-hidden transition-all duration-300",
          isOpen ? "max-h-48 pb-5 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <p className="text-sm text-gray-500 leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openId, setOpenId] = useState(faqData[0].id);

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="bg-white min-h-[669px] flex flex-col justify-center py-16 lg:py-0">
      <Container className="flex flex-col gap-[40px]">
        <SectionHeader
          title="Frequently Asked"
          titleHighlight="Questions"
          subtitle="Everything you need to know about the product and billing."
          centered
        />
        <div className="max-w-4xl mx-auto w-full flex flex-col">
          {faqData.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
