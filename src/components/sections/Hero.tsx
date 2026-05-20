"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Calendar, Shield, Award, Star, Compass } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import EstimateForm from "@/components/forms/EstimateForm";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section className="relative bg-brand-dark pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden flex items-center min-h-[90vh]">
      {/* Background Image with 80% opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/heroes/home.png"
          alt=""
          className="object-cover w-full h-full opacity-80 pointer-events-none"
        />
        {/* Dark gradient overlay to preserve text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/85 to-brand-dark/60 pointer-events-none" />
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-cooling/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/10 w-[30rem] h-[30rem] bg-brand-heating/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading, CTAs, Trust */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col text-left"
          >
            {/* Tagline */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-white w-fit mb-6"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-brand-heating animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Wenatchee Valley HVAC Specialists
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.05] mb-6"
            >
              Reliable{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cooling to-brand-heating">
                Heating &amp; Cooling
              </span>{" "}
              Services in Wenatchee
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              variants={itemVariants}
              className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl"
            >
              Experience premium HVAC repair, installation, and commercial refrigeration solutions from Wenatchee&apos;s local, honest experts. Available 24/7.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
            >
              <Link
                href="/contact?estimate=true"
                className="bg-brand-cta hover:bg-brand-cta/90 text-white font-heading font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-center flex items-center justify-center gap-2 text-base"
              >
                <Calendar className="w-5 h-5" />
                Request Free Estimate
              </Link>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="bg-white/10 hover:bg-white/15 text-white border border-white/25 hover:border-white/40 font-heading font-bold px-8 py-4 rounded-xl transition-all text-center flex items-center justify-center gap-2 text-base"
              >
                <Phone className="w-5 h-5 fill-current text-brand-cooling" />
                Call: {BUSINESS_INFO.phone}
              </a>
            </motion.div>

            {/* Core Trust Indicators Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10"
            >
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-white/5 text-brand-heating">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm leading-none mb-0.5">4.8 Rating</p>
                  <p className="text-xs text-gray-400">140+ Google Reviews</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-white/5 text-brand-cooling">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm leading-none mb-0.5">Licensed</p>
                  <p className="text-xs text-gray-400">Bonded &amp; Insured</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-white/5 text-brand-cooling">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm leading-none mb-0.5">Local Experts</p>
                  <p className="text-xs text-gray-400">Wenatchee Based</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-white/5 text-brand-heating">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm leading-none mb-0.5">Fast Response</p>
                  <p className="text-xs text-gray-400">24/7 Dispatching</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: High-Converting Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 80, damping: 15 }}
            className="lg:col-span-5 w-full relative"
          >
            {/* Background elements under form */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-brand-cooling/20 to-brand-heating/20 blur-xl pointer-events-none" />
            
            {/* Elegant glassmorphic container holding the estimate form */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-brand-dark/60 backdrop-blur-md p-6 shadow-2xl">
              <EstimateForm compact={true} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
