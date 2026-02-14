"use client";
import { useState } from "react";
import Link from "next/link"; // Mantenemos Link para el menú si quieres, pero el logo usa <a>
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-black/60 border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* LOGO T-SQUARE (Blanco Puro) */}
        {/* 👇 AQUÍ ESTÁ EL CAMBIO: Usamos <a> en vez de <Link> para forzar el scroll */}
        <a href="#inicio" className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg border border-white/10 shadow-sm transition-all duration-300 group-hover:border-white group-hover:bg-white/10 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]">
             <span className="font-bold text-xl text-gray-400 transition-all duration-300 group-hover:text-white group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,1)]">
               T
             </span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-xl font-bold text-white leading-none tracking-tight group-hover:text-gray-200 transition-colors">
              TECH<span className="font-light text-gray-400">STORE</span>
            </span>
            <span className="text-[0.6rem] font-medium text-white uppercase tracking-[0.25em] leading-none mt-1">
              Hardware & Systems
            </span>
          </div>
        </a>

        {/* BOTÓN HAMBURGUESA (Móvil) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 hover:text-white focus:outline-none transition-colors"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* MENÚ DE ESCRITORIO */}
        <ul className="hidden md:flex gap-8 items-center">
          <NavLinks />
        </ul>

      </div>

      {/* MENÚ MÓVIL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-black/90 border-t border-white/10"
          >
            <ul className="flex flex-col gap-6 py-8 text-center">
              <NavLinks onClick={() => setIsOpen(false)} /> 
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// Componente de Links
function NavLinks({ onClick }: { onClick?: () => void }) {
  const links = [
    { name: "Hardware", href: "#hardware" },
    { name: "Servicios", href: "#servicios" },
    { name: "Nosotros", href: "#nosotros" },
  ];

  return (
    <>
      {links.map((link) => (
        <li key={link.name}>
          {/* Aquí también es buena práctica usar <a> si Link falla, pero probemos primero solo el logo */}
          <Link 
            href={link.href}
            onClick={onClick}
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors hover:tracking-wide"
          >
            {link.name}
          </Link>
        </li>
      ))}
      
      {/* Botón de Contacto */}
      <li>
        <Link 
          href="#contacto"
          onClick={onClick}
          className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all border border-white/10 hover:border-white/30 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        >
          Contacto
        </Link>
      </li>
    </>
  );
}