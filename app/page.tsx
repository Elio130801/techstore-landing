"use client"; 
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";
import ContactForm from "../components/ContactForm";
import Services from "../components/Services";
import Hero from "../components/Hero";
import AboutUs from "../components/AboutUs";

// TUS 12 PRODUCTOS
const products = [
  { 
    id: 1, 
    name: "RTX 4090 Founder's Edition", 
    price: 1800, 
    category: "Gráficas",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 2, 
    name: "Intel Core i5-13400F", 
    price: 600, 
    category: "Procesadores",
    image: "https://images.unsplash.com/photo-1760114333176-09b9116eedf8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGludGVsJTIwY29yZXxlbnwwfHwwfHx8MA%3D%3D" 
  },
  { 
    id: 3, 
    name: "Gabinete NZXT H9 Flow", 
    price: 180, 
    category: "Gabinetes",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 4, 
    name: "RAM Trident Z RGB 32GB", 
    price: 140, 
    category: "Memorias",
    image: "https://images.unsplash.com/photo-1601046885687-b7bdf1306274?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVtb3JpYSUyMHJhbSUyMHJnYnxlbnwwfHwwfHx8MA%3D%3D" 
  },
  { 
    id: 5, 
    name: "Teclado Keychron Q1 Pro", 
    price: 200, 
    category: "Periféricos",
    image: "https://images.unsplash.com/photo-1617096819670-6de2869bbd2e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHRlY2xhZG98ZW58MHx8MHx8fDA%3D" 
  },
  { 
    id: 6, 
    name: "Mouse Logitech G Pro X", 
    price: 130, 
    category: "Periféricos",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 7, 
    name: "Monitor Alienware 360Hz", 
    price: 900, 
    category: "Monitores",
    image: "https://plus.unsplash.com/premium_photo-1664699099341-b7c4229a8d97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9uaXRvciUyMGdhbWVyfGVufDB8fDB8fHww" 
  },
  { 
    id: 8, 
    name: "Headset SteelSeries Arctis", 
    price: 180, 
    category: "Audio",
    image: "https://images.unsplash.com/photo-1591105866700-cb5d708ccd93?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SGVhZHNldCUyMFN0ZWVsU2VyaWVzJTIwQXJjdGlzfGVufDB8fDB8fHww" 
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      
      <Hero />

      {/* --- HARDWARE --- */}
      <section id="hardware" className="container mx-auto px-4 py-24">
        
        {/* Encabezado animado */}
        <div className="text-center mb-16">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
             viewport={{ once: true }} // Animación solo la primera vez
             className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            HARDWARE <span className="font-light text-gray-400"> DESTACADO</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Selección de productos destacados solo para entusiastas. Rendimiento garantizado.
          </motion.p>
        </div>

        {/* Grilla de Productos CON ANIMACIÓN CASCADA */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
             <motion.div
               key={product.id}
               // 👇 AQUÍ ESTÁ EL CAMBIO: Misma animación que Servicios
               initial={{ opacity: 0, y: 50 }} // Empieza abajo e invisible
               whileInView={{ opacity: 1, y: 0 }} // Sube a su sitio
               transition={{ duration: 0.5, delay: index * 0.1 }} // Cascada rápida (0.1s entre cada una)
               viewport={{ once: true }} // Para que no moleste al subir y bajar scroll
             >
                <ProductCard {...product} />
             </motion.div>
          ))}
        </div>
      </section>

      <Services />

      <AboutUs />

      {/* --- CONTACTO --- */}
      <section id="contacto" className="relative py-24 px-4 overflow-hidden">
        {/* Luces del fondo */}
        <div className="absolute top-1/2 left-0 md:left-1/4 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-white rounded-full blur-[100px] -z-10 opacity-20"></div>
        <div className="absolute top-1/2 right-0 md:right-1/4 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-gray-600 rounded-full blur-[100px] -z-10 opacity-30"></div>

        <div className="container mx-auto max-w-4xl relative z-10">
           <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">¿Listo para subir de nivel?</h2>
            <p className="text-gray-400">Contáctanos para armar tu presupuesto a medida.</p>
          </div>
          <ContactForm />
        </div>
      </section>

    </main>
  );
}