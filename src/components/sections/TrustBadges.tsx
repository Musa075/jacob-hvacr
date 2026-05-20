import { CheckCircle2, Shield, Calendar, Star, Compass } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function TrustBadges() {
  const points = [
    {
      icon: Star,
      title: "4.8 Google Rated",
      desc: "Top contractor in Wenatchee, built on trusted reviews.",
      color: "text-amber-500",
      bgColor: "bg-amber-50"
    },
    {
      icon: Shield,
      title: "Licensed & Insured",
      desc: "Contractor license Lic# JACOBH*812K5 for absolute peace of mind.",
      color: "text-brand-cooling",
      bgColor: "bg-cyan-50"
    },
    {
      icon: Compass,
      title: "100% Local Business",
      desc: "Located on Mission St in Wenatchee, supporting our community.",
      color: "text-brand-heating",
      bgColor: "bg-orange-50"
    },
    {
      icon: Calendar,
      title: "24/7 Availability",
      desc: "On-call technician dispatch for urgent emergencies.",
      color: "text-brand-cta",
      bgColor: "bg-orange-100"
    }
  ];

  return (
    <section className="bg-white py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <div 
                key={index} 
                className="flex items-start gap-4 p-5 rounded-2xl hover:bg-brand-light transition-colors duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${point.bgColor} ${point.color}`}>
                  <Icon className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-brand-dark mb-1 leading-snug">
                    {point.title}
                  </h3>
                  <p className="text-brand-slate text-xs leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
