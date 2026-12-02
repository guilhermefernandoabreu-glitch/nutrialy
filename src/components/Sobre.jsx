import fachadaImg from '../assets/01_fachada.jpg.jpeg'

export default function Sobre() {
  return (
    <section id="sobre" className="bg-agro-25 py-20 sm:py-24 border-t border-agro-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Coluna da Imagem e Destaques */}
          <div className="lg:col-span-5">
            <div className="group cursor-pointer overflow-hidden rounded-2xl bg-slate-100 shadow-sm transition-shadow duration-500 hover:shadow-brand">
              <img
                src={fachadaImg}
                alt="Fachada da indústria Nutrialy em Uberlândia - MG"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Destaques Rápidos da História */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="group cursor-pointer rounded-2xl bg-slate-50 p-5 border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:border-navy-700 hover:bg-navy-700 hover:shadow-brand">
                <span className="inline-block font-display text-3xl font-bold text-navy-700 transition-colors duration-300 group-hover:text-white">2002</span>
                <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider transition-colors duration-300 group-hover:text-navy-200">Fundação Fabril</p>
                <p className="mt-2 text-sm text-slate-600 transition-colors duration-300 group-hover:text-navy-100">Início das operações industriais em Uberlândia - MG.</p>
              </div>

              <div className="group cursor-pointer rounded-2xl bg-slate-50 p-5 border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:border-navy-700 hover:bg-navy-700 hover:shadow-brand">
                <span className="inline-block font-display text-3xl font-bold text-navy-700 transition-colors duration-300 group-hover:text-white">+20 anos</span>
                <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider transition-colors duration-300 group-hover:text-navy-200">Origem no Campo</p>
                <p className="mt-2 text-sm text-slate-600 transition-colors duration-300 group-hover:text-navy-100">Experiência acumulada na produção agrícola de soja.</p>
              </div>

              <div className="group cursor-pointer rounded-2xl bg-slate-50 p-5 border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:border-navy-700 hover:bg-navy-700 hover:shadow-brand">
                <span className="inline-block font-display text-3xl font-bold text-navy-700 transition-colors duration-300 group-hover:text-white">80 mesh</span>
                <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider transition-colors duration-300 group-hover:text-navy-200">Micronização</p>
                <p className="mt-2 text-sm text-slate-600 transition-colors duration-300 group-hover:text-navy-100">Granulometria ultrafina (&lt; 177µm) para alta solubilidade.</p>
              </div>

              <div className="group cursor-pointer rounded-2xl bg-slate-50 p-5 border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:border-navy-700 hover:bg-navy-700 hover:shadow-brand">
                <span className="inline-block font-display text-3xl font-bold text-navy-700 transition-colors duration-300 group-hover:text-white">100%</span>
                <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider transition-colors duration-300 group-hover:text-navy-200">Rastreabilidade</p>
                <p className="mt-2 text-sm text-slate-600 transition-colors duration-300 group-hover:text-navy-100">Controle rigoroso e laudo técnico analítico por lote.</p>
              </div>
            </div>
          </div>

          {/* Coluna com o Texto Completo da História */}
          <div className="lg:col-span-7 lg:pl-6">
            <h2 className="font-display text-3xl font-semibold leading-tight text-navy-700 sm:text-4xl">
              Nossa História: da lavoura à tecnologia industrial
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              <p>
                A história da <strong>Nutrialy</strong> nasceu no coração do agronegócio brasileiro. Antes de erguer suas instalações fabris, a empresa consolidou mais de duas décadas de experiência direta no cultivo e manejo da soja no campo. Essa vivência prática na lavoura proporcionou um domínio minucioso sobre cada etapa do ciclo vegetal, a seleção das melhores variedades e o padrão de qualidade necessário para a matéria-prima nobre.
              </p>

              <p>
                Em <strong>maio de 2002</strong>, esse conhecimento agrícola deu origem à unidade industrial da Nutrialy, instalada no Distrito Industrial de <strong>Uberlândia – MG</strong>. A escolha do Triângulo Mineiro foi estratégica: um polo geográfico privilegiado que une a proximidade com as principais regiões produtoras de grãos a uma malha logística ágil, permitindo entregas pontuais para indústrias em todo o território nacional.
              </p>

              <p>
                Com parque fabril moderno e foco no processamento de derivados de soja, a Nutrialy especializou-se na <strong>micronização em até 80 mesh</strong> e no tratamento térmico controlado de inativação enzimática. Esses processos preservam integralmente os aminoácidos essenciais, fibras ativas e o perfil proteico do grão, dispensando qualquer uso de aditivos químicos artificiais.
              </p>

              <p>
                Hoje, a Nutrialy é referência no atendimento a indústrias alimentícias de panificação, massas, bebidas vegetais, distribuidores e fábricas de nutrição animal. Uma trajetória construída com base na seriedade técnica, compromisso com a saúde e respeito ao produtor e à indústria parceira.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
