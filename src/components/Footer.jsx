import WhatsAppIcon from './WhatsAppIcon.jsx'
import { MapPin, Phone, ArrowUp } from 'lucide-react'
import { NAV, CONTACT } from '../data.js'
import { smoothScrollTo } from './Header.jsx'
import logo from '../assets/nutrialy.png'

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-navy-100 border-t border-navy-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <div className="inline-block rounded-xl bg-white px-4 py-2">
            <img src={logo} alt="Nutrialy" loading="lazy" className="h-12 w-auto" />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-200">
            Micronização e processamento de soja desde 2002, em Uberlândia – MG.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Navegação</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...NAV, { label: 'Perguntas Frequentes', href: '#faq' }].map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  target={n.external ? '_blank' : undefined}
                  rel={n.external ? 'noreferrer' : undefined}
                  onClick={n.external ? undefined : (e) => smoothScrollTo(n.href, e)}
                  className="inline-block text-navy-200 transition-all duration-200 hover:translate-x-1 hover:text-white"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contato</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" />
              {CONTACT.address}, {CONTACT.city}
            </li>
            <li>
              <a href={CONTACT.landlineHref} className="flex items-center gap-3 transition-colors hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-navy-300" />
                Telefone {CONTACT.landline}
              </a>
            </li>
            <li>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-white">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-navy-300" />
                WhatsApp {CONTACT.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-navy-300 sm:flex-row sm:px-6">
          <p>© Nutrialy Indústria e Comércio. Todos os direitos reservados.</p>
          <a
            href="#top"
            onClick={(e) => smoothScrollTo('#top', e)}
            className="flex items-center gap-1.5 font-semibold hover:text-white"
          >
            Voltar ao topo <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
