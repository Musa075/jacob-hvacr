import { Star, MessageSquare, Quote, CheckCircle, Phone } from "lucide-react";
import Link from "next/link";
import { TESTIMONIALS, BUSINESS_INFO } from "@/lib/constants";

export const metadata = {
  title: "Customer Reviews | Jacob's HVACR Wenatchee WA",
  description: "Read verified customer reviews for Jacob's HVACR in Wenatchee, WA. Discover why homeowners and businesses rank us 4.8 stars for AC repair and heating services.",
};

export default function ReviewsPage() {
  // Let's divide reviews to place CTAs in between
  const firstBatch = TESTIMONIALS.slice(0, 2);
  const secondBatch = TESTIMONIALS.slice(2);

  return (
    <>
      {/* Hero Header */}
      <section className="bg-brand-dark text-white pt-36 pb-24 relative overflow-hidden">
        {/* Background Image with 80% opacity */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/heroes/reviews.png"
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
          <div className="max-w-4xl flex flex-col gap-6">
            <div>
              <span className="text-brand-cooling text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full inline-block mb-4">
                Verified Reviews
              </span>
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight mb-4">
                Customer Testimonials
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
                We believe in letting our service speak for itself. Read reviews from local homeowners and business managers in the Wenatchee Valley.
              </p>
            </div>

            {/* Score box */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4 w-fit">
              <div className="w-14 h-14 rounded-xl bg-white text-brand-dark flex items-center justify-center font-heading font-black text-xl">
                {BUSINESS_INFO.rating}
              </div>
              <div>
                <div className="flex text-amber-500 gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs font-bold text-white">140+ Google Reviews</p>
                <p className="text-[10px] text-gray-400">Wenatchee Valley Local</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials List */}
      <section className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col gap-8">
            {/* First batch */}
            {firstBatch.map((t, idx) => (
              <div
                key={idx}
                className="bg-brand-light p-8 rounded-3xl border border-gray-150 relative shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row justify-between gap-6"
              >
                <div className="absolute top-6 right-8 text-gray-200 pointer-events-none">
                  <Quote className="w-12 h-12 rotate-180 fill-current opacity-30" />
                </div>
                
                <div className="flex-1">
                  <div className="flex text-amber-500 gap-0.5 mb-3">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-brand-dark text-sm sm:text-base font-medium italic leading-relaxed mb-4">
                    &ldquo;{t.comment}&rdquo;
                  </p>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200/50">
                    <div>
                      <h4 className="font-heading font-bold text-sm text-brand-dark">{t.name}</h4>
                      <p className="text-xs text-brand-slate">{t.location}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 fill-current" /> Verified Review
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Middle CTA banner */}
            <div className="bg-brand-dark text-white rounded-3xl p-8 my-4 border border-white/5 relative overflow-hidden shadow-lg">
              <div className="absolute top-1/2 right-10 w-48 h-48 bg-brand-cooling/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h3 className="font-heading font-black text-xl mb-1">Had an Excellent Experience?</h3>
                  <p className="text-gray-300 text-xs sm:text-sm">We appreciate your feedback! Support our local business by sharing your review on Google.</p>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-cooling hover:bg-brand-cooling/90 text-white font-heading font-bold px-6 py-3 rounded-xl text-xs text-center shrink-0 transition-colors shadow-md"
                >
                  Write Google Review
                </a>
              </div>
            </div>

            {/* Second batch */}
            {secondBatch.map((t, idx) => (
              <div
                key={idx}
                className="bg-brand-light p-8 rounded-3xl border border-gray-150 relative shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row justify-between gap-6"
              >
                <div className="absolute top-6 right-8 text-gray-200 pointer-events-none">
                  <Quote className="w-12 h-12 rotate-180 fill-current opacity-30" />
                </div>
                
                <div className="flex-1">
                  <div className="flex text-amber-500 gap-0.5 mb-3">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-brand-dark text-sm sm:text-base font-medium italic leading-relaxed mb-4">
                    &ldquo;{t.comment}&rdquo;
                  </p>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200/50">
                    <div>
                      <h4 className="font-heading font-bold text-sm text-brand-dark">{t.name}</h4>
                      <p className="text-xs text-brand-slate">{t.location}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 fill-current" /> Verified Review
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-brand-light py-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-black text-3xl text-brand-dark mb-4">
            Ready to Schedule Your Estimate?
          </h2>
          <p className="text-brand-slate text-sm sm:text-base mb-8 max-w-xl mx-auto">
            Experience our five-star rated service firsthand. Contact our local dispatchers now to schedule a technician visit.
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
              Schedule Online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
