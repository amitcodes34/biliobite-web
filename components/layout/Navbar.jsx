"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/shared/Container";
import { NAV_LINKS, SITE_CONFIG } from "@/constants/site";
import { cn } from "@/lib/utils";
import logo from "@/assets/images/biliobite-logo.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <Container>
        <nav className="flex items-center justify-between h-[80px] lg:h-[100px]">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <Image 
              src={logo} 
              alt="BilioBite Logo" 
              width={202} 
              height={66} 
              className="w-[202px] h-[66px] object-contain" 
              priority 
            />
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="nav-link text-sm font-medium text-gray-700 hover:text-[#398835] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="#contact"
              className="text-sm font-semibold text-gray-700 hover:text-[#398835] transition-colors px-2"
            >
              Sign Up
            </Link>
            <Link
              href="#contact"
              className="gradient-brand text-white text-sm font-semibold px-5 py-2 rounded-full hover:opacity-90 transition-opacity shadow-sm"
            >
              Login
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            id="mobile-menu-button"
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-[#398835] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open menu</span>
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={cn(
                  "block h-0.5 bg-current transition-all duration-300",
                  isMenuOpen && "rotate-45 translate-y-2"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 bg-current transition-all duration-300",
                  isMenuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 bg-current transition-all duration-300",
                  isMenuOpen && "-rotate-45 -translate-y-2"
                )}
              />
            </div>
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 bg-white border-t border-gray-100",
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <Container>
          <ul className="py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="block py-2.5 px-2 text-sm font-medium text-gray-700 hover:text-[#398835] hover:bg-gray-50 rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-3 flex flex-col gap-2">
              <Link
                href="#contact"
                className="text-center text-sm font-semibold text-gray-700 border border-gray-200 px-5 py-2 rounded-full hover:border-[#398835] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
              <Link
                href="#contact"
                className="text-center gradient-brand text-white text-sm font-semibold px-5 py-2 rounded-full hover:opacity-90 transition-opacity"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </header>
  );
}
