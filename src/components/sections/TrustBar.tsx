"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 15, suffix: "+", label: "Years of Experience", description: "A decade and a half of mastery" },
  { value: 500, suffix: "+", label: "Projects Completed", description: "From simple frames to full builds" },
  { value: 100, suffix: "%", label: "Client Satisfaction", description: "We don't finish until you're thrilled" },
  { value: 5, suffix: "★", label: "Star Rating", description: "Rated by 100+ happy clients" },
];

function CountUp({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    // MAJ-07: skip animation for users who prefer reduced motion
    if (shouldReduceMotion) {
      setCount(value);
      return;
    }
    const duration = 1800;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [active, value, shouldReduceMotion]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="trust" ref={ref} className="bg-[#F2F6FA] border-y border-[#D0DDE8] py-14 md:py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* MAJ-06: screen-reader heading for context */}
        <h2 className="sr-only">Our Track Record</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center group"
            >
              {/* UX agent: tabular-nums prevents layout shift during count animation */}
              <div className="text-4xl md:text-5xl font-display font-bold gradient-gold mb-1 tabular-nums">
                <CountUp value={stat.value} suffix={stat.suffix} active={isInView} />
              </div>
              <div className="text-[#0D2D45] font-semibold text-sm mb-1 tracking-wide">
                {stat.label}
              </div>
              <div className="text-[#5B7A90] text-xs leading-relaxed hidden md:block">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
