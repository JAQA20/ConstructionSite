import { motion } from "motion/react";
import { CheckCircle2, Clock, Award, Users, MessageSquare, Lock } from "lucide-react";

const reasons = [
  {
    icon: CheckCircle2,
    title: "Trabajo Limpio y Ordenado",
    description: "Mantenemos el sitio de trabajo impecable y organizado en todo momento.",
  },
  {
    icon: Clock,
    title: "Puntualidad Garantizada",
    description: "Respetamos los plazos acordados y su tiempo es nuestra prioridad.",
  },
  {
    icon: Award,
    title: "Acabados de Calidad",
    description: "Atención meticulosa al detalle en cada fase del proyecto.",
  },
  {
    icon: Users,
    title: "Equipo Profesional",
    description: "Personal capacitado con herramientas modernas y en óptimas condiciones.",
  },
  {
    icon: MessageSquare,
    title: "Comunicación Clara",
    description: "Actualizaciones constantes y transparencia total en cada etapa.",
  },
  {
    icon: Lock,
    title: "Seguridad y Confiabilidad",
    description: "Soluciones seguras cumpliendo con todas las normativas vigentes.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block mb-4 px-4 py-2 bg-amber-500/10 text-amber-600 text-sm font-semibold tracking-wide rounded-full">
              POR QUÉ ELEGIRNOS
            </span>
            <h2 className="mb-6 text-zinc-900">
              Profesionalismo que Marca la Diferencia
            </h2>
            <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
              No somos un servicio más. Somos profesionales comprometidos con la excelencia,
              el orden y la satisfacción total de nuestros clientes. Cada proyecto es una
              oportunidad para demostrar nuestra dedicación a la calidad.
            </p>

            <div className="space-y-4">
              {reasons.slice(0, 3).map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-white rounded-lg border border-zinc-200"
                  >
                    <div className="flex-shrink-0 p-2 bg-amber-500/10 rounded-lg">
                      <Icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 mb-1">{reason.title}</h4>
                      <p className="text-sm text-zinc-600">{reason.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {reasons.slice(3).map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-lg border border-zinc-200"
                >
                  <div className="flex-shrink-0 p-2 bg-amber-500/10 rounded-lg">
                    <Icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">{reason.title}</h4>
                    <p className="text-sm text-zinc-600">{reason.description}</p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 p-8 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl text-white"
            >
              <h3 className="font-bold mb-3">Garantía de Satisfacción</h3>
              <p className="text-amber-50 text-sm leading-relaxed">
                Respaldamos nuestro trabajo con una garantía completa. Si no está satisfecho,
                trabajamos hasta que lo esté.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
