import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="w-full"
      style={{ background: "#ffffff" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col items-center text-center gap-5">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden">
              <Image
                src="/logo-ruaj.webp"
                alt="RUAJ Logo"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
          </Link>

          <span
            className="text-xl font-bold tracking-widest"
            style={{
              fontFamily: "var(--font-noto-serif), Noto Serif, serif",
              color: "#1a2340",
              letterSpacing: "0.2em",
            }}
          >
            RUAJ
          </span>

          <p
            className="max-w-sm text-sm leading-relaxed"
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              color: "#636363",
            }}
          >
            Gesto para momentos que importan. Creamos el amor que se respira a través de cada detalle.
          </p>

          <p
            className="text-xs mt-2"
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              color: "#696969",
            }}
          >
            © {new Date().getFullYear()} RUAJ. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
