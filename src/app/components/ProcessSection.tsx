import { motion } from "motion/react";
import { Search, FileText, Hammer, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Evaluación Inicial",
    description: "Visita al sitio para entender sus necesidades y evaluar el alcance del proyecto.",
  },
  {
    icon: FileText,
    number: "02",
    title: "Propuesta Detallada",
    description: "Presupuesto transparente con cronograma claro y especificaciones técnicas.",
  },
  {
    icon: Hammer,
    number: "03",
    title: "Ejecución Profesional",
    description: "Trabajo ordenado con actualizaciones constantes y mínima interrupción.",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Entrega Impecable",
    description: "Inspección final, limpieza completa y garantía de satisfacción total.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-24 bg-zinc-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 px-4 py-2 bg-amber-500/10 text-amber-400 text-sm font-semibold tracking-wide rounded-full border border-amber-500/20">
            NUESTRO PROCESO
          </span>
          <h2 className="mb-6 text-white">Cómo Trabajamos</h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Un proceso estructurado y transparente que garantiza resultados excepcionales
            en cada proyecto.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-amber-500/50 to-transparent -translate-x-4" />
                )}

                <div className="relative p-8 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-amber-500/50 transition-all duration-300 group">
                  <div className="mb-6 inline-flex p-4 bg-amber-500/10 rounded-lg group-hover:bg-amber-500 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-amber-400 group-hover:text-zinc-900 transition-colors duration-300" />
                  </div>

                  <div className="absolute top-6 right-6 text-6xl font-bold text-white/5 group-hover:text-amber-500/10 transition-colors duration-300">
                    {step.number}
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-white relative z-10">
                    {step.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed relative z-10">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
