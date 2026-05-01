export const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NakshaAI",
  description: "AI-powered floor plan and 3D render generator for South Asian homes",
  url: "https://nakshaai.com",
  applicationCategory: "DesignApplication",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    category: "Free"
  },
  creator: {
    "@type": "Organization",
    name: "NakshaAI",
    sameAs: [
      "https://www.linkedin.com/in/muhammad-arham-b342062a0/",
      "https://www.facebook.com/share/18oQsi2fx4/",
      "https://www.instagram.com/m.arham.bhattii"
    ]
  },
  image: "https://nakshaai.com/og-image.jpg",
  softwareVersion: "1.0.0",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "150"
  }
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NakshaAI",
  url: "https://nakshaai.com",
  logo: "https://nakshaai.com/logo.png",
  description: "AI-powered architectural design tool for South Asian homes",
  sameAs: [
    "https://www.linkedin.com/in/muhammad-arham-b342062a0/",
    "https://www.facebook.com/share/18oQsi2fx4/",
    "https://www.instagram.com/m.arham.bhattii"
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Support",
    email: "support@nakshaai.com"
  }
};
