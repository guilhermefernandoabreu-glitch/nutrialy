import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CONTACT } from '../data.js'

const SLIDES = [
  { image: '/img/hero_soy_field.jpg', caption: 'Da lavoura à indústria' },
  { image: '/img/soy_flour_studio.jpg', caption: 'Farinha micronizada 80 mesh' },
  { image: '/img/sobre_historia.jpg', caption: 'Processo com laudo por lote' },
  { image: '/img/seg_animal.jpg', caption: 'Indústria, panificação e nutrição animal' },
]

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5500)
    return () => clearInterval(t)
  }, [index])

  return (
    <section id="top" className="bg-white px-4 pb-10 pt-24 sm:px-6 sm:pt-28">
      <div className="relative mx-auto h-[360px] max-w-7xl overflow-hidden rounded-3xl bg-slate-900 sm:h-[420px] lg:h-[440px]">
        <AnimatePresence initial={false}>
          <motion.img
            key={SLIDES[index].image}
            src={SLIDES[index].image}
            alt={SLIDES[index].caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

        <div className="relative z-10 flex h-full max-w-xl flex-col justify-center px-6 text-white sm:px-12">
          <h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Soja e derivados para a indústria
          </h1>
          <p className="mt-3 text-base text-white/85 sm:text-lg">Uberlândia – MG</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              id="hero-cta-primary"
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-leaf-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-leaf-500 hover:shadow-glow"
            >
              Solicitar cotação no WhatsApp
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-5 left-6 z-10 flex gap-1.5 sm:left-12" aria-hidden="true">
          {SLIDES.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
