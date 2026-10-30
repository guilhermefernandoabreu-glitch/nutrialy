import { SEGMENTOS } from '../data.js'
import { smoothScrollTo } from './Header.jsx'

export default function Segmentos() {
  return (
    <section id="segmentos" className="bg-slate-50 py-20 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-navy-800 sm:text-4xl">
          Para quem fornecemos
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENTOS.map((s) => (
            <a
              key={s.title}
              href="#cotacao"
              onClick={(e) => smoothScrollTo('#cotacao', e)}
              className="group block transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 transition-shadow duration-300 group-hover:shadow-brand">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 transition-colors duration-300 group-hover:text-leaf-600">
                {s.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
