"use client";
import React from "react";
import { motion } from "motion/react";
import { ScrollProgress } from "@/components/scroll/scroll-progress";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  /** Larger values settle a little later in the scroll, to stagger siblings. */
  delay?: number;
  className?: string;
}

/** Dollies in from depth as it enters the screen, tied to the scroll position. */
export function ScrollReveal({ children, delay = 0, className }: ScrollRevealProps) {
  const settle = Math.max(0.5, 0.74 - delay * 0.4);
  return (
    <ScrollProgress className={cn("dolly", className)} offset={["start end", `start ${settle}`]}>
      {children}
    </ScrollProgress>
  );
}

export function StaggerContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        visible: {
          transition: { staggerChildren: 0.1 },
        },
        hidden: {},
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  yOffset = 24,
}: {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
