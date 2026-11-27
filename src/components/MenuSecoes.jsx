import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  Heart, Ribbon, Bone, Activity, Target, Eye, Gem, MapPin, ShieldCheck, Recycle, Sprout, Check,
  ArrowUpRight, PawPrint, Download, Handshake, Quote, Sparkles,
} from 'lucide-react'
import { Eyebrow } from './ui.jsx'
import {
  INFO, INSTITUCIONAL, INST_TABS, PARCERIA, SOJA, ANIMAL, SUSTENTA, SUSTENTA_CTA, SUSTENTA_END,
} from '../content.js'

const EASE = [0.22, 1, 0.36, 1]
const ICON = { Heart, Ribbon, Bone, Activity, Target, Eye, Gem, MapPin }
const sentences = (t) => t.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/)

const BTN = 'group inline-flex items-center justify-center gap-2 rounded-full bg-leaf-600 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-leaf-700 hover:shadow-glow cursor-pointer'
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
            <li>
              <a href={INFO.catalogo} className={`${BTN} mt-2`}><Download className="h-4 w-4" /> Downloads: Catálogo Nutrição Humana</a>
            </li>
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

/* ================================================================= Parceria */
export function Parceria() {
  return (
    <section id="parceria" className="relative isolate overflow-hidden border-t border-slate-200 bg-navy-950 py-20 text-white sm:py-28">
      <div className="absolute -left-40 top-0 -z-10 h-96 w-96 animate-pulse-glow rounded-full bg-navy-600/40 blur-3xl" />
      <div className="absolute -right-40 bottom-0 -z-10 h-96 w-96 animate-pulse-glow rounded-full bg-leaf-600/25 blur-3xl" />
      <div className={WRAP}>
        <Head eyebrow="Grupo Junco" title="Parceria" light />
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal className="relative rounded-[2rem] bg-white/[0.06] p-8 ring-1 ring-white/15 backdrop-blur-md sm:p-10">
            <Quote className="absolute right-8 top-8 h-14 w-14 text-white/10" />
            <Handshake className="h-11 w-11 text-leaf-400" />
            <p className="mt-6 text-lg leading-relaxed text-navy-50">{PARCERIA.text}</p>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.1} className="group relative h-56 overflow-hidden rounded-[2rem] ring-1 ring-white/15 sm:h-64">
              <img src="/img/hero_soy_field.jpg" alt="Plantação de soja" loading="lazy" className="h-full w-full object-cover object-center transition-transform duration-[1500ms] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            </Reveal>
            <Reveal delay={0.18} className="rounded-[2rem] bg-gradient-to-br from-leaf-600 to-leaf-700 p-7 shadow-glow">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-9 w-9 shrink-0" />
                <h3 className="font-display text-2xl font-bold">{PARCERIA.certTitle}</h3>
              </div>
              {PARCERIA.certText.map((t) => <p key={t.slice(0, 20)} className="mt-3 text-sm leading-relaxed text-white/90">{t}</p>)}
            </Reveal>
          </div>
        </div>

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
/* =================================================================== A Soja */
export function ASoja() {
  const [tab, setTab] = useState(SOJA.tabs[0].id)
  const cur = SOJA.tabs.find((t) => t.id === tab)
  const stat = { cancer: '50%', colesterol: '30%' }[tab]
  const intro = [sentences(SOJA.intro[0]), SOJA.intro[1], SOJA.intro[2]]
  return (
    <section id="a-soja" className="relative border-t border-agro-100 bg-agro-50 py-20 sm:py-28">
      <div className={WRAP}>
        <Head eyebrow="Alimentação natural é... mais saúde!" title="A Soja" />

        {/* destaque com imagem */}
        <Reveal className="relative overflow-hidden rounded-[2rem] shadow-brand-lg">
          <ParallaxImg src="/img/soy_flour_studio.jpg" alt="Soja" className="h-80 sm:h-96" />
        </Reveal>
        <Reveal className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="font-display text-2xl font-semibold leading-snug text-navy-900 sm:text-3xl">“{SOJA.lead}”</p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-5">
            <Reveal><p className="font-display text-2xl font-bold text-leaf-600">{SOJA.slogan}</p></Reveal>
            {intro[0].map((s, i) => <Reveal key={i} delay={i * 0.05}><p className="border-l-4 border-navy-200 pl-5 text-lg leading-relaxed text-slate-700">{s}</p></Reveal>)}
            <Reveal><p className="text-slate-600">{intro[1]}</p></Reveal>
            <Reveal><p className="rounded-2xl bg-navy-700 p-5 font-medium text-white">{intro[2]}</p></Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {SOJA.body.map((b, i) => {
              const Ic = ICON[b.icon]
              return (
                <Reveal key={b.h} delay={i * 0.08}>
                  <div className="group h-full cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-700 hover:bg-navy-700 hover:shadow-brand">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-leaf-600 group-hover:shadow-glow"><Ic className="h-6 w-6 text-white" /></span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-navy-900 transition-colors group-hover:text-white">{b.h}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors group-hover:text-navy-100">{b.t}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal className="mt-16 rounded-[2rem] bg-white p-5 shadow-brand sm:p-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-slate-500">Conteúdo relacionado</p>
          <Tabs tabs={SOJA.tabs} value={tab} onChange={setTab} layoutId="soja-tab" />
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="mt-6 grid items-start gap-6 lg:grid-cols-[auto_1fr]">
              <div className="rounded-3xl bg-gradient-to-br from-navy-700 to-navy-900 p-8 text-center text-white lg:w-60">
                {stat ? <p className="font-display text-6xl font-extrabold">{stat}</p> : <Sparkles className="mx-auto h-12 w-12 text-leaf-300" />}
                <p className="mt-2 font-display text-lg font-semibold">{cur.label}</p>
              </div>
              <div className="space-y-4">
                {cur.text.map((t, i) => <p key={i} className="text-lg leading-relaxed text-slate-700">{t}</p>)}
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal><p className="text-slate-600">{SOJA.outro}</p></Reveal>
          <Reveal delay={0.1} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">Fontes:</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-500">{SOJA.fontes.map((f) => <li key={f}>{f}</li>)}</ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ========================================================== Nutrição Animal */
export function NutricaoAnimal() {
  const [tab, setTab] = useState('nutricao')
  const animalTabs = [
    { id: 'nutricao', label: 'Nutrição Animal' },
    { id: 'uso', label: ANIMAL.usoTitle },
    { id: 'dieta', label: ANIMAL.dieta },
  ]

  return (
    <section id="nutricao-animal" className="relative border-t border-agro-100 bg-agro-25 py-20 sm:py-28">
      <div className={WRAP}>
        <Head eyebrow="Nutrição Animal" title="Nutrição Animal" />

        {/* 3 Categorias principais da página original /nutricao-animal */}
        <div className="grid gap-6 lg:grid-cols-3">
          {ANIMAL.categorias.map((cat, idx) => (
            <Reveal key={cat.title} delay={idx * 0.08}>
              <div className="group flex h-full flex-col rounded-[2rem] border border-agro-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-700 hover:shadow-brand">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-700 text-white transition-colors duration-300 group-hover:bg-leaf-600">
                    <PawPrint className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy-900">{cat.title}</h3>
                </div>
                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Conteúdo relacionado: Possibilidade de Uso e Soluções de Dieta */}
        <Reveal className="mt-14 rounded-[2rem] border border-agro-200/80 bg-white p-6 shadow-brand sm:p-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-slate-500">Conteúdo relacionado</p>
          <Tabs
            tabs={animalTabs.slice(1)}
            value={tab === 'nutricao' ? 'uso' : tab}
            onChange={setTab}
            layoutId="animal-tab"
          />

          <AnimatePresence mode="wait">
            {(tab === 'nutricao' || tab === 'uso') ? (
              <motion.div
                key="uso"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {ANIMAL.uso.map((u, i) => (
                  <div
                    key={u}
                    className="group relative flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-agro-25 p-5 transition-all duration-300 hover:border-navy-700 hover:bg-navy-700 hover:text-white"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-navy-600 text-xs font-bold text-white transition group-hover:bg-leaf-600">
                      {i + 1}
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-slate-700 transition-colors group-hover:text-white">
                      {u}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="dieta"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-6 grid gap-6 lg:grid-cols-2"
              >
                {ANIMAL.dietas.map((d) => (
                  <div key={d.title} className="overflow-hidden rounded-2xl border border-slate-200">
                    <div className="bg-navy-800 px-5 py-3.5 text-white">
                      <h4 className="font-display text-lg font-bold">{d.title}</h4>
                    </div>
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-navy-600 text-white">
                          <th className="px-5 py-2.5 font-semibold">{d.headers[0]}</th>
                          <th className="border-l border-white/20 px-5 py-2.5 font-semibold">{d.headers[1]}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {d.rows.map((row, idx) => (
                          <tr key={row} className={idx % 2 === 0 ? 'bg-slate-100/80' : 'bg-white'}>
                            <td className="px-5 py-2.5 font-medium text-slate-800">{row}</td>
                            <td className="border-l border-slate-200 px-5 py-2.5 text-slate-500">&nbsp;</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}

/* ========================================================= Sustentabilidade */
export function Sustentabilidade() {
  return (
    <section id="sustentabilidade" className="relative isolate overflow-hidden border-t border-agro-100 bg-agro-50 py-20 sm:py-28">
      <Sprout className="absolute -right-10 top-10 -z-10 h-72 w-72 rotate-12 text-navy-100/60" />
      <div className={WRAP}>
        <Head eyebrow="Desenvolvimento sustentável" title="Sustentabilidade" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-[2rem] bg-white p-8 shadow-brand sm:p-12">
              <Recycle className="h-12 w-12 text-leaf-600" />
              <p className="mt-6 font-display text-2xl font-semibold leading-snug text-navy-900 sm:text-3xl">{SUSTENTA[0]}</p>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">{SUSTENTA[1]}</p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <a href="#cotacao" className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-leaf-600 to-leaf-700 p-8 text-white shadow-glow transition-transform duration-500 hover:-translate-y-1.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">Acesse o link:</p>
                <p className="mt-3 font-display text-3xl font-bold">Contato / Sugestões</p>
                <p className="mt-3 text-white/90">{SUSTENTA_CTA}</p>
              </div>
              <span className="mt-8 grid h-14 w-14 place-items-center self-end rounded-full bg-white text-leaf-600 transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-6 w-6" /></span>
            </a>
          </Reveal>
        </div>
        <Reveal className="relative mt-6 overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-white sm:p-12">
          <Quote className="relative h-10 w-10 text-leaf-400" />
          <p className="relative mt-4 max-w-4xl font-display text-xl font-medium leading-relaxed sm:text-2xl">{SUSTENTA_END}</p>
        </Reveal>
      </div>
    </section>
  )
}





