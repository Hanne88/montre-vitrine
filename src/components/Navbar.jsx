import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#savoir-faire', label: 'Savoir-faire' },
  { href: '#mecanisme', label: 'Mécanisme' },
  { href: '#design', label: 'Design' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
        solid
          ? 'border-b border-white/10 bg-[var(--frame-bg)]/88 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/55 to-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:h-[4.5rem] sm:px-8">
        <a href="#top" className="flex items-baseline gap-2 text-white" onClick={() => setOpen(false)}>
          <span className="font-display text-[1.7rem] leading-none tracking-wide">Hanne</span>
          <span className="text-[10px] tracking-[0.22em] text-white/55">HN</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[13px] tracking-wide text-white/65 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#collection"
            className="hidden rounded-full border border-white/20 px-4 py-2 text-[13px] text-white/90 transition-colors hover:border-white/50 hover:bg-white/5 sm:inline-flex"
          >
            La collection
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="menu-mobile"
          className="h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto bg-[var(--frame-bg)] px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="border-b border-white/10">
                <a
                  href={l.href}
                  className="flex min-h-12 items-center font-display text-3xl text-white"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#collection"
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-medium text-black"
            onClick={() => setOpen(false)}
          >
            La collection
          </a>
        </div>
      )}
    </header>
  )
}
