import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gauge, Sparkles, Check, AlertCircle, ArrowRight, Eye, Droplet, Activity } from 'lucide-react'
import { Eyebrow, btnGreen } from './ui.jsx'

export default function GranulometriaComparison({ onQuote }) {
  const [activeTab, setActiveTab] = useState('80mesh') // '80mesh' | 'padrao'

  const comparisonData = {
    '80mesh': {
      title: 'Nutrialy Micronização de Alta Precisão (Até 80 Mesh)',
      subtitle: 'Partículas ultrafinas obtidas por tecnologia limpa de micronização e tratamento térmico controlado.',
      color: 'border-leaf-500 bg-leaf-500/10 text-leaf-300',
      specs: [
        { label: 'Granulometria Média', val: '< 177 micras (80 Mesh)', highlight: true },
        { label: 'Solubilidade em Líquidos', val: '98,4% (Dispersão homogênea sem grumos)', highlight: true },
        { label: 'Ação no Miolo do Pão', val: 'Clareamento uniforme & maior retenção de umidade', highlight: true },
        { label: 'Palatabilidade e Sensação', val: 'Textura suave, sedosa e sem resíduos arenosos', highlight: true },
        { label: 'Tempo de Forneamento', val: 'Redução média de 10% a 15% do tempo de forno', highlight: true },
      ],
      points: [
        'Totalmente solúvel para bebidas vegetais e shakes funcionais',
        'Inativação enzimática com controle térmico milimétrico',
        'Preserva 100% dos aminoácidos essenciais, fibras e isoflavonas',
      ],
    },
    padrao: {
      title: 'Farinha de Soja Comum de Mercado (30 a 40 Mesh)',
      subtitle: 'Processos de moagem tradicionais que resultam em grânulos maiores e retenção desigual.',
      color: 'border-amber-500 bg-amber-500/10 text-amber-300',
      specs: [
        { label: 'Granulometria Média', val: '400 a 600 micras (30 - 40 Mesh)', highlight: false },
        { label: 'Solubilidade em Líquidos', val: '65% (Sedimentação rápida e resíduos no fundo)', highlight: false },
        { label: 'Ação no Miolo do Pão', val: 'Efeito branqueador irregular e textura pesada', highlight: false },
        { label: 'Palatabilidade e Sensação', val: 'Pequenos grânulos perceptíveis ao paladar', highlight: false },
        { label: 'Tempo de Forneamento', val: 'Sem alteração significativa no ciclo térmico', highlight: false },
      ],
      points: [
        'Pode exigir aditivos de suspensão em formulações líquidas',
        'Granulometria dispersa gera oscilação entre lotes',
        'Menor absorção e menor solubilidade em receitas industriais',
      ],
    },
  }

  const cur = comparisonData[activeTab]

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Engenharia de Partículas</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl lg:text-5xl"
          >
            O que significa <span className="text-navy-600">80 Mesh</span> no seu processo fabril?
          </motion.h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Compare o impacto direto da micronização Nutrialy em rendimento de massa, homogeneidade e qualidade sensorial.
          </p>
        </div>

        {/* Alternador Interativo de Abas */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex rounded-2xl bg-navy-50 p-1.5 shadow-inner ring-1 ring-navy-100">
            <button
              type="button"
              onClick={() => setActiveTab('80mesh')}
              className={`relative flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition-all duration-300 cursor-pointer ${
                activeTab === '80mesh'
                  ? 'bg-navy-700 text-white shadow-md'
                  : 'text-slate-600 hover:text-navy-700'
              }`}
            >
              <Sparkles className={`h-4 w-4 ${activeTab === '80mesh' ? 'text-leaf-400' : ''}`} />
              Nutrialy 80 Mesh (Micronizada)
              {activeTab === '80mesh' && (
                <span className="ml-1 rounded-full bg-leaf-600 px-2 py-0.5 text-[10px] font-bold text-white">
                  Alta Pureza
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('padrao')}
              className={`relative flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition-all duration-300 cursor-pointer ${
                activeTab === 'padrao'
                  ? 'bg-navy-700 text-white shadow-md'
                  : 'text-slate-600 hover:text-navy-700'
              }`}
            >
              <AlertCircle className={`h-4 w-4 ${activeTab === 'padrao' ? 'text-amber-400' : ''}`} />
              Padrão Comum (30-40 Mesh)
            </button>
          </div>
        </div>

        {/* Quadro Comparativo Animado */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className={`overflow-hidden rounded-3xl border-2 p-6 transition-all sm:p-10 ${
                activeTab === '80mesh'
                  ? 'border-leaf-500/40 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white shadow-brand-lg'
                  : 'border-slate-300 bg-slate-50 text-slate-800 shadow-sm'
              }`}
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* Lado Esquerdo: Resumo & Métricas Gráficas (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                        activeTab === '80mesh'
                          ? 'bg-leaf-500/20 text-leaf-300'
                          : 'bg-amber-500/20 text-amber-700'
                      }`}
                    >
                      <Gauge className="h-3.5 w-3.5" />
                      {activeTab === '80mesh' ? 'Tecnologia Nutrialy' : 'Moagem Convencional'}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                      {cur.title}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed ${activeTab === '80mesh' ? 'text-navy-100' : 'text-slate-600'}`}>
                      {cur.subtitle}
                    </p>
                  </div>

                  {/* Barras de Desempenho Visual */}
                  <div className="space-y-4 pt-2">
                    <div>
                      <div className="flex justify-between text-xs font-bold">
                        <span className="flex items-center gap-1.5">
                          <Droplet className="h-3.5 w-3.5 text-leaf-400" /> Solubilidade & Dispersão
                        </span>
                        <span>{activeTab === '80mesh' ? '98.4%' : '65.0%'}</span>
                      </div>
                      <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-black/20">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: activeTab === '80mesh' ? '98.4%' : '65%' }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className={`h-full rounded-full ${
                            activeTab === '80mesh' ? 'bg-gradient-to-r from-leaf-500 to-leaf-400' : 'bg-amber-500'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold">
                        <span className="flex items-center gap-1.5">
                          <Activity className="h-3.5 w-3.5 text-leaf-400" /> Finura da Granulometria
                        </span>
                        <span>{activeTab === '80mesh' ? '80 Mesh (<177µm)' : '35 Mesh (~500µm)'}</span>
                      </div>
                      <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-black/20">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: activeTab === '80mesh' ? '95%' : '35%' }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className={`h-full rounded-full ${
                            activeTab === '80mesh' ? 'bg-gradient-to-r from-navy-400 to-leaf-400' : 'bg-slate-400'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2.5 pt-2">
                    {cur.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm">
                        {activeTab === '80mesh' ? (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                        )}
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Lado Direito: Tabela de Especificações & CTA (5 cols) */}
                <div className="lg:col-span-5">
                  <div
                    className={`rounded-2xl p-6 shadow-md ${
                      activeTab === '80mesh'
                        ? 'border border-white/15 bg-white/10 backdrop-blur'
                        : 'border border-slate-200 bg-white'
                    }`}
                  >
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-leaf-400">
                      <Eye className="h-4 w-4" /> Especificações Técnicas de Lote
                    </h4>
                    <div className="mt-4 divide-y divide-white/10 text-xs">
                      {cur.specs.map((s) => (
                        <div key={s.label} className="py-2.5 flex justify-between gap-3">
                          <span className={activeTab === '80mesh' ? 'text-navy-100' : 'text-slate-500'}>
                            {s.label}
                          </span>
                          <span className="font-bold text-right">{s.val}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onQuote('Farinha de Soja Especial Integral (80 Mesh)', 'Farinhas Micronizadas')}
                      className={`${btnGreen} mt-6 w-full !py-3.5 text-sm`}
                    >
                      Cotar Farinha 80 Mesh com Laudo <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
