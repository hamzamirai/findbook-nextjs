"use client";

import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

// Loads framer-motion's animation features in a separate chunk after hydration,
// keeping the ~80 KB feature bundle off the critical path.
const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
