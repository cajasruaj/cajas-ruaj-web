"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function PhilosophySection() {
  return (
    <SectionWrapper id="nosotros" surface="low" paddingY="xl">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="divider-gold" />
            <span
              className="text-xs font-bold uppercase tracking-[0.15em]"
              style={{ color: "#735C00", fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
            >
              Nuestra Misión
            </span>
          </div>

          <h2
            className="mb-6"
            style={{
              fontFamily: "var(--font-noto-serif), Noto Serif, serif",
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#735C00",
            }}
          >
            Crear momentos{" "}
            <br />
            <em style={{ fontStyle: "italic" }}>extraordinarios</em>
          </h2>

          <div
            className="space-y-5 text-base leading-relaxed"
            style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#4D4635" }}
          >
            <p>
              En RUAJ creemos que un regalo bien pensado habla más que mil palabras. Nuestra misión es transformar cada ocasión especial en un momento inolvidable a través de cajas de regalo diseñadas con intención, calidad y amor.
            </p>
            <p>
              No vendemos simples cajas — creamos experiencias que conectan personas. Desde la selección del contenido hasta el último detalle del packaging, todo tiene un propósito: hacer sentir especial a quien lo recibe.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              {
                label: "Autenticidad",
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#735c00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                ),
              },
              {
                label: "Artesanía",
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#735c00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                ),
              },
              {
                label: "Intención",
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#735c00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ),
              },
            ].map((val) => (
              <div key={val.label} className="flex flex-col items-center text-center card-lift p-3 md:p-5" style={{ background: "#ffffff" }}>
                <div
                  className="w-9 h-9 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-2 md:mb-3"
                  style={{
                    background: "rgba(115, 92, 0, 0.06)",
                    border: "1.5px solid rgba(115, 92, 0, 0.12)",
                  }}
                >
                  {val.icon}
                </div>
                <div
                  className="text-[0.6rem] md:text-xs font-bold uppercase tracking-widest"
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                    color: "#735C00",
                    letterSpacing: "0.1em",
                  }}
                >
                  {val.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{
              aspectRatio: "3/4",
              boxShadow: "0 20px 60px rgba(115, 92, 0, 0.15), 0 8px 24px rgba(0,0,0,0.1)",
            }}
          >
            <Image
              src="/images/mision-nosotros.webp"
              alt="RUAJ — Detalle de empaque y regalo con mimo, alineado a nuestra misión"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={70}
            />
          </div>

        </motion.div>
      </div>
    </SectionWrapper>
  );
}
