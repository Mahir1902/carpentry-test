"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { scrollTo } from "@/lib/scrollTo";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#portfolio" },
  { label: "About Us", href: "#about" },
  { label: "Our Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Get a Quote", href: "#contact" },
];

// Devil's advocate: specific suburb list for local SEO + credibility
const suburbs: string[] = [
  "Sydney CBD", "Inner West", "North Shore", "Eastern Suburbs", "Western Sydney",
  "Hills District", "Parramatta", "Sutherland Shire", "Blacktown", "Penrith",
];

const services = [
  "Residential & Commercial Framing",
  "Renovations & Demolitions",
  "Decks & Steel Roofs",
  "Granny Flats",
  "Stairs & Steel Beams",
];

export default function Footer() {
  // CRIT-05: moved inside component — was at module scope, unsafe on server
  const handleNavClick = (href: string) => scrollTo(href);
  return (
    <footer className="bg-[#0D2D45] border-t border-[#1A4565]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Image
              src="/images/Logo-removebg-preview.png"
              alt="Framed Up"
              width={120}
              height={50}
              className="object-contain mb-4 brightness-110"
            />
            <p className="text-[#9DB5C9] text-sm leading-relaxed mb-5">
              Expert framing and carpentry for residential and commercial
              projects. Serving Greater Sydney and surrounds.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-[#1A4565] border border-[#1A4565] rounded-sm flex items-center justify-center text-[#9DB5C9] hover:text-white hover:bg-[#1B5C8A] hover:border-[#1B5C8A] transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-[#1A4565] border border-[#1A4565] rounded-sm flex items-center justify-center text-[#9DB5C9] hover:text-white hover:bg-[#1B5C8A] hover:border-[#1B5C8A] transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-[#9DB5C9] text-sm hover:text-[#A8CCE8] transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Services</h4>
            <ul className="space-y-2 mb-5">
              {services.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => handleNavClick("#services")}
                    className="text-[#9DB5C9] text-sm hover:text-[#A8CCE8] transition-colors duration-200 cursor-pointer"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
            {/* Devil's advocate: suburb list for local SEO */}
            <h4 className="text-white font-semibold text-sm mb-3 tracking-wide">Service Areas</h4>
            <p className="text-[#7CA0BD] text-xs leading-5">
              {suburbs.join(" · ")}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Contact</h4>
            <div className="space-y-3">
              <a href="tel:+61400000000" className="flex items-start gap-3 group">
                <Phone className="w-4 h-4 text-[#2A7AB5] shrink-0 mt-0.5" />
                <span className="text-[#9DB5C9] text-sm group-hover:text-[#A8CCE8] transition-colors duration-200">
                  0400 000 000
                </span>
              </a>
              <a href="mailto:Ali@framedupcarpentry.com.au" className="flex items-start gap-3 group">
                <Mail className="w-4 h-4 text-[#2A7AB5] shrink-0 mt-0.5" />
                <span className="text-[#9DB5C9] text-sm group-hover:text-[#A8CCE8] transition-colors duration-200">
                  Ali@framedupcarpentry.com.au
                </span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#2A7AB5] shrink-0 mt-0.5" />
                <span className="text-[#9DB5C9] text-sm">
                  Greater Sydney & surrounds
                </span>
              </div>
            </div>

            <div className="mt-5">
              <button
                onClick={() => handleNavClick("#contact")}
                className="bg-[#1B5C8A] text-white text-sm font-bold px-5 py-2.5 rounded-sm hover:bg-[#2A7AB5] transition-colors duration-200 cursor-pointer"
              >
                Free Quote
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1A4565] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#7CA0BD] text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Framed Up. All rights reserved. ABN: 00 000 000 000
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-[#7CA0BD] text-xs hover:text-[#A8CCE8] transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-[#7CA0BD] text-xs hover:text-[#A8CCE8] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
