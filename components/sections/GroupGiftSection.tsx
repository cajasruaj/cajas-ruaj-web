"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";

const benefits = [
  "Cada persona aporta lo que quiere",
  "Caja armada con presupuesto combinado",
  "Un solo envío, máximo impacto",
  "Coordinación 100% por nosotros",
];

export default function GroupGiftSection() {
  return (
    <section
      id="regalo-grupal"
      className="relative w-full overflow-hidden py-24 lg:py-36"
      style={{
        background: "linear-gradient(135deg, #1a2340 0%, #2e3f6e 50%, #1a2340 100%)",
      }}
    >
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #e9c349 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #e9c349 0%, transparent 70%)", opacity: 0.08 }}
      />

      {[
        { top: "20%", left: "5%", size: "4px" },
        { top: "60%", left: "12%", size: "6px" },
        { top: "35%", right: "8%", size: "4px" },
        { top: "75%", right: "20%", size: "5px" },
      ].map((dot, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: dot.top,
            left: "left" in dot ? dot.left : "auto",
            right: "right" in dot ? dot.right : "auto",
            width: dot.size,
            height: dot.size,
            background: "#e9c349",
            opacity: 0.4,
          }}
          animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2 + i * 0.7, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-0.5 rounded"
                style={{ background: "linear-gradient(90deg, #e9c349, transparent)" }}
              />
              <span
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: "#e9c349", fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
              >
                Regalo Grupal
              </span>
            </div>

            <h2
              className="mb-6"
              style={{
                fontFamily: "var(--font-noto-serif), Noto Serif, serif",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              Regalen{" "}
              <em
                style={{
                  fontStyle: "italic",
                  background: "linear-gradient(135deg, #e9c349, #fff8e1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                juntos
              </em>
            </h2>

            <p
              className="text-base leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "rgba(255,255,255,0.7)" }}
            >
              ¿Varios amigos, compañeros o familiares queriendo regalar algo que realmente sorprenda? RUAJ coordina todo el proceso. Cada uno aporta el monto que quiera y nosotros armamos una caja increíble con el presupuesto combinado.
            </p>

            <ul className="space-y-3 mb-10">
              {benefits.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 text-sm"
                  style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "rgba(255,255,255,0.8)" }}
                >
                  <span style={{ color: "#e9c349", fontSize: "1rem" }}>✦</span>
                  {b}
                </motion.li>
              ))}
            </ul>

            <Button href="#contacto" size="lg" id="group-gift-cta">
              Armar regalo grupal ✦
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
              <Image
                src="/images/grupal-seccion.webp"
                alt="RUAJ — Cajas de regalo listas para compartir, regalo grupal"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={70}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(26,35,64,0.6) 0%, transparent 50%)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
