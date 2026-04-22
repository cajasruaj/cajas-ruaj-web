"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const faqs = [
  {
    id: "faq-1",
    question: "¿Tiempo de preparación de la caja?",
    answer:
      "Entre 10 a 15 días hábiles desde el momento de hacer la solicitud.",
  },
  {
    id: "faq-2",
    question: "¿Se pueden personalizar las cajas?",
    answer:
      "Sí, se recolectan los datos necesarios para la particularidad y se pide información al solicitante.",
  },
  {
    id: "faq-3",
    question: "¿Se pueden devolver las cajas?",
    answer:
      "Sí. Tenés hasta 24 horas desde la recepción del pedido para notificar la devolución enviando un correo a la empresa. Los productos deben encontrarse en perfectas condiciones para ser aceptados.",
  },
  {
    id: "faq-4",
    question: "¿Se pueden pedir cajas especiales para diferentes eventos y edades?",
    answer:
      "Sí, se debe comunicar al número que aparece en pantalla y un vendedor de manera personal y telefónica lo atiende.",
  },
  {
    id: "faq-5",
    question: "¿Las cajas son enviadas a los domicilios?",
    answer:
      "Sí, las cajas pueden ser llevadas al domicilio o se pueden retirar por el depósito de la empresa con el DNI de quien hizo el pedido.",
  },
];

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const panelId = `${faq.id}-panel`;

  const toggle = useCallback(() => {
    if (!isOpen && contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
    onToggle();
  }, [isOpen, onToggle]);

  return (
    <div className="card-lift overflow-hidden" style={{ background: "#ffffff" }}>
      <button
        id={faq.id}
        onClick={toggle}
        className="w-full text-left px-5 py-4 md:px-6 md:py-5 flex items-center justify-between gap-4 cursor-pointer"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span
          className="text-sm md:text-base font-semibold leading-snug"
          style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#1a2340" }}
        >
          {faq.question}
        </span>
        <span
          aria-hidden="true"
          className="flex-shrink-0 w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center text-xs md:text-sm font-bold"
          style={{
            background: isOpen ? "#735C00" : "rgba(115, 92, 0, 0.08)",
            color: isOpen ? "#ffffff" : "#735C00",
            transition: "background 0.25s ease, color 0.25s ease, transform 0.25s ease",
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={faq.id}
        style={{
          height: isOpen ? `${height}px` : "0px",
          overflow: "hidden",
          transition: "height 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div ref={contentRef} className="px-5 pb-4 md:px-6 md:pb-5">
          <div className="pt-3" style={{ borderTop: "1px solid rgba(115, 92, 0, 0.1)" }}>
            <p
              className="text-xs md:text-sm leading-relaxed"
              style={{
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                color: "#4D4635",
                paddingTop: "0.75rem",
              }}
            >
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <SectionWrapper id="faq" surface="default" paddingY="xl">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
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
              Preguntas Frecuentes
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
              fontSize: "clamp(2rem, 3vw, 2.75rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#735C00",
            }}
          >
            Todo lo que{" "}
            <em style={{ fontStyle: "italic" }}>querés saber</em>
          </motion.h2>
        </div>

        <div className="space-y-3 md:space-y-4" role="list">
          {faqs.map((faq) => (
            <div key={faq.id} role="listitem">
              <FAQItem
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
              />
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p
            className="text-sm mb-4"
            style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#4D4635" }}
          >
            ¿Tenés otra pregunta?
          </p>
          <a href="#contacto" className="btn-primary inline-flex items-center gap-2 text-sm" id="faq-contact-cta">
            Escribinos directamente
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
