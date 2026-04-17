import { useRef } from 'react'
import PageTransition from '../components/ui/PageTransition'
import { stats, trainers } from '../utils/content'
import { useCounterAnimation } from '../hooks/useCounterAnimation'

function CounterCard({ item, triggerRef }) {
  const counterRef = useCounterAnimation(item.value, triggerRef)
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-premium">
      <p className="text-3xl font-bold text-primary"><span ref={counterRef}>0</span>{item.suffix}</p>
      <p className="text-sm text-slate-600">{item.label}</p>
    </div>
  )
}

function AboutPage() {
  const triggerRef = useRef(null)

  return (
    <PageTransition>
      <section className="bg-white pt-32">
        {/* ================= ABOUT INTRO SECTION ================= */}
        <div className="section pb-16 text-center">
          <h1 className="text-4xl font-bold">About Club 7 Fitness</h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">We build high-performing humans through expert programming, elevated design, and a member-first culture.</p>
        </div>

        {/* ================= MISSION / VISION SECTION ================= */}
        <div className="section grid gap-8 pb-16 md:grid-cols-2">
          <article className="rounded-3xl bg-accent p-8 shadow-premium"><h2 className="text-2xl font-bold">Our Mission</h2><p className="mt-3 text-sm text-slate-600">Empower every member with sustainable habits, confident movement, and measurable progression.</p></article>
          <article className="rounded-3xl bg-accent p-8 shadow-premium"><h2 className="text-2xl font-bold">Our Vision</h2><p className="mt-3 text-sm text-slate-600">To be the benchmark for premium fitness experiences where technology, design, and coaching work together.</p></article>
        </div>

        {/* ================= ACHIEVEMENTS SECTION ================= */}
        <div ref={triggerRef} className="section pb-16">
          <h2 className="mb-7 text-center text-3xl font-bold">Achievements</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{stats.map((item) => <CounterCard key={item.label} item={item} triggerRef={triggerRef} />)}</div>
        </div>

        {/* ================= TRAINERS SECTION ================= */}
        <div className="section pb-20">
          <h2 className="mb-7 text-center text-3xl font-bold">Our Coaching Team</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((trainer) => (
              <article key={trainer.name} className="overflow-hidden rounded-3xl bg-white shadow-premium">
                <img src={trainer.image} alt={trainer.name} loading="lazy" className="h-64 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold">{trainer.name}</h3>
                  <p className="text-sm text-primary">{trainer.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default AboutPage
