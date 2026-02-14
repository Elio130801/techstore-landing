"use client";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="container mx-auto px-4 text-center">
        
        {/* 1. IDENTIDAD DE MARCA (Minimalista) */}
        <div className="flex flex-col items-center mb-8">
           <h2 className="text-3xl font-bold text-white tracking-tight leading-none">
              TECH<span className="font-light text-gray-400">STORE</span>
           </h2>
           <span className="text-[0.6rem] font-bold text-white uppercase tracking-[0.3em] mt-2 opacity-80">
              Hardware & Systems
           </span>
        </div>

        {/* 2. ENLACES SOCIALES Y DE CONTACTO (Solo lo esencial) */}
        {/* Usamos un diseño horizontal limpio en lugar de columnas */}
        <div className="flex justify-center items-center gap-8 mb-8">
            <a 
                href="https://instagram.com" 
                target="_blank" 
                className="text-gray-400 hover:text-white hover:scale-110 transition-all text-sm font-medium uppercase tracking-wider"
            >
                Instagram
            </a>
            
            {/* Pequeño separador visual (punto) */}
            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
            
            <a 
                href="https://linkedin.com" 
                target="_blank" 
                className="text-gray-400 hover:text-white hover:scale-110 transition-all text-sm font-medium uppercase tracking-wider"
            >
                WhatsApp
            </a>

            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>

            <a 
                href="mailto:contacto@techstore.com" 
                className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-all text-sm font-medium uppercase tracking-wider"
            >
                Email
            </a>
        </div>

        {/* 3. COPYRIGHT (Discreto) */}
        <div className="text-gray-600 text-xs border-t border-white/5 pt-8 max-w-xs mx-auto">
            <p>
                &copy; {new Date().getFullYear()} TechStore. <br className="md:hidden"/> Hecho para Gamers.
            </p>
        </div>

      </div>
    </footer>
  );
}