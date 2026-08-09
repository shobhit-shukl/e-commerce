"use client";

import { motion, useReducedMotion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: "div" | "li" | "figure" | "blockquote" | "p" | "span" | "dl";
};

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.8,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = as as React.ElementType;

  return (
    <Tag
      className={className}
      style={{ position: reduce ? undefined : "relative" }}
    >
      <motion.div
        initial={{ opacity: 0, ...(reduce ? {} : { y }) }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-64px" }}
        transition={{ duration, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </Tag>
  );
}