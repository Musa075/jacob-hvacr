"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, Flame, Shield, ArrowRight, ChevronDown, Wind, Snowflake, Cpu, RefreshCw, Building2, ShieldCheck, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<any>> = {
  Wind: Wind,
  Snowflake: Snowflake,
  Flame: Flame,
  Cpu: Cpu,
  RefreshCw: RefreshCw,
  Building2: Building2,
  Refrigerator: Snowflake, // Fallback
  ShieldCheck: ShieldCheck,
  AlertTriangle: AlertTriangle,
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-brand-dark/95 backdrop-blur-md py-3 shadow-lg border-b border-white/10"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-brand-cooling to-brand-heating p-0.5 shadow-md">
                <div className="flex items-center justify-center w-full h-full bg-brand-dark rounded-[6px]">
                  <Flame className="w-5 h-5 text-brand-heating animate-pulse" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className={cn(
                  "font-heading font-black text-xl tracking-tight leading-none transition-colors",
                  scrolled ? "text-white" : "text-white md:text-white dark:text-white"
                )}>
                  JACOB&apos;S
                </span>
                <span className="font-heading font-bold text-xs tracking-widest text-brand-cooling">
                  HVACR
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 h-full">
              {navLinks.map((link) => {
                if (link.name === "Services") {
                  return (
                    <div
                      key={link.name}
                      className="relative flex items-center h-full py-4"
                      onMouseEnter={() => setServicesDropdownOpen(true)}
                      onMouseLeave={() => setServicesDropdownOpen(false)}
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          "font-sans font-medium text-sm transition-colors relative py-1 hover:text-brand-cooling flex items-center gap-1",
                          scrolled
                            ? (pathname.startsWith("/services") ? "text-brand-cooling" : "text-gray-300")
                            : (pathname.startsWith("/services") ? "text-brand-cooling" : "text-white")
                        )}
                      >
                        {link.name}
                        <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", servicesDropdownOpen && "rotate-180")} />
                        {pathname.startsWith("/services") && (
                          <motion.span
                            layoutId="navUnderline"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-cooling"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                      </Link>
                      
                      {/* Flyout Dropdown Menu */}
                      <AnimatePresence>
                        {servicesDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 15 }}
                            transition={{ duration: 0.15 }}
                            className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-[460px] bg-brand-dark/95 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl p-4 grid grid-cols-2 gap-2 z-50"
                          >
                            {SERVICES.map((service) => {
                              const IconComponent = iconMap[service.icon] || Wind;
                              const isEmergency = service.id === "emergency-hvac";
                              return (
                                <Link
                                  key={service.id}
                                  href={`/services/${service.slug}`}
                                  onClick={() => setServicesDropdownOpen(false)}
                                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all group/item"
                                >
                                  <div className={cn(
                                    "p-2 rounded-lg bg-white/5 text-brand-cooling group-hover/item:bg-brand-cooling group-hover/item:text-white transition-colors shrink-0",
                                    isEmergency && "text-red-500 group-hover/item:bg-red-500"
                                  )}>
                                    <IconComponent className="w-4 h-4" />
                                  </div>
                                  <div>
                                    <p className="font-heading font-bold text-xs text-white group-hover/item:text-brand-cooling transition-colors">
                                      {service.title}
                                    </p>
                                    <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">
                                      {service.description}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "font-sans font-medium text-sm transition-colors relative py-1 hover:text-brand-cooling",
                      scrolled
                        ? (isActive ? "text-brand-cooling" : "text-gray-300")
                        : (isActive ? "text-brand-cooling" : "text-white")
                    )}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-cooling"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className={cn(
                  "flex items-center gap-2 font-heading font-bold text-sm transition-colors",
                  scrolled
                    ? "text-white hover:text-brand-cooling"
                    : "text-white hover:text-brand-cooling"
                )}
              >
                <div className="w-8 h-8 rounded-full bg-brand-cooling/15 flex items-center justify-center text-brand-cooling group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4 fill-current" />
                </div>
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <Link
                href="/contact?estimate=true"
                className="bg-brand-cta hover:bg-brand-cta/90 text-white font-heading font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-1.5"
              >
                Request Estimate
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shadow-sm border transition-colors",
                  scrolled
                    ? "bg-white/10 border-white/10 text-white"
                    : "bg-white border-gray-200 text-brand-dark"
                )}
              >
                <Phone className="w-4 h-4 fill-current text-brand-cooling" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                  "p-2 rounded-lg transition-colors focus:outline-none",
                  scrolled
                    ? "text-white hover:bg-white/10"
                    : "text-brand-dark hover:bg-gray-100"
                )}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-brand-dark pt-24 px-4 flex flex-col md:hidden"
          >
            <div className="flex flex-col gap-6 w-full">
              {navLinks.map((link) => {
                if (link.name === "Services") {
                  return (
                    <div key={link.name} className="flex flex-col border-b border-white/10 py-2">
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="flex items-center justify-between text-xl font-heading font-semibold text-gray-300 hover:text-white transition-colors w-full text-left"
                      >
                        <span>Services</span>
                        <ChevronDown className={cn("w-5 h-5 transition-transform duration-200 text-brand-cooling", mobileServicesOpen && "rotate-180")} />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden flex flex-col gap-2 mt-2 pl-4"
                          >
                            <Link
                              href="/services"
                              onClick={() => {
                                setIsOpen(false);
                                setMobileServicesOpen(false);
                              }}
                              className="py-1.5 text-sm font-sans font-medium text-gray-400 hover:text-brand-cooling transition-colors"
                            >
                              All Services Overview
                            </Link>
                            {SERVICES.map((service) => {
                              const IconComponent = iconMap[service.icon] || Wind;
                              return (
                                <Link
                                  key={service.id}
                                  href={`/services/${service.slug}`}
                                  onClick={() => {
                                    setIsOpen(false);
                                    setMobileServicesOpen(false);
                                  }}
                                  className="flex items-center gap-3 py-1.5 text-sm font-sans font-medium text-gray-400 hover:text-brand-cooling transition-colors"
                                >
                                  <IconComponent className="w-4 h-4 text-brand-cooling shrink-0" />
                                  {service.title}
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-xl font-heading font-semibold py-2 border-b border-white/10 transition-colors",
                      pathname === link.href ? "text-brand-cooling" : "text-gray-300 hover:text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="mt-auto mb-10 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-300 p-4 rounded-xl bg-white/5">
                <Shield className="w-5 h-5 text-brand-cooling" />
                <div className="text-xs">
                  <p className="font-bold text-white">Wenatchee Valley Local</p>
                  <p>Licensed, Bonded & Insured</p>
                </div>
              </div>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/15 text-white font-heading font-bold py-4 rounded-xl transition-all border border-white/10"
              >
                <Phone className="w-5 h-5 fill-current text-brand-cooling" />
                Call Now: {BUSINESS_INFO.phone}
              </a>

              <Link
                href="/contact?estimate=true"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-brand-cta hover:bg-brand-cta/90 text-white font-heading font-bold py-4 rounded-xl transition-all text-center shadow-lg"
              >
                Request Free Estimate
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
