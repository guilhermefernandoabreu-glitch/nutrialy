export const WHATSAPP_NUMBER = '5534992327413'

/** Link do WhatsApp com mensagem pré-preenchida */
export const waLink = (text = 'Olá, gostaria de uma cotação Nutrialy.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export const NAV = [
  { label: 'Parceria', href: '#parceria' },
  { label: 'Institucional', href: '#institucional' },
  { label: 'A Soja', href: '#a-soja' },
  { label: 'Nutrição Animal', href: '#nutricao-animal' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Sustentabilidade', href: '#sustentabilidade' },
  { label: 'Contato', href: '#cotacao' },
  { label: 'Trabalhe conosco', href: waLink('Olá, gostaria de informações sobre vagas na Nutrialy (Trabalhe Conosco).'), external: true },
]

export const CONTACT = {
  phone: '(34) 9 9232-7413',
  phoneHref: `https://wa.me/${WHATSAPP_NUMBER}`,
  landline: '(34) 3228-4700',
  landlineHref: 'tel:+553432284700',
  address: 'Av. Antônio Thomaz de Rezende, 4.788 - Distrito Industrial',
  city: 'CEP 38402-270 - Uberlândia - MG',
  whatsapp: waLink(),
  catalogo: 'http://www.nutrialy.com.br/catalogo/institucionalNutrialy.zip',
  maps: 'https://www.google.com/maps/search/?api=1&query=Av.+Ant%C3%B4nio+Thomaz+de+Rezende+4788+Uberl%C3%A2ndia+MG',
}

export const FARINHAS = [
  { name: 'Farinha de Soja Integral Micronizada Ativa', tag: 'Panificação', img: '/img/p_ativa.jpg', specs: ['Clareia o miolo', 'Reduz forneamento'], desc: 'Função de clarear a parte interna (miolo) do pão, melhorar a estabilidade da massa de produtos assados e reduzir o tempo de forneamento. Finíssima granulometria e elevada solubilidade.' },
  { name: 'Farinha de Soja Integral Micronizada Inativa', tag: 'Nutricional', img: '/img/p_inativa.jpg', specs: ['Aminoácidos essenciais', 'Rica em fibras'], desc: 'Grãos selecionados submetidos a tratamento térmico e micronização, mantendo integralmente as características nutricionais. Rica em fibras, proteínas e todos os aminoácidos essenciais.' },
  { name: 'Farinha de Soja Especial Integral (80 Mesh)', tag: '80 Mesh', img: '/img/p_especial.jpg', specs: ['Granulometria 80 mesh', 'Rica em ferro'], desc: 'Sistema de micronização de alta tecnologia para obtenção de granulometria de 80 mesh, ideal para demandas industriais específicas. Rica em fibras, proteínas e ferro.' },
  { name: 'Farinha de Soja Integral Torrada (Kinako)', tag: 'Kinako', img: '/img/p_kinako.jpg', specs: ['Grão integral torrado', 'Alto teor proteico'], desc: 'Torrada e micronizada a partir do grão integral (casca, gérmem e nutrientes), mantendo naturalmente o alto teor de proteínas e fibras.' },
  { name: 'Farinha de Soja Preta', tag: 'Antioxidante', img: '/img/p_farinha_preta.jpg', specs: ['Antocianinas', 'Isoflavonas'], desc: 'Rica em antocianinas (presentes na casca) e isoflavonas, com propriedades antioxidantes e funcionais superiores.' },
  { name: 'Fibra de Soja', tag: 'Fibras', img: '/img/p_fibra.jpg', specs: ['Casca micronizada', 'Enriquecimento'], desc: 'Obtida através da micronização da casca da soja inativada, ideal para enriquecimento de fibras em formulações alimentícias.' },
]

// cor = cor do "sabor", para os swatches da linha saborizada
export const SABORES = [
  { n: 'Pêssego', c: '#f9a66c' }, { n: 'Mamão Papaia', c: '#f68b3c' }, { n: 'Manga', c: '#f7b52c' },
  { n: 'Abacaxi com Hortelã', c: '#9ccc3c' }, { n: 'Banana', c: '#f5d547' }, { n: 'Baunilha', c: '#efdcae' },
  { n: 'Morango', c: '#e8445a' }, { n: 'Laranja com Acerola', c: '#f26b21' }, { n: 'Abacaxi', c: '#f2c230' },
  { n: 'Chá Verde', c: '#6aa84f' }, { n: 'Chocolate', c: '#6b3e26' }, { n: 'Açaí', c: '#5b2a6e' },
  { n: 'Uva', c: '#7a3b8f' }, { n: 'Graviola', c: '#c9dca5' }, { n: 'Maracujá', c: '#e9b200' },
]

export const GRAOS = [
  { name: 'Soja em Grãos Tradicional', tag: 'Selecionada', img: '/img/p_graos.jpg', specs: ['Alto valor funcional'], desc: 'Grãos rigorosamente selecionados de alto valor funcional e nutricional.' },
  { name: 'Soja Sem Casca e Partida', tag: 'Pronta p/ processo', img: '/img/p_semcasca.jpg', specs: ['Tratamento térmico', 'Descascada'], desc: 'Soja in natura submetida a tratamento térmico e descascamento, mantendo integralmente as características nutricionais e facilitando o processamento.' },
  { name: 'Soja Preta em Grãos', tag: 'Antocianinas', img: '/img/p_preta_graos.jpg', specs: ['Fitoquímicos naturais', 'Alto teor de fibras'], desc: 'Versão rica em antocianinas e fitoquímicos naturais, oferecendo alto teor de fibras, proteínas e benefícios funcionais.' },
]

export const DIFERENCIAIS = [
  { icon: 'Gauge', title: 'Tecnologia de Micronização (Até 80 Mesh)', text: 'Finíssima granulometria e elevada solubilidade para aplicações industriais rigorosas.' },
  { icon: 'Flame', title: 'Tratamento Térmico Controlado', text: 'Inativação enzimática precisa e descascamento que mantêm integralmente os aminoácidos essenciais, proteínas e fibras.' },
  { icon: 'Award', title: 'Tradição desde 2002', text: 'Mais de duas décadas aliando experiência na produção agrícola de soja com tecnologia industrial avançada.' },
  { icon: 'Truck', title: 'Polo Logístico Estratégico', text: 'Indústria localizada no Distrito Industrial de Uberlândia-MG, facilitando o escoamento para todo o território nacional.' },
]

export const SEGMENTOS = [
  { icon: 'Wheat', img: '/img/seg_bakery.jpg', title: 'Indústrias de Panificação e Massas', text: 'Melhoradores naturais de massa, clareamento de miolo, estabilidade e enriquecimento proteico.' },
  { icon: 'FlaskConical', img: '/img/seg_beverages.jpg', title: 'Indústrias Alimentícias e de Bebidas', text: 'Insumos micronizados (até 80 mesh) com alta solubilidade para bebidas vegetais, shakes e alimentos funcionais.' },
  { icon: 'Store', img: '/img/seg_retail.jpg', title: 'Distribuidores, Empórios e Varejo', text: 'Linha completa de extratos saborizados (com e sem açúcar), Kinako, soja preta e grãos selecionados.' },
  { icon: 'Beef', img: '/img/seg_animal_sem_vacas.jpg', title: 'Fábricas de Ração e Nutrição Animal', text: 'Fornecimento em volume com padrão rigoroso de qualidade nutricional.' },
]

export const PROCESSO = [
  { icon: 'Sprout', t: 'Seleção dos grãos', d: 'Rastreabilidade da lavoura à indústria' },
  { icon: 'Flame', t: 'Tratamento térmico', d: 'Inativação enzimática controlada' },
  { icon: 'Layers', t: 'Descascamento', d: 'Separação de casca, fibra e cotilédone' },
  { icon: 'Gauge', t: 'Micronização', d: 'Granulometria de até 80 mesh' },
  { icon: 'PackageCheck', t: 'Controle & expedição', d: 'Lotes inspecionados para todo o Brasil' },
]

// Receitas originais do site nutrialy.com.br
export const RECEITAS = [
  {
    title: 'Hambúrguer de Soja', img: '/img/rec_burger.jpg', time: '35 min', sub: 'Proteína de soja, farinha e temperos naturais',
    blocks: [
      { h: 'Ingredientes', items: ['1 xícara (chá) de proteína de soja', '2 copos de água morna', '1 ovo', '1 pitada de sal', '2 dentes de alho amassados', '7 colheres (sopa) de farinha de trigo', '1 colher (sopa) de salsinha picada', '1/2 xícara (chá) de cebola ralada', '1 colher (café) de orégano', '1 pitada de pimenta-do-reino branca', '1 pitada de cominho'] },
    ],
    preparo: ['Hidrate a proteína na água morna por 20 minutos.', 'Escorra toda a água, esprema bem o excesso e misture os demais ingredientes, incluindo a salsinha picada.', 'Modele os hambúrgueres e frite em um pouco de óleo.'],
  },
  {
    title: 'Granola e Cereais com Kinako', img: '/img/rec_granola.jpg', time: '5 min', sub: 'Iogurte, frutas, aveia e Kinako Nutrialy',
    blocks: [
      { h: 'Granola com Kinako', items: ['2 colheres (sopa) da granola Nutrialy', '2 colheres de Kinako Nutrialy', '1 potinho de iogurte ou ½ xícara (chá) de leite', '1 colher (sopa) de mel, açúcar ou adoçante'] },
      { h: 'Cereais com Kinako', items: ['1/3 de xícara (chá) da fruta de sua preferência, picada', '3 colheres (sopa) de aveia em flocos', '2 colheres de Kinako', '4 colheres de flocos de cereais', '1 colher (chá) de uvas-passas (opcional)', '1/3 copo de leite'] },
    ],
    preparo: ['Coloque em uma tigela todos os ingredientes secos.', 'Adicione o iogurte ou o leite.', 'Se desejar, acrescente uma fruta picada. Rendimento: uma porção.'],
  },
  {
    title: 'Macarrão com Farinha de Soja', img: '/img/rec_pasta.jpg', time: '50 min', sub: 'Enriquecimento proteico de massas',
    blocks: [
      { h: 'Ingredientes', items: ['3 xícaras (chá) de farinha de trigo (400 g)', '1 xícara (chá) de farinha de soja', '1 ovo', '1 colher (café) de sal', '1 colher (sopa) de óleo de soja', '150 ml (1 copo americano) de água morna'] },
    ],
    preparo: ['Em uma bacia, adicione as farinhas de trigo e soja peneiradas e o ovo inteiro, e amasse com as mãos.', 'Adicione o sal, o óleo e a água morna aos poucos, amassando até a massa não grudar mais nas mãos.', 'Corte em porções e passe no cilindro três vezes (grossa, intermediária e fina).', 'Polvilhe farinha, deixe secar levemente e corte em espaguete ou talharim.', 'Cozinhe em água fervente com sal e óleo por 3 a 4 minutos (al dente). Rende aprox. 500 g.'],
  },
  {
    title: 'Almôndegas e Esfirras de Soja', img: '/img/rec_esfirra.jpg', time: '60 min', sub: 'Aproveitamento integral do resíduo de soja',
    blocks: [
      { h: 'Almôndegas – massa', items: ['2 e 1/2 xícaras (chá) de resíduo de soja', '2 colheres (sopa) de farinha de trigo', '2 colheres (sopa) de cheiro-verde picado', '1 colher (sopa) de cebola picada', 'Sal a gosto e óleo de soja para fritar'] },
      { h: 'Esfirras – massa', items: ['2 xícaras (chá) de resíduo de soja', '3 colheres (sopa) de fermento para pão', '6 xícaras (chá) de farinha de trigo', '2 colheres (sopa) de açúcar', '2 colheres (chá) de sal', '1/2 copo de óleo (150 ml) e 1/2 copo de água morna'] },
    ],
    preparo: ['Almôndegas: misture os ingredientes, forme os bolinhos e frite em óleo quente. Cubra com molho de tomate refogado com alho, cebola e cheiro-verde.', 'Esfirras: dissolva o fermento na água morna, junte açúcar, sal, óleo e o resíduo; adicione a farinha aos poucos e amasse.', 'Forme bolinhas, recheie com PVT refogada com tomate, cebola e alho, feche em triângulo e asse em forno médio pré-aquecido.'],
  },
]

export const FAQ = [
  { q: 'Qual a diferença entre a Farinha de Soja Micronizada Ativa e a Inativa?', a: 'A Ativa atua no clareamento do miolo do pão e na estabilidade da massa na panificação. Já a Inativa passa por tratamento térmico completo, indicada para enriquecimento nutricional e funcional sem interferir enzimaticamente na receita.' },
  { q: 'Os Extratos de Soja Saborizados possuem opção sem açúcar?', a: 'Sim, todos os 15 sabores estão disponíveis nas versões com ou sem açúcar.' },
  { q: 'A Nutrialy atende pedidos industriais em grande volume e representantes?', a: 'Sim, atendemos indústrias, distribuidores, parceiros comerciais e representantes em todo o país.' },
  { q: 'Onde a indústria está localizada?', a: 'No Distrito Industrial de Uberlândia - MG, na Av. Antônio Thomaz de Rezende, 4.788.' },
]

export const TICKER = ['Farinha de Soja Ativa', 'Farinha de Soja Inativa', 'Farinha Especial 80 Mesh', 'Kinako', 'Farinha de Soja Preta', 'Fibra de Soja', 'Extrato de Soja Natural', '15 Sabores de Extrato', 'Soja em Grãos', 'Soja Sem Casca e Partida', 'Soja Preta em Grãos', 'Nutrição Animal']





