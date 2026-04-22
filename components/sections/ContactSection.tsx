"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SITE_CONFIG } from "@/lib/config";

interface FormData {
  name: string;
  email: string;
  phone: string;
  type: string;
  message: string;
}


const typesBox = [
  "Caja Premium (experiencias)",
  "Caja Estándar (objetos)",
  "Caja Básica (chocolates)",
];

function WhatsAppIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
        fill="#735C00"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
        fill="#735C00"
      />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
        fill="#735C00"
      />
    </svg>
  );
}

function GiftBoxIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.75a2.75 2.75 0 0 0-2.65 2.25H5.5a2.5 2.5 0 0 0-2.45 2.01L2.63 8.08A1 1 0 0 0 3.6 9.25h16.8a1 1 0 0 0 .97-1.17L21.45 6.01A2.5 2.5 0 0 0 18.5 4h-3.85A2.75 2.75 0 0 0 12 1.75ZM8.34 7.5a4.25 4.25 0 0 1 7.32-4.24.75.75 0 0 1-.73 1.24 2.75 2.75 0 0 0-4.4 2.1c0 .13.02.26.05.4H8.34ZM12 8.25H5.25v13c0 .69.56 1.25 1.25 1.25h4.5v-6.25a.75.75 0 0 1 1.5 0v6.25h4.5c.69 0 1.25-.56 1.25-1.25v-13H12Z"
        fill="#735C00"
      />
    </svg>
  );
}

const contactItems = [
  {
    id: "contact-whatsapp",
    icon: <WhatsAppIcon />,
    label: "WhatsApp",
    value: "+54 9 2617791401",
    href: SITE_CONFIG.whatsappUrl,
  },
  {
    id: "contact-instagram",
    icon: <InstagramIcon />,
    label: "Instagram",
    value: "@cajasruaj",
    href: SITE_CONFIG.instagramUrl,
  },
  {
    id: "contact-email",
    icon: <EmailIcon />,
    label: "Email",
    value: SITE_CONFIG.contactEmail,
    href: SITE_CONFIG.contactEmailUrl,
  },
];

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      `¡Hola! Mi nombre es *${form.name}*.`,
      ``,
      `Email: ${form.email}`,
      form.phone ? `Teléfono: ${form.phone}` : "",
      form.type ? `Tipo de caja: *${form.type}*` : "",
      ``,
      form.message ? `Mensaje: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const encodedMessage = encodeURIComponent(lines);
    const waUrl = `${SITE_CONFIG.whatsappUrl}?text=${encodedMessage}`;

    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  const inputStyle = {
    background: "#f6f3f0",
    color: "#1a2340",
    fontFamily: "var(--font-manrope), Manrope, sans-serif",
    border: "none",
  };

  return (
    <SectionWrapper id="contacto" surface="low" paddingY="xl">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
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
              Contacto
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
            Armemos tu caja{" "}
            <em style={{ fontStyle: "italic" }}>juntos</em>
          </h2>

          <p
            className="text-base leading-relaxed mb-10"
            style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#4D4635" }}
          >
            Contanos qué estás buscando y nos comunicamos a la brevedad. También podés escribirnos directamente por WhatsApp o Instagram.
          </p>

          <div className="space-y-4">
            {contactItems.map((item) => (
              <motion.a
                key={item.id}
                id={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 card-lift group"
                style={{ background: "#ffffff" }}
                whileHover={{ x: 4 }}
              >
                <span className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
                  style={{ background: "rgba(115, 92, 0, 0.06)" }}>
                  {item.icon}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#735C00", letterSpacing: "0.1em" }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-medium"
                    style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#4D4635" }}>
                    {item.value}
                  </p>
                </div>
                <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#735C00" }}>→</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className={submitted ? "flex items-center justify-center self-stretch" : ""}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-lift p-10 text-center w-full max-w-md"
              style={{ background: "#ffffff" }}
            >
              <span
                className="w-14 h-14 flex items-center justify-center rounded-xl mx-auto mb-5"
                style={{ background: "rgba(115, 92, 0, 0.06)" }}
              >
                <GiftBoxIcon size={32} />
              </span>
              <h3 className="text-2xl font-semibold mb-3"
                style={{ fontFamily: "var(--font-noto-serif), Noto Serif, serif", color: "#735C00" }}>
                ¡Mensaje enviado por WhatsApp!
              </h3>
              <p className="text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#4D4635" }}>
                Se abrió WhatsApp con tu consulta. Si no se abrió, podés escribirnos directamente al{" "}
                <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer"
                  className="underline font-semibold" style={{ color: "#735C00" }}>
                  +54 9 261 367-1157
                </a>.
              </p>
              <button
                className="mt-6 text-sm font-semibold underline cursor-pointer"
                style={{ color: "#735C00" }}
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", phone: "", type: "", message: "" });
                }}
              >
                Enviar otra consulta
              </button>
            </motion.div>
          ) : (
            <form id="contact-form" onSubmit={handleSubmit}
              className="card-lift p-8 lg:p-10 space-y-6" style={{ background: "#ffffff" }}>
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#735C00", letterSpacing: "0.1em" }}>
                  Nombre
                </label>
                <input id="contact-name" type="text" required value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="¿Cómo te llamás?"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-shadow"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.boxShadow = "0 0 0 2px rgba(115,92,0,0.2)")}
                  onBlur={(e) => (e.target.style.boxShadow = "none")}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#735C00", letterSpacing: "0.1em" }}>
                    Email
                  </label>
                  <input id="contact-email" type="email" required value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Ingrese su email"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.boxShadow = "0 0 0 2px rgba(115,92,0,0.2)")}
                    onBlur={(e) => (e.target.style.boxShadow = "none")}
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#735C00", letterSpacing: "0.1em" }}>
                    Teléfono
                  </label>
                  <input id="contact-phone" type="tel" value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Ingrese su teléfono"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.boxShadow = "0 0 0 2px rgba(115,92,0,0.2)")}
                    onBlur={(e) => (e.target.style.boxShadow = "none")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-type" className="block text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#735C00", letterSpacing: "0.1em" }}>
                  ¿Qué tipo de caja buscás?
                </label>
                <select id="contact-type" value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none appearance-none"
                  style={{ ...inputStyle, color: form.type ? "#1a2340" : "#9ca3af" }}>
                  <option value="" disabled>Seleccioná una opción</option>
                  {typesBox.map((t) => (
                    <option key={t} value={t} style={{ color: "#1a2340" }}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", color: "#735C00", letterSpacing: "0.1em" }}>
                  Contanos más
                </label>
                <textarea id="contact-message" rows={4} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Ocasión, cantidad, presupuesto, ideas..."
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.boxShadow = "0 0 0 2px rgba(115,92,0,0.2)")}
                  onBlur={(e) => (e.target.style.boxShadow = "none")}
                />
              </div>

              <motion.button id="contact-submit" type="submit"
                className="btn-primary w-full justify-center text-sm lg:text-md cursor-pointer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                Enviar consulta por WhatsApp
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
