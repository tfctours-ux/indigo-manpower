import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout/PageTransition";

export default function MainLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <main
      id="main-content"
      className="flex-1 focus:outline-none"
      tabIndex={-1}
    >
      <PageTransition>{children}</PageTransition>
    </main>
  );
}