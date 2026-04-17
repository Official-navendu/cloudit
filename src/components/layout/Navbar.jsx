import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navItems } from '../../utils/content'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-slate-950/95 shadow-premium backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="section flex h-20 items-center justify-between">
        <NavLink to="/" className="text-xl font-bold text-white">Club 7 Fitness</NavLink>
        <button className="text-white md:hidden" onClick={() => setOpen((v) => !v)}>{open ? <X /> : <Menu />}</button>
        <nav className={`${open ? 'flex' : 'hidden'} absolute left-0 top-20 w-full flex-col bg-slate-950/95 p-6 md:static md:flex md:w-auto md:flex-row md:bg-transparent md:p-0`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `group relative px-4 py-2 text-sm font-medium text-white ${isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span className={`absolute bottom-1 left-4 h-0.5 bg-primary transition-all duration-300 ${isActive ? 'w-8' : 'w-0 group-hover:w-8'}`} />
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
