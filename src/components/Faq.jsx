import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FAQ } from '../data.js'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="bg-slate-50 py-20 sm:py-24 border-t border-slate-200">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-semibold leading-tight text-navy-700 sm:text-4xl">
          Perguntas frequentes
        </h2>

        <div className="mt-12 divide-y divide-slate-200 rounded-2xl bg-white px-6 shadow-sm ring-1 ring-slate-200 sm:px-8">
          {FAQ.map((f, i) => {
            const on = open === i
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(on ? -1 : i)}
                  aria-expanded={on}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"
                >
                  <span className={`font-display text-lg font-semibold transition-colors duration-200 ${on ? 'text-navy-700' : 'text-slate-800 group-hover:text-leaf-600'}`}>
                    {f.q}
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 transition-all duration-300 ${on ? 'rotate-45 text-leaf-600' : 'text-slate-400 group-hover:scale-110 group-hover:text-leaf-600'}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-base leading-relaxed text-slate-600">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
