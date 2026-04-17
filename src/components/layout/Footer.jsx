function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-10">
      <div className="section flex flex-col items-center justify-between gap-3 text-center text-sm text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} Club 7 Fitness. Crafted for peak performance.</p>
        <p>Mon - Sat: 5:00 AM - 11:00 PM</p>
      </div>
    </footer>
  )
}

export default Footer
