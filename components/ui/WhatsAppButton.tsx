"use client";

import { motion } from "framer-motion";
import { useState, useRef, useLayoutEffect } from "react";
import { SITE_CONFIG } from "@/lib/config";
const ICON = 52;
const PAD_RIGHT = 18;

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [labelWidth, setLabelWidth] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const el = measureRef.current;
      if (el) setLabelWidth(Math.ceil(el.getBoundingClientRect().width));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const expandedWidth = ICON + (labelWidth || 96) + PAD_RIGHT;

  return (
    <motion.a
      id="whatsapp-float"
      href={SITE_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-3 right-3 md:bottom-6 md:right-6 z-50 block cursor-pointer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="relative flex items-center overflow-hidden rounded-full origin-bottom-right scale-[0.82] md:scale-100"
        style={{
          height: ICON,
          background: "#25D366",
          boxShadow: hovered
            ? "0 6px 28px rgba(37, 211, 102, 0.45)"
            : "0 4px 18px rgba(37, 211, 102, 0.35)",
        }}
        initial={false}
        animate={{ width: hovered ? expandedWidth : ICON }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <span className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center">
          <motion.span
            className="pointer-events-none absolute inset-[3px] rounded-full border-2 border-[rgba(255,255,255,0.35)]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.45, 0, 0.45],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
          <svg
            width={26}
            height={26}
            viewBox="0 0 24 24"
            fill="white"
            xmlns="http://www.w3.org/2000/svg"
            className="relative z-[1]"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </span>

        <motion.span
          className="select-none whitespace-nowrap pr-[18px] text-sm font-semibold text-white"
          style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
          initial={false}
          animate={{
            opacity: hovered ? 1 : 0,
            x: hovered ? 0 : 10,
          }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        >
          Contáctanos
        </motion.span>
      </motion.div>

      <span
        ref={measureRef}
        aria-hidden
        className="pointer-events-none fixed -left-[9999px] top-0 whitespace-nowrap text-sm font-semibold"
        style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
      >
        Contáctanos
      </span>
    </motion.a>
  );
}
