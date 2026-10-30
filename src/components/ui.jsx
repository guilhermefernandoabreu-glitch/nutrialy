import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  Gauge, Flame, Award, Truck, Wheat, FlaskConical, Store, Beef, Sprout, Layers, PackageCheck,
} from 'lucide-react'

export const ICONS = { Gauge, Flame, Award, Truck, Wheat, FlaskConical, Store, Beef, Sprout, Layers, PackageCheck }

export const springPhysics = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
}

export const smoothEasing = [0.22, 1, 0.36, 1]

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: smoothEasing,
      delay: custom * 0.1,
    },
  }),
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

export const popVariant = {
  hidden: { opacity: 0, scale: 0.92, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 25,
    },
  },
}

export function fireConfetti() {
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.65 },
    colors: ['#16A34A', '#1E56A0', '#D20000', '#DFAC34', '#FFFFFF'],
  })
}

export const btnGreen =
  'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-leaf-600 to-leaf-700 px-6 py-3.5 text-sm font-bold text-white shadow-glow transition-all duration-300 hover:shadow-xl hover:shadow-leaf-600/30 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-leaf-500/40 cursor-pointer'

export const btnOutlineNavy =
  'inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy-700 px-5 py-2.5 text-sm font-bold text-navy-700 transition-all duration-300 hover:bg-navy-700 hover:text-white cursor-pointer'

/** Marca o "coração" da Nutrialy – bolinha vermelha/azul usada como bullet */
export function BrandMark({ className = 'h-3 w-3' }) {
  return (
    <span className={`relative inline-block ${className}`} aria-hidden="true">
      <span className="absolute inset-0 rounded-full bg-ruby-600" />
      <span className="absolute inset-y-0 right-0 w-1/2 rounded-r-full bg-navy-600" />
    </span>
  )
}

export function Eyebrow({ children, light = false }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] shadow-sm backdrop-blur-md ${light ? 'bg-white/10 text-white ring-1 ring-white/20' : 'bg-ruby-50 text-ruby-600 ring-1 ring-ruby-100'}`}>
      <BrandMark className="h-2.5 w-2.5" />
      {children}
    </span>
  )
}

export function SectionTitle({ eyebrow, title, sub, light = false, align = 'center' }) {
  const a = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: smoothEasing }}
      className={`mb-14 max-w-3xl ${a}`}
    >
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : 'text-navy-800'}`}>
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-navy-100' : 'text-slate-600'}`}>
          {sub}
        </p>
      )}
    </motion.div>
  )
}

/** Card com efeito de iluminação dinâmica (Spotlight) ao mover o cursor */
export function SpotlightCard({ children, className = '', spotlightColor = 'rgba(30, 86, 160, 0.12)', ...props }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden rounded-3xl transition-shadow duration-300 before:pointer-events-none before:absolute before:-inset-px before:rounded-3xl before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 ${className}`}
      style={{
        '--mouse-x': '50%',
        '--mouse-y': '50%',
        backgroundImage: 'radial-gradient(var(--spotlight-color, rgba(30, 86, 160, 0.08)) 0%, transparent 60%)',
      }}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 350, damping: 25 } }}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), ${spotlightColor}, transparent 70%)`,
        }}
      />
      {children}
    </motion.div>
  )
}
