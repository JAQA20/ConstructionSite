import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Mendoza",
    role: "Propietario de Vivienda",
    content: "Excelente trabajo. Remodelaron toda mi casa y el resultado superó mis expectativas. Muy limpios, puntuales y profesionales.",
    rating: 5,
  },
  {
    name: "Ana Rodríguez",
    role: "Gerente de Comercio",
    content: "Instalaron todo el sistema eléctrico de mi negocio. Trabajo impecable, sin interrupciones y con acabados de primera calidad.",
    rating: 5,
  },
  {
    name: "Roberto Santos",
    role: "Desarrollador Inmobiliario",
    content: "He trabajado con muchos contratistas, pero estos son diferentes. Atención al detalle excepcional y comunicación transparente.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 px-4 py-2 bg-amber-500/10 text-amber-600 text-sm font-semibold tracking-wide rounded-full">
            TESTIMONIOS
          </span>
          <h2 className="mb-6 text-zinc-900">Lo Que Dicen Nuestros Clientes</h2>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
            La satisfacción de nuestros clientes es nuestro mejor respaldo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative p-8 bg-white rounded-xl border border-zinc-200 hover:border-amber-500/50 hover:shadow-xl transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-amber-500/10" />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-zinc-700 leading-relaxed mb-6 relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-zinc-900">{testimonial.name}</div>
                  <div className="text-sm text-zinc-500">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
