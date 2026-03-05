"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ChevronDown, Star, Shield, Clock, Award } from "lucide-react";

const trustPills = [
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Award, label: "5-Star Rated" },
  { icon: Clock, label: "15+ Years Experience" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ["0%", "0%"] : ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ["0%", "0%"] : ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, shouldReduceMotion ? 1 : 0]);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    // Devil's advocate fix: 85vh (not 100vh) so trust bar is visible below fold
    <section ref={ref} className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 scale-110"
      >
        <Image
          src="/images/504467112_9798624026921508_6207277226696541166_n.jpg"
          alt="Framed Up carpentry craftsmanship"
          fill
          priority
          fetchPriority="high"
          className="object-cover"
          sizes="100vw"
        />
        {/* Gradient overlays — keep dark navy for hero (over image) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D2D45]/90 via-[#0D2D45]/60 to-[#0D2D45]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2D45]/80 via-transparent to-[#0D2D45]/20" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full pt-24 pb-16 md:pt-28 md:pb-20"
      >
        <div className="max-w-2xl">
          {/* Trust pills — visible immediately, before scroll */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {trustPills.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 bg-[#0D2D45]/60 backdrop-blur-sm border border-white/25 rounded-full px-3 py-1.5 text-xs text-white/80 font-medium"
              >
                <Icon className="w-3 h-3 text-[#7EC8F0]" />
                {label}
              </span>
            ))}
          </motion.div>

          {/* Headline — devil's advocate: specific, differentiating */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.07] mb-5"
          >
            Built by Hand.
            <br />
            <span className="gradient-gold">Built to Last.</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.65 }}
            className="text-white/75 text-lg md:text-xl leading-relaxed mb-3 max-w-xl"
          >
            Residential &amp; commercial framing, renovations, demolitions, decks, granny flats and stairs — built to the highest standard across Greater Sydney.
          </motion.p>

          {/* Response promise — reduces hesitation */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.52, duration: 0.5 }}
            className="text-[#7EC8F0] text-sm font-semibold mb-8"
          >
            We respond to all enquiries within 4 business hours.
          </motion.p>

          {/* CTAs — devil's advocate: less committal primary, phone visible */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.55 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleScroll("#contact")}
              className="bg-[#1B5C8A] text-white font-bold px-8 py-4 rounded-sm text-base tracking-wide hover:bg-[#2A7AB5] transition-all duration-300 shadow-[0_0_30px_rgba(27,92,138,0.4)] hover:shadow-[0_0_50px_rgba(27,92,138,0.55)] cursor-pointer"
            >
              Tell Us About Your Project
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleScroll("#portfolio")}
              className="flex items-center justify-center gap-2 text-white border border-white/25 px-8 py-4 rounded-sm text-base font-medium hover:border-[#7EC8F0]/60 hover:text-[#7EC8F0] transition-all duration-300 cursor-pointer"
            >
              See Our Work First
            </motion.button>
          </motion.div>

          {/* Phone + social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.65 }}
            className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            {/* Phone */}
            <a
              href="tel:+61400000000"
              className="inline-flex items-center gap-2 text-white hover:text-[#7EC8F0] transition-colors duration-200 group"
            >
              <span className="text-[#7EC8F0] text-lg font-bold tracking-wide">0400 000 000</span>
              <span className="text-white/60 text-sm">— call anytime</span>
            </a>
            <span className="hidden sm:block w-px h-5 bg-white/20" />
            {/* Stars */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 text-[#7EC8F0] fill-[#7EC8F0]" />
                ))}
              </div>
              <span className="text-white/70 text-xs">
                <span className="text-white font-semibold">5.0</span> · 100+ satisfied clients
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        onClick={() => handleScroll("#trust")}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 cursor-pointer group"
        aria-label="Scroll to content"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-white/50 group-hover:text-white/80 transition-colors" />
        </motion.div>
      </motion.button>
    </section>
  );
}
