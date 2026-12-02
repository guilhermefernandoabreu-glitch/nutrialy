import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import slideLavoura from '../assets/03_lavoura.jpg.jpeg'
import slideIngredientes from '../assets/04_ingredientes.jpg.jpeg'
import slideArmazem from '../assets/Armazém Industrial de Sacos Brancos.png'
import slideLeitoes from '../assets/Leitões numa pocilga moderna.png'

const SLIDES = [
  { image: slideLavoura, caption: 'Lavoura de soja selecionada' },
  { image: slideIngredientes, caption: 'Farinhas e extratos de soja micronizados' },
  { image: slideArmazem, caption: 'Armazém industrial Nutrialy' },
  { image: slideLeitoes, caption: 'Nutrição animal de alta performance' },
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

