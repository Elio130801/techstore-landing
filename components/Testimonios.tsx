"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Martín G.",
    role: "Streamer & Content Creator",
    text: "Armaron mi PC de streaming en tiempo récord. El cableado es una obra de arte y las temperaturas nunca suben de 60°C. Unos genios.",
    stars: "⭐⭐⭐⭐⭐",
  },
  {
    name: "Sofía L.",
    role: "Arquitecta",
    text: "Necesitaba una workstation para renderizar en Lumion y V-Ray. Me asesoraron para no gastar de más y el rendimiento es brutal.",
    stars: "⭐⭐⭐⭐⭐",
  },
  {
    name: "Team Vortex",
    role: "Esports Org",
    text: "TechStore equipó nuestra gaming house completa. El soporte post-venta 24/7 nos salvó antes de un torneo importante.",
    stars: "⭐⭐⭐⭐⭐",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Lo que dicen <span className="text-white">nuestros clientes</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors relative"
            >
              {/* Comillas decorativas */}
              <div className="text-6xl text-blue-500/20 absolute top-4 right-6 font-serif">"</div>
              
              <div className="mb-4 text-yellow-500 text-sm tracking-widest">{item.stars}</div>
              <p className="text-gray-300 mb-6 italic leading-relaxed">"{item.text}"</p>
              
              <div className="flex items-center gap-4">
                {/* Avatar simulado con iniciales */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{item.name}</h4>
                  <p className="text-blue-400 text-xs uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}