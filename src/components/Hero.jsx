import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SLIDES = [
  { image: '/img/hero_soy_field.jpg', caption: 'Da lavoura à indústria' },
  { image: '/img/soy_flour_studio.jpg', caption: 'Farinha micronizada 80 mesh' },
  { image: '/img/sobre_historia.jpg', caption: 'Processo com laudo por lote' },
  { image: '/img/seg_animal_sem_vacas.jpg', caption: 'Indústria, panificação e nutrição animal' },
]

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5500)
    return () => clearInterval(t)
  }, [index])

  return (
    <section id="top" className="bg-agro-25 px-4 pb-10 pt-24 sm:px-6 sm:pt-28">
      <div className="relative mx-auto h-[440px] max-w-7xl overflow-hidden rounded-3xl bg-slate-900 sm:h-[520px] lg:h-[560px]">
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

        <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5" aria-hidden="true">
          {SLIDES.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full shadow-sm transition-all duration-500 ${i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

