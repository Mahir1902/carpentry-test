"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, ClipboardList, HardHat, ThumbsUp } from "lucide-react";
import { scrollTo } from "@/lib/scrollTo";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Free Consultation",
    description:
      "Tell us about your project. We listen, ask the right questions, and understand exactly what you need — no obligation, no pressure.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Quote & Planning",
    description:
      "We provide a clear, itemised quote with a realistic timeline. No hidden costs, no nasty surprises — transparency from day one.",
  },
  {
    number: "03",
    icon: HardHat,
    title: "Expert Execution",
    description:
      "Our skilled team gets to work with the highest quality materials. We keep you updated throughout and maintain a clean, safe worksite.",
  },
  {
    number: "04",
    icon: ThumbsUp,
    title: "Final Walkthrough",
    description:
      "We don't consider a job done until you're completely satisfied. A final walkthrough ensures every detail meets our — and your — standards.",
  },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" ref={ref} className="section-padding bg-[#F2F6FA]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#1B5C8A] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            How We Work
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0D2D45] mb-5">
            Simple Process,
            <br />
            <span className="gradient-gold">Exceptional Results</span>
          </h2>
          <div className="gold-line mx-auto mb-5" />
          <p className="text-[#5B7A90] text-lg max-w-lg mx-auto">
            We&apos;ve streamlined our process so you always know what&apos;s happening
            at every stage of your project.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#1B5C8A]/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Number circle */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-full bg-white border border-[#D0DDE8] flex items-center justify-center group-hover:border-[#1B5C8A]/50 transition-all duration-300 group-hover:bg-[#1B5C8A]/5 relative z-10">
                      <Icon className="w-6 h-6 text-[#1B5C8A]" />
                    </div>
                    {/* Step number */}
                    <span className="absolute -top-1 -right-2 text-xs font-bold text-[#1B5C8A] bg-white border border-[#1B5C8A]/30 rounded-full w-6 h-6 flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0D2D45] mb-3 group-hover:text-[#1B5C8A] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[#5B7A90] text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="text-[#5B7A90] mb-4 text-lg">
            It all starts with a free, no-obligation conversation.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo("#contact")}
            className="bg-[#1B5C8A] text-white font-bold px-9 py-4 rounded-sm hover:bg-[#134872] transition-all duration-300 shadow-[0_0_25px_rgba(27,92,138,0.2)] hover:shadow-[0_0_40px_rgba(27,92,138,0.35)] cursor-pointer"
          >
            Start with a Free Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
