"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        
        {/* 1. VIDEO DE FONDO (El mismo del anterior) */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            {/* Link directo que sí funciona */}
            <source 
              src="https://www.pexels.com/es-es/download/video/30470982/" 
              type="video/mp4" 
            />
          </video>
          
          {/* Capa oscura */}
          <div className="absolute inset-0 bg-black/60"></div>
          {/* Gradiente inferior */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-black to-transparent"></div>
        </div>

        {/* 2. CONTENIDO */}
        <div className="container mx-auto px-4 z-10 text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* === CAMBIO AQUÍ: ESTILO IDÉNTICO AL NAVBAR === */}
            <h1 className="text-6xl md:text-8xl font-extrabold mb-6 text-white tracking-tight">
              TECH<span className="font-light text-gray-400">STORE</span>
              <br /> 
              {/* Subtítulo un poco más pequeño para dar jerarquía */}
              <span className="text-3xl md:text-5xl font-light text-gray-300 tracking-normal">Gaming & Streaming</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Diseñamos arquitecturas de hardware de alto rendimiento. <br/>
            Tu próxima experiencia gamer empieza aquí.
          </motion.p>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.6 }}
             className="flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            {/* BOTÓN 1: PRINCIPAL (Blanco Puro - El mismo del anterior) */}
            <a 
              href="#contacto" 
              className="group relative px-8 py-4 bg-white text-black font-bold rounded-full transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            >
              <span className="relative z-10">COTIZAR SETUP</span>
              <div className="absolute inset-0 rounded-full bg-white blur-md opacity-50 group-hover:opacity-100 transition-opacity"></div>
            </a>

            {/* BOTÓN 2: SECUNDARIO (Vidrio - El mismo del anterior) */}
            <a 
              href="#hardware" 
              className="px-8 py-4 bg-white/5 text-white border border-white/20 font-medium rounded-full backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/50"
            >
              VER HARDWARE
            </a>

          </motion.div>
        </div>
      </section>
  );
}