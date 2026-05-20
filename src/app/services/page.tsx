import Link from "next/link";
import { Wind, Snowflake, Flame, Cpu, RefreshCw, Building2, ShieldCheck, AlertTriangle, ArrowRight, Phone } from "lucide-react";
import { SERVICES, BUSINESS_INFO } from "@/lib/constants";
import { getServiceSchema } from "@/lib/schema";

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

export const metadata = {
  title: "Professional Heating, Cooling & Refrigeration Services",
  description: "Explore our full range of HVAC services in Wenatchee, WA. From furnace replacement and AC repair to light commercial installations and refrigeration.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-brand-dark text-white pt-36 pb-24 relative overflow-hidden">
        {/* Background Image with 80% opacity */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/heroes/services.png"
            alt=""
            className="object-cover w-full h-full opacity-80 pointer-events-none"
          />
          {/* Dark gradient overlay to preserve text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/85 to-brand-dark/60 pointer-events-none" />
          {/* Glow Effects */}
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-cooling/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-brand-heating/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <span className="text-brand-cooling text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full inline-block mb-4">
              Premium Solutions
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
              Our Professional HVACR Services
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              We provide the Wenatchee Valley with top-tier heating, air conditioning, and commercial refrigeration solutions. Choose a service category below to learn more about our expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => {
              const IconComponent = iconMap[service.icon] || Wind;
              const isEmergency = service.id === "emergency-hvac";
              const schema = getServiceSchema(
                service.title,
                service.description,
                `http://www.jacobshvacr.com/services/${service.slug}`
              );

              return (
                <div
                  key={service.id}
                  className="bg-brand-light p-8 rounded-3xl border border-gray-100 hover:border-brand-cooling/30 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
                  />

                  {isEmergency && (
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-500" />
                  )}

                  <div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-inner ${
                      isEmergency 
                        ? "bg-red-50 text-red-500" 
                        : (service.id.includes("ac") || service.id.includes("refrig")
                            ? "bg-cyan-50 text-brand-cooling"
                            : "bg-orange-50 text-brand-heating")
                    }`}>
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <h3 className="font-heading font-bold text-xl text-brand-dark mb-3 group-hover:text-brand-cooling transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-brand-slate text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                    <Link
                      href={`/services/${service.slug}`}
                      className={`font-heading font-bold text-sm flex items-center gap-1.5 transition-colors ${
                        isEmergency 
                          ? "text-red-500 hover:text-red-600" 
                          : "text-brand-dark group-hover:text-brand-cooling"
                      }`}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    {isEmergency && (
                      <span className="text-[10px] font-bold text-red-500 bg-red-50 border border-red-100 px-2.5 py-0.5 rounded-full animate-pulse">
                        24/7 CALL
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency CTA Banner */}
      <section className="bg-brand-dark text-white py-16 border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-brand-heating/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mb-4">
            Need Immediate HVAC Assistance?
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            If your air conditioning failed or your heater broke, our dispatch lines are open 24 hours a day, 7 days a week.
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
              href="/contact?estimate=true"
              className="bg-white/10 hover:bg-white/15 text-white font-heading font-bold px-8 py-4 rounded-xl border border-white/20 hover:border-white/30 transition-colors w-full sm:w-auto justify-center"
            >
              Request Free Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
