"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Script from "next/script";

const testimonials = [
  {
    name: "James & Sarah M.",
    location: "Sydney, NSW",
    rating: 5,
    text: "Framed Up completely transformed our home. The quality of work was outstanding — every detail was handled with care. They delivered on time and on budget, and the finished result exceeded everything we imagined. We couldn't recommend them more highly.",
    project: "Full Home Renovation",
    initials: "JS",
  },
  {
    name: "Michael T.",
    location: "Northern Beaches, NSW",
    rating: 5,
    text: "I hired Framed Up to build a custom deck and steel roof. The team was professional from the first consultation to the final walkthrough. The craftsmanship is genuinely exceptional — neighbours keep asking who built it. I've already booked them for the next project.",
    project: "Deck & Steel Roof Build",
    initials: "MT",
  },
  {
    name: "Rebecca L.",
    location: "Inner West, NSW",
    rating: 5,
    text: "After getting three quotes, Framed Up wasn't the cheapest — but they were absolutely the best value. The team communicated clearly throughout, respected our home, and delivered a renovation that looks like it came out of a magazine. Worth every cent.",
    project: "Home Renovation",
    initials: "RL",
  },
  {
    name: "David & Karen W.",
    location: "Parramatta, NSW",
    rating: 5,
    text: "We needed structural framing for our new extension and were nervous about the process. The Framed Up crew put us completely at ease. Meticulous work, no mess left behind, and they finished two days ahead of schedule. Truly impressive team.",
    project: "Home Extension Framing",
    initials: "DK",
  },
  {
    name: "Sophie H.",
    location: "North Shore, NSW",
    rating: 5,
    text: "The granny flat Framed Up built for us is absolutely stunning. Council-compliant, finished on time and on budget. The structural framing and attention to detail exceeded our expectations. A smart investment that has added real value to our property.",
    project: "Granny Flat Build",
    initials: "SH",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-[#1B5C8A] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            Client Stories
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0D2D45] mb-5">
            What Our Clients
            <br />
            <span className="gradient-gold">Are Saying</span>
          </h2>
          <div className="gold-line mx-auto mb-5" />
          {/* Aggregate rating */}
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-5 h-5 text-[#1B5C8A] fill-[#1B5C8A]" />
            ))}
            <span className="text-[#5B7A90] text-sm ml-1">5.0 average from 100+ reviews</span>
          </div>
        </motion.div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative max-w-3xl mx-auto mb-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="bg-[#F2F6FA] border border-[#D0DDE8] rounded-sm p-8 md:p-10 relative"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-[#1B5C8A]/20 absolute top-6 right-8" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: testimonials[current].rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 text-[#1B5C8A] fill-[#1B5C8A]" />
                ))}
              </div>

              <p className="text-[#0D2D45] text-base md:text-lg leading-relaxed mb-7 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1B5C8A]/15 border border-[#1B5C8A]/30 flex items-center justify-center text-[#1B5C8A] font-bold text-sm font-display">
                  {testimonials[current].initials}
                </div>
                <div>
                  <div className="text-[#0D2D45] font-semibold">{testimonials[current].name}</div>
                  <div className="text-[#5B7A90] text-sm">{testimonials[current].location}</div>
                </div>
                <div className="ml-auto text-xs bg-[#1B5C8A]/10 border border-[#1B5C8A]/20 text-[#1B5C8A] px-3 py-1 rounded-full font-medium">
                  {testimonials[current].project}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6" role="group" aria-label="Testimonial navigation">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[#D0DDE8] flex items-center justify-center text-[#5B7A90] hover:border-[#1B5C8A] hover:text-[#1B5C8A] transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
              {testimonials.map((t, i) => (
                <button
                  key={i}
                  role="tab"
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial from ${t.name}`}
                  aria-selected={i === current}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === current ? "w-6 bg-[#1B5C8A]" : "w-1.5 bg-[#D0DDE8]"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[#D0DDE8] flex items-center justify-center text-[#5B7A90] hover:border-[#1B5C8A] hover:text-[#1B5C8A] transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Google Reviews widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10"
        >
          <iframe
            className="lc_reviews_widget"
            src="https://reputationhub.site/reputation/widgets/review_widget/tKiigf32BEkQC1H7YeNN"
            frameBorder={0}
            scrolling="no"
            style={{ minWidth: "100%", width: "100%" }}
            title="Google Reviews"
          />
        </motion.div>
      </div>

      <Script src="https://reputationhub.site/reputation/assets/review-widget.js" strategy="afterInteractive" />
    </section>
  );
}
