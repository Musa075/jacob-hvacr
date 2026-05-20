export const BUSINESS_INFO = {
  name: "Jacob's HVACR",
  phone: "(509) 293-1441",
  phoneRaw: "+15092931441",
  address: "313 N Mission St",
  city: "Wenatchee",
  state: "WA",
  zip: "98801",
  fullAddress: "313 N Mission St, Wenatchee, WA 98801",
  email: "service@jacobshvacr.com",
  rating: 4.8,
  reviewsCount: 147,
  hours: "24/7 Emergency HVAC & Refrigeration Service Available",
  officeHours: "Mon-Fri: 8:00 AM - 5:00 PM, Sat-Sun: Emergency Service Only",
  facebookUrl: "https://www.facebook.com/JacobsHVACR/",
  linkedinUrl: "https://www.linkedin.com/in/jacob-gillaspie-679a46106",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2699.137841626789!2d-120.31612009999999!3d47.4287555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x549bccdac6987477%3A0x391667a4d9750aae!2sJacob's%20HVACR!5e0!3m2!1sen!2s!4v1779264072936!5m2!1sen!2s",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Jacob%27s+HVACR+313+N+Mission+St+Wenatchee+WA+98801",
};

export const SERVICES = [
  {
    id: "ac-repair",
    title: "AC Repair",
    slug: "ac-repair",
    description: "Fast diagnostics, leak fixes, and complete component repairs for all residential air conditioners.",
    longDescription: "When Wenatchee summers heat up, a broken air conditioner is more than an inconvenience—it's a home emergency. Jacob's HVACR provides rapid-response AC repair services to get your home cool again. Our licensed professionals quickly diagnose compressor issues, electrical faults, fan failure, or refrigerant leaks. We explain our findings honestly and present pricing options clearly before starting any work.",
    icon: "Wind",
    image: "/images/services/ac-repair.png",
    benefits: [
      "Rapid Response: Local dispatchers ensure quick service when you need it most.",
      "Honest Pricing: Upfront quotes with no hidden diagnostic or after-hours surprise fees.",
      "Expert Technicians: Certified professionals equipped to fix all major air conditioner brands.",
      "Guaranteed Work: Every AC repair is backed by our local service warranty."
    ],
    faqs: [
      { q: "Why is my AC running but not blowing cold air?", a: "This can be caused by a dirty air filter, low refrigerant due to a leak, a malfunctioning compressor, or blocked exterior coils. We recommend calling us for an accurate diagnostic test." },
      { q: "How long do typical AC repairs take?", a: "Most standard repairs, such as replacing a capacitor, fan motor, or thermostat, are completed within 1 to 2 hours of our technician's arrival." },
      { q: "Do you offer emergency AC repair on weekends?", a: "Yes, we provide 24/7 emergency service in Wenatchee and surrounding areas for situations where indoor heat poses a health or safety concern." }
    ]
  },
  {
    id: "ac-installation",
    title: "AC Installation",
    slug: "ac-installation",
    description: "Upgrade to a high-efficiency central air conditioner customized for your home and budget.",
    longDescription: "Older cooling systems can consume excessive energy while failing to keep your home comfortable. Jacob's HVACR installs state-of-the-art central air conditioning systems that offer outstanding efficiency ratings (SEER2), lower utility bills, and quieter operation. We handle the entire process: system engineering, load calculations, custom duct work where required, and professional, code-compliant installation.",
    icon: "Snowflake",
    image: "/images/services/ac-installation.png",
    benefits: [
      "Custom Sizing: We calculate your home's thermal profile for perfect comfort and efficiency.",
      "Energy Savings: Modern SEER2 systems reduce electric bills by up to 30% compared to older units.",
      "Peace of Mind: Brand-new air conditioning systems come with excellent manufacturer warranties.",
      "Financing Available: Flexible payment terms to fit premium home improvements into your budget."
    ],
    faqs: [
      { q: "How do I know if I should repair or replace my air conditioner?", a: "If your AC is over 10-15 years old, requires frequent repairs, or if repair costs exceed 50% of a new system's value, replacing is generally the smarter financial decision." },
      { q: "How long does a new AC installation take?", a: "A typical residential installation is completed in a single day, usually taking between 4 and 8 hours depending on whether duct modifications are required." },
      { q: "Which brands do you install?", a: "We install top-tier, reliable brands known for durability and local parts availability, ensuring your system can be serviced easily for years." }
    ]
  },
  {
    id: "furnace-repair",
    title: "Furnace Repair",
    slug: "furnace-repair",
    description: "Reliable gas and electric furnace repairs to restore warmth and safety during chilly winters.",
    longDescription: "A furnace failure during a freezing Wenatchee winter demands fast, knowledgeable action. At Jacob's HVACR, we understand the science of combustion and heating. Our technicians troubleshoot ignition system faults, cracked heat exchangers, broken blowers, and faulty pilot lights. We prioritize safety first, checking for carbon monoxide leaks and checking venting systems with every furnace repair.",
    icon: "Flame",
    image: "/images/services/furnace-repair.png",
    benefits: [
      "Safety First: Comprehensive inspections for carbon monoxide and gas leaks with every repair.",
      "Fully Stocked Vans: We carry common replacement parts to complete repairs on our first visit.",
      "Gas & Electric Expertise: Specialized repair services for both natural gas and electric furnaces.",
      "Local Technicians: We live in your community and respond quickly to cold-home calls."
    ],
    faqs: [
      { q: "What causes a furnace to blow cold air?", a: "This is often due to a dirty filter blocking airflow, a pilot light going out, a faulty thermocouple, or a tripped limit switch. Turn off the system and call an expert to avoid worsening the issue." },
      { q: "Are gas furnaces dangerous when they break down?", a: "They can be if the heat exchanger is cracked, which can leak carbon monoxide, or if there is a gas leak. If you smell gas or your carbon monoxide detector sounds, leave the home immediately and call for emergency repair." },
      { q: "How much does a diagnostic call cost?", a: "We provide clear diagnostic pricing before sending a tech, and the fee is applied toward any repair work we perform." }
    ]
  },
  {
    id: "furnace-installation",
    title: "Furnace Installation",
    slug: "furnace-installation",
    description: "High-efficiency gas and electric heating systems designed for maximum comfort and durability.",
    longDescription: "Winter comfort in Washington requires a robust, high-performance furnace. Jacob's HVACR installs premium gas and electric furnaces with AFUE ratings of up to 96%+, meaning nearly all fuel is converted directly into warmth for your family. We perform thorough heating load analyses to ensure your new system is sized perfectly, preventing short-cycling and premature wear.",
    icon: "Cpu",
    image: "/images/services/furnace-installation.png",
    benefits: [
      "Vastly Lower Gas Bills: Upgrade to a 95%+ AFUE furnace to slash your heating expenses.",
      "Consistent Temperatures: Advanced two-stage or modulating burners eliminate cold draft zones.",
      "Whisper-Quiet Operation: Modern blower technology reduces startups noise to a gentle hum.",
      "Professional Layout: Expert custom duct sizing guarantees maximum airflow efficiency."
    ],
    faqs: [
      { q: "What is an AFUE rating?", a: "AFUE stands for Annual Fuel Utilization Efficiency. A 96% AFUE rating means 96% of the fuel energy goes directly to heating your home, while only 4% is lost through chimney exhaust." },
      { q: "Should I replace my AC and furnace at the same time?", a: "It is often highly cost-effective to replace both together because the labor is combined, and the outdoor condenser and indoor coil are designed to match for optimal system balance." },
      { q: "Do you offer financing for furnace installations?", a: "Yes, we partner with premier local lenders to provide flexible financing options that spread the cost over low monthly payments." }
    ]
  },
  {
    id: "heat-pump-services",
    title: "Heat Pump Services",
    slug: "heat-pump-services",
    description: "Eco-friendly, all-in-one electric heating and cooling systems for year-round Wenatchee comfort.",
    longDescription: "Heat pumps are the ultimate comfort choice for the Pacific Northwest. By transferring heat rather than generating it, they provide incredibly efficient heating in the winter and crisp cooling in the summer. Jacob's HVACR specializes in heat pump service, repairs, and complete installations, including conventional ducted systems and ductless mini-splits.",
    icon: "RefreshCw",
    image: "/images/services/heat-pump-services.png",
    benefits: [
      "Dual Heating & Cooling: One system handles complete comfort through all four seasons.",
      "Unmatched Efficiency: Can reduce your heating electricity usage by up to 50% compared to baseboards.",
      "Zoned Control Options: Ductless mini-splits let you control temperatures in individual rooms.",
      "Eco-Friendly: Entirely electric system that eliminates local fossil fuel combustion."
    ],
    faqs: [
      { q: "How does a heat pump work in freezing weather?", a: "Modern cold-climate heat pumps can extract heat from outdoor air even when temperatures drop below freezing. For extreme cold, they utilize auxiliary heating coils to maintain comfort." },
      { q: "What is a ductless mini-split?", a: "It is a heat pump system that doesn't require ductwork. An outdoor compressor connects to compact indoor blowers mounted on the walls of individual rooms, offering zoned control." },
      { q: "How often should a heat pump be serviced?", a: "Because heat pumps work year-round for both heating and cooling, they should be serviced twice per year: once in spring before cooling, and once in fall before heating." }
    ]
  },
  {
    id: "commercial-hvac",
    title: "Commercial HVAC",
    slug: "commercial-hvac",
    description: "Light commercial packaged rooftop unit installation, repairs, and maintenance contracts.",
    longDescription: "A comfortable business is a productive and inviting business. Jacob's HVACR partners with local small businesses, property managers, and retail locations to maintain light commercial HVAC systems (up to 25 tons). We repair and replace rooftop units (RTUs), exhaust fans, controls, and zoned duct systems, operating quickly to minimize downtime for your business.",
    icon: "Building2",
    image: "/images/services/commercial-hvac.png",
    benefits: [
      "Minimize Business Disruption: Scheduled maintenance and rapid repairs during off-hours.",
      "Energy Efficiency: Optimize your commercial utility bills with modern high-efficiency RTUs.",
      "Preventive Maintenance Contracts: Customized service plans to prevent costly operation shutdowns.",
      "Licensed & Fully Insured: Peace of mind knowing your building is serviced by true professionals."
    ],
    faqs: [
      { q: "What sizes of commercial HVAC systems do you service?", a: "We specialize in light commercial systems up to 25 tons, including packaged rooftop units, split systems, and commercial ventilation." },
      { q: "Do you offer emergency commercial repair?", a: "Yes, we understand that heating or cooling failures can disrupt your business operations, so we offer priority emergency dispatching for commercial clients." },
      { q: "Can you help with commercial indoor air quality?", a: "Absolutely. We install commercial grade filtration, UV lights, and air scrubbers to keep employees and customers breathing clean, healthy air." }
    ]
  },
  {
    id: "refrigeration-services",
    title: "Refrigeration Services",
    slug: "refrigeration-services",
    description: "Commercial walk-in cooler, freezer, prep table, and ice machine service and repair.",
    longDescription: "For restaurants, grocers, and commercial facilities, reliable refrigeration is critical to preventing thousands of dollars in spoiled product. Jacob's HVACR delivers specialized commercial refrigeration repairs. We service walk-in coolers, reach-in freezers, ice machines, and cold prep tables, fixing compressors, evaporators, and thermostat controls fast.",
    icon: "Refrigerator",
    image: "/images/services/refrigeration-services.png",
    benefits: [
      "Spoilage Protection: Rapid response times to prevent commercial inventory losses.",
      "Refrigerant Compliance: Certified EPA technicians handling all commercial refrigerants safely.",
      "All Major Brands: Experienced in servicing major walk-in cooler and ice machine systems.",
      "Comprehensive Maintenance: Condenser cleanings and door seal checks to ensure consistent temperatures."
    ],
    faqs: [
      { q: "Do you service restaurant ice machines?", a: "Yes, we service, repair, and clean commercial ice machines from brands like Manitowoc, Hoshizaki, and Scotsman." },
      { q: "How quickly can you respond to a warm cooler?", a: "Refrigeration failures are treated as high priority. We aim to dispatch a refrigeration specialist as fast as possible, often within hours of your call." },
      { q: "Do you install walk-in coolers?", a: "Yes, we handle custom installations of commercial walk-in coolers and freezers, including system sizing and startup testing." }
    ]
  },
  {
    id: "hvac-maintenance",
    title: "HVAC Maintenance",
    slug: "hvac-maintenance",
    description: "Seasonal safety tune-ups to extend equipment lifespan and keep energy bills low.",
    longDescription: "Like a vehicle, your HVAC system requires regular tuning to perform at its peak. Jacob's HVACR offers meticulous seasonal maintenance services. In the spring, we optimize your air conditioner. In the fall, we test and clean your furnace. Our maintenance increases efficiency, catches small problems early, and satisfies manufacturer warranty terms.",
    icon: "ShieldCheck",
    image: "/images/services/hvac-maintenance.png",
    benefits: [
      "Longer Lifespan: Regular tune-ups delay system replacement by years.",
      "Peak Efficiency: Clean coils and filters lower monthly electricity and gas consumption.",
      "Fewer Breakdowns: Catching minor component wear before it causes major system failures.",
      "Safety Assurance: Combustion testing and electrical audits protect your household."
    ],
    faqs: [
      { q: "What does an HVAC maintenance check involve?", a: "Our comprehensive tune-up includes cleaning coils, testing electrical draw, lubricating motors, checking refrigerant charge, cleaning burners, and inspecting heat exchangers." },
      { q: "How often should I change my air filter?", a: "Standard 1-inch filters should be changed every 1 to 3 months. Thicker media filters (4-inch) can last 6 to 12 months. Homes with pets should change filters more frequently." },
      { q: "Is maintenance required for manufacturer warranties?", a: "Yes, nearly all major HVAC manufacturers require proof of professional annual maintenance to honor warranty replacement claims on major parts." }
    ]
  },
  {
    id: "emergency-hvac",
    title: "Emergency HVAC Repair",
    slug: "emergency-hvac",
    description: "24/7 emergency response for critical heating, cooling, or commercial refrigeration failures.",
    longDescription: "When heating fails in sub-zero winter weather or commercial coolers break on a busy weekend, waiting is not an option. Jacob's HVACR is on-call 24 hours a day, 365 days a year. Our emergency service trucks are stocked with common diagnostic tools and replacement parts to get your systems online on the first visit.",
    icon: "AlertTriangle",
    image: "/images/services/emergency-hvac.png",
    benefits: [
      "24/7 Availability: Real humans answering the phone day, night, and on holidays.",
      "Rapid Dispatch: Local Wenatchee technicians ready to respond immediately.",
      "Stocked Vans: High first-visit completion rates for common emergency failures.",
      "Commercial & Residential: Emergency support for home comfort or business refrigeration."
    ],
    faqs: [
      { q: "What qualifies as an HVAC emergency?", a: "Extreme indoor temperatures (below 50°F in winter or above 85°F in summer), gas leaks, smelling smoke from vents, or a commercial refrigeration failure storing valuable goods." },
      { q: "Do you charge extra for emergency after-hours calls?", a: "We charge a standard diagnostic call-out fee to cover technician travel, but we provide transparent rates before any repairs are performed." },
      { q: "What should I do while waiting for the technician?", a: "For heating issues, keep doors/windows shut. For gas smells, turn off the main gas supply valve, exit the house, and wait outside." }
    ]
  }
];

