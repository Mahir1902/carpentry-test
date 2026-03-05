"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare } from "lucide-react";
import { scrollTo } from "@/lib/scrollTo";

export default function MobileFloatingCTA() {
  const handleQuote = () => scrollTo("#contact");

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
      {/* Safe area padding for iOS */}
      <div className="bg-white/95 backdrop-blur-md border-t border-[#D0DDE8] px-4 py-3 pb-safe">
        {/* UX agent: min-h-[44px] touch targets per Apple HIG & WCAG */}
        <div className="flex gap-3 max-w-sm mx-auto">
          <a
            href="tel:+61400000000"
            className="flex-1 flex items-center justify-center gap-2 border border-[#D0DDE8] text-[#0D2D45] text-sm font-semibold min-h-[44px] rounded-sm hover:border-[#1B5C8A]/40 active:scale-95 transition-all duration-200"
          >
            <Phone className="w-4 h-4 text-[#1B5C8A]" />
            Call Now
          </a>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleQuote}
            className="flex-1 flex items-center justify-center gap-2 bg-[#1B5C8A] text-white text-sm font-bold min-h-[44px] rounded-sm active:bg-[#134872] transition-colors duration-200 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            Free Quote
          </motion.button>
        </div>
      </div>
    </div>
  );
}
