import { CheckCircle2, ShieldAlert, BadgeCheck, DollarSign, Clock, Users } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: DollarSign,
      title: "Honest Upfront Pricing",
      desc: "No hidden charges, diagnostic surprises, or travel premiums. We quote every repair itemized and in writing before starting work.",
      color: "text-emerald-500",
      bgColor: "bg-emerald-50"
    },
    {
      icon: BadgeCheck,
      title: "Skilled & Certified Techs",
      desc: "Our technicians undergo ongoing training and background checks. We handle complex refrigeration systems as easily as simple home thermostat fixes.",
      color: "text-brand-cooling",
      bgColor: "bg-cyan-50"
    },
    {
      icon: Clock,
      title: "Emergency Availability",
      desc: "Wenatchee winters get freezing and summers get blazing hot. We provide reliable emergency services to keep your family and business safe.",
      color: "text-brand-heating",
      bgColor: "bg-orange-50"
    },
    {
      icon: Users,
      title: "Local Valley Expertise",
      desc: "We live and work right here in Wenatchee. We understand regional climate conditions, utility incentives, and local building codes.",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50"
    }
  ];

  return (
    <section className="bg-white py-24 border-b border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Heading & Graphic Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-brand-heating text-sm font-bold uppercase tracking-widest bg-orange-50 px-3.5 py-1.5 rounded-full inline-block w-fit shadow-sm border border-orange-100">
              The Jacob&apos;s Difference
            </span>
            
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-brand-dark tracking-tight leading-tight">
              An Honest Team Dedicated to Your Comfort
            </h2>
            
            <p className="text-brand-slate text-base sm:text-lg leading-relaxed">
              We started Jacob&apos;s HVACR with a simple mission: to provide the Wenatchee Valley with reliable, transparent, and top-tier heating, air conditioning, and commercial refrigeration services.
            </p>

            <div className="mt-4 p-6 bg-brand-dark text-white rounded-2xl relative overflow-hidden shadow-lg border border-white/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cooling/10 rounded-full blur-2xl" />
              <p className="font-heading font-black text-3xl text-brand-cooling mb-1">100%</p>
              <p className="font-bold text-sm uppercase tracking-wider text-gray-300">Satisfaction Guarantee</p>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                If you aren&apos;t completely satisfied with the quality of our service, we will return to make it right. No exceptions.
              </p>
            </div>
          </div>

          {/* Right Column: Values Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {points.map((point, index) => {
              const Icon = point.icon;
              return (
                <div
                  key={index}
                  className="bg-brand-light p-6 rounded-2xl border border-gray-100 hover:border-brand-cooling/20 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col gap-4"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-inner ${point.bgColor} ${point.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-brand-dark mb-2">
                      {point.title}
                    </h3>
                    <p className="text-brand-slate text-sm leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
