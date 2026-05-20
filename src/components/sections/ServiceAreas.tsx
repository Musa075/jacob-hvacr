import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SERVICE_AREAS } from "@/lib/constants";

export default function ServiceAreas() {
  return (
    <section className="bg-brand-light py-24 border-b border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-cooling text-sm font-bold uppercase tracking-widest bg-cyan-50 px-3.5 py-1.5 rounded-full inline-block mb-4 shadow-sm border border-cyan-100">
            Our Coverage
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-brand-dark tracking-tight leading-tight">
            HVAC Service Areas in Chelan &amp; Douglas Counties
          </h2>
          <p className="text-brand-slate mt-4 text-base sm:text-lg">
            Jacob&apos;s HVACR is proudly based in Wenatchee, WA. We dispatch our service vehicles daily across the entire Wenatchee Valley.
          </p>
        </div>

        {/* Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_AREAS.map((area) => (
            <div
              key={area.name}
              className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-brand-cooling/30 shadow-sm hover:shadow-lg transition-all duration-300 flex items-start gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-50 text-brand-cooling flex items-center justify-center shrink-0 group-hover:bg-brand-cooling group-hover:text-white transition-all shadow-inner">
                <MapPin className="w-5 h-5 fill-current" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-heading font-bold text-lg text-brand-dark">
                    {area.name}
                  </h3>
                  <span className="text-xs font-mono font-bold text-brand-slate bg-brand-light px-2.5 py-0.5 rounded-full border border-gray-100">
                    ZIP {area.zip}
                  </span>
                </div>
                <p className="text-brand-slate text-xs leading-relaxed mb-4">
                  {area.desc}
                </p>
                <Link
                  href={`/contact?area=${area.name}`}
                  className="text-xs font-heading font-bold text-brand-dark hover:text-brand-cooling flex items-center gap-1 group/link"
                >
                  Schedule Service in {area.name}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Localized note */}
        <div className="mt-12 text-center text-xs text-brand-slate">
          <p>
            Don&apos;t see your town listed? If you live in the surrounding area, call us at{" "}
            <a href="tel:+15092931441" className="text-brand-cooling font-bold hover:underline">
              (509) 293-1441
            </a>{" "}
            to see if we can dispatch an HVAC technician to your address.
          </p>
        </div>
      </div>
    </section>
  );
}
