"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

// Dynamically load heavy landing page components
const Hero = dynamic(() => import("@/components/landing/Hero").then(mod => ({ default: mod.Hero })), {
  loading: () => <div className="h-96 bg-gradient-to-b from-slate-900 to-slate-800 rounded-lg animate-pulse" />
});

const FeatureGrid = dynamic(() => import("@/components/landing/FeatureGrid").then(mod => ({ default: mod.FeatureGrid })), {
  loading: () => <div className="h-64 bg-slate-800 rounded-lg animate-pulse" />
});

const HowItWorks = dynamic(() => import("@/components/landing/HowItWorks").then(mod => ({ default: mod.HowItWorks })), {
  loading: () => <div className="h-80 bg-slate-800 rounded-lg animate-pulse" />
});

const StyleShowcase = dynamic(() => import("@/components/landing/StyleShowcase").then(mod => ({ default: mod.StyleShowcase })), {
  loading: () => <div className="h-96 bg-slate-800 rounded-lg animate-pulse" />,
  ssr: false
});

const Testimonials = dynamic(() => import("@/components/landing/Testimonials").then(mod => ({ default: mod.Testimonials })), {
  loading: () => <div className="h-64 bg-slate-800 rounded-lg animate-pulse" />
});

const FAQ = dynamic(() => import("@/components/landing/FAQ").then(mod => ({ default: mod.FAQ })), {
  loading: () => <div className="h-80 bg-slate-800 rounded-lg animate-pulse" />
});

export default function LandingPage() {
  return (
    <div className="space-y-8">
      <Suspense fallback={<div className="h-96 bg-gradient-to-b from-slate-900 to-slate-800 rounded-lg animate-pulse" />}>
        <Hero />
      </Suspense>
      <Suspense fallback={<div className="h-64 bg-slate-800 rounded-lg animate-pulse" />}>
        <FeatureGrid />
      </Suspense>
      <Suspense fallback={<div className="h-80 bg-slate-800 rounded-lg animate-pulse" />}>
        <HowItWorks />
      </Suspense>
      <Suspense fallback={<div className="h-96 bg-slate-800 rounded-lg animate-pulse" />}>
        <StyleShowcase />
      </Suspense>
      <Suspense fallback={<div className="h-64 bg-slate-800 rounded-lg animate-pulse" />}>
        <Testimonials />
      </Suspense>
      <Suspense fallback={<div className="h-80 bg-slate-800 rounded-lg animate-pulse" />}>
        <FAQ />
      </Suspense>
    </div>
  );
}
