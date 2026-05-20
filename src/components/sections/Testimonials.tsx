"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle, Quote } from "lucide-react";
import { TESTIMONIALS, BUSINESS_INFO } from "@/lib/constants";

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 18 }
    }
  };

  return (
    <section id="reviews" className="bg-white py-24 border-b border-gray-100 overflow-hidden relative">
      {/* Decorative details */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-brand-cooling/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-brand-heating/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Google Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl text-left">
            <span className="text-brand-heating text-sm font-bold uppercase tracking-widest bg-orange-50 px-3.5 py-1.5 rounded-full inline-block mb-4 shadow-sm border border-orange-100">
              Customer Reviews
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-brand-dark tracking-tight leading-tight">
              What Your Neighbors Say About Us
            </h2>
            <p className="text-brand-slate mt-4 text-sm sm:text-base">
              At Jacob&apos;s HVACR, we take our local reputation seriously. Read verified reviews from homeowners and businesses across the Wenatchee Valley.
            </p>
          </div>

          {/* Rating Summary Card */}
          <div className="bg-brand-light p-6 rounded-2xl border border-gray-100 flex items-center gap-4 shrink-0 shadow-sm">
            <div className="flex flex-col items-center justify-center bg-white w-16 h-16 rounded-xl shadow-inner border border-gray-50">
              <span className="font-heading font-black text-2xl text-brand-dark">{BUSINESS_INFO.rating}</span>
            </div>
            <div>
              <div className="flex text-amber-500 gap-0.5 mb-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="font-heading font-bold text-sm text-brand-dark leading-none">Google Verified Reviews</p>
              <p className="text-xs text-brand-slate mt-1">Based on {BUSINESS_INFO.reviewsCount} local reviews</p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-brand-light p-8 rounded-2xl border border-gray-100 relative shadow-sm hover:shadow-md hover:bg-white transition-all duration-300 flex flex-col justify-between"
            >
              <div className="absolute top-6 right-8 text-gray-200 pointer-events-none">
                <Quote className="w-12 h-12 rotate-180 fill-current opacity-30" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex text-amber-500 gap-0.5 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-brand-slate text-sm leading-relaxed italic mb-6">
                  &ldquo;{t.comment}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200/60 mt-auto">
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-dark">
                    {t.name}
                  </h4>
                  <p className="text-xs text-brand-slate">
                    {t.location}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  <CheckCircle className="w-3 h-3 fill-current" />
                  Verified
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
