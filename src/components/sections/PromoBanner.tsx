import { Phone, Calendar, Flame, Snowflake, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";

export default function PromoBanner() {
  return (
    <section className="bg-white py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Promo Card 1: Financing */}
          <div className="relative bg-brand-dark text-white rounded-3xl p-8 md:p-10 overflow-hidden border border-white/5 shadow-lg group">
            {/* Background highlights */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cooling/10 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-cooling/15 transition-colors" />
            
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <span className="text-brand-cooling text-[10px] font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full inline-block mb-6">
                  Financing Options Available
                </span>
                
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-4 leading-tight">
                  Upgrade Your Comfort Now, Pay Later
                </h3>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-8 max-w-md">
                  Don&apos;t let upfront costs delay critical heating or cooling upgrades. We offer flexible local financing options with low monthly payments and 0% interest on qualified installations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-auto">
                <Link
                  href="/contact?financing=true"
                  className="bg-brand-cooling hover:bg-brand-cooling/90 text-white font-heading font-bold px-6 py-3.5 rounded-xl text-xs transition-colors shadow-md"
                >
                  Apply For Financing
                </Link>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <ShieldCheck className="w-5 h-5 text-brand-cooling" />
                  <span>Quick 5-minute pre-approval</span>
                </div>
              </div>
            </div>
          </div>

          {/* Promo Card 2: Emergency CTA Banner */}
          <div className="relative bg-gradient-to-br from-brand-heating to-brand-cta text-white rounded-3xl p-8 md:p-10 overflow-hidden shadow-lg group">
            {/* Background highlights */}
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <span className="text-white text-[10px] font-bold uppercase tracking-widest bg-white/10 border border-white/10 px-3 py-1 rounded-full inline-block mb-6">
                  24/7 HVAC Emergency
                </span>
                
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-4 leading-tight">
                  Need Fast HVAC Service in Wenatchee?
                </h3>
                
                <p className="text-white/90 text-sm leading-relaxed mb-8 max-w-md">
                  Is your heater blowing ice, or is your walk-in cooler failing? Our priority emergency trucks are fully stocked and ready to dispatch to your address.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-auto">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="bg-brand-dark hover:bg-brand-dark/95 text-white font-heading font-bold px-6 py-3.5 rounded-xl text-xs transition-colors shadow-md flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 fill-current text-brand-cooling" />
                  Call Now: {BUSINESS_INFO.phone}
                </a>
                <Link
                  href="/contact"
                  className="text-white hover:underline text-xs font-heading font-bold"
                >
                  Or Request Online Schedule
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
