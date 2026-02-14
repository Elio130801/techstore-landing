"use client";
import { motion } from "framer-motion";

const services = [
  {
    title: "Soporte Técnico",
    description: "Diagnóstico y reparación de hardware en menos de 24hs. Expertos en placas de video y motherboards.",
    icon: "🛠️",
  },
  {
    title: "Armado de PC",
    description: "Diseñamos y armamos tu setup: desde estaciones de streaming 4K hasta setup gamer de alto rendimiento para jugadores.",
    icon: "🖥️",
  },
  {
    title: "Redes y Servidores",
    description: "Instalación de cableado estructurado y configuración de servidores para pequeñas empresas.",
    icon: "📡",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-transparent">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            NUESTROS <span className="text-gray-400 font-light">SERVICIOS</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            No solo vendemos hardware, garantizamos que tu tecnología funcione siempre al 100%.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }} 
              viewport={{ once: false }}
              className="group bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-white/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:-translate-y-2 backdrop-blur-sm"
            >
              {/* Icono con fondo circular y borde fino */}
              <div className="text-4xl mb-6 bg-white/5 border border-white/10 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/10 group-hover:border-white/30">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-200 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed text-sm font-light">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}