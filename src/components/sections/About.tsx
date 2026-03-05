"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { CheckCircle2, Award, Shield, Clock } from "lucide-react";

const highlights = [
  { icon: Award, text: "Licensed & fully insured carpentry professionals" },
  { icon: CheckCircle2, text: "Every job completed to the highest Australian standards" },
  { icon: Shield, text: "All work backed by our satisfaction guarantee" },
  { icon: Clock, text: "On time, on budget — always" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative h-[500px] md:h-[580px] rounded-sm overflow-hidden">
              <Image
                src="/images/475191496_1141731890944431_365864840088458279_n.jpg"
                alt="Framed Up team at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2D45]/30 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-4 md:right-8 bg-[#1B5C8A] text-white rounded-sm p-5 shadow-xl"
            >
              <div className="text-4xl font-display font-bold">15+</div>
              <div className="text-sm font-bold mt-0.5">Years of</div>
              <div className="text-sm font-bold">Craftsmanship</div>
            </motion.div>

            {/* Second image inset */}
            <div className="absolute top-6 -right-4 md:right-8 w-28 h-28 md:w-36 md:h-36 rounded-sm overflow-hidden border-4 border-white shadow-xl">
              <Image
                src="/images/416553922_816692136889050_511210377296986865_n.jpg"
                alt="Detailed craftsmanship"
                fill
                className="object-cover"
                sizes="150px"
              />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[#1B5C8A] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
              About Framed Up
            </span>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0D2D45] mb-5 leading-tight">
              Your Local Experts in
              <br />
              <span className="gradient-gold">Quality Carpentry</span>
            </h2>

            <div className="gold-line mb-6" />

            <p className="text-[#5B7A90] text-base leading-relaxed mb-5">
              Framed Up was built on a simple belief: every client deserves honest
              work, expert execution, and results they&apos;ll be proud to show off. For
              over 15 years, we&apos;ve been the trusted carpentry team for homeowners and businesses across Greater Sydney.
            </p>
            <p className="text-[#5B7A90] text-base leading-relaxed mb-8">
              Whether it&apos;s a structural frame, a granny flat, stairs, or a full
              renovation — we treat every project like it&apos;s our own. That&apos;s not a tagline. It&apos;s how we operate.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    className="flex items-start gap-3"
                  >
                    <Icon className="w-4 h-4 text-[#1B5C8A] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#5B7A90] leading-snug">{item.text}</span>
                  </motion.div>
                );
              })}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-[#1B5C8A] text-white font-bold px-8 py-3.5 rounded-sm hover:bg-[#134872] transition-all duration-300 cursor-pointer"
            >
              Work With Us
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
