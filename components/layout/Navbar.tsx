"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#nosotros", label: "NOSOTROS" },
  { href: "#categorias", label: "CATEGORIAS" },
  { href: "#contacto", label: "CONTACTO" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const logoOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      id="navbar"
      className="fixed top-0 left-0 right-0 z-50"
    >
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: mobileOpen ? 1 : bgOpacity,
          background: "rgba(26, 35, 64, 0.92)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      />

      <nav className="relative max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <motion.div 
          style={{ opacity: mobileOpen ? 1 : scrolled ? 1 : 0 }} 
          className={mobileOpen || scrolled ? "" : "lg:pointer-events-none"}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <div id="nav-logo" className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative w-9 h-9 rounded-full overflow-hidden">
              <Image
                src="/logo-ruaj.webp"
                alt="RUAJ Logo"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
            <span
              className="text-lg font-semibold tracking-widest text-white"
              style={{
                fontFamily: "var(--font-noto-serif), Noto Serif, serif",
                letterSpacing: "0.15em",
              }}
            >
              RUAJ
            </span>
          </div>
        </motion.div>

        <ul className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-semibold text-white/90 hover:text-white transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  letterSpacing: "0.1em",
                  fontSize: "0.8rem",
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          id="nav-mobile-toggle"
          className="lg:hidden p-2 rounded-xl"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          aria-controls="nav-mobile-menu"
        >
          <div className="w-5 space-y-1.5">
            <motion.span
              className="block h-0.5 rounded bg-white"
              animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-0.5 rounded bg-white"
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-0.5 rounded bg-white"
              animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </button>
      </nav>

      <motion.div
        id="nav-mobile-menu"
        className="lg:hidden absolute top-full left-0 right-0"
        initial={{ opacity: 0, height: 0 }}
        animate={mobileOpen ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          overflow: "hidden",
          background: "rgba(26, 35, 64, 0.95)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <div className="px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-base font-semibold text-white/90 hover:text-white transition-colors py-2"
              style={{
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                letterSpacing: "0.08em",
              }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.header>
  );
}
