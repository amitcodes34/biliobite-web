"use client";

import Link from "next/link";
import Image from "next/image";
import Container from "@/components/shared/Container";
import { SITE_CONFIG } from "@/constants/site";
import { footerLinks as footerLinksData } from "@/features/landing/data/landing-data";
import logo from "@/assets/images/biliobite-logo.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1c1c1e] text-white w-full lg:min-h-[492px] flex flex-col justify-between">
      {/* Main Footer */}
      <div className="flex-grow flex items-center">
        <Container className="w-full">
          <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Logo + Contact */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image 
                src={logo} 
                alt="BilioBite Logo" 
                width={202} 
                height={66} 
                className="w-[202px] h-[66px] bg-white object-contain" 
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Everything you need to know about the product and billing.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-[#1c1c1e]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-[#1c1c1e]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-[#1c1c1e]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>{SITE_CONFIG.address}</span>
              </li>
            </ul>
          </div>

          {/* Col 2: Company */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinksData.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-xs font-semibold uppercase hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Help */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Help
            </h3>
            <ul className="space-y-3">
              {footerLinksData.help.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-xs uppercase font-semibold transition-colors ${
                      link.label === "Delivery Details"
                        ? "text-[#398835]"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Newsletter
            </h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3"
            >
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email address"
                className="bg-white text-gray-900 text-sm rounded px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#398835] transition-colors w-full"
              />
              <button
                type="submit"
                className="bg-[#398835] text-white text-sm font-semibold px-6 py-3 rounded hover:opacity-90 transition-opacity w-full mt-2"
              >
                Subscribe Now
              </button>
            </form>
          </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-600/50">
        <Container>
          <div className="py-5 flex items-center justify-center text-sm text-gray-400">
            <p>© Copyright {currentYear}, All Rights Reserved by BilioBite</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
