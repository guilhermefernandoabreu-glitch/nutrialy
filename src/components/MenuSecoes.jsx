import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  Target, Eye, Gem, MapPin, ShieldCheck, Check,
  ArrowUpRight, PawPrint, Utensils,
} from 'lucide-react'
import { Eyebrow } from './ui.jsx'
import {
  INFO, INSTITUCIONAL, INST_TABS, PARCERIA, HUMANA, ANIMAL,
} from '../content.js'
import leitoesImg from '../assets/Leitões numa pocilga moderna.png'

const HUMANA_IMGS = [
  '/img/humana_shake_natural.jpg',
  '/img/humana_shake_saborizado.jpg',
  '/img/humana_pao_farinha.jpg',
]
const ANIMAL_IMGS = ['/img/animal_preruminantes.jpg', leitoesImg, '/img/animal_pet.jpg']

const EASE = [0.22, 1, 0.36, 1]
const ICON = { Target, Eye, Gem, MapPin }
const sentences = (t) => t.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/)

const WRAP = 'relative mx-auto max-w-7xl px-4 sm:px-6'

function Reveal({ children, delay = 0, className = '', x = 0, y = 30 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function Head({ eyebrow, title, light = false, sub }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl ${light ? 'text-white' : 'text-navy-700'}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${light ? 'text-navy-100' : 'text-slate-600'}`}>{sub}</p>}
    </Reveal>
  )
}

/* Imagem com parallax suave */
function ParallaxImg({ src, alt, className = '' }) {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.img style={{ y, scale: 1.15 }} src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
    </div>
  )
}

function Tabs({ tabs, value, onChange, dark = false, layoutId }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        const Ic = t.icon ? ICON[t.icon] : null
        const on = value === t.id
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
              on ? 'text-white' : dark ? 'text-navy-100 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'
            } ${on ? '' : dark ? 'ring-1 ring-white/15' : 'ring-1 ring-slate-200'}`}
          >
            {on && <motion.span layoutId={layoutId} className="absolute inset-0 rounded-full bg-gradient-to-r from-leaf-600 to-leaf-700 shadow-glow" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative inline-flex items-center gap-2">{Ic && <Ic className="h-4 w-4" />}{t.label}</span>
          </button>
        )
      })}
    </div>
  )
}

