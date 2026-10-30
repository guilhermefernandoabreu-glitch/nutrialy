import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Wheat, Droplets, Bean, Beef, Check, Sparkles, FileText, CheckCircle2 } from 'lucide-react'
import { FARINHAS, SABORES, GRAOS } from '../data.js'
import { SectionTitle, btnGreen, SpotlightCard, springPhysics } from './ui.jsx'

const TABS = [
  { id: 'farinhas', label: 'Farinhas de Soja', short: 'Farinhas', icon: Wheat, count: 6 },
  { id: 'extratos', label: 'Extratos de Soja', short: 'Extratos', icon: Droplets, count: 16 },
  { id: 'graos', label: 'Soja em Grãos', short: 'Grãos', icon: Bean, count: 3 },
  { id: 'animal', label: 'Nutrição Animal', short: 'Animal', icon: Beef, count: 1 },
]

function ProductCard({ p, onQuote, i }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, delay: i * 0.04 }}
      onClick={() => onQuote(p.name)}
      className="group flex flex-col cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
    >
      <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-soy-100 transition-shadow duration-300 group-hover:shadow-brand">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-navy-900 transition-colors duration-300 group-hover:text-navy-600">{p.name}</h3>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onQuote(p.name) }}
        className="mt-2 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-leaf-600 transition-colors hover:text-leaf-700 cursor-pointer"
      >
        Cotar <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </motion.article>
  )
}

export default function Produtos({ onQuote }) {
  const [tab, setTab] = useState('farinhas')

  return (
    <section id="produtos" className="bg-white py-20 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-10 max-w-2xl font-display text-3xl font-semibold leading-tight text-navy-800 sm:text-4xl">
          Nossos produtos
        </h2>

        {/* Abas com Animação Fluida (LayoutId) */}
        <div className="mb-10">
          <div
            role="tablist"
            aria-label="Linhas de produto"
            className="no-scrollbar flex gap-2 overflow-x-auto"
          >
            {TABS.map((t) => {
              const on = tab === t.id
              return (
                <button
                  key={t.id}
                  id={`tab-${t.id}`}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(t.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${
                    on ? 'bg-navy-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Conteúdo com Animação Fluida entre Abas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            {tab === 'farinhas' && (
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {FARINHAS.map((p, i) => (
                  <ProductCard key={p.name} p={p} i={i} onQuote={onQuote} />
                ))}
              </div>
            )}

            {tab === 'extratos' && (
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: 'Extrato de Soja Micronizado Natural', img: '/img/p_extrato.jpg', linha: 'Extratos de Soja' },
                  { name: 'Extrato de Soja Saborizado (15 sabores)', img: '/img/p_extrato_morango.jpg', linha: 'Extratos de Soja' },
                ].map((p, i) => (
                  <ProductCard key={p.name} p={p} i={i} onQuote={(n) => onQuote(n, p.linha)} />
                ))}
              </div>
            )}

            {tab === 'graos' && (
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {GRAOS.map((p, i) => (
                  <ProductCard key={p.name} p={p} i={i} onQuote={onQuote} />
                ))}
              </div>
            )}

            {tab === 'animal' && (
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                <ProductCard
                  p={{ name: 'Soja para Nutrição Animal', img: '/img/seg_animal.jpg' }}
                  i={0}
                  onQuote={(n) => onQuote(n, 'Nutrição Animal')}
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
