// Conteúdo extraído do site oficial https://nutrialy.com.br (textos originais)

export const WHATSAPP_NUMBER = '5534992327413'
export const waLink = (text = 'Olá, gostaria de uma cotação Nutrialy.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export const INFO = {
  email: 'nutrialy@nutrialy.com.br',
  phone: '(34) 3228-4700',
  phoneHref: 'tel:+553432284700',
  address: 'Av. Antonio Thomaz de Rezende, 4.788 - Dist. Ind.',
  city: 'CEP 38402-270 - Uberlândia - MG',
  catalogo: 'http://www.nutrialy.com.br/catalogo/institucionalNutrialy.zip',
  mapsEmbed:
    'https://www.google.com/maps?q=Av.+Antonio+Thomaz+de+Rezende,+4788,+Uberl%C3%A2ndia+-+MG&output=embed',
  maps: 'https://www.google.com/maps/search/?api=1&query=Av.+Antonio+Thomaz+de+Rezende+4788+Uberl%C3%A2ndia+MG',
  copy: '2012 - Nutrialy Indústria e Comércio © Todos os direitos reservados',
}

// Mesma ordem do menu do site
export const MENU = [
  { label: 'Trabalhe conosco', href: '#trabalhe-conosco' },
  { label: 'Parceria', href: '#parceria' },
  { label: 'Institucional', href: '#institucional' },
  { label: 'A Soja', href: '#a-soja' },
  { label: 'Nutrição Animal', href: '#nutricao-animal' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Notícias', href: '#noticias' },
  { label: 'Sustentabilidade', href: '#sustentabilidade' },
  { label: 'Cotação Eletrônica', href: '#cotacao' },
  { label: 'Representantes', href: '#representantes' },
  { label: 'Contato', href: '#contato' },
]

export const HERO = {
  title: 'Alimentação natural é... mais saúde!',
  sub: 'Soja é uma pequena maravilha do reino vegetal, proporcionando inúmeros derivados alimentícios ricos em nutrientes saudáveis e cujo feijão também é conhecido como “grão milagroso”.',
}

export const TICKER = [
  'Soja em grãos', 'Extrato de Soja', 'Farinha de Soja', 'Nutrição Humana', 'Nutrição Animal',
  'Kinako', 'Fibra de Soja', 'Produto não transgênico',
]

export const INSTITUCIONAL = [
  'Após uma larga experiência com mais de 20 anos na produção agrícola de soja, a Nutrialy iniciou suas atividades em maio de 2002, com um processo de micronização da soja para atender segmentos diferenciados que vão de indústrias alimentícias que utilizam essas farinhas e extratos como ingredientes em seus produtos, até atacadistas de produtos naturais, empacotadores, distribuidores e varejistas. Nossos produtos são desenvolvidos a partir de matéria-prima rigorosamente selecionada desde o plantio com certificação, rastreabilidade e cultivada com procedimentos que associam alta tecnologia e respeito ao meio ambiente. Trabalhando exclusivamente com soja convencional livre de transgenia, entregamos os lotes de produtos com laudos técnicos de análises microscópicas, análise química, biológica, física, microbiológica e NGMO.',
  'A Nutrialy trabalha agora com o coração aprimorando ainda mais suas atividades com investimentos constantes em tecnologia e processos de automatização, ampliando assim sua capacidade de produção e aumentando seu portfólio com o lançamento de novos produtos, inclusive com a condição de atender demandas específicas de seus clientes.',
]

export const INST_TABS = [
  { id: 'missao', label: 'Missão', icon: 'Target', text: ['Agregar valor nutricional à alimentação de todos os povos, proporcionando um mundo melhor através de alimentos naturais e saudáveis, atuando com tecnologia de ponta e valorização dos talentos humanos, contribuindo com o desenvolvimento econômico e social do país.'] },
  { id: 'visao', label: 'Visão', icon: 'Eye', text: ['Ser a melhor indústria fornecedora de extratos e farinhas de soja do Brasil, priorizando a qualidade total através da rastreabilidade de todas as fases, do plantio certificado até a distribuição.'] },
  { id: 'valores', label: 'Valores', icon: 'Gem', text: [
    'Comportamento, atitude e decisões baseadas na ética, transparência, respeito, honestidade e responsabilidade corporativa e social, excelência inequívoca em todos os aspectos da empresa.',
    'Resultados originários da fidelidade de Deus, do esforço e do trabalho ecologicamente correto, economicamente viável, socialmente justo e culturalmente aceito.',
    'Foco no social, buscando a recuperação de seres humanos: (grupo Junco – Projeto CEAMI www.ceamimissoes.com.br).',
  ] },
  { id: 'localizacao', label: 'Localização', icon: 'MapPin', text: [] },
]

export const PARCERIA = {
  text: 'Em meados de 2008, nos associamos à um grupo empresarial mineiro (Grupo Junco), com a expectativa de melhorarmos nossa capacidade de gestão e aprimorarmos nossos métodos de penetração de mercado. A parceria está funcionando perfeitamente, estamos melhorando e ampliando nossa fábrica, ampliando nosso portifólio com lançamentos de novos produtos, mudando nossas embalagens e melhorando nossa marca, vamos aumentar nossa equipe de representantes e com essas medidas esperamos multiplicar nossa carteira de clientes.',
  certTitle: 'Fornecedor Certificado',
  certText: [
    'Nosso fornecedor de soja planta com exclusividade para a Nutrialy, está localizado numa região onde o solo é rico para plantio de soja, além disso estão dentro das conformidades ambientais necessárias para a produção sustentável.',
    'Certificado de conformidade pela SGS DO BRASIL LTDA, que atua no país desde 1938, conta com 2400 auditores qualificados e 125 anos de experiência.',
  ],
  certs: [
    'Certificado nº ABBA-001/07 rev.01 SGS do Brasil – 04/2006',
    'Certificado LO nº 034 – Licença Ambiental - 05/2004',
    'Instituto Estadual de Florestas – IEF',
    'Governo do Estado de Minas Gerais.',
  ],
}

export const SOJA = {
  lead: 'Soja é uma pequena maravilha do reino vegetal, proporcionando inúmeros derivados alimentícios ricos em nutrientes saudáveis e cujo feijão também é conhecido como “grão milagroso”.',
  slogan: 'Alimentação natural é... mais saúde!',
  intro: [
    'Domesticada pelos chineses há mais de cinco mil anos, a soja é um dos alimentos mais completos e versáteis que o homem conhece. Considerada um alimento funcional, fornece nutrientes ao organismo e traz benefícios para a saúde.',
    'No Brasil, apesar de o país ser um dos maiores produtores mundiais de grãos de soja, o consumo da soja praticamente se restringe ao óleo. Vários estudos têm demonstrado que o consumo de produtos derivados da soja está frequentemente associado com a redução do risco de inúmeras doenças, tais como câncer de esôfago, pulmão, próstata, mama e cólon retal, doenças cardiovasculares, osteoporose, diabetes, mal de Alzheimer e sintomas da menopausa (BARNES, S; KIM, H. & XU, J., 1999; STEINBERG, P., 1996).',
    'Estudos demonstram que, além de possuir alto valor nutricional, a soja auxilia na prevenção de doenças cardiovasculares, câncer, osteoporose e diabetes. Veja como ela pode agir em nosso corpo:',
  ],
  body: [
    { icon: 'Heart', h: 'Coração', t: 'a ingestão de proteína de soja reduz a taxa do mau colesterol (LDL). As gorduras predominantes no grão de soja são as poliinsaturadas e as monossaturadas, que não provocam obstrução de artérias.' },
    { icon: 'Ribbon', h: 'Mama e próstata', t: 'os fitoestrógenos, substâncias químicas presentes na soja e semelhantes ao hormônio feminino, reduzem o risco de câncer de mama e de próstata.' },
    { icon: 'Bone', h: 'Ossos', t: 'os fitoestrógenos podem aliviar sintomas decorrentes da falta de hormônios na menopausa e retardar a osteoporose.' },
    { icon: 'Activity', h: 'Intestino e pâncreas', t: 'suas fibras ajudam no funcionamento do intestino e na redução dos níveis de glicose no sangue de diabéticos.' },
  ],
  outro: 'O efeito anticarcinogênico da soja é atribuído aos inibidores da protease, porém as isoflavonas parecem ser os mais proeminentes anticarcinogênicos da soja. Os outros benefícios além dos correlacionados com a sua ação contra o câncer derivam principalmente da sua ação antioxidante, protegendo o organismo contra os danos celulares que levam ao envelhecimento. O teor de isoflavonas varia segundo a cor da soja, a parte morfológica da mesma (cotilédone, hipocotilédone e casca), a variedade (fatores genéticos) e as condições ambientais de cultivo (temperatura, umidade e solo).',
  fontes: [
    'Korea Research Institute of Bioscience and Biotechnology (KRIBB), Dong Koo YIM',
    'Departamento de Tocoginecologia, Escola Paulista de Medicina, UNIFESP, Kyung Koo HAN, Manoel Baptista C. GIRÃO, Edmund Chada BACARAT',
    'Departamento de Engenharia de Alimentos, FEA, UNICAMP, Cristiane Vieira FERREIRA',
  ],
  tabs: [
    { id: 'cancer', label: 'Câncer', text: [
      'Os grãos de soja contém um composto singular denominado genisteína, também chamado de fitoestrógino ou hormônio vegetal, que possui uma ação estrogênica moderada, a qual atua na prevenção de cânceres relacionados com o estrogênio.',
      'Pesquisas realizadas no Japão, nos Estados Unidos e na Europa têm mostrado que a ingestão diária de alimentos à base de soja como, por exemplo, o tofu (queijo de soja), missô, natto e tempe (especialidades da cozinha oriental) reduzem os riscos de cânceres de mama e de próstata em 50%.',
      'A soja e seus derivados também possuem uma ação preventiva quanto aos cânceres de cólon, reto, estômago e pulmão. Para que os tumores aumentem de tamanho, é necessário o desenvolvimento de novos vasos sanguíneos. O bloqueio desse processo é visto como uma maneira potencialmente importante para controlar o câncer. A genisteína inibe a formação desses vasos e, conseqüentemente, o desenvolvimento dos tumores cancerígenos.',
    ] },
    { id: 'colesterol', label: 'Colesterol', text: [
      'Os altos níveis de colesterol sanguíneo e do LDL-colesterol estão associados às doenças cardiovasculares, como infarto do miocárdio e arteriosclerose.',
      'Pesquisas da American Heart Association - AHA (Associação Americana do Coração) têm demonstrado que a ingestão de proteínas de soja reduzem as taxas de LDL-colesterol.',
      'Pacientes acompanhados durante quatro semanas por médicos da AHA e que tiveram a adição de proteínas da soja nas suas dietas - sem outra alteração - apresentaram uma redução nos níveis de LDL-colesterol em torno de 30%.',
      'Assim, a introdução de pequena quantidade de proteína de soja na dieta diária (cerca de 20g que equivalem a 50g de grãos) é suficiente para deixar o nosso sangue e coração em forma.',
    ] },
    { id: 'diabetes', label: 'Diabetes', text: [
      'As fibras da soja exercem importante papel na regulação dos níveis de glicose no sangue, pois retardam a sua absorção. Essa redução na velocidade de absorção da glicose auxilia no controle da diabetes.',
      'Há evidências de que o consumo de soja tem um efeito positivo no controle de outras doenças como hipertensão, litíase (cálculos biliares) e doenças renais.',
    ] },
    { id: 'ossos', label: 'Ossos', text: [
      'Com o envelhecimento, a perda de cálcio aumenta numa taxa crescente, resultando na osteoporose. Na menopausa, esse processo se agrava com a deficiência hormonal ovariana. Devido à sua ação estrogênica, a genisteína da soja pode auxiliar a manter a estrutura óssea.',
      'Exames de densiometria óssea comprovam que o consumo de soja retarda a osteoporose decorrente da idade, como também reduz significativamente a perda óssea total.',
    ] },
    { id: 'sabor', label: 'Sabor e Saúde', text: [
      'Entretanto, um único alimento não impedirá a manifestação de doenças, pois não é só de pão ou de soja que vive o homem. Porém a adição desse "grão sagrado" à dieta, em conjunto com um estilo saudável de vida, promoverá um aumento nas chances de prevenir doenças.',
    ] },
  ],
}

export const HUMANA = {
  categorias: [
    {
      title: 'Extrato de Soja Natural',
      items: [
        '100% soja, livre de lactose, colesterol, sacarose, caseína e glúten.',
        'Excelente substituto do leite em vitaminas, shakes e bebidas vegetais.',
        'Alta solubilidade e dispersibilidade, ideal para consumo diário.',
        'Produto não transgênico, com tratamento térmico e micronização.',
      ],
    },
    {
      title: 'Extratos Saborizados',
      items: [
        'Disponível em 15 sabores: Morango, Chocolate, Baunilha, Banana, Pêssego e mais.',
        'Opções com ou sem açúcar para diferentes perfis nutricionais.',
        'Prático para o preparo de shakes, vitaminas e bebidas funcionais.',
        'Rico em proteínas vegetais e aminoácidos essenciais.',
      ],
    },
    {
      title: 'Farinhas de Soja',
      items: [
        'Ideal para panificação, pães, bolos, massas, biscoitos e receitas funcionais.',
        'Farinha Ativa: clareia o miolo do pão, melhora a estabilidade da massa e reduz o tempo de forneamento.',
        'Farinha Inativa, Especial 80 Mesh e Kinako: enriquecimento proteico e alto teor de fibras.',
        'Finíssima granulometria e sabor suave para uso doméstico ou industrial.',
      ],
    },
  ],
}

export const ANIMAL = {
  categorias: [
    {
      title: 'Nutrição de pré-ruminantes',
      items: [
        'Substitui 100% proteínas de origem animal.',
        'Garante todos aminoácidos necessários para o completo desenvolvimento na fase de aleitamento.',
        'Rico em óleo facilitando a manipulação em fabricas de sucedâneos.',
        'Baixo nível de fibra.',
        'Fácil diluição, mesmo em água fria.',
      ],
    },
    {
      title: 'Nutrição de leitões',
      items: [
        'Substitui parcialmente proteínas de origem animal.',
        'Fonte de lisina natural.',
        'Fonte de ácido graxos essenciais.',
        'Baixo nível de fibra.',
        'Granulometria muito fina (passa 50% em malha de 80 mesh, e 100% em malha de 250 mesh).',
      ],
    },
    {
      title: 'Nutrição Pet',
      items: [
        'Fonte de ácidos graxos em dietas com alto nível de extrato etéreo.',
        'Baixo nível de fibra.',
        'Facilitador de extrusão.',
        'Granulometria adequada.',
        'Boa palatabilidade.',
        'Boa digestibilidade.',
      ],
    },
  ],
  usoTitle: 'Possibilidade de Uso',
  uso: [
    'Como fonte de ácidos graxos essenciais.',
    'Como fonte de proteína rica em lisina.',
    'Na formulação de sucedâneos lácteos para suínos e pré-ruminantes (bezerros, cabritos, cordeiros)',
    'Na formulação de dietas pré-iniciais para creche em suínos.',
    'Na formulação de alimentos para cães e gatos.',
    'Na formulação de dietas peletizadas (facilitador de peletização) – fator físico.',
  ],
  dieta: 'Soluções de Dieta',
  dietas: [
    {
      title: 'Sucedâneos lácteos (bezerros)',
      headers: ['Ingrediente', 'Quantidade kg'],
      rows: ['Extrato', 'Soro de leite', 'Acidificantes', 'Fosfato tri cálcico', 'Premix vitamínico'],
    },
    {
      title: 'Dieta de maternidade (leitões)',
      headers: ['Ingrediente', 'Quantidade kg'],
      rows: ['Milho moído', 'Soro de leite', 'Farinha de soja', 'Acidificante', 'Fosfato bicalcico', 'Sal', 'Premix vitamínico'],
    },
  ],
  empty: 'Nenhum produto foi cadastrado...',
}

// ---------- Produtos ----------
export const LINHAS = [
  { id: 'graos', label: 'Soja em grãos' },
  { id: 'extrato', label: 'Extrato de Soja' },
  { id: 'farinha', label: 'Farinha de Soja' },
  { id: 'animal', label: 'Nutrição Animal' },
]

const EMB = 'Sacos de papel multifolhado; revestido internamente com saco de polietileno, com peso líquido de 20 kg.'

const GRAOS = [
  { id: 'soja-em-graos', name: 'Soja em grãos', img: '/img/p_graos.jpg',
    desc: 'Grãos rigorosamente selecionados. Auxilia no combate de doenças, cardiovasculares, diabetes, obesidade, câncer. A soja deve ser incluída na alimentação, pois suas vantagens funcionais são de suma importância para o ser humano.',
    definicao: 'É um produto in natura, muito usado na culinária e em processos industriais. Produto não GMO.',
    aplicacao: 'Excelente ingrediente para culinária como, agregar ao feijão, farofas, saladas. Tem alto valor nutritivo.', embalagem: EMB },
  { id: 'soja-sem-casca-e-partida', name: 'Soja sem casca e partida', img: '/img/p_semcasca.jpg',
    desc: 'Soja in natura sem casca e partida. É processada a partir de grãos rigorosamente selecionados, submetidos a um tratamento térmico, descascamento, mantendo integralmente as características nutricionais do grão.',
    definicao: 'É um produto que já vem retirada toda casca do grão e em bandas (partidas) para facilitar na culinária e em processos industriais. Produto não transgênico.',
    aplicacao: 'Excelente ingrediente para culinária como, agregar ao feijão, farofas, saladas. Muito usada em barras de cereais por ter um alto valor nutritivo. Com a soja sem casca e partida é fabricado o salgadinho de soja, entre outros.', embalagem: EMB },
]

const EXT_DESC =
  'Obtido a partir de grãos rigorosamente selecionados, submetidos a um tratamento térmico, descascamento e micronização, mantém integralmente as características nutricionais do grão. Finíssima granulometria, elevada solubilidade, propriedades funcionais e nutricionais que melhoram a integridade estrutural dos produtos.'
const EXT_FUNC = [
  'Boa solubilidade e dispersibilidade, proporcionando melhor sabor e suculência.',
  'Excelente substituto econômico de leite pela compatibilidade entre as proteínas.',
  'As vantagens desta tecnologia no processamento de leite de soja (extrato hidrossolúvel) são: Produto 100% soja não contém colesterol, lactose, sacarose, caseína e glúten.',
]
const EXT_DEF = 'Pó fino de cor creme clara, sabor levemente adocicado. Sua alta estabilidade permite resistir as tensões provocadas nos alimentos aumentando o prazo de conservação e armazenamento. Produto não transgênico.'
const EXT_APL = 'Como suplemento alimentar adicionado ao leite, sucos e vitaminas. Também usado em formulações de shakes emagrecedores.'

export const SABORES = [
  { n: 'Pêssego', c: '#f9a66c', img: '/img/p_extrato_pessego.jpg' }, { n: 'Mamão Papaia', c: '#f68b3c' },
  { n: 'Manga', c: '#f7b52c' }, { n: 'Abacaxi com Hotelã', c: '#9ccc3c' },
  { n: 'Banana', c: '#f5d547' }, { n: 'Baunilha', c: '#efdcae' },
  { n: 'Morango', c: '#e8445a', img: '/img/p_extrato_morango.jpg' }, { n: 'Laranja com Acerola', c: '#f26b21' },
  { n: 'Abacaxi', c: '#f2c230' }, { n: 'Chá Verde', c: '#6aa84f' },
  { n: 'Chocolate', c: '#6b3e26', img: '/img/p_extrato_chocolate.jpg' }, { n: 'Açaí', c: '#5b2a6e' },
  { n: 'Uva', c: '#7a3b8f' }, { n: 'Graviola', c: '#c9dca5' }, { n: 'Maracujá', c: '#e9b200' },
]

const EXTRATOS = [
  { id: 'extrato-natural', name: 'Extrato de Soja Micronizado Integral Natural', img: '/img/p_extrato.jpg', desc: EXT_DESC, funcionais: EXT_FUNC, definicao: EXT_DEF, aplicacao: EXT_APL, embalagem: EMB },
  ...SABORES.map((s) => ({
    id: `extrato-${s.n}`, name: `Extrato de Soja Sabor ${s.n}`, img: s.img || '/img/p_extrato.jpg', color: s.c,
    desc: `Com ou sem açúcar. ${EXT_DESC}`, funcionais: EXT_FUNC, definicao: EXT_DEF, aplicacao: EXT_APL, embalagem: EMB,
  })),
]

const FARINHAS = [
  { id: 'farinha-inativa', name: 'Farinha de Soja Integral Micronizada Inativa', img: '/img/p_inativa.jpg',
    desc: 'Grãos rigorosamente selecionados, submetidos a um tratamento térmico e micronização mantendo integralmente as características nutricionais do grão. Possui todos os aminoácidos essenciais, além de ser rica em fibras, proteínas e ferro. Contém vitaminas do complexo B, isoflavonas, ácidos graxos poliinsaturados e é fonte de cálcio.',
    definicao: 'Pó fino de cor creme escuro, sabor suave a adocicado. Produto não transgênico.',
    aplicacao: 'Agregada à farinha de trigo convencional, obtém-se excelentes resultados. Também usado em formulações de shakes emagrecedores.', embalagem: EMB },
  { id: 'farinha-ativa', name: 'Farinha de Soja Integral Micronizada Ativa', img: '/img/p_ativa.jpg',
    desc: 'Tem a função de clarear a parte interna (miolo) do pão. Melhora a estabilidade da massa de produtos assados e reduz o tempo de forneamento. Finíssima granulometria, elevada solubilidade, propriedades funcionais e nutricionais que mantém e melhoram a integridade estrutural dos produtos comestíveis.',
    definicao: 'Pó fino de cor creme claro, com umidade inferior a 7%. Produto não transgênico.',
    aplicacao: 'Usada em formulações industriais de produtos assados, pães, bolos, etc.', embalagem: EMB },
  { id: 'farinha-kinako', name: 'Farinha de Soja Integral Torrada (Kinako)', img: '/img/p_kinako.jpg',
    desc: 'Torrada e micronizada a partir do grão integral (casca, gérmem e todos os nutrientes), mantendo naturalmente o alto teor de proteínas, fibras e os outros benefícios da soja.',
    definicao: 'Pó fino de cor creme escuro, sabor levemente adocicado (lembrando o sabor de amendoim torrado). Produto não transgênico.',
    aplicacao: 'Pode ser adicionado ao iogurte, vitaminas, pães, tortas, bolos e outros.', embalagem: EMB },
  { id: 'farinha-especial', name: 'Farinha de Soja Especial Integral', img: '/img/p_especial.jpg',
    desc: 'Sistema de micronização utilizando alta tecnologia para obtenção de granulometria de 80 mesh, para atender demandas industriais específicas. Possui todos os aminoácidos essenciais, além de ser rica em fibras, proteínas e ferro. Contém vitaminas do complexo B, isoflavonas, ácidos graxos poliinsaturados e é fonte de cálcio.',
    definicao: 'Pó fino de cor creme claro, sabor suave a adocicado. Produto não transgênico.',
    aplicacao: 'Usada em formulações industriais de biscoitos, bombons, pães, etc.', embalagem: EMB },
  { id: 'fibra-de-soja', name: 'Fibra de Soja', img: '/img/p_fibra.jpg',
    desc: 'Obtida através da micronização da casca da soja inativada.',
    definicao: 'Pó fino de cor creme claro.',
    aplicacao: 'Adicionada ao leite, sucos, vitaminas, sopas, biscoitos, farofas, pães, massas, bolos, wafers e empanados.', embalagem: EMB },
]

export const PRODUTOS = {
  graos: GRAOS.map((p) => ({ ...p, cat: 'graos' })),
  extrato: EXTRATOS.map((p) => ({ ...p, cat: 'extrato' })),
  farinha: FARINHAS.map((p) => ({ ...p, cat: 'farinha' })),
  animal: [],
}
export const ALL_PRODUCTS = [...PRODUTOS.graos, ...PRODUTOS.extrato, ...PRODUTOS.farinha]

// ---------- Receitas ----------
export const RECEITAS = [
  { id: 'hamburguer', title: 'Hamburguer de Soja', img: '/img/rec_burger.jpg',
    ing: [{ items: ['1 xícara (chá) de proteína de soja', '2 copos de água morna', '1 ovo', '1 pitada de sal', '2 dentes de alho amassado(s)', '7 colheres (sopa) de farinha de trigo', '1 colher (sopa) de salsinha picada', '1/2 xícara (chá) de cebola ralada', '1 colher (café) de orégano', '1 pitada de pimenta-do-reino branca', '1 pitada de cominho'] }],
    prep: [{ items: ['Hidrate a proteína na água morna, por 20 minutos. Escorra toda a água e esprema bem o excesso de água e misture os demais ingredientes, incluindo a salsinha picada. Modele os hambúrgueres e frite em um pouco de óleo.'] }] },
  { id: 'graos-cozidos', title: 'Grãos de Soja Cozidos', img: '/img/p_graos.jpg',
    ing: [{ items: ['2 xícaras (chá) de grãos de soja escolhidos, sem lavar', '8 xícaras (chá) de água'] }],
    prep: [{ items: ['Ferver três xícaras (chá) de água e, cozinhar os grãos por cinco minutos, contados a partir da segunda fervura.', 'Escorrer a água e promover o choque térmico, em água fria, lavando os grãos, como descrito para o extrato.', 'Escorrer a água e colocar a soja de molho com três xícaras (chá) de água fria, por oito horas, aproximadamente.', 'Escorrer os grãos e separar as cascas.', 'Cozinhar por uma hora em panela aberta, ou por 20 minutos em panela de pressão, adicionando uma colher (sopa) de óleo de soja.'] }] },
  { id: 'granola', title: 'Granola com Kinako', img: '/img/rec_granola.jpg',
    ing: [{ items: ['2 colheres (sopa) da granola Nutrialy', '2 colheres de kinako Nutrialy', '1 potinho de iogurte ou ½ xícara (chá) de leite', '1 colher (sopa) de mel, açúcar ou adoçante, na quantidade desejada'] }],
    prep: [{ items: ['Colocar em uma tigela todos os ingredientes secos; adicionar o iogurte ou leite.'] }],
    note: ['Observação: Se desejar, adicionar uma fruta de sua preferência, picada.', 'Rendimento: Uma porção'] },
  { id: 'farinha-de-soja', title: 'Farinha de Soja', img: '/img/p_inativa.jpg',
    ing: [{ items: ['Soja Nutrialy® em grãos escolhidos e sem lavar.'] }],
    prep: [{ items: ['Adicionar a soja Nutrialy em água fervente, conforme descrito para o extrato de soja "leite de soja", e cozinhar por cinco minutos.', 'Escorrer bem os grãos e colocá-los para secar sobre um pano de algodão limpo e seco ou sobre papel toalha, por cerca de uma hora.', 'Torrar os grãos, no forno em fogo baixo por cerca de uma hora, mexendo sempre com o auxílio de colher de pau (como para torrar amendoim).', 'Triturar os grãos torrados no liquidificador ou em máquina de moer carne.', 'Peneirar a farinha obtida, utilizando uma peneira fina e, guardá-la em vasilha seca e tampada.'] }] },
  { id: 'cereais-kinako', title: 'Cereais com Kinako', img: '/img/p_kinako.jpg',
    ing: [{ items: ['1/3 de xícara (chá) da fruta de sua preferência, picada', '3 colheres (sopa) de aveia em flocos', '2 colheres de kinako', '4 colleres de flocos de cereais', '1 colher de chá de uvas passas (opcional)', '1/3 copo de leite', 'Se necessário, adoçar com mel, açúcar ou adoçante'] }],
    prep: [{ items: ['Colocar, em uma tigela, todos os ingredientes secos; adicionar o leite'] }],
    note: ['Rendimento: Uma porção'] },
  { id: 'soja-frita', title: 'Soja Frita', img: '/img/p_semcasca.jpg',
    ing: [{ items: ['1 xícara (chá) de soja escolhida e seca', '3 colheres (sopa) de sal', '2 litros de água', 'óleo de soja para fritura'] }],
    prep: [{ items: ['ferver um litro e meio de água e colocar os grãos e contar cinco minutos a partir da nova fervura; escorrer a água e lavar os grãos em água corrente;', 'colocar os grãos de molho, por oito horas, em uma quantidade de água fria correspondente a três xícaras (chá);', 'transferir os grãos para uma peneira (tipo escorredor de macarrão) e descascá-los sob água corrente, esfregando-os entre as mãos, para separar as cascas;', 'cozinhar os grãos descascados por 15 minutos em panela aberta com três vezes o volume de água, adicionando o sal. A contagem do tempo inicia-se após a fervura;', 'descartar a água do cozimento e escorrer os grãos em peneira; secar os grãos escorridos sobre pano de algodão limpo ou toalha de papel;', 'colocar o óleo para aquecer em uma panela funda;', 'fritar os grãos até que a espuma formada desapareça e os grãos comecem a dourar;', 'retirar os grãos fritos, escorrendo o excesso de óleo e colocá-los sobre papel absorvente;', 'guardar a soja frita, em vasilha fechada.'] }],
    note: ['Rendimento: aproximadamente 200g'] },
  { id: 'macarrao', title: 'Macarrão de Soja', img: '/img/rec_pasta.jpg',
    ing: [{ items: ['3 xícaras (chá) de farinha de trigo (400g)', '1 xícara (chá) de farinha de soja', '1 ovo', '1 colher (café) de sal', '1 colher (sopa) de óleo de soja', '150 ml (1 copo americano) de água morna'] }],
    prep: [
      { items: ['Em um recipiente fundo (bacia) adicionar as farinhas de trigo e soja previamente peneiradas, o ovo inteiro e a amassar com o auxílio das mãos;', 'adicionar o sal, o óleo, e a água morna aos poucos e, continuar amassando até se obter uma liga completa da massa, ou seja quando não mais ficar resíduo de massa aderido às mãos;', 'cortar a massa em porções;', 'cilindrar, em máquina manual própria para massas, por três vezes consecutivas, iniciando pela regulagem (grossa) do cilindro e passando, em seguida, pelas regulagens intermediária e fina;', 'espalhar a massa sobre uma superfície lisa (pedra mármore ou mesa de fórmica) polvilhada com farinha de trigo;', 'salpicar farinha de trigo sobre as porções de massa já abertas e deixar secar;', 'cortar a massa no cilindro de escolha (espaguete ou talharim) da máquina manual. O ponto de corte da massa se dá quando as bordas começam a levantar-se. A massa não deve ser cortada muito seca;', 'depois de cortada a massa, espalhar as tiras de macarrão sobre uma superfície lisa (pedra mármore ou mesa de fórmica) polvilhada com farinha de trigo;', 'deixar secar totalmente, ou se preferir cozinhar em seguida como massa tipo (fresca).'] },
      { h: 'Cozimento do macarrão', items: ['Em uma panela funda colocar água (suficiente para o cozimento de 500g de macarrão) para ferver e adicionar ½ colher (sopa) de sal e ½ colher (sopa) de óleo de soja;', 'após levantar a fervura adicionar as tiras de massa cortadas;', 'quando levantar a fervura novamente contar de 3 a 4 minutos, nesse ponto o cozimento do macarrão será (ao dente), ou seja com uma consistência mais firme.'] },
    ],
    note: ['Rendimento: aproximadamente 500g ou 4 porções'] },
  { id: 'almondegas', title: 'Almondegas de Soja', img: '/img/rec_esfirra.jpg',
    ing: [
      { h: 'Massa', items: ['2 e 1/2 xícaras (chá) de resíduo de soja', '2 colheres (sopa) de farinha de trigo', '2 colheres (sopa) de cheiro verde picado', '1 colher (sopa) de cebola picada', 'sal (a gosto)', 'óleo de soja (fritura das almôndegas)'] },
      { h: 'Molho', items: ['1 xícara (chá) de tomates picados sem sementes', '2 colheres (sopa) de extrato de tomates', '2 colheres (sopa) de cebola picada', '2 colheres (sopa) de cheiro verde picado', '3 colheres (sopa) de óleo de soja', '3 xícaras (chá) de água', 'sal, alho e pimenta (a gosto)'] },
    ],
    prep: [
      { h: 'Massa', items: ['Em um recipiente pequeno (bacia) misturar os ingredientes da massa, formar os bolinhos e, fritar em óleo quente.', 'Após a fritura, deixar as almôndegas sobre folha de papel absorvente.'] },
      { h: 'Molho', items: ['Refogar em óleo quente o alho, a cebola e o tomate, mexendo sempre.', 'Acrescentar o extrato de tomate, o sal e a água.', 'Tampar a panela, abaixando o fogo após a fervura.', 'Cozinhar por cinco minutos.', 'Desligar o fogo e adicionar o cheiro verde.', 'Arrumar as almôndegas em uma travessa e cobri-las com o molho.', 'Servir em seguida.'] },
    ] },
  { id: 'esfirras', title: 'Esfirras de Soja', img: '/img/rec_esfirra.jpg',
    ing: [
      { h: 'Massa', items: ['2 xícaras (chá) de resíduo de soja', '3 colheres (sopa) de fermento para pão', '6 xícaras (chá) de farinha de trigo', '2 colheres (sopa) de açúcar', '2 colheres (chá) de sal', '1/2 copo de óleo (150 ml)', '1/2 copo de água morna'] },
      { h: 'Recheio', items: ['1 xícara (chá) de PVT', '2 xícaras (chá) de água fervente', '1 tablete de caldo de carne', '3 tomates sem sementes', '2 colheres (sopa) de óleo de soja', '1 cebola picada', '2 dentes de alho', '1 colher (sopa) de extrato de tomate', 'Cheiro verde'] },
    ],
    prep: [
      { h: 'Massa', items: ['Dissolver o fermento em água morna. Juntar o açúcar, o sal, o óleo e o resíduo.', 'Adicionar aos poucos a farinha de trigo e amassar.', 'Formar bolinhas, com a massa obtida, e deixá-las sobre uma superfície limpa.'] },
      { h: 'Recheio', items: ['Hidratar a PVT, com as duas xícaras de água quente, por aproximadamente 10 minutos.', 'Espremer a PVT, numa peneira (tipo escorredor de macarrão), para retirar o excesso de água.', 'Refogar o alho e a cebola no óleo já aquecido e adicionar o caldo de carne e o extrato de tomate.', 'Juntar os tomates picados (miúdos) e a PVT hidratada.', 'Por último acrescentar o cheiro verde.'] },
      { h: 'Preparo das esfirras', items: ['Abrir as bolinhas da massa na palma da mão.', 'Rechear com o PVT previamente preparado.', 'Fechar as esfirras na forma de um triângulo.', 'Colocar as esfirras em assadeiras previamente untadas e polvilhadas com farinha de trigo.', 'Assar em forno pré-aquecido, em temperatura média.'] },
    ] },
]

export const SUSTENTA = [
  'A Nutrialy está começando a discutir sobre o tema “desenvolvimento sustentável”, por entender que esse é o melhor caminho para o crescimento com qualidade.',
  'O desenvolvimento sustentável é aquele que atende às necessidades do presente sem comprometer a possibilidade de as gerações futuras atenderem às suas próprias necessidades. Uma das primeiras ações além da questão do meio ambiente como, coleta de lixo seletiva, foi criado um canal de comunicação com o cliente.',
]
export const SUSTENTA_CTA = 'e faça suas SUGESTÕES, RECLAMAÇÕES E ELOGIOS.'
export const SUSTENTA_END = 'O diferencial da Empresa Social Sustentável é que a viabilidade econômica é acompanhada de transparência ética, responsabilidade sócio-ambiental e acima de tudo, crescimento sustentável. Este é o desafio futuro que se desenha agora para todos nós, não como consumidores conscientes, clientes personalizados ou cidadãos de direitos, mas, como seres humanizados.'

export const CONTATO = {
  motivos: ['Critica', 'Duvida', 'Procuro por produto', 'Quero ser distribuidor', 'Quero ser um RCA', 'Sugestao', 'Outros'],
  estados: ['Acre', 'Alagoas', 'Amazonas', 'Amapá', 'Bahia', 'Ceará', 'Distrito Federal', 'Espírito Santo', 'Goías', 'Maranhão', 'Minas Gerais', 'Mato Grosso do Sul', 'Mato Grosso', 'Pará', 'Paraíba', 'Pernambuco', 'Piauí', 'Paraná', 'Rio de Janeiro', 'Rio Grande do Norte', 'Rondonia', 'Roraima', 'Rio Grande do Sul', 'Santa Catarina', 'Sergipe', 'São Paulo', 'Tocantins'],
  conheceu: ['Google', 'Jornal', 'Revista', 'Telefisão', 'Rádio', 'Mala direta', 'Indicação de amigos', 'Outros'],
}
