"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Wind, Snowflake, Flame, Cpu, RefreshCw, Building2, ShieldCheck, AlertTriangle, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<any>> = {
  Wind: Wind,
  Snowflake: Snowflake,
  Flame: Flame,
  Cpu: Cpu,
  RefreshCw: RefreshCw,
  Building2: Building2,
  Refrigerator: Snowflake, // Fallback if Refrigerator icon isn't present
  ShieldCheck: ShieldCheck,
  AlertTriangle: AlertTriangle,
};

export default function ServicesOverview() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="services" className="bg-brand-light py-24 border-b border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-cooling text-sm font-bold uppercase tracking-widest bg-cyan-50 px-3.5 py-1.5 rounded-full inline-block mb-4 shadow-sm border border-cyan-100">
            Our Expertise
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-brand-dark tracking-tight leading-tight">
            HVAC &amp; Refrigeration Services in Wenatchee
          </h2>
          <p className="text-brand-slate mt-4 text-base sm:text-lg">
            From quick residential AC repairs to complete commercial cooling setups, Jacob&apos;s HVACR provides expert diagnostics, honest rates, and long-lasting solutions.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service) => {
            const IconComponent = iconMap[service.icon] || Wind;
            const isEmergency = service.id === "emergency-hvac";
            
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className={cn(
                  "group relative bg-white rounded-2xl p-8 border transition-all duration-300 hover:shadow-xl flex flex-col justify-between overflow-hidden",
                  isEmergency 
                    ? "border-red-100 hover:border-red-200" 
                    : "border-gray-100 hover:border-brand-cooling/30"
                )}
              >
                {/* Visual accents for emergency */}
                {isEmergency && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-500" />
                )}

                <div>
                  {/* Icon */}
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-inner",
                    isEmergency 
                      ? "bg-red-50 text-red-500" 
                      : (service.id.includes("ac") || service.id.includes("refrig")
                          ? "bg-cyan-50 text-brand-cooling"
                          : "bg-orange-50 text-brand-heating")
                  )}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-xl text-brand-dark mb-3 group-hover:text-brand-cooling transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-brand-slate text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Link */}
                <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className={cn(
                      "font-heading font-bold text-sm flex items-center gap-1.5 transition-colors",
                      isEmergency 
                        ? "text-red-500 hover:text-red-600" 
                        : "text-brand-dark group-hover:text-brand-cooling"
                    )}
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {isEmergency && (
                    <span className="text-[10px] font-bold text-red-500 bg-red-50 border border-red-100 px-2.5 py-0.5 rounded-full animate-pulse uppercase tracking-wider">
                      24/7 Priority
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Footer */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-brand-dark hover:bg-brand-dark/95 text-white font-heading font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm"
          >
            Explore All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
