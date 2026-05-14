import { motion } from "motion/react";
import { ChevronRight, Phone, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1664662568348-24b1482b6354?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Construction professional"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/95 via-zinc-900/90 to-zinc-900/95" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-4 px-4 py-2 bg-amber-500/10 text-amber-400 text-sm font-semibold tracking-wide rounded-full border border-amber-500/20">
            COMIENCE HOY
          </span>

          <h2 className="mb-6 text-white">
            ¿Listo para su Próximo Proyecto?
          </h2>

          <p className="text-xl text-zinc-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Obtenga una cotización gratuita sin compromiso. Evaluamos su proyecto y
            le presentamos una propuesta clara y detallada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="group px-8 py-4 bg-amber-500 hover:bg-amber-600 text-zinc-900 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-amber-500/50">
              Solicitar Cotización Gratis
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg border border-white/20 hover:border-white/30 transition-all duration-300 backdrop-blur-sm">
              Agendar Consulta
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <div className="flex items-center gap-3 text-zinc-300">
              <div className="p-3 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                <Phone className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-left">
                <div className="text-xs text-zinc-400">Llámenos</div>
                <div className="font-semibold">+506 8808-2721</div>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-white/10" />

            <div className="flex items-center gap-3 text-zinc-300">
              <div className="p-3 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                <Mail className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-left">
                <div className="text-xs text-zinc-400">Escríbanos</div>
                <div className="font-semibold">info@construccion.com</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
