"use client";

interface ProductProps {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ id, name, price, image }: ProductProps) {
  return (
    // CAMBIO 1: El borde y la sombra al hacer hover ahora son BLANCOS (white), no azules.
    // Quitamos la saturación de color para que se vea más premium.
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:-translate-y-2">
      
      {/* 1. IMAGEN */}
      <div className="relative h-64 overflow-hidden bg-black/20">

        {/* Imagen con Zoom Suave */}
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay sutil */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
      </div>

      {/* 2. INFORMACIÓN */}
      <div className="p-5">
        <div className="mb-4">
          {/* CAMBIO 2: El título se queda blanco siempre. 
              Borré 'group-hover:text-blue-400'. La elegancia es sobriedad. */}
          <h3 className="text-lg font-bold text-white leading-tight mb-1">
            {name}
          </h3>
          <p className="text-gray-500 text-xs uppercase tracking-wider font-medium">Stock Disponible</p>
        </div>
        
        {/* Precio y Botón */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Precio Lista</span>
            <span className="text-2xl font-bold text-white">${price}</span>
          </div>

          {/* CAMBIO 3: El botón NO reacciona al grupo (la tarjeta).
              Solo reacciona cuando le pasas el mouse POR ENCIMA AL BOTÓN.
              Se pone Blanco Brillante (hover:bg-white) con icono negro. */}
          <button className="bg-white/5 text-white p-3 rounded-xl border border-white/10 transition-all duration-300 hover:bg-white hover:text-black hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
        </div>
      </div>
      
    </div>
  );
}