export default function Footer() {
    return (
        <footer className=" text-white py-8">
            <div className="container mx-auto px-4">
        
                {/* Parte Superior del Footer: Logo y Links */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-6">

                    <div className="mb-4 md:mb-0">
                        <h2 className="text-2xl font-bold text-blue-500">
                            Tech<span className="text-white">Store</span>
                        </h2>
                        <p className="text-gray-400 text-sm mt-1">
                            Tu aliado en hardware de alto rendimiento.
                        </p>
                    </div>

                    <div className="flex gap-6 text-sm text-gray-400">
                        <a href="#" className="hover:text-blue-400 transition-colors">Instagram</a>
                        <a href="#" className="hover:text-blue-400 transition-colors">Twitter</a>
                        <a href="#" className="hover:text-blue-400 transition-colors">LinkedIn</a>
                    </div>

                </div>

                {/* Parte Inferior: Copyright */}
                <div className="text-center text-gray-500 text-xs border-t border-slate-800 pt-6">
                    <p>
                        &copy; {new Date().getFullYear()} TechStore Inc. Todos los derechos reservados.
                    </p>
                    <p className="mt-2">
                        Desarrollado con <span className="text-blue-500">Next.js</span> y <span className="text-blue-500">TypeScript</span>.
                    </p>
                </div>

            </div>
        </footer>
    );
}