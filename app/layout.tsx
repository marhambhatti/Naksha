import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "@/app/globals.css";
import { Providers } from "@/app/providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { baseMetadata, generateProductSchema, generateOrganizationSchema } from "@/lib/seo";

// Load only essential fonts with limited subsets
const display = Cormorant_Garamond({ 
  subsets: ["latin"], 
  variable: "--font-display", 
  weight: ["400", "600", "700"],
  display: "swap"
});
const heading = Plus_Jakarta_Sans({ 
  subsets: ["latin"], 
  variable: "--font-heading",
  display: "swap"
});
const body = DM_Sans({ 
  subsets: ["latin"], 
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = baseMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const productSchema = generateProductSchema();
  const organizationSchema = generateOrganizationSchema();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        
        {/* Preload critical fonts */}
        <link
          rel="preload"
          as="font"
          href="/fonts/DM_Sans-regular.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        
        {/* DNS Prefetch for external resources */}
        <link rel="dns-prefetch" href="https://image.pollinations.ai" />
        <link rel="dns-prefetch" href="https://api-inference.huggingface.co" />
        
        {/* Preconnect for faster external API connections */}
        <link rel="preconnect" href="https://image.pollinations.ai" />
        <link rel="preconnect" href="https://api-inference.huggingface.co" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
          key="product-schema"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          key="org-schema"
        />
      </head>
      <body className={`${display.variable} ${heading.variable} ${body.variable}`}>
        <Providers>
          <Navbar />
          <main className="mx-auto min-h-screen max-w-7xl px-6 py-8">{children}</main>
          <Footer />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
