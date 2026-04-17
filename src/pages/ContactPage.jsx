import { Mail, MapPin, PhoneCall } from 'lucide-react'
import PageTransition from '../components/ui/PageTransition'

function ContactPage() {
  return (
    <PageTransition>
      <section className="bg-white pt-32 pb-20">
        {/* ================= CONTACT SECTION ================= */}
        <div className="section grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold">Get in touch with Club 7 Fitness</h1>
            <p className="text-sm text-slate-600">Book your first consultation, discuss personal training, or visit our premium facility.</p>

            <form className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-premium">
              {['Full Name', 'Email Address', 'Phone Number'].map((field) => (
                <label key={field} className="relative block">
                  <input type="text" placeholder=" " className="peer w-full rounded-xl border border-slate-200 px-4 pt-5 pb-2 text-sm outline-none transition focus:border-primary" />
                  <span className="pointer-events-none absolute left-4 top-3 bg-white px-1 text-xs text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary">{field}</span>
                </label>
              ))}
              <label className="relative block">
                <textarea rows="4" placeholder=" " className="peer w-full rounded-xl border border-slate-200 px-4 pt-5 pb-2 text-sm outline-none transition focus:border-primary" />
                <span className="pointer-events-none absolute left-4 top-3 bg-white px-1 text-xs text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary">Message</span>
              </label>
              <button type="button" className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-90">Send Message</button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-premium">
              <div className="space-y-4 text-sm text-slate-600">
                <p className="flex items-center gap-3"><PhoneCall size={16} className="text-primary" /> +1 (555) 017-7007</p>
                <p className="flex items-center gap-3"><Mail size={16} className="text-primary" /> hello@club7fitness.com</p>
                <p className="flex items-center gap-3"><MapPin size={16} className="text-primary" /> 270 Fit Avenue, New York, NY</p>
              </div>
            </div>
            <iframe
              title="Club 7 Fitness map"
              src="https://www.google.com/maps?q=New+York+NY&output=embed"
              loading="lazy"
              className="h-[360px] w-full rounded-3xl border-0 shadow-premium"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default ContactPage