export const SERVICE_AREAS = [
  { name: "Wenatchee", zip: "98801", desc: "Our core service hub, providing top-rated residential AC repair, commercial HVAC installations, and emergency services." },
  { name: "East Wenatchee", zip: "98802", desc: "Reliable heating and cooling diagnostics, furnace replacement, and mini-split heat pump installs for families." },
  { name: "Cashmere", zip: "98815", desc: "Local HVAC professionals offering quick-response AC tuning, furnace maintenance, and light commercial repairs." },
  { name: "Chelan", zip: "98816", desc: "Premium heat pump servicing, seasonal AC tune-ups, and commercial refrigeration solutions for lake-area homes." },
  { name: "Leavenworth", zip: "98826", desc: "Specialized cold-climate heat pump installation and urgent winter furnace repairs for local homes and shops." },
  { name: "Quincy", zip: "98848", desc: "Fast-dispatch commercial refrigeration repairs, RTU servicing, and residential air conditioner upgrades." },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Request or Call",
    description: "Get in touch by calling (509) 293-1441 or submit an estimate request online. We answer 24/7 for emergency issues.",
  },
  {
    number: "02",
    title: "Schedule & Dispatch",
    description: "We book a convenient service window and send an SMS update with your certified technician's name and ETA.",
  },
  {
    number: "03",
    title: "Diagnostic & Upfront Quote",
    description: "Our technician inspects your system, identifies the exact problem, and provides an itemized quote before starting any work.",
  },
  {
    number: "04",
    title: "Expert Resolution",
    description: "We perform the repair or installation, test system efficiency, clean the workspace, and back it with our satisfaction guarantee.",
  }
];

export const TESTIMONIALS = [
  {
    name: "Marcus T.",
    location: "Wenatchee, WA",
    stars: 5,
    date: "1 week ago",
    comment: "Jacob's HVACR is outstanding. Our commercial refrigerator went warm on a Friday afternoon. Jacob was out here within an hour and fixed the issue on the spot. Saved us thousands in inventory!",
  },
  {
    name: "Elena R.",
    location: "East Wenatchee, WA",
    stars: 5,
    date: "2 weeks ago",
    comment: "Very professional and honest. Another contractor told us we needed a brand new furnace. Jacob diagnosed a simple pressure switch issue, fixed it, and saved us thousands. Highly recommended!",
  },
  {
    name: "David S.",
    location: "Leavenworth, WA",
    stars: 5,
    date: "1 month ago",
    comment: "We had a heat pump installed. The team was punctual, clean, and walked us through how to use the smart thermostat. The system works perfectly and is so quiet.",
  },
  {
    name: "Sarah M.",
    location: "Cashmere, WA",
    stars: 5,
    date: "2 months ago",
    comment: "I've used Jacob's for AC repair and seasonal checkups. They are always friendly, responsive, and provide fair pricing. Best HVAC company in the valley!",
  },
];
