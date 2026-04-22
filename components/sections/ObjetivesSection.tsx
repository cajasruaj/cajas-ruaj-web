"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const objectives = [
  {
    title: "Hacer accesible el regalo especial",
    description:
      "Con tres líneas —Premium, Estándar y Básica— nos proponemos que cualquier persona pueda encontrar la caja perfecta, sin importar el presupuesto. Regalar con calidad no debería ser un lujo.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#735c00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "Personalización sin límites",
    description:
      "Cada pedido es único. Trabajamos con cada cliente para diseñar una caja que refleje su intención y la personalidad de quien la recibe. Sin moldes fijos, sin cajas genéricas.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#735c00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
  },
  {
    title: "Experiencias que se recuerdan",
    description:
      "No es solo un regalo, es un momento. Desde un voucher para un desayuno gourmet hasta entradas para un recital, nuestras cajas premium crean recuerdos que duran mucho más que cualquier objeto.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#735c00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
];

export default function ObjectivesSection() {
  return (
    <SectionWrapper id="objectives" surface="default" paddingY="xl">
      <div className="text-center mb-16 lg:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-5"
        >
          <span className="divider-gold" />
          <span
            className="text-xs font-bold uppercase tracking-[0.15em]"
            style={{ color: "#735C00", fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
          >
            Nuestros Objetivos
          </span>
          <span className="divider-gold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: "var(--font-noto-serif), Noto Serif, serif",
            fontSize: "clamp(2rem, 3.5vw, 3rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            color: "#735C00",
          }}
        >
          Lo que nos mueve{" "}
          <em style={{ fontStyle: "italic" }}>cada día</em>
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {objectives.map((obj, i) => (
          <motion.div
            key={obj.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="group card-lift p-8 flex flex-col items-center text-center"
            style={{ background: "#ffffff" }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
              style={{
                background: "rgba(115, 92, 0, 0.06)",
                border: "1.5px solid rgba(115, 92, 0, 0.12)",
              }}
            >
              {obj.icon}
            </div>

            <h3
              className="text-lg font-semibold mb-3"
              style={{ fontFamily: "var(--font-noto-serif), Noto Serif, serif", color: "#735C00" }}
            >
              {obj.title}
            </h3>

            <p
              className="text-sm leading-relaxed"
              style={{
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                color: "#4D4635",
              }}
            >
              {obj.description}
            </p>

            <div
              className="mt-6 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded"
              style={{ background: "linear-gradient(90deg, #735c00, #c9a227)" }}
            />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
