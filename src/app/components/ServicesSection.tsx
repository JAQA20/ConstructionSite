import { motion } from "motion/react";
import { Zap, Home, Wrench, Paintbrush, Building2, Shield } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Instalaciones Eléctricas",
    description: "Sistemas eléctricos completos para hogares y negocios con certificación y garantía.",
  },
  {
    icon: Home,
    title: "Remodelaciones",
    description: "Transformamos espacios con diseño moderno y ejecución impecable.",
  },
  {
    icon: Paintbrush,
    title: "Acabados Premium",
    description: "Detalles finales de alta calidad que marcan la diferencia.",
  },
  {
    icon: Wrench,
    title: "Mantenimiento",
    description: "Servicio preventivo y correctivo para mantener su propiedad en óptimas condiciones.",
  },
  {
    icon: Building2,
    title: "Obra Gris",
    description: "Construcción estructural con ingeniería sólida y materiales de primera.",
  },
  {
    icon: Shield,
    title: "Consultoría Técnica",
    description: "Asesoría profesional para proyectos residenciales y comerciales.",
  },
];

export function ServicesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 px-4 py-2 bg-amber-500/10 text-amber-600 text-sm font-semibold tracking-wide rounded-full">
            NUESTROS SERVICIOS
          </span>
          <h2 className="mb-6 text-zinc-900">Soluciones Integrales de Construcción</h2>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
            Ofrecemos un servicio completo que abarca todas las necesidades de su proyecto,
            desde la planificación hasta la entrega final.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group p-8 bg-white rounded-xl border border-zinc-200 hover:border-amber-500/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-6 inline-flex p-4 bg-amber-500/10 rounded-lg group-hover:bg-amber-500 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-zinc-900">{service.title}</h3>
                <p className="text-zinc-600 leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
