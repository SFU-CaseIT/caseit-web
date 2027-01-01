"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import ScrubFadeIn from "@/components/ui/ScrubFadeIn";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** Scroll-linked reveal: the fade is scrubbed by scroll position. */
  inView?: boolean;
};

export default function FadeIn({ children, className = "", inView = false }: FadeInProps) {
  if (inView) return <ScrubFadeIn className={className}>{children}</ScrubFadeIn>;

  const target = { opacity: 1, y: 0 };

  return (
    <motion.div
      animate={target}
      className={className}
      initial={{ opacity: 0, y: -20 }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.4, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
