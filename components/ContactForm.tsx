"use client";
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      console.log("Datos enviados:", formData);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    // Contenedor principal con gradiente y blur
    <div className="w-full max-w-md mx-auto bg-linear-to-br from-white/10 to-gray-400/5 backdrop-blur-md border border-white/20 p-8 rounded-lg shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Contáctanos</h2>
      
      {status === "success" ? (
        <div className="bg-green-500/20 text-green-400 p-4 rounded text-center mb-4 border border-green-500/50 backdrop-blur-sm">
          ¡Mensaje enviado con éxito! Te contactaremos pronto.
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Campo Nombre */}
        <div className="group">
          <label className="block text-gray-300 mb-2 text-sm font-medium ml-1">Nombre</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 bg-white/5 text-white rounded-lg border border-white/10 focus:border-white/40 focus:bg-white/10 focus:outline-none transition-all placeholder-gray-500 shadow-inner"
            placeholder="Tu nombre"
          />
        </div>

        {/* Campo Email */}
        <div className="group">
          <label className="block text-gray-300 mb-2 text-sm font-medium ml-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 bg-white/5 text-white rounded-lg border border-white/10 focus:border-white/40 focus:bg-white/10 focus:outline-none transition-all placeholder-gray-500 shadow-inner"
            placeholder="tucorreo@ejemplo.com"
          />
        </div>

        {/* Campo Mensaje */}
        <div className="group">
          <label className="block text-gray-300 mb-2 text-sm font-medium ml-1">Mensaje</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full p-3 bg-white/5 text-white rounded-lg border border-white/10 focus:border-white/40 focus:bg-white/10 focus:outline-none transition-all placeholder-gray-500 shadow-inner resize-none"
            placeholder="Cuéntanos qué necesitas..."
          />
        </div>

        {/* Botón Submit - ESTILO CRISTAL */}
        <button
          type="submit"
          disabled={status === "loading"}
          // AQUÍ ESTÁ EL CAMBIO PRINCIPAL:
          className="w-full py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg border border-white/20 backdrop-blur-sm transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
        >
          {status === "loading" ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              Enviando...
            </span>
          ) : "Enviar Mensaje"}
        </button>

      </form>
    </div>
  );
}