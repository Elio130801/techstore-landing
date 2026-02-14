import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar"; 
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mi Tienda de Informática",
  description: "Venta de hardware y servicios",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      {/* CAMBIO AQUÍ: 
          1. Quité el 'bg-linear-to-b...' para que se vea el fondo Matrix del CSS.
          2. Dejé 'min-h-screen' y 'text-white'.
      */}
      <body className={`${inter.className} min-h-screen text-white`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}