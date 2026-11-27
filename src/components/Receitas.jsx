import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock } from 'lucide-react'
import { RECEITAS } from '../data.js'

export default function Receitas() {
  const [sel, setSel] = useState(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSel(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = sel ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [sel])

  return (
    <section id="receitas" className="bg-agro-50 py-20 sm:py-24 border-t border-agro-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div>
          <h2 className="font-display text-3xl font-semibold leading-tight text-navy-700 sm:text-4xl">Receitas</h2>
          <p className="mt-3 max-w-xl text-lg text-slate-600">
            Ideias práticas com soja integral, farinha de soja e Kinako.
          </p>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {RECEITAS.map((r) => (
            <button
              key={r.title}
              type="button"
              onClick={() => setSel(r)}
              className="group text-left transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 transition-shadow duration-300 group-hover:shadow-brand">
                <img
                  src={r.img}
                  alt={r.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-navy-900 transition-colors duration-300 group-hover:text-leaf-600">
                {r.title}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                <Clock className="h-4 w-4 transition-colors duration-300 group-hover:text-leaf-600" /> {r.time}
              </p>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {sel && (
          <div className="fixed inset-0 z-[70] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={sel.title}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSel(null)}
              className="fixed inset-0 bg-black/60"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white"
            >
              <img src={sel.img} alt={sel.title} className="h-56 w-full object-cover sm:h-64" />
              <button
                type="button"
                onClick={() => setSel(null)}
                aria-label="Fechar receita"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white text-navy-900 shadow cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-navy-800">{sel.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                  <Clock className="h-4 w-4" /> {sel.time}
                </p>

                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  <div className="space-y-5">
                    {sel.blocks.map((b) => (
                      <div key={b.h}>
                        <h4 className="font-display font-semibold text-navy-700">{b.h}</h4>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
                          {b.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-navy-700">Modo de preparo</h4>
                    <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-slate-600">
                      {sel.preparo.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
