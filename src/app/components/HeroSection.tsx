import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-900">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618832515490-e181c4794a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Professional construction"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/95 via-zinc-900/80 to-zinc-900/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full"
          >
            <span className="text-amber-400 text-sm font-medium tracking-wide">
              SERVICIOS PROFESIONALES DE CONSTRUCCIÓN
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-6 text-white"
          >
            Construcción y Electricidad de Alta Calidad
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-10 text-xl text-zinc-300 leading-relaxed max-w-2xl"
          >
            Profesionalismo, orden y acabados impecables. Soluciones eléctricas y de construcción
            para residencias y comercios, ejecutadas con los más altos estándares de calidad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="group px-8 py-4 bg-amber-500 hover:bg-amber-600 text-zinc-900 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-amber-500/50">
              Solicitar Cotización
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm">
              Ver Servicios
            </button>

            <a
              href="/SecondDesing.html"
              className="px-8 py-4 bg-transparent hover:bg-amber-500/10 text-amber-400 font-semibold rounded-lg border border-amber-400/40 hover:border-amber-400 transition-all duration-300 text-center"
            >
              Ver segundo diseño
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl"
        >
          {[
            { number: "15+", label: "Años de Experiencia" },
            { number: "500+", label: "Proyectos Completados" },
            { number: "100%", label: "Satisfacción del Cliente" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10"
            >
              <div className="text-4xl font-bold text-amber-400 mb-2">{stat.number}</div>
              <div className="text-zinc-300 text-sm tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
