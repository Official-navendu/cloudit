import { motion } from 'framer-motion'
import { services } from '../../utils/content'

function ServicesPreview() {
  return (
    <section className="bg-white py-20">
      {/* ================= SERVICES PREVIEW SECTION ================= */}
      <div className="section space-y-10">
        <div className="space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Signature Services</p>
          <h2 className="text-3xl font-bold">Crafted programs for real transformation</h2>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              whileHover={{ y: -10, rotateX: 4, rotateY: -4 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              className="card-tilt rounded-3xl border border-slate-100 bg-white p-4 shadow-premium"
            >
              <img src={service.image} alt={service.title} loading="lazy" className="h-52 w-full rounded-2xl object-cover" />
              <h3 className="mt-5 text-lg font-semibold">{i + 1}. {service.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesPreview
