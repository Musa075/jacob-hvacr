"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import { Phone, Calendar, Search, ShieldCheck } from "lucide-react";

const stepIcons = [Phone, Calendar, Search, ShieldCheck];

export default function Process() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 }
    }
  };

  return (
    <section className="bg-brand-light py-24 border-b border-gray-100 relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-cooling/20 via-brand-heating/20 to-brand-cooling/20 -translate-y-1/2 hidden lg:block z-0 max-w-7xl mx-auto px-16" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-cooling text-sm font-bold uppercase tracking-widest bg-cyan-50 px-3.5 py-1.5 rounded-full inline-block mb-4 shadow-sm border border-cyan-100">
            How It Works
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-brand-dark tracking-tight leading-tight">
            Our Simple 4-Step Process
          </h2>
          <p className="text-brand-slate mt-4 text-base sm:text-lg">
            From the initial phone call to the final system check, we keep things clear, quick, and hassle-free. Here is what to expect:
          </p>
        </div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {PROCESS_STEPS.map((step, index) => {
            const Icon = stepIcons[index];
            return (
              <motion.div
                key={step.number}
                variants={itemVariants}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-cooling/30 shadow-sm hover:shadow-lg transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="absolute top-4 right-6 font-heading font-black text-4xl text-gray-100 group-hover:text-brand-cooling/10 transition-colors select-none">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-cooling/15 to-brand-heating/15 flex items-center justify-center text-brand-dark mb-6 group-hover:scale-110 transition-transform shadow-inner">
                    <Icon className="w-6 h-6 text-brand-dark" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-brand-slate text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="w-full h-1 bg-gradient-to-r from-brand-cooling to-brand-heating rounded-full mt-6 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
