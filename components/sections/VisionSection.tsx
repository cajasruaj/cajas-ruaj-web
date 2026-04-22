"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import GlassCard from "@/components/ui/GlassCard";

export default function VisionSection() {
  return (
    <section
      id="vision"
      className="relative w-full overflow-hidden"
      style={{ background: "#1a2340" }}
    >
      <div className="relative" style={{ minHeight: "520px" }}>
        <Image
          src="/images/vision-fondo.webp"
          alt="RUAJ — Caja de regalo con lazo dorado, visión de celebrar momentos especiales"
          fill
          className="object-cover opacity-40"
          sizes="100vw"
          priority
          quality={60}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(26,35,64,0.88) 0%, rgba(26,35,64,0.5) 60%, rgba(26,35,64,0.75) 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center py-24">
          <div className="lg:max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold" />
                <span
                  className="text-xs font-bold uppercase tracking-[0.2em]"
                  style={{ color: "#e9c349", fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
                >
                  Nuestra Visión
                </span>
              </div>

              <GlassCard variant="dark" className="p-8 lg:p-10">
                <h2
                  className="mb-5"
                  style={{
                    fontFamily: "var(--font-noto-serif), Noto Serif, serif",
                    fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                    lineHeight: 1.2,
                    letterSpacing: "-0.01em",
                    color: "#ffffff",
                  }}
                >
                  Ser la marca de regalos{" "}
                  <em
                    style={{
                      fontStyle: "italic",
                      background: "linear-gradient(135deg, #e9c349, #fff8e1)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    que eligen todos
                  </em>
                </h2>
                <p
                  className="text-base leading-relaxed"
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                    color: "rgba(255,255,255,0.75)",
                  }}
                >
                  Nuestra visión es ser la referencia en cajas de regalo personalizadas en Argentina. Queremos que cada vez que alguien piense en hacer un regalo especial, piense en RUAJ. Con tres líneas —Premium, Estándar y Básica— buscamos que todos puedan regalar con calidad, sin importar el presupuesto.
                </p>

                <div className="mt-6 pt-6" style={{ borderTop: "1px solid rgba(233,195,73,0.2)" }}>
                  <p
                    className="text-sm italic"
                    style={{
                      fontFamily: "var(--font-noto-serif), Noto Serif, serif",
                      color: "rgba(233,195,73,0.8)",
                    }}
                  >
                    &ldquo;Un regalo bien pensado es el mejor idioma del amor.&rdquo;
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>

        {[
          { top: "15%", right: "15%", size: "3rem", opacity: 0.1 },
          { top: "70%", right: "30%", size: "1.5rem", opacity: 0.08 },
          { top: "40%", right: "8%", size: "2rem", opacity: 0.12 },
        ].map((star, i) => (
          <motion.div
            key={i}
            className="absolute pointer-events-none select-none"
            style={{
              top: star.top,
              right: star.right,
              fontSize: star.size,
              opacity: star.opacity,
              color: "#e9c349",
            }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
          >
            ✦
          </motion.div>
        ))}
      </div>
    </section>
  );
}
