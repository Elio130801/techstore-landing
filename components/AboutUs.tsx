"use client";
import { motion } from "framer-motion";

export default function AboutUs() {
  return (
    <section id="nosotros" className="py-24 relative overflow-hidden">
        
      {/* (Opcional) Un destello muy sutil de fondo para dar profundidad */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-16">
            
            {/* COLUMNA IZQUIERDA: Historia y Misión */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="md:w-1/2"
            >
                {/* CAMBIO 1: Título elegante sin colores chillones */}
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    Más que una tienda, <br/>
                    {/* Usamos gris claro para dar contraste elegante en lugar de azul */}
                    <span className="text-gray-400 font-light">somos gamers.</span>
                </h2>
                
                <div className="space-y-6 text-gray-400 leading-relaxed font-light text-lg">
                    <p>
                        Nacimos en 2020 con una misión clara: <strong className="text-white font-medium">ingeniería de alto nivel al alcance de todos.</strong> Entendemos la frustración de un render lento o una caída de FPS, porque nosotros también jugamos, diseñamos y programamos.
                    </p>
                    <p>
                        Cada componente que vendemos pasa por un riguroso control de calidad. No vendemos "cajas cerradas", entregamos <strong className="text-white font-medium">soluciones de rendimiento</strong> probadas por expertos.
                    </p>
                </div>
            </motion.div>

            {/* COLUMNA DERECHA: Grid de Estadísticas (Estilo Glass) */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="md:w-1/2 grid grid-cols-2 gap-5"
            >
                {/* Stat Card 1 */}
                <div className="group bg-white/5 border border-white/10 p-8 rounded-2xl text-center hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                    {/* Número Blanco Brillante */}
                    <h3 className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">+500</h3>
                    <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Setups Armados</p>
                </div>

                {/* Stat Card 2 */}
                <div className="group bg-white/5 border border-white/10 p-8 rounded-2xl text-center hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                    <h3 className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">24h</h3>
                    <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Tiempo Respuesta</p>
                </div>

                {/* Stat Card 3 */}
                <div className="group bg-white/5 border border-white/10 p-8 rounded-2xl text-center hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                    <h3 className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">100%</h3>
                    <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Garantía Real</p>
                </div>

                {/* Stat Card 4 */}
                <div className="group bg-white/5 border border-white/10 p-8 rounded-2xl text-center hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                    <h3 className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">ARG</h3>
                    <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Envíos a todo el país</p>
                </div>

            </motion.div>

        </div>
      </div>

    </section>
  );
}