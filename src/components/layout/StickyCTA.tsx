"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Calendar, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO } from "@/lib/constants";

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA bar after scrolling 400px
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-brand-dark/95 backdrop-blur-md border-t border-white/10 py-3 px-4 md:hidden shadow-[0_-8px_30px_rgb(0,0,0,0.12)]"
        >
          <div className="flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-heading font-bold py-3 px-4 rounded-xl border border-white/10 transition-colors text-sm"
            >
              <Phone className="w-4 h-4 fill-current text-brand-cooling" />
              Call Now
            </a>
            
            <Link
              href="/contact?estimate=true"
              className="flex-1 flex items-center justify-center gap-1.5 bg-brand-cta hover:bg-brand-cta/90 text-white font-heading font-bold py-3 px-4 rounded-xl shadow-lg transition-colors text-sm"
            >
              <Calendar className="w-4 h-4 text-white" />
              Free Estimate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
