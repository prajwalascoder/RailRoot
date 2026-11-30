"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.12 });
  const reduced = useReducedMotion();
  return <motion.div ref={ref} className={className} initial={false} animate={visible && !reduced ? { y: [7, 0] } : { y: 0 }} transition={{ duration: 0.36, ease: "easeOut" }}>{children}</motion.div>;
}
