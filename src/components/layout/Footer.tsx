import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Flame, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-gray-300 pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-cooling/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-heating/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12 border-b border-white/10">
          {/* Company NAP & About */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-brand-cooling to-brand-heating p-0.5 shadow-md">
                <div className="flex items-center justify-center w-full h-full bg-brand-dark rounded-[6px]">
                  <Flame className="w-4 h-4 text-brand-heating animate-pulse" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-black text-lg tracking-tight leading-none text-white">
                  JACOB&apos;S
                </span>
                <span className="font-heading font-bold text-[10px] tracking-widest text-brand-cooling">
                  HVACR
                </span>
              </div>
            </Link>
            
            <p className="text-sm text-gray-400 leading-relaxed">
              Your trusted local heating, cooling, and commercial refrigeration experts in the Wenatchee Valley. Delivering honest diagnostics and durable solutions.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center gap-3 hover:text-white transition-colors group text-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-brand-cooling group-hover:bg-brand-cooling group-hover:text-white transition-all">
                  <Phone className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold leading-none mb-0.5">Call Us 24/7</p>
                  <p className="font-semibold text-white">{BUSINESS_INFO.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-center gap-3 hover:text-white transition-colors group text-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-brand-cooling group-hover:bg-brand-cooling group-hover:text-white transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold leading-none mb-0.5">Email Support</p>
                  <p className="font-semibold text-white">{BUSINESS_INFO.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-brand-cooling">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold leading-none mb-0.5">Visit Our Office</p>
                  <p className="font-semibold text-white">{BUSINESS_INFO.fullAddress}</p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-brand-cooling hover:text-white flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a
                href={BUSINESS_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-brand-cooling hover:text-white flex items-center justify-center transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6 lg:pl-8">
            <h3 className="font-heading font-bold text-white text-base tracking-wide relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-brand-cooling">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white hover:underline transition-all">About Our Company</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white hover:underline transition-all">All HVAC Services</Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-white hover:underline transition-all">Customer Reviews</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline transition-all">Contact Us</Link>
              </li>
              <li>
                <Link href="/contact?estimate=true" className="hover:text-white hover:underline transition-all">Request Free Estimate</Link>
              </li>
            </ul>

            <div className="mt-2 p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-brand-cooling shrink-0" />
              <div className="text-xs">
                <p className="font-bold text-white leading-none mb-1">Licensed & Insured</p>
                <p className="text-gray-400">Lic# JACOBH*812K5</p>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-bold text-white text-base tracking-wide relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-brand-cooling">
              Our Services
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white hover:underline transition-all flex items-center gap-1 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cooling/40 group-hover:bg-brand-cooling transition-colors" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Map Embed */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-bold text-white text-base tracking-wide relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-brand-cooling">
              Our Location
            </h3>
            <div className="w-full h-48 rounded-xl overflow-hidden shadow-md border border-white/10 relative">
              <iframe
                title="Jacob's HVACR Location in Wenatchee"
                src={BUSINESS_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="filter invert opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-cooling hover:text-white underline font-semibold flex items-center gap-1"
            >
              Get Directions on Google Maps
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {currentYear} Jacob&apos;s HVACR. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
