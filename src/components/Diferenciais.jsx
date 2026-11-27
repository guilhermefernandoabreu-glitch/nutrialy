import { DIFERENCIAIS } from '../data.js'
import { ICONS } from './ui.jsx'

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-agro-50 py-20 border-t border-agro-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-navy-700 sm:text-4xl">
          Qualidade que a indústria pode contar
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFERENCIAIS.map((d) => {
            const I = ICONS[d.icon]
            return (
              <div
                key={d.title}
                className="group cursor-pointer rounded-2xl border border-agro-200/80 bg-white/90 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-700 hover:bg-navy-700 hover:shadow-brand"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-leaf-600 group-hover:shadow-glow">
                  <I className="h-6 w-6 text-white" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 transition-colors duration-300 group-hover:text-white">
                  {d.title}
                </h3>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
