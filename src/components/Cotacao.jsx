import WhatsAppIcon from './WhatsAppIcon.jsx'
import { MapPin, Phone } from 'lucide-react'
import { CONTACT } from '../data.js'

export default function Cotacao() {
  return (
    <section id="cotacao" className="bg-slate-50 py-20 sm:py-24 border-t border-slate-200">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold leading-tight text-navy-700 sm:text-4xl">
          Solicite sua cotação
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          Atendimento direto pelo WhatsApp ou telefone fixo com nosso time comercial.
        </p>

        <a
          id="whatsapp-cta"
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-leaf-600 px-9 py-4 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-leaf-700 hover:shadow-glow"
        >
          <WhatsAppIcon className="h-6 w-6" /> Chamar no WhatsApp
        </a>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-600">
          <a
            href={CONTACT.landlineHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-navy-700"
          >
            <Phone className="h-4 w-4 text-navy-600" /> {CONTACT.landline}
          </a>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-navy-700"
          >
            <WhatsAppIcon className="h-4 w-4 text-navy-600" /> {CONTACT.phone}
          </a>
        </div>

        <a
          href={CONTACT.maps}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-start gap-2 text-sm text-slate-500 hover:text-navy-700"
        >
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{CONTACT.address}, {CONTACT.city}</span>
        </a>
      </div>
    </section>
  )
}
