"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Share2, X, Link2, MessageCircle, Facebook, Twitter, Check } from "lucide-react";
import { toast } from "sonner";

interface ShareModalProps {
  url: string;
  title?: string;
}

export function ShareModal({ url, title = "Check out this design on NakshaAI!" }: ShareModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareLinks = [
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
      color: "bg-green-500/20 text-green-400 hover:bg-green-500/30"
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: "bg-blue-500/20 text-blue-400 hover:bg-blue-500/30"
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      color: "bg-sky-500/20 text-sky-400 hover:bg-sky-500/30"
    }
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "NakshaAI Design",
          text: title,
          url
        });
      } catch {
        // User cancelled
      }
    } else {
      setIsOpen(true);
    }
  };

  return (
    <>
      <Button variant="ghost" onClick={handleNativeShare} className="gap-2">
        <Share2 className="h-4 w-4" />
        Share
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Share Design</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-1 text-textSecondary transition hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* URL Copy */}
              <div className="mb-6">
                <label className="mb-2 block text-sm text-textSecondary">Page Link</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={url}
                    readOnly
                    className="glass-input flex-1 rounded-lg px-3 py-2 text-sm"
                  />
                  <Button onClick={handleCopy} variant="ghost" className="gap-2">
                    {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="grid grid-cols-3 gap-3">
                {shareLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center gap-2 rounded-xl border border-white/10 p-4 transition ${link.color}`}
                  >
                    <link.icon className="h-6 w-6" />
                    <span className="text-xs">{link.name}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
