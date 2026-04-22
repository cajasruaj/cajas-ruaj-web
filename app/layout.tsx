import type { Metadata, Viewport } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const SITE_URL = "https://cajasruaj.com.ar";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "RUAJ — Cajas de Regalo Premium y Personalizadas | Mendoza, Argentina",
  description:
    "Descubrí RUAJ: cajas de regalo premium y personalizadas en Mendoza. Vouchers de experiencias, desayunos gourmet, chocolates artesanales y regalos grupales únicos. Pedidos con envío a domicilio.",
  keywords: [
    "cajas de regalo",
    "cajas de regalo personalizadas",
    "cajas de regalo premium",
    "regalos Mendoza",
    "gift box Argentina",
    "calendario de adviento",
    "cajas grupales",
    "regalo artesanal",
    "voucher experiencias",
    "RUAJ",
    "cajas RUAJ",
    "chocolates premium",
  ],
  authors: [{ name: "RUAJ", url: SITE_URL }],
  creator: "RUAJ",
  publisher: "RUAJ",
  category: "shopping",
  openGraph: {
    title: "RUAJ — Cajas de Regalo Premium y Personalizadas",
    description:
      "Cajas de regalo artesanales y personalizadas en Mendoza. Vouchers de experiencias, objetos únicos y chocolates premium. Regalos que dejan huella.",
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "RUAJ",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RUAJ — Cajas de Regalo Premium y Personalizadas en Mendoza",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RUAJ — Cajas de Regalo Premium y Personalizadas",
    description:
      "Cajas de regalo artesanales y personalizadas en Mendoza. Regalos que dejan huella.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#735C00",
};

const schemaLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "RUAJ",
  description:
    "Cajas de regalo artesanales y personalizadas. Calendarios de adviento, cajas grupales y colecciones únicas en Mendoza, Argentina.",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/icon-512.png`,
  priceRange: "$$",
  telephone: "+54 9 261 779-1401",
  email: "cajas.ruaj@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mendoza",
    addressRegion: "Mendoza",
    addressCountry: "AR",
  },
  areaServed: {
    "@type": "Country",
    name: "Argentina",
  },
  sameAs: [
    "https://instagram.com/cajasruaj",
    `https://wa.me/5492617791401`,
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Cajas de Regalo RUAJ",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Caja Premium",
          description:
            "Caja de regalo premium con vouchers de experiencias: desayunos gourmet, entradas para teatro, sesiones de masaje y más.",
          category: "Cajas de Regalo",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Caja Estándar",
          description:
            "Caja de regalo estándar con objetos cuidadosamente seleccionados y packaging premium.",
          category: "Cajas de Regalo",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Caja Básica",
          description:
            "Caja de regalo con selección de chocolates premium para endulzar cualquier momento.",
          category: "Cajas de Regalo",
        },
      },
    ],
  },
};

const schemaFAQPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Cuál es el tiempo de preparación de la caja?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Entre 10 a 15 días hábiles desde el momento de hacer la solicitud.",
      },
    },
    {
      "@type": "Question",
      name: "¿Se pueden personalizar las cajas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, se recolectan los datos necesarios para la particularidad y se pide información al solicitante.",
      },
    },
    {
      "@type": "Question",
      name: "¿Se pueden devolver las cajas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. Tenés hasta 24 horas desde la recepción del pedido para notificar la devolución enviando un correo a la empresa. Los productos deben encontrarse en perfectas condiciones para ser aceptados.",
      },
    },
    {
      "@type": "Question",
      name: "¿Se pueden pedir cajas especiales para diferentes eventos y edades?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, se debe comunicar al número que aparece en pantalla y un vendedor de manera personal y telefónica lo atiende.",
      },
    },
    {
      "@type": "Question",
      name: "¿Las cajas son enviadas a los domicilios?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, las cajas pueden ser llevadas al domicilio o se pueden retirar por el depósito de la empresa con el DNI de quien hizo el pedido.",
      },
    },
  ],
};

const schemaItemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Categorías de Cajas RUAJ",
  description: "Las tres líneas de cajas de regalo artesanales de RUAJ",
  numberOfItems: 3,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Caja Premium",
      description: "Experiencias que se viven: vouchers, gourmet, teatro y más.",
      url: `${SITE_URL}/#categorias`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Caja Estándar",
      description: "Objetos con dedicación: accesorios únicos cuidadosamente seleccionados.",
      url: `${SITE_URL}/#categorias`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Caja Básica",
      description: "Dulzura pura: selección de chocolates premium.",
      url: `${SITE_URL}/#categorias`,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${notoSerif.variable} ${manrope.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLocalBusiness) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQPage) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaItemList) }}
        />
      </head>
      <body
        className="font-sans antialiased"
        style={{ fontFamily: "var(--font-manrope), system-ui, sans-serif" }}
      >
        <a href="#main-content" className="skip-link">
          Ir al contenido principal
        </a>
        <div id="main-content">
          {children}
        </div>
      </body>
    </html>
  );
}
