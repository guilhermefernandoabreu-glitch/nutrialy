import { useState, useId } from 'react'
import { motion } from 'framer-motion'
import { Calculator, ArrowRight, Package, Truck, Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react'
import { btnGreen, fireConfetti, Eyebrow } from './ui.jsx'

const APPS = [
  { id: 'panificacao', label: 'Panificação & Massas', product: 'Farinha de Soja Micronizada Ativa', linha: 'Farinhas Micronizadas', mesh: '80 Mesh', badge: 'Clareia o miolo e reduz forneamento' },
  { id: 'bebidas', label: 'Bebidas & Shakes', product: 'Extrato de Soja Micronizado Integral Natural', linha: 'Extratos de Soja', mesh: 'Ultra-fina', badge: '100% Solúvel e sem resíduos' },
  { id: 'varejo', label: 'Empórios & Varejo', product: 'Kinako e Soja em Grãos Selecionados', linha: 'Soja em Grãos', mesh: 'Integral', badge: 'Alta rotatividade em gôndola' },
  { id: 'animal', label: 'Nutrição Animal', product: 'Insumo Proteico de Soja para Nutrição Animal', linha: 'Nutrição Animal', mesh: 'Digestível', badge: 'Alto teor proteico para rações' },
]

export default function B2BSimulator({ onQuote }) {
  const [selectedApp, setSelectedApp] = useState(APPS[0])
  const [volumeKg, setVolumeKg] = useState(2500)
  const volumeSliderId = useId()

  const isBigBag = volumeKg >= 5000
  const embalagem = isBigBag ? 'Big Bag Industrial (1.000 kg)' : 'Sacarias Kraft Valvuladas (20 kg)'
  const sacosQtd = Math.round(volumeKg / 20)

  const handleGenerateQuote = () => {
    fireConfetti()
    const volStr = volumeKg >= 1000 ? `${(volumeKg / 1000).toFixed(1)} toneladas/mês` : `${volumeKg} kg/mês`
    const note = `[Simulação B2B] Aplicação: ${selectedApp.label} | Produto Sugerido: ${selectedApp.product} | Volume: ${volStr} (${embalagem})`
    onQuote(selectedApp.product, selectedApp.linha, note)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-900 to-navy-950 py-24 text-white">
      {/* Background Glows */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[28rem] w-[50rem] rounded-full bg-navy-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 bottom-0 h-80 w-80 rounded-full bg-leaf-500/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow light>Ferramenta Interativa B2B</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Simulador de Cotação & <span className="text-leaf-400">Demanda Industrial</span>
          </motion.h2>
          <p className="mt-4 text-base text-navy-100 sm:text-lg">
            Selecione o seu segmento e ajuste o volume para ver a especificação e logística sugeridas pela engenharia da Nutrialy.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 p-6 backdrop-blur-2xl shadow-2xl sm:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Coluna de Seleção e Sliders (7 colunas) */}
            <div className="lg:col-span-7 space-y-8">
              {/* Passo 1: Segmento */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-leaf-400">
                  <Sparkles className="h-4 w-4" /> 1. Qual é o seu segmento de atuação?
                </label>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {APPS.map((app) => {
                    const active = selectedApp.id === app.id
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setSelectedApp(app)}
                        className={`relative rounded-2xl p-3.5 text-left text-xs font-bold transition-all duration-300 cursor-pointer sm:text-sm ${
                          active
                            ? 'bg-gradient-to-br from-navy-600 to-navy-700 text-white shadow-lg ring-2 ring-leaf-500'
                            : 'border border-white/10 bg-white/5 text-navy-100 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {app.label}
                        {active && (
                          <motion.span
                            layoutId="activeAppGlow"
                            className="absolute -top-1 -right-1 flex h-3 w-3"
                          >
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-400 opacity-75" />
                            <span className="relative inline-flex h-3 w-3 rounded-full bg-leaf-500" />
                          </motion.span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Passo 2: Volume Mensal */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <label htmlFor={volumeSliderId} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-leaf-400">
                    <Calculator className="h-4 w-4" /> 2. Volume Estimado por Mês
                  </label>
                  <div className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {volumeKg >= 1000 ? `${(volumeKg / 1000).toFixed(1)} t` : `${volumeKg} kg`}
                    <span className="ml-2 text-xs font-normal text-navy-100">
                      ({sacosQtd} sacos de 20kg)
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <input
                    id={volumeSliderId}
                    type="range"
                    min="250"
                    max="30000"
                    step="250"
                    value={volumeKg}
                    onChange={(e) => setVolumeKg(Number(e.target.value))}
                    className="h-3 w-full cursor-pointer appearance-none rounded-lg bg-navy-800 accent-leaf-500"
                  />
                  <div className="mt-2 flex justify-between text-[11px] font-semibold text-navy-200">
                    <span>250 kg (Piloto/Amostra)</span>
                    <span>5.000 kg</span>
                    <span>15.000 kg</span>
                    <span>30+ Toneladas (Indústria)</span>
                  </div>
                </div>
              </div>

              {/* Destaque Técnico */}
              <div className="flex items-start gap-3 rounded-2xl bg-leaf-500/10 border border-leaf-500/30 p-4 text-sm text-leaf-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-400" />
                <div>
                  <strong className="text-white">Especificação Recomendada:</strong> {selectedApp.product} com granulometria {selectedApp.mesh}. {selectedApp.badge}.
                </div>
              </div>
            </div>

            {/* Coluna Resumo / Card de Ação (5 colunas) */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 p-7 border border-white/20 shadow-xl backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy-200">
                    Resumo do Pedido Simulado
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-500/20 px-2.5 py-1 text-[11px] font-bold text-leaf-300">
                    <Zap className="h-3 w-3" /> Cotação Rápida
                  </span>
                </div>

                <div className="mt-5 space-y-4 text-sm">
                  <div>
                    <span className="text-xs text-navy-200">Produto selecionado:</span>
                    <p className="font-bold text-white text-base mt-0.5">{selectedApp.product}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                      <div className="flex items-center gap-1.5 text-xs text-navy-200">
                        <Package className="h-3.5 w-3.5 text-leaf-400" /> Embalagem
                      </div>
                      <p className="mt-1 font-bold text-white text-xs sm:text-sm">{embalagem}</p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                      <div className="flex items-center gap-1.5 text-xs text-navy-200">
                        <Truck className="h-3.5 w-3.5 text-leaf-400" /> Logística
                      </div>
                      <p className="mt-1 font-bold text-white text-xs sm:text-sm">Dist. Ind. Uberlândia</p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-navy-800/60 p-3.5 border border-white/10 text-xs space-y-1.5 text-navy-100">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-leaf-400" />
                      <span>Laudo microbiológico e lote rastreável</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-leaf-400" />
                      <span>Preço FOB / CIF sob consulta imediata</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateQuote}
                  className={`${btnGreen} mt-6 w-full !py-4 text-base font-extrabold`}
                >
                  Transferir para Cotação Oficial <ArrowRight className="h-5 w-5" />
                </button>
                <p className="mt-3 text-center text-[11px] text-navy-200">
                  Preenche os dados instantaneamente no formulário abaixo.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
