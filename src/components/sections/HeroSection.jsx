import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section className="hero-gradient relative overflow-hidden pt-36 text-white md:pt-40">
      {/* ================= HERO SECTION ================= */}
      <div className="section grid items-center gap-10 pb-20 pt-10 md:grid-cols-2 md:pb-28">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="max-w-xl space-y-6">
          <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-blue-100">PREMIUM TRAINING EXPERIENCE</p>
          <h1 className="text-gradient text-4xl font-bold leading-tight md:text-5xl">Build Strength, Confidence & Consistency at Club 7 Fitness</h1>
          <p className="text-sm leading-relaxed text-slate-200 md:text-base">A modern performance space blending elite coaching, world-class equipment, and a motivating community that pushes your next level.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold shadow-glow transition hover:-translate-y-0.5">Start Your Trial <ArrowRight size={16} /></Link>
            <Link to="/services" className="rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold transition hover:bg-white hover:text-slate-900">Explore Programs</Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative">
          <img
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1300&q=80"
            alt="Athlete training in premium gym"
            className="h-[420px] w-full rounded-3xl object-cover shadow-glow md:h-[520px]"
            loading="lazy"
          />
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white/10 px-5 py-4 text-sm backdrop-blur">
            24/7 Access · Recovery Lounge · Expert Coaching
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
