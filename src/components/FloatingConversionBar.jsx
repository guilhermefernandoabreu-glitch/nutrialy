import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, ArrowRight, Zap, ShieldCheck } from 'lucide-react'
import { CONTACT } from '../data.js'
import { btnGreen } from './ui.jsx'

export default function FloatingConversionBar({ onQuoteClick }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Aparece após rolar 450px da Hero e esconde se estiver no rodapé
      const scrollPos = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const windowHeight = window.innerHeight

      const nearBottom = scrollPos + windowHeight > docHeight - 350
      if (scrollPos > 450 && !nearBottom) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="fixed bottom-4 inset-x-4 z-40 mx-auto max-w-4xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/25 bg-navy-950/90 p-3.5 sm:px-6 sm:py-3.5 shadow-2xl backdrop-blur-xl text-white">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-leaf-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-leaf-500" />
              </span>
              <div>
                <p className="font-bold text-xs sm:text-sm text-white">
                  Precisa de insumos de soja para a sua indústria?
                </p>
                <p className="text-[11px] text-navy-200 hidden sm:block">
                  Atendimento ágil para volumes de 250kg a 50+ toneladas
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-white/20"
              >
                <MessageCircle className="h-3.5 w-3.5 text-leaf-400" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onQuoteClick}
                className={`${btnGreen} !px-4 !py-2 text-xs font-extrabold cursor-pointer`}
              >
                <span>Cotar Agora</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
