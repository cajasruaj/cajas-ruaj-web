"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "light" | "dark" | "gold";
  animate?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  variant = "light",
  animate = false,
}: GlassCardProps) {
  const variantStyles = {
    light: "glass rounded-2xl shadow-glass",
    dark: "glass-dark rounded-2xl shadow-glass",
    gold: "glass-gold rounded-2xl",
  };

  const classes = `${variantStyles[variant]} ${className}`;

  if (animate) {
    return (
      <motion.div
        className={classes}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0, 0, 0.58, 1] as [number, number, number, number] }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={classes}>
      {children}
    </div>
  );
}
