"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";

const cards = [
  {
    id: "tarjeta-agradecimiento",
    title: "Tarjeta de Agradecimiento",
    description:
      "Expresá tu gratitud con palabras que llegan al corazón. Perfecta para acompañar cada regalo con un mensaje de gracias sincero.",
    image: "/images/tarjetas/tarjeta-agradecimiento.webp",
  },
  {
    id: "tarjeta-dedicatoria",
    title: "Tarjeta de Dedicatoria",
    description:
      "Dedicá unas palabras personales para quien recibe la caja. Un toque único que convierte el regalo en algo inolvidable.",
    image: "/images/tarjetas/tarjeta-dedicatoria.webp",
  },
  {
    id: "tarjeta-deseos",
    title: "Tarjeta de Deseos",
    description:
      "Plasmá tus mejores deseos para esa persona especial. Ideal para cumpleaños, celebraciones y momentos importantes.",
    image: "/images/tarjetas/tarjeta-deseos.webp",
  },
  {
    id: "tarjeta-sorpresa",
    title: "Tarjeta Sorpresa",
    description:
      "Una tarjeta pensada para generar emoción y expectativa. El complemento perfecto para revelar el contenido de la caja.",
    image: "/images/tarjetas/tarjeta-sorpresa.webp",
  },
];

export default function CardsSection() {
  return (
    <SectionWrapper id="tarjetas" surface="default" paddingY="md">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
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
              style={{
                color: "#735C00",
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
              }}
            >
              Tarjetas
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
            Tarjetas para cada{" "}
            <em style={{ fontStyle: "italic" }}>momento</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl mx-auto mt-5 text-base leading-relaxed"
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              color: "#4D4635",
            }}
          >
            Cada caja incluye tarjetas especialmente pensadas. También podés incluir tarjetas
            hechas a mano de algún pariente o amigo para darle un toque aún más
            personal.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              id={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-lift group"
              style={{ background: "#ffffff" }}
            >
              <div
                className="relative overflow-hidden"
                style={{
                  aspectRatio: "4/5",
                  borderRadius: "var(--radius-lg, 1rem) var(--radius-lg, 1rem) 0 0",
                }}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(115, 92, 0, 0.08) 0%, transparent 40%)",
                  }}
                />
              </div>

              <div className="p-5">
                <h3
                  className="text-base font-semibold mb-2"
                  style={{
                    fontFamily: "var(--font-noto-serif), Noto Serif, serif",
                    color: "#735C00",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                    color: "#4D4635",
                  }}
                >
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </SectionWrapper>
  );
}
