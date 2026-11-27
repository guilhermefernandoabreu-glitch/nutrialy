import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV, CONTACT } from '../data.js'
import logo from '../assets/nutrialy.png'

let currentAnimationId = null

export function smoothScrollTo(href, e) {
  if (e) e.preventDefault()
  const targetId = href.replace(/^#/, '')
  const targetEl = targetId === 'top' ? document.body : document.getElementById(targetId)
  if (!targetEl && targetId !== 'top') return

  if (currentAnimationId) {
    cancelAnimationFrame(currentAnimationId)
    currentAnimationId = null
  }

  const headerOffset = 80
  const startY = window.scrollY
  const targetY =
    targetId === 'top'
      ? 0
      : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset)

  const distance = targetY - startY
  if (Math.abs(distance) < 2) return

  const duration = Math.min(900, Math.max(500, Math.abs(distance) * 0.35))
  const startTime = performance.now()

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

  const step = (now) => {
    const elapsed = now - startTime
    const progress = Math.min(1, elapsed / duration)
    const eased = easeInOutCubic(progress)

    window.scrollTo(0, startY + distance * eased)

    if (progress < 1) {
      currentAnimationId = requestAnimationFrame(step)
    } else {
      currentAnimationId = null
      if (history.pushState) {
        history.pushState(null, '', href)
      }
    }
  }

  currentAnimationId = requestAnimationFrame(step)
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const sectionIds = NAV.filter((n) => !n.external).map((n) => n.href.replace('#', ''))
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140
      if (window.scrollY < 200) {
        setActiveHref('')
        return
      }
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(`#${sectionIds[i]}`)
          return
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href, external = false) => {
    if (external) {
      setOpen(false)
      return
    }
    setActiveHref(href === '#top' ? '' : href)
    setOpen(false)
    smoothScrollTo(href, e)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-navy-600 bg-agro-10 backdrop-blur transition-shadow duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          aria-label="Nutrialy – página inicial"
          className="shrink-0 transition-transform duration-300 hover:scale-105"
        >
          <img src={logo} alt="Nutrialy" className="h-11 w-auto sm:h-12" />
        </a>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Navegação principal">
          {NAV.map((n) => {
            const isActive = activeHref === n.href
            return (
              <a
                key={n.href}
                href={n.href}
                target={n.external ? '_blank' : undefined}
                rel={n.external ? 'noreferrer' : undefined}
                onClick={(e) => handleNavClick(e, n.href, n.external)}
                className={`group relative py-1 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  isActive ? 'text-leaf-600' : 'text-navy-700 hover:text-leaf-600'
                }`}
              >
                {n.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-leaf-600"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span className=" absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-leaf-600/70 transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            id="header-cta"
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-leaf-600 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-leaf-700 hover:shadow-glow active:translate-y-0"
          >
            Cotar
          </a>
          <button
            id="menu-toggle"
            className="grid h-10 w-10 place-items-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 xl:hidden cursor-pointer"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-agro-100 bg-agro-10 xl:hidden"
          >
            <div className="px-4 py-3">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  target={n.external ? '_blank' : undefined}
                  rel={n.external ? 'noreferrer' : undefined}
                  onClick={(e) => handleNavClick(e, n.href, n.external)}
                  className={`block py-3 text-base font-medium transition-colors duration-200 ${
                    activeHref === n.href ? 'text-leaf-600 font-semibold' : 'text-slate-700 hover:text-leaf-600'
                  }`}
                >
                  {n.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

