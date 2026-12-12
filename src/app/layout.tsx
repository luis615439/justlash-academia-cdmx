import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Just Lash CDMX · Academia Presencial de Extensiones de Pestañas (Metro Balbuena)",
    template: "%s | Just Lash CDMX",
  },
  description:
    "Academia presencial de extensiones de pestañas en CDMX, a media cuadra de Metro Balbuena. Aproximadamente 10 años de trayectoria y ~4,000 alumnas graduadas. Solicita temario PDF y fechas abiertas.",
  openGraph: {
    title:
      "Just Lash CDMX · Academia Presencial de Extensiones de Pestañas",
    description:
      "Capacitación presencial guiada en CDMX (Metro Balbuena) con temario por módulos, kit profesional según modalidad y acompañamiento post-curso.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
