import { BUSINESS_INFO } from "./constants";

export function getHVACBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": BUSINESS_INFO.name,
    "image": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    "@id": "http://www.jacobshvacr.com/#organization",
    "url": "http://www.jacobshvacr.com/",
    "telephone": BUSINESS_INFO.phoneRaw,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_INFO.address,
      "addressLocality": BUSINESS_INFO.city,
      "addressRegion": BUSINESS_INFO.state,
      "postalCode": BUSINESS_INFO.zip,
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 47.4273898,
      "longitude": -120.3168285
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59",
        "description": "Emergency Service Only"
      }
    ],
    "sameAs": [
      BUSINESS_INFO.facebookUrl,
      BUSINESS_INFO.linkedinUrl
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": BUSINESS_INFO.rating,
      "reviewCount": BUSINESS_INFO.reviewsCount
    }
  };
}

export function getServiceSchema(title: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": title,
    "description": description,
    "provider": {
      "@type": "HVACBusiness",
      "name": BUSINESS_INFO.name,
      "telephone": BUSINESS_INFO.phoneRaw,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": BUSINESS_INFO.address,
        "addressLocality": BUSINESS_INFO.city,
        "addressRegion": BUSINESS_INFO.state,
        "postalCode": BUSINESS_INFO.zip,
        "addressCountry": "US"
      }
    },
    "areaServed": [
      "Wenatchee",
      "East Wenatchee",
      "Cashmere",
      "Chelan",
      "Leavenworth",
      "Quincy"
    ],
    "url": url
  };
}

export function getFAQSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };
}
