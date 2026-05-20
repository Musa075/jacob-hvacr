import { Phone, Mail, MapPin, Clock, ShieldAlert, AlertTriangle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import EstimateForm from "@/components/forms/EstimateForm";

export const metadata = {
  title: "Contact Us | Jacob's HVACR Wenatchee WA",
  description: "Get in touch with Jacob's HVACR in Wenatchee, WA. Submit an online estimate request, call (509) 293-1441, view business hours, or request emergency repair.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="bg-brand-dark text-white pt-36 pb-24 relative overflow-hidden">
        {/* Background Image with 80% opacity */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/heroes/contact.png"
            alt=""
            className="object-cover w-full h-full opacity-80 pointer-events-none"
          />
          {/* Dark gradient overlay to preserve text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/85 to-brand-dark/60 pointer-events-none" />
          {/* Glow Effects */}
          <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-cooling/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-brand-heating/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <span className="text-brand-cooling text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full inline-block mb-4">
              Get in Touch
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
              Contact Jacob&apos;s HVACR
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              Have questions, need an install quote, or require urgent repair? We are on-call 24 hours a day for heating, cooling, and refrigeration issues.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left side: Contact Details, Hours, emergency warning */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              
              {/* Emergency Banner */}
              <div className="bg-red-50 border border-red-200 rounded-3xl p-6 relative overflow-hidden">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-red-500 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-red-700 mb-1 leading-snug">
                      24/7 HVAC Emergency Lines
                    </h3>
                    <p className="text-red-600/90 text-xs leading-relaxed mb-4">
                      For frozen AC units, cold furnaces during freezing snaps, or failing commercial refrigeration inventory, do not use the form. Call us immediately.
                    </p>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-heading font-bold px-5 py-2.5 rounded-xl text-xs transition-colors shadow-sm"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      Emergency Line: {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct Info */}
              <div className="bg-brand-light p-8 rounded-3xl border border-gray-100 flex flex-col gap-6">
                <h3 className="font-heading font-bold text-lg text-brand-dark border-b border-gray-200/60 pb-3 leading-none">
                  Office Info
                </h3>

                <div className="flex flex-col gap-4">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="flex items-start gap-4 group text-sm text-brand-slate hover:text-brand-dark transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white text-brand-cooling flex items-center justify-center shrink-0 shadow-sm group-hover:bg-brand-cooling group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold leading-none mb-1">Phone Number</p>
                      <p className="font-bold text-brand-dark text-sm sm:text-base">{BUSINESS_INFO.phone}</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="flex items-start gap-4 group text-sm text-brand-slate hover:text-brand-dark transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white text-brand-cooling flex items-center justify-center shrink-0 shadow-sm group-hover:bg-brand-cooling group-hover:text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold leading-none mb-1">Email Address</p>
                      <p className="font-bold text-brand-dark text-sm sm:text-base">{BUSINESS_INFO.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 text-sm text-brand-slate">
                    <div className="w-10 h-10 rounded-xl bg-white text-brand-cooling flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold leading-none mb-1">Office Address</p>
                      <p className="font-bold text-brand-dark text-sm sm:text-base">{BUSINESS_INFO.fullAddress}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-brand-light p-8 rounded-3xl border border-gray-100 flex flex-col gap-4">
                <h3 className="font-heading font-bold text-lg text-brand-dark border-b border-gray-200/60 pb-3 leading-none flex items-center gap-2">
                  <Clock className="w-5 h-5 text-brand-cooling" />
                  Office Hours
                </h3>
                <div className="flex flex-col gap-2 text-xs sm:text-sm">
                  <div className="flex items-center justify-between text-brand-slate">
                    <span>Monday - Friday</span>
                    <span className="font-bold text-brand-dark">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between text-brand-slate">
                    <span>Saturday</span>
                    <span className="font-bold text-brand-dark">Emergency Only</span>
                  </div>
                  <div className="flex items-center justify-between text-brand-slate">
                    <span>Sunday</span>
                    <span className="font-bold text-brand-dark">Emergency Only</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right side: Form and embedded map */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              
              {/* Form */}
              <EstimateForm />

              {/* Map block */}
              <div className="w-full h-80 rounded-3xl overflow-hidden shadow-md border border-gray-150 relative">
                <iframe
                  title="Jacob's HVACR Location in Wenatchee"
                  src={BUSINESS_INFO.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter opacity-90 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
