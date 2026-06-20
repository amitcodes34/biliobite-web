"use client";

import { useState } from "react";
import Container from "@/components/shared/Container";
import { SITE_CONFIG } from "@/constants/site";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We'll be in touch soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const inputClass =
    "w-full border-none rounded px-4 py-3 text-[15px] text-gray-900 placeholder:text-[#1a1a1a] focus:outline-none focus:ring-1 focus:ring-[#398835]/40 transition-all bg-[#f5f6f8]";

  return (
    <section id="contact" className="py-16 md:py-20 bg-white flex items-center min-h-[449px]">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20 w-full">
          {/* Left: Form */}
          <div className="w-full lg:w-[55%]">
            <h2 className="text-4xl font-bold text-[#1a1a1a] mb-3 tracking-tight">Reach Us!</h2>
            <p className="text-[#687182] text-[15px] mb-8 font-medium">
              Everything you need to know about the product and billing.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className={inputClass}
                />
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className={inputClass}
                />
              </div>

              {/* Row 2: Name + Email (Duplicate from design) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  id="contact-phone"
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Name"
                  className={inputClass}
                />
                <input
                  id="contact-subject"
                  type="email"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Email"
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                rows={5}
                required
                className={`${inputClass} resize-none`}
              />

              <p className="text-[15px] text-[#4a4a4a] mt-2 mb-4">
                Submitting this form allow us to contact you.
              </p>

              <button
                id="contact-submit"
                type="submit"
                className="w-full bg-[#398835] text-white font-medium py-3 rounded hover:opacity-90 active:scale-[0.99] transition-all text-sm shadow-sm"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Right: Contact Info */}
          <div className="w-full lg:w-[40%] flex flex-col">
            <h2 className="text-[28px] font-bold text-[#1a1a1a] mb-3 tracking-tight">
              Contact Information
            </h2>
            <p className="text-[#687182] text-[15px] mb-8 font-medium">
              Everything you need to know about the product and billing.
            </p>

            <ul className="space-y-6">
              {[
                {
                  icon: (
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  ),
                  label: "Phone",
                  value: SITE_CONFIG.phone,
                  href: `tel:${SITE_CONFIG.phone}`,
                },
                {
                  icon: (
                    <>
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </>
                  ),
                  label: "Email",
                  value: SITE_CONFIG.email,
                  href: `mailto:${SITE_CONFIG.email}`,
                },
                {
                  icon: (
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  ),
                  label: "Location",
                  value: SITE_CONFIG.address,
                  href: null,
                },
              ].map(({ icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#1c1c1c] flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      {icon}
                    </svg>
                  </div>
                  <div>
                    {href ? (
                      <a href={href} className="text-[15px] font-medium text-[#4a4a4a] hover:text-[#398835] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-[15px] font-medium text-[#4a4a4a]">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Social Media */}
            <div className="mt-auto pt-10">
              <p className="text-[16px] font-semibold text-[#1a1a1a] mb-4">Social Media</p>
              <div className="flex items-center gap-3">
                {[
                  {
                    id: "social-facebook",
                    label: "Facebook",
                    href: SITE_CONFIG.socialLinks.facebook,
                    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
                  },
                  {
                    id: "social-instagram",
                    label: "Instagram",
                    href: SITE_CONFIG.socialLinks.instagram,
                    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                  },
                  {
                    id: "social-linkedin",
                    label: "LinkedIn",
                    href: "#",
                    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                  },
                ].map(({ id, label, href, path }) => (
                  <a
                    key={id}
                    href={href}
                    id={id}
                    className="flex items-center justify-center hover:opacity-80 transition-all"
                    aria-label={label}
                  >
                    <svg className="w-[26px] h-[26px] text-[#1c1c1c]" fill="currentColor" viewBox="0 0 24 24">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
