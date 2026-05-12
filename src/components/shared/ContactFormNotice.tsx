"use client";

import { motion } from "framer-motion";
import { CheckCircle2, TriangleAlert } from "lucide-react";

interface ContactFormNoticeProps {
  message: string;
  status: "success" | "error";
}

export function ContactFormNotice({ message, status }: ContactFormNoticeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={
        status === "success"
          ? "mt-5 flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-700 dark:text-emerald-300"
          : "mt-5 flex items-center gap-3 rounded-xl border border-primary/25 bg-primary/10 p-4 text-sm font-medium text-primary"
      }
    >
      {status === "success" ? (
        <motion.span
          initial={{ scale: 0.6, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
        >
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </motion.span>
      ) : (
        <TriangleAlert className="h-5 w-5" aria-hidden="true" />
      )}
      {message}
    </motion.div>
  );
}
