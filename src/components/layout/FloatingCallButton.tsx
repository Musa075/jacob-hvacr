"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function FloatingCallButton() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-20 right-6 z-40 md:bottom-8 md:right-8"
    >
      <a
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-brand-cta text-white shadow-2xl hover:bg-brand-cta/90 transition-all hover:scale-110 active:scale-95 group relative"
        aria-label={`Call Jacob's HVACR at ${BUSINESS_INFO.phone}`}
      >
        {/* Pulse effect */}
        <span className="absolute -inset-1 rounded-full bg-brand-cta/40 animate-ping pointer-events-none" />
        
        <Phone className="w-6 h-6 fill-current animate-[wiggle_1s_ease-in-out_infinite]" />
      </a>
    </motion.div>
  );
}
