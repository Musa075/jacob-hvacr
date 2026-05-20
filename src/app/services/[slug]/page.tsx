import { notFound } from "next/navigation";
import Link from "next/link";
import { Wind, Snowflake, Flame, Cpu, RefreshCw, Building2, ShieldCheck, AlertTriangle, ArrowLeft, Phone, BadgeCheck, CheckCircle2, ChevronDown } from "lucide-react";
import { SERVICES, BUSINESS_INFO } from "@/lib/constants";
import { getServiceSchema, getFAQSchema } from "@/lib/schema";
import EstimateForm from "@/components/forms/EstimateForm";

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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} | Wenatchee WA`,
    description: `${service.title} services by Jacob's HVACR in Wenatchee, WA. ${service.description} Fast dispatch, clear quotes.`,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const IconComponent = iconMap[service.icon] || Wind;
  const isEmergency = service.id === "emergency-hvac";

  // Schema objects
  const serviceSchema = getServiceSchema(
    service.title,
    service.longDescription,
    `http://www.jacobshvacr.com/services/${service.slug}`
  );
  const faqSchema = getFAQSchema(service.faqs);

  return (
    <>
      {/* Dynamic SEO Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-brand-dark text-white pt-36 pb-24 relative overflow-hidden">
        {/* Background Image with 80% opacity */}
        <div className="absolute inset-0 z-0">
          <img
            src={service.image}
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
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs text-brand-cooling hover:text-white font-heading font-bold mb-6 uppercase tracking-wider transition-colors relative z-20"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Services
          </Link>
          
          <div className="max-w-4xl mt-6">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-inner ${
              isEmergency ? "bg-red-500 text-white animate-pulse" : "bg-white/5 text-brand-cooling border border-white/10"
            }`}>
              <IconComponent className="w-6 h-6" />
            </div>
            
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
              {service.title}
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Detail Content */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Side: Long Description & Benefits & FAQs */}
            <div className="lg:col-span-7 flex flex-col gap-12">
              <div>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-brand-dark mb-6">
                  Expert {service.title} in the Wenatchee Valley
                </h2>
                <p className="text-brand-slate text-base leading-relaxed mb-6">
                  {service.longDescription}
                </p>
              </div>

              {/* Benefits */}
              <div>
                <h3 className="font-heading font-bold text-xl text-brand-dark mb-6">
                  Why Choose Jacob&apos;s HVACR for {service.title}?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, idx) => {
                    const [title, desc] = benefit.split(": ");
                    return (
                      <div key={idx} className="flex gap-3 bg-brand-light p-4 rounded-xl border border-gray-100">
                        <CheckCircle2 className="w-5 h-5 text-brand-cooling shrink-0 mt-0.5" />
                        <div>
                          <p className="font-heading font-bold text-sm text-brand-dark leading-snug mb-1">{title}</p>
                          <p className="text-brand-slate text-xs leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FAQ Accordion */}
              <div>
                <h3 className="font-heading font-bold text-xl text-brand-dark mb-6">
                  Frequently Asked Questions
                </h3>
                <div className="flex flex-col gap-4">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="bg-brand-light border border-gray-150 rounded-2xl p-6">
                      <h4 className="font-heading font-bold text-sm sm:text-base text-brand-dark flex items-start justify-between gap-4 mb-2">
                        <span>{faq.q}</span>
                      </h4>
                      <p className="text-brand-slate text-xs sm:text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Floating Form Panel */}
            <div className="lg:col-span-5 relative">
              <div className="sticky top-28">
                {isEmergency ? (
                  <div className="bg-red-500 text-white rounded-3xl p-8 mb-8 shadow-lg border border-red-400 relative overflow-hidden">
                    <span className="absolute -inset-1 rounded-3xl bg-white/5 animate-pulse" />
                    <h3 className="font-heading font-black text-2xl mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-6 h-6 animate-bounce" />
                      Critical Service
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed mb-6">
                      Emergency HVAC failures don&apos;t wait for mornings. Jacob&apos;s HVACR responds 24/7. Call our dispatch line immediately for priority technician scheduling.
                    </p>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="w-full bg-brand-dark hover:bg-brand-dark/95 text-white font-heading font-bold py-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-md"
                    >
                      <Phone className="w-5 h-5 fill-current text-brand-cooling" />
                      Call Now: {BUSINESS_INFO.phone}
                    </a>
                  </div>
                ) : (
                  <div className="bg-brand-dark text-white rounded-3xl p-8 mb-8 border border-white/5">
                    <h3 className="font-heading font-black text-xl mb-2">Need Help Immediately?</h3>
                    <p className="text-gray-300 text-xs sm:text-sm mb-6 leading-relaxed">
                      We offer same-day diagnostics across Wenatchee. Submit an online request or phone us directly.
                    </p>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="w-full bg-brand-cta hover:bg-brand-cta/90 text-white font-heading font-bold py-3.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-md"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      Call Us: {BUSINESS_INFO.phone}
                    </a>
                  </div>
                )}
                
                <EstimateForm compact={true} />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
