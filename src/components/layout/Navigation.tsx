"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { scrollTo } from "@/lib/scrollTo";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // MAJ-02: body scroll lock when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // MAJ-02: Escape key closes mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white border-b border-[#D0DDE8] ${
          scrolled
            ? "shadow-[0_2px_20px_rgba(13,45,69,0.1)]"
            : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" aria-label="Framed Up — home" className="flex items-center gap-2.5 shrink-0">
              <Image
                src="/images/Logo-removebg-preview.png"
                alt="Framed Up Logo"
                width={80}
                height={32}
                className="object-contain"
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm text-[#5B7A90] hover:text-[#1B5C8A] transition-colors duration-200 tracking-wide font-medium cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+61400000000"
                className="flex items-center gap-2 text-[#5B7A90] hover:text-[#1B5C8A] transition-colors duration-200 text-sm"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">Call Now</span>
              </a>
              <button
                onClick={() => handleNavClick("#contact")}
                className="bg-[#1B5C8A] text-white text-sm font-semibold px-6 py-2.5 rounded-sm hover:bg-[#134872] transition-all duration-300 hover:shadow-[0_0_25px_rgba(27,92,138,0.35)] cursor-pointer"
              >
                Free Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              ref={menuBtnRef}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-[#0D2D45] p-2"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-white flex flex-col pt-24 pb-8 px-6"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-2xl font-display font-semibold text-[#0D2D45] py-3 border-b border-[#D0DDE8] hover:text-[#1B5C8A] transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              <a
                href="tel:+61400000000"
                className="flex items-center justify-center gap-2 text-[#0D2D45] border border-[#D0DDE8] rounded-sm py-3.5 text-base font-medium hover:border-[#1B5C8A]/40 transition-colors duration-200"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <button
                onClick={() => handleNavClick("#contact")}
                className="bg-[#1B5C8A] text-white text-base font-bold py-4 rounded-sm hover:bg-[#134872] transition-colors duration-200 cursor-pointer"
              >
                Get a Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
