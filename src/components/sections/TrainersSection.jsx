import { trainers } from '../../utils/content'

function TrainersSection() {
  return (
    <section className="bg-accent py-20">
      {/* ================= TRAINERS SECTION ================= */}
      <div className="section space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Meet Our Expert Trainers</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer) => (
            <article key={trainer.name} className="group overflow-hidden rounded-3xl bg-white shadow-premium transition hover:-translate-y-2">
              <img src={trainer.image} alt={trainer.name} loading="lazy" className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-5">
                <h3 className="font-semibold">{trainer.name}</h3>
                <p className="text-sm text-primary">{trainer.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrainersSection
