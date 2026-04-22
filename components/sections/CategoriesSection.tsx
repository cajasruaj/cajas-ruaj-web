"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";

const categories = [
  {
    id: "premium",
    name: "Premium",
    tagline: "Experiencias que se viven",
    description:
      "Nuestra caja más exclusiva. Incluye vouchers con experiencias únicas: desayunos gourmet, entradas para teatro, sesiones de masaje, entradas para recitales y más. Cada caja es una invitacióna momentos inolvidables.",
    items: ["Vouchers de experiencias", "Desayunos gourmet", "Entradas teatro & recitales", "Sesiones de masaje", "Tarjetas personalizadas", "Packaging premium"],
    image: "/images/box-premium.webp",
    badge: "✦ Premium",
  },
  {
    id: "estandar",
    name: "Estándar",
    tagline: "Objetos con dedicación",
    description:
      "Una caja pensada para sorprender con objetos cuidadosamente seleccionados. Cada pieza es elegida con criterio y cariño para que el regalo tenga un significado especial.",
    items: ["Objetos seleccionados", "Accesorios únicos", "Tarjetas personalizadas", "Packaging premium"],
    image: "/images/box-estandar.webp",
    badge: "◈ Estándar",
  },
  {
    id: "basica",
    name: "Básica",
    tagline: "Dulzura pura",
    description:
      "El regalo perfecto para los amantes del chocolate. Una caja cuidadosamente armada con una selección de chocolates premium para endulzar cualquier momento.",
    items: ["Selección de chocolates", "Variedad de sabores", "Tarjetas personalizadas", "Packaging de calidad"],
    image: "/images/box-basica.webp",
    badge: "✿ Básica",
  },
];

export default function CategoriesSection() {
  return (
    <SectionWrapper id="categorias" surface="low" paddingY="xl">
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
            Categorías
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
          Tres líneas,{" "}
          <em style={{ fontStyle: "italic" }}>una misma esencia</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 max-w-2xl mx-auto text-base"
          style={{
            fontFamily: "var(--font-manrope), Manrope, sans-serif",
            color: "#4D4635",
          }}
        >
          Cada caja RUAJ se divide en tres categorías pensadas para diferentes momentos y presupuestos. Todas con la misma calidad y dedicación.
        </motion.p>
      </div>

      <div className="space-y-16 lg:space-y-24">
        {categories.map((cat, i) => {
          const isReversed = i % 2 !== 0;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
              style={{ direction: isReversed ? "rtl" : "ltr" }}
            >
              <div className="relative" style={{ direction: "ltr" }}>
                <div
                  className="relative rounded-3xl overflow-hidden group"
                  style={{
                    aspectRatio: "4/5",
                    boxShadow: "0 25px 60px rgba(115, 92, 0, 0.18), 0 10px 30px rgba(0,0,0,0.12)",
                  }}
                >
                  <Image
                    src={cat.image}
                    alt={`RUAJ — ${cat.name}: ${cat.tagline}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(26,35,64,0.45) 0%, transparent 50%)",
                    }}
                  />
                  <div
                    className="absolute top-5 left-5 px-4 py-2 text-xs font-bold"
                    style={{
                      fontFamily: "var(--font-manrope), Manrope, sans-serif",
                      color: "#ffffff",
                      background: "rgba(26, 35, 64, 0.65)",
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                      letterSpacing: "0.08em",
                      borderRadius: "1rem",
                    }}
                  >
                    {cat.badge}
                  </div>
                </div>
              </div>

              <div style={{ direction: "ltr" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="divider-gold" />
                  <span
                    className="text-xs font-bold uppercase tracking-[0.15em]"
                    style={{
                      fontFamily: "var(--font-manrope), Manrope, sans-serif",
                      color: "#735C00",
                    }}
                  >
                    {cat.name}
                  </span>
                </div>

                <h3
                  className="mb-4"
                  style={{
                    fontFamily: "var(--font-noto-serif), Noto Serif, serif",
                    fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)",
                    lineHeight: 1.2,
                    color: "#735C00",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {cat.tagline}
                </h3>

                <p
                  className="text-base leading-relaxed mb-8"
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                    color: "#4D4635",
                  }}
                >
                  {cat.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {cat.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm"
                      style={{
                        fontFamily: "var(--font-manrope), Manrope, sans-serif",
                        color: "#4D4635",
                      }}
                    >
                      <span style={{ color: "#c9a227", fontSize: "0.5rem" }}>●</span>
                      {item}
                    </div>
                  ))}
                </div>

                <Button
                  href="#contacto"
                  size="md"
                  id={`cat-cta-${cat.id}`}
                >
                  Consultar {cat.name} →
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
