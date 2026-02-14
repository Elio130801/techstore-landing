"use client";
import { motion } from "framer-motion";

export default function AboutUs() {
  return (
    <section id="nosotros" className="py-24 relative overflow-hidden">
        
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
            
            {/* COLUMNA IZQUIERDA: Texto */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="md:w-1/2"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    Más que una tienda, <br/>
                    <span className="text-blue-500">somos gamers.</span>
                </h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                    Nacimos en 2020 con una misión simple: democratizar el acceso al hardware de alto rendimiento. Entendemos la frustración de un FPS bajo o una renderización lenta, porque nosotros también jugamos y creamos.
                </p>
                <p className="text-gray-400 leading-relaxed">
                    Cada componente que vendemos ha sido probado y aprobado por nuestro equipo técnico. No te vendemos "cajas", te vendemos la experiencia de uso perfecta.
                </p>
            </motion.div>

            {/* COLUMNA DERECHA: Estadísticas / Grid Visual */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="md:w-1/2 grid grid-cols-2 gap-4"
            >
                {/* Stat Card 1 */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 transition-colors">
                    <h3 className="text-4xl font-bold text-white mb-2">+500</h3>
                    <p className="text-sm text-gray-400">PC Armadas</p>
                </div>
                {/* Stat Card 2 */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 transition-colors">
                    <h3 className="text-4xl font-bold text-blue-500 mb-2">24h</h3>
                    <p className="text-sm text-gray-400">Soporte Express</p>
                </div>
                {/* Stat Card 3 */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 transition-colors">
                    <h3 className="text-4xl font-bold text-purple-500 mb-2">100%</h3>
                    <p className="text-sm text-gray-400">Garantía Real</p>
                </div>
                {/* Stat Card 4 */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 transition-colors">
                    <h3 className="text-4xl font-bold text-white mb-2">🇦🇷</h3>
                    <p className="text-sm text-gray-400">Envíos a todo el país</p>
                </div>

            </motion.div>

        </div>
      </div>

    </section>
  );
}