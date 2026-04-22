"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  surface?: "default" | "low";
  paddingY?: "sm" | "md" | "lg" | "xl";
}

const paddingMap = {
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-20 md:py-32",
  xl: "py-28 md:py-40",
};

export default function SectionWrapper({
  children,
  id,
  className = "",
  surface = "default",
  paddingY = "lg",
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={`w-full ${paddingMap[paddingY]} ${
        surface === "low" ? "section-surface-low" : "section-surface"
      } ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">{children}</div>
    </motion.section>
  );
}
