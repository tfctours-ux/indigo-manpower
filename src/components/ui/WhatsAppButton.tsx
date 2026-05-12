"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/923008622907?text=Hello%20IndiGo%20Manpower%2C%20I%20need%20information%20about%20overseas%20jobs.";

export function WhatsAppButton() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-6 right-6 z-50 md:hidden"
    >
      <span className="pointer-events-none absolute right-[calc(100%+0.75rem)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-[--color-border] bg-white px-3 py-1.5 font-dm-sans text-xs font-semibold text-charcoal opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100 dark:bg-[#1C1C1C] dark:text-offwhite sm:block">
        Chat on WhatsApp
      </span>
      <Link
        href={WHATSAPP_URL}
        aria-label="Chat with IndiGo Manpower Promoters on WhatsApp"
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </Link>
    </motion.div>
  );
}
