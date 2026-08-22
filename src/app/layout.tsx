import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { contact, location, professional, services, siteConfig } from "@/lib/site-config";

/*
 * Tipografia definida a partir da pesquisa da skill ui-ux-pro-max
 * (domínios `typography` e `google-fonts`): serifa orgânica de display +
 * sans humanista de altíssima legibilidade. Fraunces traz os eixos SOFT/WONK
 * que conversam com as curvas da logomarca; Manrope sustenta texto corrido.
 * Ambas cobrem latin-ext (acentuação do português).
 */
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fraunces",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: professional.name,
  authors: [{ name: professional.name }],
  creator: professional.name,
  keywords: [
    "fisioterapia domiciliar Salvador",
    "fisioterapeuta Salvador",
    "Pilates terapêutico Salvador",
    "Pilates Canela Salvador",
    "drenagem linfática Salvador",
    "fisioterapia traumato-ortopédica",
    professional.name,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: `${professional.name} | ${professional.specialty}`,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${professional.name}, fisioterapeuta e instrutora de Pilates em ${professional.cityState}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  /*
   * Sem bloco `icons`: `src/app/favicon.ico` e `src/app/apple-icon.png` são
   * convenções de arquivo do App Router, e o Next já gera as tags com
   * `sizes` e `type` corretos — nada para manter em sincronia à mão. Os dois
   * saem do ligado "EN" da logomarca (public/brand/), em creme sobre o verde
   * da marca, com o traço engrossado nos tamanhos pequenos.
   */
};

export const viewport: Viewport = {
  themeColor: "#1b2e16",
  colorScheme: "light",
};

/*
 * Dados estruturados apenas com informações confirmadas: sem avaliações,
 * horários, preços, coordenadas ou credenciais não fornecidas.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness",
      "@id": `${siteConfig.url}/#negocio`,
      name: `${professional.name} | ${professional.specialty}`,
      description: siteConfig.description,
      url: siteConfig.url,
      telephone: `+${contact.whatsappNumber}`,
      image: `${siteConfig.url}/og-image.jpg`,
      medicalSpecialty: "Physiotherapy",
      areaServed: { "@type": "City", name: `${location.city}, ${location.state}` },
      address: {
        "@type": "PostalAddress",
        streetAddress: `${location.building}, ${location.street}`,
        addressLocality: location.city,
        addressRegion: location.state,
        addressCountry: "BR",
      },
      sameAs: [contact.instagramUrl],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Atendimentos",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.name },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#profissional`,
      name: professional.name,
      jobTitle: professional.role,
      identifier: professional.register,
      worksFor: { "@id": `${siteConfig.url}/#negocio` },
      sameAs: [contact.instagramUrl],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          // Conteúdo estático definido em build; não há entrada de usuário aqui.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
