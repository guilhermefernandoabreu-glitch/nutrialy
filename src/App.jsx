import WhatsAppIcon from './components/WhatsAppIcon.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Diferenciais from './components/Diferenciais.jsx'
import Produtos from './components/Produtos.jsx'
import Segmentos from './components/Segmentos.jsx'
import Sobre from './components/Sobre.jsx'
import Receitas from './components/Receitas.jsx'
import Faq from './components/Faq.jsx'
import Cotacao from './components/Cotacao.jsx'
import Footer from './components/Footer.jsx'
import { Institucional, Parceria, ASoja, NutricaoAnimal, Sustentabilidade } from './components/MenuSecoes.jsx'
import { CONTACT, waLink } from './data.js'

export default function App() {
  // "Cotar" nos produtos abre o WhatsApp jÃ¡ com o nome do produto
  const onQuote = (product) => {
    window.open(waLink(`OlÃ¡, gostaria de uma cotaÃ§Ã£o de: ${product}.`), '_blank', 'noopener')
  }

  return (
    <>
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <Diferenciais />
        <Produtos onQuote={onQuote} />
        <Segmentos />
        <Sobre />
        <Receitas />
        <Faq />
        <Institucional />
        <Parceria />
        <ASoja />
        <NutricaoAnimal />
        <Sustentabilidade />
        <Cotacao />
      </main>
      <Footer />

      <a
        id="whatsapp-float"
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a Nutrialy pelo WhatsApp"
        className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}





