import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://eurotec.pe"),
  title: "EUROTEC PROYECTOS | Acabados en Arquitectura y Construcción",
  description: "Sistemas EIFS y DAFS, drywall, aislamiento térmico, molduras y acabados arquitectónicos para proyectos en Lima y otras ciudades del Perú.",
  keywords: ["EIFS Perú", "DAFS Perú", "drywall Lima", "acabados arquitectónicos", "aislamiento térmico", "molduras para fachadas"],
  icons: { icon: "/favicon.png", shortcut: "/favicon.png", apple: "/favicon.png" },
  openGraph: { title: "EUROTEC PROYECTOS", description: "Soluciones técnicas y acabados que elevan cada proyecto.", type: "website", locale: "es_PE", url: "/", siteName: "EUROTEC PROYECTOS", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Acabados arquitectónicos de EUROTEC PROYECTOS" }] },
  twitter: { card: "summary_large_image", title: "EUROTEC PROYECTOS", description: "Acabados en Arquitectura y Construcción", images: ["/og.jpg"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#21165f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
