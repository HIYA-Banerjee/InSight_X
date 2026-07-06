"use client";

import { motion } from "framer-motion";

interface TechBadgeProps {
  name: string;
}

export function TechBadge({ name }: TechBadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className="rounded-full border border-border/80 bg-secondary/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-brand-500/40 hover:text-foreground"
    >
      {name}
    </motion.span>
  );
}
