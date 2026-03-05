"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Hammer, Home, TreePine, Building2, Wrench, ArrowRight } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { scrollTo } from "@/lib/scrollTo";

const services = [
  {
    icon: Hammer,
    title: "Residential & Commercial Framing",
    description:
      "Expert timber framing for new builds, extensions, and commercial projects across Sydney. We deliver structural precision on every job, from a single-storey home to a multi-unit development.",
    features: ["New home & unit framing", "Extensions & additions", "Commercial newbuilds"],
  },
  {
    icon: Home,
    title: "Renovations & Demolitions",
    description:
      "Full home renovations and safe, efficient demolitions. We transform spaces and clear sites with the right skills, the right gear, and zero mess left behind.",
    features: ["Kitchen & bathroom renos", "Structural demolitions", "Heritage restorations"],
  },
  {
    icon: TreePine,
    title: "Decks & Steel Roofs",
    description:
      "Beautiful hardwood and composite decks plus durable steel roof structures — purpose-built for Sydney's climate and your outdoor lifestyle.",
    features: ["Hardwood & composite decks", "Steel roof framing", "Pergolas & shade structures"],
  },
  {
    icon: Building2,
    title: "Granny Flats",
    description:
      "Custom-framed granny flats designed and built to council spec. A smart investment for your property, delivered on time and on budget.",
    features: ["Full DA-compliant builds", "Dual-occupancy framing", "Fast turnaround"],
  },
  {
    icon: Wrench,
    title: "Stairs & Steel Beams",
    description:
      "Precision-engineered staircases and structural steel beam installations for residential and commercial builds. Designed to last, built to code.",
    features: ["Timber & steel staircases", "Steel beam installation", "Structural modifications"],
  },
];

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#1B5C8A] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0D2D45] mb-5">
            Services Built on
            <br />
            <span className="gradient-gold">Craftsmanship</span>
          </h2>
          <div className="gold-line mx-auto mb-5" />
          <p className="text-[#5B7A90] text-lg max-w-xl mx-auto leading-relaxed">
            Every project we take on is an opportunity to demonstrate what exceptional
            carpentry looks like. No shortcuts. No compromises.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            const isLast = i === services.length - 1;
            return (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                className={`group relative bg-white border border-[#D0DDE8] rounded-sm p-7 hover:border-[#1B5C8A]/40 transition-all duration-500 cursor-default shadow-[0_1px_8px_rgba(13,45,69,0.06)] ${
                  isLast ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#1B5C8A]/5 to-transparent pointer-events-none" />

                <div className="relative z-10">
                  {/* Icon + guarantee badge row */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 bg-[#1B5C8A]/10 border border-[#1B5C8A]/20 rounded-sm flex items-center justify-center group-hover:bg-[#1B5C8A]/15 group-hover:border-[#1B5C8A]/40 transition-all duration-300">
                      <Icon className="w-5 h-5 text-[#1B5C8A]" />
                    </div>
                    {/* UX agent: guarantee badge on every card builds trust at decision point */}
                    <span className="inline-flex items-center gap-1 bg-[#1B5C8A]/8 border border-[#1B5C8A]/20 text-[#1B5C8A] text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full uppercase">
                      5-yr guarantee
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0D2D45] mb-3 group-hover:text-[#1B5C8A] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[#5B7A90] text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-[#5B7A90]">
                        <span className="w-1 h-1 rounded-full bg-[#1B5C8A] shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => scrollTo("#contact")}
                    className="flex items-center gap-1.5 text-[#1B5C8A] text-sm font-semibold group/btn cursor-pointer"
                  >
                    Get a Quote
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
