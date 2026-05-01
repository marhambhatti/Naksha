import type { Metadata } from "next";

const DOMAIN = process.env.NEXT_PUBLIC_APP_URL || "https://nakshaai.com";

export const baseMetadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: "NakshaAI - AI Floor Plan & 3D Render Generator for South Asian Homes",
  description: "Generate professional 2D floor plans and photorealistic 3D renders for South Asian homes in minutes. Free AI-powered architectural design tool.",
  keywords: [
    "floor plan generator",
    "3D home render",
    "architectural design",
    "South Asian homes",
    "floor plan software",
    "home design AI",
    "house design tool",
    "room planner",
    "interior design generator",
    "Pakistani house design",
    "Indian home design",
    "Bangladesh architecture"
  ],
  authors: [{ name: "NakshaAI", url: DOMAIN }],
  creator: "NakshaAI",
  publisher: "NakshaAI",
  formatDetection: {
    email: false,
    telephone: false,
    address: false
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: DOMAIN,
    siteName: "NakshaAI",
    title: "NakshaAI - AI Floor Plan & 3D Render Generator",
    description: "Generate professional 2D floor plans and photorealistic 3D renders for South Asian homes.",
    images: [
      {
        url: `${DOMAIN}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "NakshaAI - Floor Plan Generator",
        type: "image/png"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "NakshaAI - AI Floor Plan & 3D Render Generator",
    description: "Generate professional 2D floor plans and photorealistic 3D renders for South Asian homes.",
    images: [`${DOMAIN}/og-image.png`],
    creator: "@nakshaai"
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "your-google-verification-code",
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION || "your-bing-verification-code"
    }
  },
  alternates: {
    canonical: DOMAIN
  }
};

export const generatePageMetadata = (
  title: string,
  description: string,
  path: string,
  image?: string
): Metadata => {
  const fullTitle = `${title} | NakshaAI`;
  const url = `${DOMAIN}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      type: "website",
      images: image
        ? [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: title
            }
          ]
        : undefined
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: image ? [image] : undefined
    }
  };
};

export const generateBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});

export const generateFAQSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer
    }
  }))
});

export const generateProductSchema = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NakshaAI",
  description: "AI-powered floor plan and 3D render generator for South Asian homes",
  url: DOMAIN,
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock"
  },
  creator: {
    "@type": "Organization",
    name: "NakshaAI",
    url: DOMAIN,
    sameAs: [
      "https://www.linkedin.com/in/muhammad-arham-b342062a0/",
      "https://www.facebook.com/share/18oQsi2fx4/",
      "https://www.instagram.com/m.arham.bhattii"
    ]
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "150"
  },
  image: `${DOMAIN}/og-image.png`,
  screenshot: `${DOMAIN}/og-image.png`
});

export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NakshaAI",
  url: DOMAIN,
  logo: `${DOMAIN}/logo.png`,
  description: "AI-powered architectural design tool for South Asian homes",
  sameAs: [
    "https://www.linkedin.com/in/muhammad-arham-b342062a0/",
    "https://www.facebook.com/share/18oQsi2fx4/",
    "https://www.instagram.com/m.arham.bhattii"
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Support",
    email: "support@nakshaai.com",
    url: `${DOMAIN}/contact`
  }
});

export const generateImageSchema = (
  imageUrl: string,
  name: string,
  description: string
) => ({
  "@context": "https://schema.org",
  "@type": "ImageObject",
  url: imageUrl,
  name,
  description,
  author: {
    "@type": "Organization",
    name: "NakshaAI"
  }
});

export const getMetaDescription = (text: string, maxLength = 160): string => {
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};
