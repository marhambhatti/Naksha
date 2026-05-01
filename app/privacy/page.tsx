"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Shield, Lock, Eye, FileText, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-deep">
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-terra/10 to-deep py-20">
        <div className="absolute inset-0 blueprint-grid opacity-30" />
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Link href="/">
              <Button variant="ghost" className="mb-6 gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Shield className="mx-auto mb-4 h-16 w-16 text-terra" />
            <h1 className="mb-4 text-4xl font-bold">Privacy Policy</h1>
            <p className="mx-auto max-w-xl text-textSecondary">
              Last updated: May 1, 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <GlassCard className="p-8">
            <div className="space-y-8">
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <FileText className="h-5 w-5 text-terra" />
                  Information We Collect
                </h2>
                <p className="text-textSecondary leading-relaxed">
                  We collect information you provide directly to us when you create an account, 
                  use our services, or communicate with us. This includes your name, email address, 
                  and any designs or content you create using our platform.
                </p>
              </section>

              <section>
                <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <Eye className="h-5 w-5 text-terra" />
                  How We Use Your Information
                </h2>
                <ul className="ml-5 list-disc space-y-2 text-textSecondary">
                  <li>To provide and maintain our services</li>
                  <li>To improve and personalize user experience</li>
                  <li>To communicate with you about updates and promotions</li>
                  <li>To protect our platform and users from fraud</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <Lock className="h-5 w-5 text-terra" />
                  Data Security
                </h2>
                <p className="text-textSecondary leading-relaxed">
                  We implement appropriate security measures to protect your personal information 
                  from unauthorized access, alteration, disclosure, or destruction. Your data 
                  is encrypted and stored securely.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-semibold">Contact Us</h2>
                <p className="text-textSecondary">
                  If you have any questions about this Privacy Policy, please contact us at:{" "}
                  <a href="mailto:privacy@naksha.ai" className="text-terra hover:underline ml-1">
                    privacy@naksha.ai
                  </a>
                </p>
              </section>
            </div>
          </GlassCard>
        </div>
      </section>
    </main>
  );
}
