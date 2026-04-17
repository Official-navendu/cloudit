import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../../utils/content'

function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const next = () => setIndex((i) => (i + 1) % testimonials.length)
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="bg-white py-20">
      {/* ================= TESTIMONIALS SECTION ================= */}
      <div className="section">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-premium">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="space-y-4"
            >
              <p className="text-lg font-medium leading-relaxed text-slate-700">“{testimonials[index].quote}”</p>
              <p className="font-semibold">{testimonials[index].name}</p>
              <p className="text-sm text-slate-500">{testimonials[index].role}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-3">
            <button onClick={prev} className="rounded-full border border-slate-200 p-2 hover:bg-accent"><ChevronLeft size={18} /></button>
            <button onClick={next} className="rounded-full border border-slate-200 p-2 hover:bg-accent"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
