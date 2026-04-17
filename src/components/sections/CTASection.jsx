import { Link } from 'react-router-dom'

function CTASection() {
  return (
    <section className="py-20">
      {/* ================= CTA SECTION ================= */}
      <div className="section">
        <div className="rounded-3xl bg-gradient-to-r from-primary to-[#70a7e6] px-8 py-14 text-center text-white shadow-glow">
          <h2 className="text-3xl font-bold">Ready to redefine your fitness journey?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-50">Book your complimentary assessment and get a personalized blueprint from Club 7 Fitness experts.</p>
          <Link to="/contact" className="mt-6 inline-block rounded-xl bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">Book Free Consultation</Link>
        </div>
      </div>
    </section>
  )
}

export default CTASection
