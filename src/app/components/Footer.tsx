import { Building2, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-500 rounded-lg">
                <Building2 className="w-6 h-6 text-zinc-900" />
              </div>
              <span className="text-xl font-bold text-white">
                Construcción Premium
              </span>
            </div>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Profesionales en construcción y servicios eléctricos, dedicados a
              entregar proyectos de la más alta calidad con un servicio excepcional.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 bg-white/5 hover:bg-amber-500 text-zinc-400 hover:text-zinc-900 rounded-lg transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 hover:bg-amber-500 text-zinc-400 hover:text-zinc-900 rounded-lg transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 hover:bg-amber-500 text-zinc-400 hover:text-zinc-900 rounded-lg transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Servicios</h3>
            <ul className="space-y-3">
              {[
                "Instalaciones Eléctricas",
                "Remodelaciones",
                "Acabados",
                "Mantenimiento",
                "Obra Gris",
                "Consultoría",
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-zinc-400 hover:text-amber-400 transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Empresa</h3>
            <ul className="space-y-3">
              {[
                "Sobre Nosotros",
                "Proyectos",
                "Testimonios",
                "Garantía",
                "Blog",
                "Contacto",
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-zinc-400 hover:text-amber-400 transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © 2026 Construcción Premium. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-zinc-500 hover:text-amber-400 transition-colors">
              Privacidad
            </a>
            <a href="#" className="text-zinc-500 hover:text-amber-400 transition-colors">
              Términos
            </a>
            <a href="#" className="text-zinc-500 hover:text-amber-400 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