/* ============================================================ Institucional */
export function Institucional() {
  const [tab, setTab] = useState('missao')
  const cur = INST_TABS.find((t) => t.id === tab)
  const steps = [...sentences(INSTITUCIONAL[0]), ...sentences(INSTITUCIONAL[1])]
  return (
    <section id="institucional" className="relative border-t border-agro-100 bg-agro-50 py-20 sm:py-28">
      <div className="bg-dots-navy absolute inset-0 opacity-60" />
      <div className={WRAP}>
        <Head eyebrow="Institucional" title="Nutrialy: da lavoura à indústria" />

        <div className="grid items-start gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal className="lg:sticky lg:top-28">
            <div className="relative">
              <ParallaxImg src="/img/factory_interior.jpg" alt="Indústria Nutrialy" className="aspect-[4/5] rounded-[2rem] shadow-brand-lg" />
            </div>
          </Reveal>

          <ol className="relative space-y-4 border-l-2 border-dashed border-navy-200 pl-8">
            {steps.map((s, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease: EASE }}
                className="group relative rounded-2xl border border-slate-200/80 bg-slate-50 p-5 text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-navy-700 hover:bg-navy-700 hover:text-white hover:shadow-brand"
              >
                <span className="absolute -left-[2.85rem] top-5 grid h-7 w-7 place-items-center rounded-full bg-navy-600 text-[11px] font-bold text-white ring-4 ring-white transition-colors group-hover:bg-leaf-600">{i + 1}</span>
                {s}
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Missão / Visão / Valores / Localização */}
        <Reveal className="mt-24 overflow-hidden rounded-[2rem] bg-navy-900 p-5 text-white shadow-brand-lg sm:p-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-navy-200">Conteúdo relacionado</p>
          <Tabs tabs={INST_TABS} value={tab} onChange={setTab} dark layoutId="inst-tab" />
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="mt-6">
              {tab === 'localizacao' ? (
                <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
                  <div className="flex flex-col justify-center gap-2">
                    <MapPin className="h-10 w-10 text-leaf-400" />
                    <p className="mt-3 font-display text-2xl font-semibold">{INFO.address}</p>
                    <p className="text-navy-100">{INFO.city}</p>
                    <p className="text-navy-100">Fone: {INFO.phone} - {INFO.email}</p>
                    <a href={INFO.maps} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-300 hover:text-white">Exibir mapa ampliado <ArrowUpRight className="h-4 w-4" /></a>
                  </div>
                  <iframe title="Mapa Nutrialy" src={INFO.mapsEmbed} loading="lazy" className="h-72 w-full rounded-2xl border-0 opacity-90" />
                </div>
              ) : (
                <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr]">
                  <span className="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-leaf-500 to-leaf-700 shadow-glow">
                    {(() => { const I = ICON[cur.icon]; return <I className="h-11 w-11" /> })()}
                  </span>
                  <div className="space-y-4">
                    {cur.text.map((t, i) => (
                      <p key={i} className={cur.text.length === 1 ? 'font-display text-2xl font-medium leading-snug sm:text-3xl' : 'flex gap-3 text-lg leading-relaxed text-navy-100'}>
                        {cur.text.length > 1 && <Check className="mt-1.5 h-5 w-5 shrink-0 text-leaf-400" />}
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}

/* ============================================================== Certificados */
export function Certificados() {
  return (
    <section id="certificados" className="relative isolate overflow-hidden border-t border-slate-200 bg-navy-950 py-20 text-white sm:py-28">
      <div className="absolute -left-40 top-0 -z-10 h-96 w-96 animate-pulse-glow rounded-full bg-navy-600/40 blur-3xl" />
      <div className="absolute -right-40 bottom-0 -z-10 h-96 w-96 animate-pulse-glow rounded-full bg-leaf-600/25 blur-3xl" />
      <div className={WRAP}>
        <Head eyebrow="Certificados" title={PARCERIA.certTitle} light />
        <Reveal className="rounded-[2rem] bg-gradient-to-br from-leaf-600 to-leaf-700 p-7 shadow-glow sm:p-10">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-9 w-9 shrink-0" />
            <h3 className="font-display text-2xl font-bold">{PARCERIA.certTitle}</h3>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {PARCERIA.certText.map((t) => <p key={t.slice(0, 20)} className="text-base leading-relaxed text-white/90">{t}</p>)}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PARCERIA.certs.map((c, i) => (
            <Reveal key={c} delay={i * 0.08}>
              <div className="group h-full rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/10">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-600 transition group-hover:bg-leaf-600"><Check className="h-5 w-5" /></span>
                <p className="mt-4 text-sm font-semibold leading-snug">{c}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ========================================================== Nutrição Humana */
export function NutricaoHumana() {
  return (
    <section id="nutricao-humana" className="relative border-t border-agro-100 bg-agro-50 py-20 sm:py-28">
      <div className={WRAP}>
        <Head eyebrow="Nutrição Humana" title="Nutrição Humana" />

        <div className="grid gap-6 lg:grid-cols-3">
          {HUMANA.categorias.map((cat, idx) => (
            <Reveal key={cat.title} delay={idx * 0.08}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-agro-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-700 hover:shadow-brand">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={HUMANA_IMGS[idx]}
                    alt={cat.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy-700 text-white transition-colors duration-300 group-hover:bg-leaf-600">
                      <Utensils className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-navy-900">{cat.title}</h3>
                  </div>
                  <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ========================================================== Nutrição Animal */
export function NutricaoAnimal() {
  return (
    <section id="nutricao-animal" className="relative border-t border-agro-100 bg-agro-25 py-20 sm:py-28">
      <div className={WRAP}>
        <Head eyebrow="Nutrição Animal" title="Nutrição Animal" />

        {/* 3 Categorias principais da página original /nutricao-animal */}
        <div className="grid gap-6 lg:grid-cols-3">
          {ANIMAL.categorias.map((cat, idx) => (
            <Reveal key={cat.title} delay={idx * 0.08}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-agro-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-700 hover:shadow-brand">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={ANIMAL_IMGS[idx]}
                    alt={cat.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy-700 text-white transition-colors duration-300 group-hover:bg-leaf-600">
                      <PawPrint className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-navy-900">{cat.title}</h3>
                  </div>
                  <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}





