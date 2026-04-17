import { useRef } from 'react'
import { stats } from '../../utils/content'
import { useCounterAnimation } from '../../hooks/useCounterAnimation'

function StatItem({ item, triggerRef }) {
  const counterRef = useCounterAnimation(item.value, triggerRef)

  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-5 text-center shadow-premium">
      <p className="text-3xl font-bold text-primary"><span ref={counterRef}>0</span>{item.suffix}</p>
      <p className="mt-1 text-sm text-slate-600">{item.label}</p>
    </div>
  )
}

function StatsStrip() {
  const triggerRef = useRef(null)

  return (
    <section ref={triggerRef} className="bg-accent py-14">
      {/* ================= STATS STRIP SECTION ================= */}
      <div className="section grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => <StatItem key={item.label} item={item} triggerRef={triggerRef} />)}
      </div>
    </section>
  )
}

export default StatsStrip
