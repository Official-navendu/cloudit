import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function AboutPreview() {
  return (
    <section className="bg-white py-20">
      {/* ================= ABOUT SECTION ================= */}
      <div className="section grid items-center gap-10 md:grid-cols-2">
        <motion.img
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          src="https://images.unsplash.com/photo-1571019613914-85f342c55f55?auto=format&fit=crop&w=1200&q=80"
          alt="Gym interior with premium lighting"
          className="h-[380px] w-full rounded-3xl object-cover shadow-premium"
          loading="lazy"
        />
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6 }} className="space-y-5">
          <h2 className="text-3xl font-bold text-slate-900">Where Precision Coaching Meets Premium Atmosphere</h2>
          <p className="text-sm leading-relaxed text-slate-600">At Club 7 Fitness, every detail is designed for high performance—smart programming, supportive trainers, and modern spaces that make progress inevitable.</p>
          <Link to="/about" className="inline-block rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary">Know Our Story</Link>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutPreview
