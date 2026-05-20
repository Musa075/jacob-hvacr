import { ShieldCheck, Award, Heart, CheckCircle2, Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";

export const metadata = {
  title: "About Our Company | Jacob's HVACR Wenatchee WA",
  description: "Learn more about Jacob's HVACR. Family-owned, local heating and cooling contractor in Wenatchee, WA. Honest service, certified technicians, and community focus.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="bg-brand-dark text-white pt-36 pb-24 relative overflow-hidden">
        {/* Background Image with 80% opacity */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/heroes/about.png"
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
              Local &amp; Trusted
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
              About Jacob&apos;s HVACR
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              Building lasting relationships with our neighbors in Douglas and Chelan counties through transparent diagnostics, expert skills, and honest rates.
            </p>
          </div>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left side: narrative */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-brand-heating text-sm font-bold uppercase tracking-widest bg-orange-50 px-3.5 py-1.5 rounded-full inline-block w-fit">
                Our Story
              </span>
              
              <h2 className="font-heading font-black text-3xl text-brand-dark tracking-tight leading-snug">
                From Local Roots to Trusted Comfort Experts
              </h2>
              
              <p className="text-brand-slate text-sm sm:text-base leading-relaxed">
                Jacob&apos;s HVACR was founded by Jacob Gillaspie with a simple target: to change the way local homeowners and businesses think about HVAC contractors. Having worked in the industry for years, Jacob saw how often customers were pushed into expensive, unnecessary replacements when a simple repair would suffice.
              </p>
              
              <p className="text-brand-slate text-sm sm:text-base leading-relaxed">
                We set out to be different. At Jacob&apos;s HVACR, we train our technicians to treat every customer like family. That means providing clear options, writing transparent itemized quotes, and explaining the science behind our recommendations before turning a single screw.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
                <div className="flex flex-col gap-2 p-5 bg-brand-light rounded-2xl border border-gray-100">
                  <ShieldCheck className="w-8 h-8 text-brand-cooling" />
                  <h4 className="font-heading font-bold text-sm text-brand-dark mt-2">Licensed &amp; Bonded</h4>
                  <p className="text-brand-slate text-[11px] leading-relaxed">Full state compliance and protection for your property.</p>
                </div>
                
                <div className="flex flex-col gap-2 p-5 bg-brand-light rounded-2xl border border-gray-100">
                  <Award className="w-8 h-8 text-brand-heating" />
                  <h4 className="font-heading font-bold text-sm text-brand-dark mt-2">Local Certified</h4>
                  <p className="text-brand-slate text-[11px] leading-relaxed">Years of hands-on experience in Northwest HVAC setups.</p>
                </div>

                <div className="flex flex-col gap-2 p-5 bg-brand-light rounded-2xl border border-gray-100">
                  <Heart className="w-8 h-8 text-indigo-500" />
                  <h4 className="font-heading font-bold text-sm text-brand-dark mt-2">Community Driven</h4>
                  <p className="text-brand-slate text-[11px] leading-relaxed">Proudly based in Wenatchee, employing local professionals.</p>
                </div>
              </div>
            </div>

            {/* Right side: Values card */}
            <div className="lg:col-span-5">
              <div className="bg-brand-dark text-white p-8 md:p-10 rounded-3xl relative overflow-hidden shadow-xl border border-white/5">
                <div className="absolute top-0 right-0 w-48 h-48 bg-brand-cooling/10 rounded-full blur-2xl pointer-events-none" />
                
                <h3 className="font-heading font-black text-2xl text-white mb-6">
                  Our Mission &amp; Promise
                </h3>
                
                <ul className="flex flex-col gap-6 text-sm">
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-cooling shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white mb-0.5">Absolute Honesty</p>
                      <p className="text-gray-400 text-xs">If a system component can be repaired, we offer the option. We only recommend replacement when it makes financial sense for you.</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-cooling shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white mb-0.5">Prompt &amp; Professional</p>
                      <p className="text-gray-400 text-xs">We value your time. We maintain convenient service windows and send SMS notifications when our tech is on the way.</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-cooling shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white mb-0.5">Quality Workmanship</p>
                      <p className="text-gray-400 text-xs">We use premium parts and code-compliant techniques to ensure your heating and cooling systems operate safely for years.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-brand-light py-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-black text-3xl text-brand-dark mb-4">
            Experience the Jacob&apos;s Difference Today
          </h2>
          <p className="text-brand-slate text-sm sm:text-base mb-8 max-w-xl mx-auto">
            Contact us today to schedule your seasonal diagnostic, get an install estimate, or request emergency refrigeration support.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-brand-cta hover:bg-brand-cta/90 text-white font-heading font-bold px-8 py-4 rounded-xl shadow-lg transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5 fill-current" />
              Call Now: {BUSINESS_INFO.phone}
            </a>
            <Link
              href="/contact"
              className="bg-white hover:bg-gray-50 border border-gray-200 text-brand-dark font-heading font-bold px-8 py-4 rounded-xl transition-colors w-full sm:w-auto justify-center"
            >
              Request Online Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
