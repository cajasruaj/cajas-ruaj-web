"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";

const GOLD = "#735C00";
const TEXT = "#4D4635";
const SERIF = "var(--font-noto-serif), Noto Serif, serif";
const SANS = "var(--font-manrope), Manrope, sans-serif";

const values = [
  {
    label: "Autenticidad",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    label: "Artesanía",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    label: "Intención",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

const slides = [
  {
    src: "/images/calendario-24-abierto.webp",
    alt: "Caja calendario RUAJ bordó con casilleros abiertos que muestran bombones, una pulsera, un colgante y un llavero",
  },
  {
    src: "/images/calendario-24-cerrado.webp",
    alt: "Caja calendario RUAJ bordó cerrada, con sus 24 casilleros numerados",
  },
  {
    src: "/images/calendario-24-negro.webp",
    alt: "Caja calendario RUAJ negra abierta, con bombones y accesorios en cada casillero",
  },
];

const contents = [
  "Bombones artesanales",
  "Pulseras y colgantes",
  "Llaveros y pequeños detalles",
  "Pensado para todas las edades",
];

const AUTOPLAY_MS = 5500;

function CalendarCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const go = useCallback((next: number, dir: number) => {
    setDirection(dir);
    setIndex((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = setTimeout(() => go(index + 1, 1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, reduceMotion, go]);

  const slide = slides[index];

  return (
    <MotionConfig reducedMotion="user">
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotos de la caja calendario RUAJ"
    >
      <div
        className="relative overflow-hidden rounded-3xl"
        style={{
          aspectRatio: "4/3",
          background: "#EFE6D6",
          boxShadow: "0 30px 80px rgba(115, 92, 0, 0.18), 0 10px 30px rgba(0,0,0,0.10)",
        }}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={slide.src}
            custom={direction}
            className="absolute inset-0"
            initial={{ opacity: 0, x: direction * 60, scale: 1.03 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(index + 1, 1);
              else if (info.offset.x > 60) go(index - 1, -1);
            }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover select-none pointer-events-none"
              sizes="(max-width: 1024px) 100vw, 55vw"
              quality={80}
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Controles: flecha · progreso · flecha */}
      <div className="mt-6 mx-auto max-w-[15rem] sm:max-w-none flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => go(index - 1, -1)}
          aria-label="Foto anterior"
          className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ background: "#ffffff", border: "1px solid rgba(115, 92, 0, 0.25)", outlineColor: GOLD }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="flex-1 flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => go(i, i > index ? 1 : -1)}
              aria-label={`Ver foto ${i + 1} de ${slides.length}`}
              aria-current={i === index}
              className="flex-1 py-3 focus-visible:outline focus-visible:outline-2"
              style={{ outlineColor: GOLD }}
            >
              <span className="block h-[3px] rounded-full overflow-hidden" style={{ background: "rgba(115, 92, 0, 0.15)" }}>
                {i === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className="block h-full"
                    style={{ background: GOLD }}
                    initial={{ width: paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                  />
                )}
                {i < index && <span className="block h-full w-full" style={{ background: GOLD }} />}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(index + 1, 1)}
          aria-label="Foto siguiente"
          className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ background: "#ffffff", border: "1px solid rgba(115, 92, 0, 0.25)", outlineColor: GOLD }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
    </MotionConfig>
  );
}

export default function PhilosophySection() {
  return (
    <SectionWrapper id="nosotros" surface="low" paddingY="xl">
      {/* Misión — centrada */}
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="divider-gold" />
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: GOLD, fontFamily: SANS }}>
            Nuestra Misión
          </span>
          <span className="divider-gold" />
        </div>

        <h2
          className="mb-8"
          style={{
            fontFamily: SERIF,
            fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: GOLD,
          }}
        >
          Crear momentos <em style={{ fontStyle: "italic" }}>extraordinarios</em>
        </h2>

        <div className="space-y-5 text-base md:text-lg leading-relaxed" style={{ fontFamily: SANS, color: TEXT }}>
          <p>
            En RUAJ creemos que un regalo bien pensado habla más que mil palabras. Nuestra misión es transformar cada ocasión especial en un momento inolvidable a través de cajas de regalo diseñadas con intención, calidad y amor.
          </p>
          <p>
            No vendemos simples cajas — creamos experiencias que conectan personas. Desde la selección del contenido hasta el último detalle del packaging, todo tiene un propósito: hacer sentir especial a quien lo recibe.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-4 md:gap-6 max-w-2xl mx-auto">
          {values.map((val) => (
            <div key={val.label} className="flex flex-col items-center text-center card-lift p-3 md:p-6" style={{ background: "#ffffff" }}>
              <div
                className="w-9 h-9 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-2 md:mb-3"
                style={{ background: "rgba(115, 92, 0, 0.06)", border: "1.5px solid rgba(115, 92, 0, 0.12)" }}
              >
                {val.icon}
              </div>
              <div
                className="text-[0.6rem] md:text-xs font-bold uppercase tracking-widest"
                style={{ fontFamily: SANS, color: GOLD, letterSpacing: "0.1em" }}
              >
                {val.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Calendario RUAJ — encabezado con el mismo estilo que el resto de las secciones */}
      <motion.div
        className="mt-24 md:mt-32 max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="divider-gold" />
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: GOLD, fontFamily: SANS }}>
            Calendario RUAJ
          </span>
          <span className="divider-gold" />
        </div>

        <h3
          style={{
            fontFamily: SERIF,
            fontSize: "clamp(2rem, 3.5vw, 3rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            color: GOLD,
          }}
        >
          24 regalos <em style={{ fontStyle: "italic" }}>en uno</em>
        </h3>

        <p
          className="mt-4"
          style={{
            fontFamily: SERIF,
            fontSize: "clamp(1.15rem, 1.6vw, 1.35rem)",
            lineHeight: 1.5,
            color: "#3A3428",
          }}
        >
          Un regalo que no dura un solo día, <em style={{ color: GOLD, whiteSpace: "nowrap" }}>sino 24.</em>
        </p>
      </motion.div>

      <div className="mt-12 md:mt-16 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <CalendarCarousel />
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <p className="text-base md:text-lg leading-relaxed" style={{ fontFamily: SANS, color: TEXT }}>
            Una caja con 24 casilleros numerados. Cada día se abre uno y aparece una sorpresa nueva, así la emoción
            dura casi un mes y la espera se vuelve parte del regalo.
          </p>

          <ul className="mt-7 space-y-3">
            {contents.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                className="flex items-center gap-3 text-base"
                style={{ fontFamily: SANS, color: TEXT }}
              >
                <span aria-hidden style={{ color: "#C9A227", fontSize: "1rem" }}>✦</span>
                {item}
              </motion.li>
            ))}
          </ul>

          <div className="mt-9 flex justify-center lg:justify-start">
            <Button href="#contacto" size="lg" id="calendario-cta">
              Quiero mi calendario ✦
            </Button>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
