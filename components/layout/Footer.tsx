"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Check, Mail, ArrowUp, Instagram, Facebook, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

const footerLinks = {
  Product: [
    { label: "Generate", href: "/generate" },
    { label: "Explore", href: "/explore" },
    { label: "Dashboard", href: "/dashboard" }
  ],
  Resources: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" }
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Disclaimer", href: "/disclaimer" }
  ]
};

const languages = [
  { code: "EN", label: "English", greeting: "Build Your Dream" },
  { code: "اردو", label: "Urdu", greeting: "نقشہ بنائیں" },
  { code: "हिंदी", label: "Hindi", greeting: "नक्शा बनाओ" }
];

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/m.arham.bhattii?igsh=MXV4dGl3czIxdWxnaQ==", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/share/18oQsi2fx4/", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/muhammad-arham-b342062a0/", label: "LinkedIn" }
];

export function Footer() {
  const [activeLang, setActiveLang] = useState("EN");
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const pathname = usePathname();

  // Load language preference on mount
  useEffect(() => {
    const savedLang = localStorage.getItem("naksha-language");
    if (savedLang && languages.find(l => l.code === savedLang)) {
      setActiveLang(savedLang);
    }

    // Check if already subscribed
    const subscribed = localStorage.getItem("naksha-newsletter");
    if (subscribed) setIsSubscribed(true);

    // Scroll listener for scroll-to-top button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLanguageChange = (langCode: string) => {
    setActiveLang(langCode);
    localStorage.setItem("naksha-language", langCode);

    const lang = languages.find(l => l.code === langCode);
    if (lang) {
      toast.success(`Language changed to ${lang.label}`);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }

    // Simulate newsletter signup
    localStorage.setItem("naksha-newsletter", email);
    setIsSubscribed(true);
    toast.success("Subscribed to newsletter!");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentLang = languages.find(l => l.code === activeLang);

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-deep/50">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-terra text-white shadow-lg shadow-terra/30 transition hover:scale-110 hover:bg-terra-light"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        {/* Newsletter Section */}
        <div className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <h3 className="text-lg font-semibold">Stay Updated</h3>
              <p className="text-sm text-textSecondary">
                Get the latest design tips and architectural trends
              </p>
            </div>

            {isSubscribed ? (
              <div className="flex items-center gap-2 text-gold">
                <Check className="h-5 w-5" />
                <span className="text-sm font-medium">Subscribed!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex w-full max-w-sm gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-textSecondary" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-10 py-2 text-sm text-textPrimary placeholder:text-textSecondary focus:border-terra focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-terra px-4 py-2 text-sm font-medium text-white transition hover:bg-terra-light"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-terra to-terra-light">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="font-[family-name:var(--font-display)] text-xl font-semibold">
                NakshaAI
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-textSecondary">
              AI-powered 2D floor plans and 3D renders designed for South Asian homes.
              Build your dream naksha in minutes.
            </p>

            {/* Dynamic Tagline */}
            <motion.div
              key={activeLang}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs text-gold"
            >
              <span className="font-medium">{currentLang?.greeting}</span>
            </motion.div>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-textSecondary transition hover:border-terra hover:text-terra"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-sm font-semibold">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={`text-sm transition hover:text-textPrimary ${
                          isActive ? "text-terra" : "text-textSecondary"
                        }`}
                      >
                        {link.label}
                        {isActive && (
                          <motion.span
                            layoutId="footerActive"
                            className="ml-1 inline-block h-1 w-1 rounded-full bg-terra"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-white/10" />

        {/* Bottom Row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-textSecondary">Language:</span>
            <div className="flex gap-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`rounded px-2 py-1 text-xs transition ${
                    activeLang === lang.code
                      ? "bg-white/10 text-textPrimary"
                      : "text-textSecondary hover:bg-white/5"
                  }`}
                >
                  {lang.code}
                </button>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-center text-xs text-textSecondary">
            For conceptual visualization only. Consult a licensed architect before construction.
          </p>

          {/* Copyright */}
          <p className="text-xs text-textSecondary">
            © {new Date().getFullYear()} NakshaAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
