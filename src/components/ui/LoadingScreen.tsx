"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "indigo-loading-screen-seen";

export function LoadingScreen() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === "true") {
      return;
    }

    setVisible(true);
    sessionStorage.setItem(STORAGE_KEY, "true");

    const leaveTimer = window.setTimeout(() => setLeaving(true), 1500);
    const hiddenTimer = window.setTimeout(() => setVisible(false), 2000);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hiddenTimer);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading IndiGo Manpower Promoters"
      className={cn(
        "fixed inset-0 z-[120] flex items-center justify-center bg-offwhite transition-opacity duration-500 dark:bg-[#111111]",
        leaving && "pointer-events-none opacity-0",
      )}
    >
      <div className="animate-[logo-scale_0.7s_ease-out_forwards] text-center">
        <Image
          src="/logo.png"
          alt="IndiGo Manpower Promoters Logo"
          width={96}
          height={96}
          priority
          className="mx-auto h-16 w-auto object-contain"
        />
        <p className="mt-4 font-bebas text-5xl tracking-[0.08em] text-primary md:text-6xl">
          IndiGo
        </p>
        <p className="mt-1 font-dm-sans text-xs font-bold uppercase tracking-[0.34em] text-charcoal dark:text-offwhite">
          Manpower Promoters
        </p>
      </div>
      <div className="absolute bottom-0 left-0 h-1 w-full overflow-hidden bg-primary/10">
        <div className="loading-bar h-full w-full origin-left bg-primary" />
      </div>
      <style jsx>{`
        .loading-bar {
          animation: loading-progress 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes loading-progress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @keyframes logo-scale {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(8px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
