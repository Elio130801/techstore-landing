import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// 👇 FÍJATE EN ESTA LÍNEA: Usamos "../" para subir un nivel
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
      <body className={`${inter.className} min-h-screen bg-linear-to-b from-[#000000] via-[#1a1a1a] to-[#2d2d2d] text-white`}>
        {/* 👇 Aquí colocamos el componente */}
        <Navbar />
        
        {children}
        
        <Footer />
      </body>
    </html>
  );
}