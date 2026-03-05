"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { ZoomIn, ChevronDown } from "lucide-react";
import { scrollTo } from "@/lib/scrollTo";

const portfolioImages = [
  { src: "/images/504467112_9798624026921508_6207277226696541166_n.jpg", category: "Framing", title: "Structural Frame Build" },
  { src: "/images/419269858_712414810992104_4700564314520034782_n.jpg", category: "Carpentry", title: "Custom Carpentry" },
  { src: "/images/475191496_1141731890944431_365864840088458279_n.jpg", category: "Renovation", title: "Home Renovation" },
  { src: "/images/467402085_485312587230345_4708668392311421237_n.jpg", category: "Decks", title: "Outdoor Deck" },
  { src: "/images/482854458_17915234562079685_8862912828629724280_n.jpg", category: "Joinery", title: "Custom Joinery" },
  { src: "/images/416844960_901570624906380_5129566207364897127_n.jpg", category: "Framing", title: "Timber Frame" },
  // Extended gallery (shown after "View More")
  { src: "/images/469947574_504364322619248_5602414479382976427_n.jpg", category: "Carpentry", title: "Fine Carpentry" },
  { src: "/images/416494539_280850597970894_8959490050809889702_n.jpg", category: "Renovation", title: "Interior Renovation" },
  { src: "/images/532376529_17933217846079685_7306584025789747606_n.jpg", category: "Carpentry", title: "Detail Work" },
  { src: "/images/416533361_881742776977527_2006696292222298412_n.jpg", category: "Framing", title: "New Build Frame" },
  { src: "/images/476761673_17911742205079685_1673305112295074755_n.jpg", category: "Decks", title: "Timber Pergola" },
  { src: "/images/476781916_17911743708079685_7411135954062749706_n.jpg", category: "Joinery", title: "Bespoke Joinery" },
];

const INITIAL_COUNT = 6;
const categories = ["All", "Framing", "Renovation", "Carpentry", "Decks", "Joinery"];

export default function Portfolio() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  // CRIT-03: Escape key closes lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const filtered =
    activeCategory === "All"
      ? portfolioImages
      : portfolioImages.filter((img) => img.category === activeCategory);

  // Devil's advocate fix: show 6 initially, expand on demand
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <section id="portfolio" ref={ref} className="section-padding bg-[#F2F6FA]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="text-[#1B5C8A] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            Our Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0D2D45] mb-5">
            Work That Speaks
            <br />
            <span className="gradient-gold">For Itself</span>
          </h2>
          <div className="gold-line mx-auto mb-5" />
          <p className="text-[#5B7A90] text-lg max-w-lg mx-auto">
            Every project in our portfolio represents a client&apos;s vision brought to life
            with exceptional skill and care.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setShowAll(false); }}
              className={`px-5 py-2 text-sm font-medium rounded-sm border transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#1B5C8A] text-white border-[#1B5C8A]"
                  : "bg-transparent text-[#5B7A90] border-[#D0DDE8] hover:border-[#1B5C8A]/50 hover:text-[#1B5C8A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid — MAJ-09: CSS Grid (not columns) for correct layout animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {visible.map((img, i) => (
              <motion.button
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="portfolio-item relative group cursor-pointer overflow-hidden rounded-sm bg-[#E5EEF5] text-left"
                onClick={() => setLightbox(img.src)}
                aria-label={`View ${img.title}`}
              >
                <div
                  className="relative w-full"
                  style={{ aspectRatio: i % 3 === 1 ? "3/4" : "4/3" }}
                >
                  <Image
                    src={img.src}
                    alt={img.title}
                    fill
                    loading={i < 6 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2D45]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-[#1B5C8A] text-xs font-bold tracking-wider uppercase block mb-0.5">
                          {img.category}
                        </span>
                        <span className="text-white text-sm font-semibold">{img.title}</span>
                      </div>
                      <ZoomIn className="w-5 h-5 text-[#1B5C8A]" />
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {/* View More / CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          {!showAll && filtered.length > INITIAL_COUNT && (
            <button
              onClick={() => setShowAll(true)}
              className="flex items-center gap-2 text-[#5B7A90] border border-[#D0DDE8] px-6 py-3 rounded-sm text-sm font-medium hover:border-[#1B5C8A]/40 hover:text-[#1B5C8A] transition-all duration-300 cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
              View {filtered.length - INITIAL_COUNT} More Projects
            </button>
          )}
          <button
            onClick={() => scrollTo("#contact")}
            className="bg-[#1B5C8A] text-white font-bold px-8 py-3.5 rounded-sm hover:bg-[#134872] transition-all duration-300 shadow-[0_0_25px_rgba(27,92,138,0.2)] hover:shadow-[0_0_40px_rgba(27,92,138,0.35)] cursor-pointer text-sm"
          >
            Start Your Project →
          </button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Project image: ${portfolioImages.find(img => img.src === lightbox)?.title ?? "Project detail"}`}
            className="fixed inset-0 z-[100] bg-[#0D2D45]/92 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full max-h-[90vh] aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox}
                alt="Project detail"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 95vw, 80vw"
              />
            </motion.div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 text-white/60 hover:text-white text-4xl font-light leading-none cursor-pointer"
              aria-label="Close lightbox"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
