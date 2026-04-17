import { programs, equipment } from '../utils/content'
import PageTransition from '../components/ui/PageTransition'

function ServicesPage() {
  return (
    <PageTransition>
      <section className="bg-white pt-32 pb-20">
        {/* ================= SERVICES HERO SECTION ================= */}
        <div className="section pb-14 text-center">
          <h1 className="text-4xl font-bold">Equipment & Programs</h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm text-slate-600">Industry-leading equipment and results-driven programming curated for performance and longevity.</p>
        </div>

        {/* ================= EQUIPMENT SHOWCASE SECTION ================= */}
        <div className="section pb-16">
          <h2 className="mb-7 text-3xl font-bold">Equipment Showcase</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-premium transition hover:-translate-y-2 hover:shadow-glow">
                <img src={item.image} alt={item.title} loading="lazy" className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="space-y-2 p-5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ================= TRAINING PROGRAMS SECTION ================= */}
        <div className="section">
          <div className="rounded-3xl bg-accent p-8 shadow-premium">
            <h2 className="text-3xl font-bold">Training Programs</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {programs.map((program) => (
                <div key={program} className="rounded-2xl border border-primary/20 bg-white px-4 py-5 text-center text-sm font-semibold text-slate-700">
                  {program}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default ServicesPage
