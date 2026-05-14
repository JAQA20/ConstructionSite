import { motion } from "motion/react";

const projects = [
  {
    image: "https://images.unsplash.com/photo-1722248211943-2dee1445e12c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Remodelación Residencial Premium",
    category: "Residencial",
  },
  {
    image: "https://images.unsplash.com/photo-1722247521332-8c848bae23b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Diseño Interior Moderno",
    category: "Interiorismo",
  },
  {
    image: "https://images.unsplash.com/photo-1723470917983-1862ee0a6cca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Sistema Eléctrico Integral",
    category: "Eléctrico",
  },
  {
    image: "https://images.unsplash.com/photo-1722248213447-6b23d1d4a058?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Acabados de Lujo",
    category: "Acabados",
  },
  {
    image: "https://images.unsplash.com/photo-1722247478754-5c9e50db582c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Construcción Comercial",
    category: "Comercial",
  },
  {
    image: "https://images.unsplash.com/photo-1618832515490-e181c4794a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Renovación Completa",
    category: "Renovación",
  },
];

export function GallerySection() {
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
            NUESTRO TRABAJO
          </span>
          <h2 className="mb-6 text-zinc-900">Proyectos que Hablan por Nosotros</h2>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
            Cada proyecto es ejecutado con la misma dedicación y atención al detalle,
            sin importar su escala.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-xl bg-zinc-900 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block mb-2 px-3 py-1 bg-amber-500 text-zinc-900 text-xs font-semibold rounded-full">
                  {project.category}
                </span>
                <h3 className="text-white font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <button className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
            Ver Más Proyectos
          </button>
        </motion.div>
      </div>
    </section>
  );
}
