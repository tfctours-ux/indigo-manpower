"use client";

import { motion } from "framer-motion";
import { Home, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-offwhite px-4 py-24 dark:bg-[#111111]"
    >
      <div className="absolute inset-0 -z-20 diagonal-grid" />
      <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />
      <div className="absolute -bottom-24 -left-24 -z-10 h-80 w-80 rounded-full bg-primary/8 blur-3xl" />

      <motion.section
        className="relative mx-auto max-w-2xl text-center"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.p
          variants={fadeUp}
          className="pointer-events-none select-none font-cormorant text-[180px] font-bold leading-none text-primary/15"
          aria-hidden="true"
        >
          404
        </motion.p>
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="-mt-24 rounded-[2rem] border border-[--color-border] bg-white/80 p-8 shadow-2xl backdrop-blur-md dark:bg-[#1C1C1C]/80"
        >
          <p className="label-caps text-primary">Page Not Found</p>
          <h1 className="mt-4 font-cormorant text-5xl font-bold leading-tight tracking-[-0.02em] text-charcoal dark:text-offwhite">
            Page Not Found
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-warm-gray dark:text-white/70">
            The page you are looking for may have moved, expired, or never
            existed. Return home or contact our team for assistance.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/" icon={Home}>
              Home
            </Button>
            <Button href="/contact" variant="outline" icon={Mail}>
              Contact
            </Button>
          </div>
        </motion.div>
      </motion.section>
    </main>
  );
}
