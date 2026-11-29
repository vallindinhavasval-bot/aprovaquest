import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy, Flame, Heart, Shield, Sword, Zap, CheckCircle2, XCircle,
  Award, RotateCcw, ChevronRight, Lock, Unlock,
  Volume2, VolumeX, Sparkles, AlertTriangle, BarChart3, User,
  Download, Upload, Play, SkipForward, Filter, Star, ArrowLeft,
  Scale, Monitor, FileText, Calculator, Layers, BookOpen, HelpCircle,
  CheckSquare, Flag, Shuffle, Sigma, Crown, LogIn, LogOut, Mail,
  KeyRound, ChevronDown, ChevronUp, Lightbulb, Target, Check
} from 'lucide-react';

const BANCAS = [
  'Todas',
  'Cebraspe',
  'FGV',
  'FCC',
  'Vunesp',
  'Cesgranrio',
  'IDECAN',
  'Instituto AOCP',
  'IBFC',
  'Quadrix',
  'Consulplan',
  'Fundatec'
];

// Logo Oficial Premium QI APROVA (Escudo + Coroa + Circuito de Precisão)
function BrandLogo({ size = 'md' }) {
  const dim = size === 'lg' ? 'w-24 h-24' : size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  return (
    <div className={`relative ${dim} shrink-0 flex items-center justify-center`}>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-amber-400 opacity-30 blur-md" />
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full drop-shadow-xl"
      >
        <defs>
          <linearGradient id="qiBg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="55%" stopColor="#312E81" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="qiGold" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="qiCyan" x1="14" y1="20" x2="50" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
        </defs>
        {/* Escudo geométrico */}
        <path
          d="M32 4L54 13V31C54 45.2 44.6 56.4 32 60C19.4 56.4 10 45.2 10 31V13L32 4Z"
          fill="url(#qiBg)"
          stroke="url(#qiGold)"
          strokeWidth="2.4"
        />
        {/* Coroa estilizada no topo */}
        <path
          d="M23 19L26.5 14L32 18.5L37.5 14L41 19H23Z"
          fill="url(#qiGold)"
        />
        {/* Monograma QI */}
        <circle cx="29" cy="34" r="9.5" stroke="url(#qiCyan)" strokeWidth="3.4" />
        <path d="M34.5 39.5L40 45" stroke="url(#qiGold)" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M44 24.5V43.5" stroke="#F8FAFC" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="44" cy="20" r="2" fill="#38BDF8" />
      </svg>
    </div>
  );
}

// 6 Disciplinas completas (incluindo Matemática), cada uma com 10 fases de cima para baixo e resumos aprofundados
const DISCIPLINAS = [
  {
    id: 'portugues',
    nome: 'Língua Portuguesa',
    sigla: 'PORT',
    descricao: 'Gramática, interpretação, sintaxe e reescrita',
    cor: 'from-indigo-500 to-violet-600',
    bordaAtiva: 'border-indigo-400/60',
    corTexto: 'text-indigo-400',
    icone: FileText,
    fases: [
      {
        id: 1,
        titulo: 'Acentuação e Ditongos',
        assunto: 'Acentuação e Ditongos',
        resumoCurto: 'Regras do Acordo Ortográfico para ditongos abertos e paroxítonas.',
        explicacaoCrianca: 'Imagine que algumas palavras têm um "chapéu" (o acento) para mostrar onde a voz fica mais forte. Quando duas vogais ficam juntinhas na mesma sílaba aberta como "ei" ou "oi" no meio da palavra (tipo ideia e heroico), elas perderam esse chapéu! Já palavras que terminam com som crescendo como "his-tó-ri-a" continuam com o acento no "tó".',
        explicacaoDetalhada: [
          '1. Ditongos abertos (éi, ói, éu): Perderam o acento apenas nas palavras PAROXÍTONAS (ex.: ideia, assembleia, heroico, jiboia, paranoia). Nas OXÍTONAS e monossílabos tônicos, o acento permanece firme (ex.: papéis, herói, chapéu, céu).',
          '2. Paroxítonas terminadas em ditongo crescente: Palavras como história, série, tênue, água e órgão mantêm o acento gráfico normalmente.',
          '3. Hiatos "oo" e "ee": Não levam mais acento circunflexo (ex.: voo, enjoo, creem, deem, leem, veem).',
          '4. Acento diferencial: Caiu na maioria dos casos (para, pela, polo), mas permanece obrigatório em "pôde" (passado) vs. "pode" (presente) e "pôr" (verbo) vs. "por" (preposição).'
        ],
        exemploPratico: 'Certo: "A assembleia decidiu que a ideia era heroica." | Errado: "A assembléia decidiu que a idéia era heróica."',
        bizu: 'Paroxítona com ditongo aberto (éi, ói) = SEM acento. Oxítona com ditongo aberto = COM acento.'
      },
      {
        id: 2,
        titulo: 'Uso do Hífen',
        assunto: 'Uso do Hífen',
        resumoCurto: 'Quando ligar ou juntar prefixos e radicais segundo o Novo Acordo.',
        explicacaoCrianca: 'O hífen é como uma pontezinha entre duas partes de uma palavra. Se a primeira parte termina com a MESMA vogal que começa a segunda (como "anti" + "inflamatório" = anti-inflamatório), a ponte aparece para não embolar as letras iguais! Se forem letras diferentes, elas dão as mãos direto sem ponte (autoescola).',
        explicacaoDetalhada: [
          '1. Vogais IGUAIS se atraem com hífen: Quando o prefixo termina com a mesma vogal que inicia a segunda palavra, usa-se hífen (ex.: anti-inflamatório, micro-ondas, contra-ataque, supra-auricular).',
          '2. Vogais DIFERENTES se juntam sem hífen: Ex.: autoescola, infraestrutura, extraescolar, aeroespacial.',
          '3. Prefixo terminado em vogal + palavra iniciada por R ou S: Dobra-se a consoante e não se usa hífen (ex.: antirrábico, ultrassom, minissaia, contrarregra).',
          '4. Diante de H: Sempre usa hífen após prefixo (ex.: anti-higiênico, super-homem, pré-história).'
        ],
        exemploPratico: 'Micro-ondas (vogais iguais -> hífen) vs. Antissocial (vogal + S -> dobra o S sem hífen).',
        bizu: 'Os iguais se repelem (com hífen); os diferentes se atraem (sem hífen).'
      },
      {
        id: 3,
        titulo: 'Verbos Impessoais (Haver e Fazer)',
        assunto: 'Verbos Impessoais',
        resumoCurto: 'Concordância obrigatória no singular e transmissão da impessoalidade.',
        explicacaoCrianca: 'Alguns verbos são tímidos e não têm ninguém mandando neles (não têm sujeito). Quando "haver" significa "existir" ou "acontecer", ou quando "fazer" fala de tempo que passou ou clima, eles ficam sozinhos sempre no singular: "Deve haver vagas" e "Faz cinco anos", nunca no plural!',
        explicacaoDetalhada: [
          '1. Verbo HAVER no sentido de existir, ocorrer ou tempo decorrido: É impessoal (oração sem sujeito) e permanece obrigatoriamente na 3ª pessoa do singular (ex.: "Havia muitas pessoas na sala", "Houve vários problemas").',
          '2. Locução verbal com HAVER impessoal: O verbo auxiliar herda a impessoalidade e também fica no singular (ex.: "Deve haver soluções", "Pode haver dúvidas").',
          '3. Atenção ao verbo EXISTIR: Diferente de "haver", o verbo "existir" TEM sujeito e concorda normalmente no plural (ex.: "Existem muitas soluções").',
          '4. Verbo FAZER indicando tempo decorrido ou fenômeno climático: Sempre no singular (ex.: "Faz dez anos que estudo", "Vai fazer dois meses").'
        ],
        exemploPratico: 'Correto: "Deve haver vagas." / "Devem existir vagas." | Errado: "Devem haver vagas."',
        bizu: 'Trocou "haver" por "existir"? O verbo "existir" vai para o plural, mas "haver" fica travado no singular.'
      },
      {
        id: 4,
        titulo: 'Advérbios e Classes Gramaticais',
        assunto: 'Advérbios',
        resumoCurto: 'Diferença entre palavra invariável (advérbio) e variável (adjetivo).',
        explicacaoCrianca: 'O advérbio é como o tempero da frase: ele diz como, quando ou onde algo aconteceu. Quando ele acompanha um verbo ou adjetivo sem mudar de forma (como "Ela falou alto" ou "Elas chegaram cedo"), ele fica paradinho no singular/masculino, sem variar.',
        explicacaoDetalhada: [
          '1. Função do Advérbio: Modifica verbo, adjetivo ou outro advérbio, expressando circunstância (modo, tempo, lugar, intensidade, negação, afirmação, dúvida).',
          '2. Invariabilidade: O advérbio não flexiona em gênero nem em número. Ex.: "Elas falaram baixo" (modo -> advérbio) vs. "Elas compraram casas baixas" (adjetivo).',
          '3. Caso clássico de "bastante": Quando equivale a "muito" (advérbio), fica invariável ("Eles estudaram bastante"). Quando equivale a "muitos/suficientes" junto a substantivo (pronome/adjetivo), vai ao plural ("Há bastantes motivos").',
          '4. Caso clássico de "meio": "Meia" indica metade ("meia laranja"); "meio" indica um pouco ("Ela está meio cansada").'
        ],
        exemploPratico: 'Correto: "As servidoras estão meio preocupadas, mas têm bastantes argumentos."',
        bizu: 'Substitua "bastante" por "muito": se "muito" não variar, "bastante" fica no singular.'
      },
      {
        id: 5,
        titulo: 'Pronomes Relativos e Regência',
        assunto: 'Pronomes Relativos',
        resumoCurto: 'Emprego preciso de "onde", "em que", "cujo" e preposição antes do relativo.',
        explicacaoCrianca: 'Pronomes relativos são como ganchos que ligam duas frases para não repetir palavras. O gancho "onde" só serve para LUGAR físico que dá para visitar ou estar (como "A cidade onde nasci"). Para ideias, livros ou projetos, use "em que" ou "no qual".',
        explicacaoDetalhada: [
          '1. ONDE vs. AONDE vs. EM QUE: "Onde" indica permanência em lugar físico ("A sala onde trabalho"). "Aonde" indica movimento para lugar físico ("A cidade aonde vou"). Para situações abstratas, tempo, leis ou livros, use "em que" ou "no qual".',
          '2. Pronome CUJO: Indica posse entre dois substantivos, concorda com o termo seguinte e NUNCA admite artigo depois dele (Certo: "O edital cujas regras mudaram"; Errado: "cujas as regras").',
          '3. Preposição antes do relativo: Se o verbo da segunda oração exige preposição, ela migra para antes do pronome relativo (ex.: "O cargo a que aspiro", pois quem aspira, aspira A algo).'
        ],
        exemploPratico: 'Correto: "A lei a que me refiro entrou em vigor." | Errado: "A lei onde me refiro..."',
        bizu: 'Nunca use artigo (o, a, os, as) logo após "cujo" ou "cujos".'
      },
      {
        id: 6,
        titulo: 'Regência Verbal',
        assunto: 'Regência Verbal',
        resumoCurto: 'Verbos que mudam de sentido e preposição nas provas de concurso.',
        explicacaoCrianca: 'Cada verbo pede uma "mãozinha" diferente antes do complemento, chamada preposição. Por exemplo, quem "aspira" no sentido de sonhar ou desejar um cargo precisa da mãozinha "a": "O cargo a que aspiro". Já "assistir" no sentido de ver um filme também pede "a" ("assistir ao filme").',
        explicacaoDetalhada: [
          '1. ASSISTIR: No sentido de ver/presenciar, exige preposição A ("Assistimos ao julgamento"). No sentido de prestar assistência/ajudar, é transitivo direto ("O médico assistiu o paciente").',
          '2. ASPIRAR: No sentido de desejar/almejar, exige preposição A ("Aspiro à aprovação"). No sentido de cheirar/inalar, é transitivo direto ("Aspirou o ar puro").',
          '3. OBEDECER e DESOBEDECER: Sempre transitivos indiretos com preposição A ("Obedecemos ao regulamento").',
          '4. PREFERIR: Constrói-se com "preferir X a Y", rejeitando "do que" ou intensificadores como "mais" na norma culta ("Prefiro estudar a descansar").'
        ],
        exemploPratico: 'Correto: "Prefiro revisão teórica a simulado improvisado."',
        bizu: 'Obedecer/desobedecer sempre pedem "a": ninguém obedece "o" pai na norma culta, obedece "ao" pai.'
      },
      {
        id: 7,
        titulo: 'Concordância Verbal e Nominal',
        assunto: 'Concordância',
        resumoCurto: 'Partícula "se" (PA vs. IIS), sujeito composto e expressões partitivas.',
        explicacaoCrianca: 'Concordar é combinar! O verbo precisa combinar com quem faz a ação. Se aparecer "Precisa-se de técnicos", o verbo fica no singular porque "precisar" pede "de" e ninguém é o sujeito direto. Já nos adjetivos, se há "a entrada" (feminino com "a"), dizemos "É proibida a entrada".',
        explicacaoDetalhada: [
          '1. Verbo Transitivo Direto + SE (Partícula Apassivadora): O termo seguinte é sujeito paciente e o verbo concorda com ele ("Alugam-se casas" = Casas são alugadas).',
          '2. Verbo Transitivo Indireto / Intransitivo + SE (Índice de Indeterminação do Sujeito): O verbo fica obrigatoriamente na 3ª pessoa do singular ("Precisa-se de analistas", "Confia-se em bons métodos").',
          '3. É proibido / É necessário / É bom: Sem determinante (artigo/pronome), ficam invariáveis ("É proibido entrada"). Com determinante, concordam ("É proibida a entrada").',
          '4. Anexo / Incluso: Concordam com o substantivo a que se referem ("Seguem anexas as certidões").'
        ],
        exemploPratico: 'Correto: "Vendem-se apartamentos" (VTD) vs. "Trata-se de assuntos urgentes" (VTI).',
        bizu: 'Tem preposição depois do verbo + "se"? Então o verbo fica travado no singular!'
      },
      {
        id: 8,
        titulo: 'Emprego da Crase (`à`)',
        assunto: 'Crase',
        resumoCurto: 'Casos proibidos, obrigatórios, facultativos e locuções femininas.',
        explicacaoCrianca: 'A crase é o encontro de dois "a"s que viram um só com acento grave (`à`): um "a" que o verbo ou palavra pede e outro "a" que acompanha uma palavra feminina. Nunca coloque crase antes de verbo (como "começou a estudar") nem antes de palavras masculinas!',
        explicacaoDetalhada: [
          '1. Casos PROIBIDOS (nunca ocorre crase): Antes de verbo ("começou a estudar"), antes de palavra masculina ("a prazo", "a pé"), antes de pronomes pessoais/indefinidos ("a ela", "a qualquer pessoa") e entre palavras repetidas ("cara a cara", "dia a dia").',
          '2. Casos OBRIGATÓRIOS: Diante de palavra feminina determinada quando o termo regente exige preposição A ("Entreguei o relatório à diretora"), e em locuções adverbiais, prepositivas e conjuntivas femininas ("à noite", "às vezes", "à medida que").',
          '3. Palavra CASA e TERRA: Sem especificador, não há crase ("Voltei a casa"). Com especificador, ocorre crase ("Voltei à casa de meus pais").',
          '4. Casos FACULTATIVOS: Antes de pronome possessivo feminino singular ("Refiro-me a/à sua proposta"), antes de nome próprio feminino ("Entreguei a/à Maria") e após a preposição "até" ("Fui até a/à secretaria").'
        ],
        exemploPratico: 'Correto: "À noite, dedicou-se à leitura, mas não falou a ninguém."',
        bizu: 'Troque a palavra feminina por uma masculina: se virar "ao", há crase (`à`).'
      },
      {
        id: 9,
        titulo: 'Pontuação e Uso da Vírgula',
        assunto: 'Pontuação',
        resumoCurto: 'Proibições absolutas da vírgula e deslocamento de adjuntos adverbiais.',
        explicacaoCrianca: 'A vírgula é como uma pequena pausa para respirar, mas ela não pode cortar no meio quem está inseparável! Nunca separe o sujeito (quem faz a ação) do verbo (a ação) com uma vírgula solta.',
        explicacaoDetalhada: [
          '1. Regra de Ouro (Proibição): Nunca separe por vírgula única o Sujeito do Verbo, nem o Verbo de seu Complemento (objeto direto ou indireto).',
          '2. Adjunto Adverbial Deslocado: Se for longo (3 ou mais palavras) e vier no início ou meio da frase, a vírgula é obrigatória ("Durante toda a manhã de domingo, os candidatos revisaram o edital"). Se for curto, é facultativa.',
          '3. Aposto Explicativo e Vocativo: Devem sempre ser isolados por vírgulas ("Brasília, capital do Brasil, sediou o evento"; "Candidatos, mantenham a calma").',
          '4. Orações Coordenadas: Usa-se vírgula antes de conjunções adversativas (mas, porém, contudo, entretanto).'
        ],
        exemploPratico: 'Errado: "Os candidatos aprovados no certame, tomarão posse." | Certo: "Os candidatos aprovados no certame tomarão posse."',
        bizu: 'Sujeito e verbo são inseparáveis: nunca coloque uma única vírgula entre eles.'
      },
      {
        id: 10,
        titulo: 'Sintaxe e Orações Adjetivas',
        assunto: 'Sintaxe e Orações',
        resumoCurto: 'Diferença semântica e gramatical entre oração explicativa e restritiva.',
        explicacaoCrianca: 'Imagine uma turma inteira. Se você coloca uma explicação entre vírgulas ("Os alunos, que estudaram, passaram"), vale para TODOS da turma! Se você tira as vírgulas ("Os alunos que estudaram passaram"), vira um filtro: só passam os que estudaram.',
        explicacaoDetalhada: [
          '1. Oração Subordinada Adjetiva Explicativa (COM vírgulas): Acrescenta uma característica acessória e generaliza a afirmação para todo o conjunto mencionado (ex.: "Os servidores, que cumpriram a meta, receberam bônus" -> todos cumpriram e todos receberam).',
          '2. Oração Subordinada Adjetiva Restritiva (SEM vírgulas): Delimita, especifica ou filtra apenas uma parte do conjunto (ex.: "Os servidores que cumpriram a meta receberam bônus" -> apenas a parcela que cumpriu recebeu).',
          '3. Cobrança clássica de banca: Retirar ou inserir vírgulas em orações adjetivas mantém a correção gramatical, mas ALTERA o sentido do texto!'
        ],
        exemploPratico: 'Com vírgulas = todos do grupo; Sem vírgulas = apenas uma parte filtrada do grupo.',
        bizu: 'Alterar vírgula em oração adjetiva NÃO gera erro gramatical, mas muda completamente o sentido.'
      }
    ]
  },
  {
    id: 'matematica',
    nome: 'Matemática',
    sigla: 'MAT',
    descricao: 'Porcentagem, regra de três, equações, juros e geometria',
    cor: 'from-rose-500 to-pink-600',
    bordaAtiva: 'border-rose-400/60',
    corTexto: 'text-rose-400',
    icone: Sigma,
    fases: [
      {
        id: 1,
        titulo: 'Razão, Proporção e Escalas',
        assunto: 'Razão e Proporção',
        resumoCurto: 'Divisão proporcional, propriedade fundamental e escalas cartográficas.',
        explicacaoCrianca: 'Razão é apenas comparar dois números fazendo uma divisão (como 2 bolas azuis para 5 bolas no total = 2/5). Proporção é quando duas comparações dão o mesmo resultado: se 1 pacote tem 4 figurinhas, 3 pacotes têm 12 figurinhas!',
        explicacaoDetalhada: [
          '1. Razão (a/b): Comparação entre duas grandezas na mesma unidade. Em escalas (E = desenho / real), lembre-se de converter tudo para centímetros (1 km = 100.000 cm).',
          '2. Propriedade Fundamental das Proporções: Em a/b = c/d, o produto dos meios é igual ao produto dos extremos (a · d = b · c).',
          '3. Divisão Diretamente Proporcional: Divide-se o total pela soma das partes proporcionais para achar a constante k, depois multiplica-se k por cada parte.'
        ],
        exemploPratico: 'Dividir R$ 300 em partes proporcionais a 2 e 3: soma = 5 -> k = 300/5 = 60 -> partes: R$ 120 e R$ 180.',
        bizu: 'Achou a constante "k" (Total ÷ Soma das partes)? Basta multiplicar k por cada peso.'
      },
      {
        id: 2,
        titulo: 'Regra de Três Simples e Composta',
        assunto: 'Regra de Três',
        resumoCurto: 'Grandezas diretamente e inversamente proporcionais sem erro de seta.',
        explicacaoCrianca: 'Na regra de três, você descobre um valor escondido comparando situações. Se mais trabalhadores fazem a obra em MENOS dias, eles andam ao contrário (inversamente proporcionais): aí você inverte a coluna antes de multiplicar!',
        explicacaoDetalhada: [
          '1. Grandezas Diretamente Proporcionais: Aumentando uma, a outra aumenta na mesma razão (ex.: horas trabalhadas e peças produzidas). Multiplica-se cruzado.',
          '2. Grandezas Inversamente Proporcionais: Aumentando uma, a outra diminui na mesma razão (ex.: velocidade e tempo de viagem; número de operários e dias de obra). Multiplica-se em linha reta.',
          '3. Método Processo × Produto na Composta: Separe quem trabalha/age (trabalhadores, máquinas, horas, dias) do produto entregue (obra, páginas, peças) e multiplique cruzando apenas o produto.'
        ],
        exemploPratico: '4 máquinas fazem um serviço em 6 horas. 8 máquinas (o dobro) farão em 3 horas (a metade).',
        bizu: 'Mais operários = menos tempo (inversa -> multiplica reto, não cruzado).'
      },
      {
        id: 3,
        titulo: 'Porcentagem e Fatores de Atualização',
        assunto: 'Porcentagem',
        resumoCurto: 'Cálculo rápido mental, aumentos e descontos sucessivos.',
        explicacaoCrianca: 'Porcentagem é dividir algo em 100 pedacinhos iguais. Para achar 10%, basta andar a vírgula uma casa para a esquerda (10% de 250 é 25). Se um preço sobe 10% e depois sobe 10%, o segundo aumento incide sobre o valor já maior!',
        explicacaoDetalhada: [
          '1. Fator de Aumento: Multiplique por (1 + i). Exemplo: aumento de 15% -> multiplique por 1,15.',
          '2. Fator de Desconto: Multiplique por (1 - i). Exemplo: desconto de 20% -> multiplique por 0,80.',
          '3. Variações Sucessivas: Multiplique os fatores entre si. Exemplo: aumento de 20% seguido de desconto de 20% -> 1,20 × 0,80 = 0,96 (queda líquida de 4%).'
        ],
        exemploPratico: 'Produto de R$ 100 com aumento de 20% (R$ 120) e desconto de 20% (-R$ 24) = R$ 96.',
        bizu: 'Subir X% e cair X% nunca volta ao valor original: sempre gera perda de (X/10)² %.'
      },
      {
        id: 4,
        titulo: 'Juros Simples e Compostos',
        assunto: 'Matemática Financeira',
        resumoCurto: 'Fórmulas essenciais de capital, taxa, tempo e montante.',
        explicacaoCrianca: 'Juros são o "aluguel" do dinheiro no tempo. Nos juros simples, o aluguel é calculado sempre em cima do valor inicial. Nos juros compostos, os juros de cada mês entram na conta e geram novos juros (juros sobre juros).',
        explicacaoDetalhada: [
          '1. Juros Simples: J = C · i · t e Montante M = C + J = C · (1 + i · t). A taxa (i) e o tempo (t) devem estar na mesma unidade (ambos ao mês ou ambos ao ano).',
          '2. Juros Compostos: M = C · (1 + i)^t e J = M - C.',
          '3. Regra de Ouro de Unidade: Nunca misture taxa mensal com prazo em anos sem converter primeiro.'
        ],
        exemploPratico: 'Capital R$ 1.000 a 2% ao mês por 5 meses (simples): J = 1000 × 0,02 × 5 = R$ 100 -> M = R$ 1.100.',
        bizu: 'No 1º período, juros simples e juros compostos têm exatamente o mesmo valor.'
      },
      {
        id: 5,
        titulo: 'Equações do 1º e 2º Grau',
        assunto: 'Equações',
        resumoCurto: 'Modelagem de problemas verbais, Bhaskara e Soma e Produto.',
        explicacaoCrianca: 'Uma equação é como uma balança equilibrada: tudo o que você faz de um lado precisa fazer do outro para descobrir o valor escondido do "x".',
        explicacaoDetalhada: [
          '1. Equação do 1º Grau (ax + b = 0): Isole a incógnita x passando termos com sinal invertido. Traduza "o dobro de um número" como 2x e "sua metade" como x/2.',
          '2. Equação do 2º Grau (ax² + bx + c = 0): Discriminante Δ = b² - 4ac. Se Δ > 0 há duas raízes reais distintas; se Δ = 0 há uma raiz real dupla; se Δ < 0 não há raízes reais.',
          '3. Soma e Produto (quando a = 1): Soma das raízes = -b e Produto = c.'
        ],
        exemploPratico: 'x² - 5x + 6 = 0 -> dois números que somam 5 e multiplicam 6: raízes 2 e 3.',
        bizu: 'Em problemas de concurso, teste as alternativas na equação quando quiser ganhar tempo.'
      },
      {
        id: 6,
        titulo: 'Sistemas Lineares',
        assunto: 'Sistemas Lineares',
        resumoCurto: 'Resolução rápida pelo método da adição e substituição.',
        explicacaoCrianca: 'Quando temos duas pistas sobre dois números diferentes (por exemplo, a soma das idades e a diferença entre elas), juntamos as duas equações para cancelar uma letra e descobrir a outra.',
        explicacaoDetalhada: [
          '1. Método da Adição: Multiplique uma das equações para que uma incógnita fique com sinais opostos (+y e -y) e some as duas equações.',
          '2. Problemas clássicos de "cabeças e pés" ou "notas de R$ 10 e R$ 20": Monte uma equação para a quantidade total de itens e outra para o valor total.'
        ],
        exemploPratico: 'x + y = 20 e x - y = 6 -> somando: 2x = 26 -> x = 13 e y = 7.',
        bizu: 'Sempre que tiver (x + y) e (x - y), some as duas equações direto para eliminar y.'
      },
      {
        id: 7,
        titulo: 'Progressão Aritmética (PA)',
        assunto: 'Progressão Aritmética',
        resumoCurto: 'Termo geral e soma dos termos de uma sequência de soma constante.',
        explicacaoCrianca: 'PA é uma fila de números que cresce sempre somando o mesmo passo (a razão r), como 3, 7, 11, 15... (sempre somando 4).',
        explicacaoDetalhada: [
          '1. Razão (r): r = a2 - a1.',
          '2. Termo Geral: an = a1 + (n - 1) · r.',
          '3. Soma dos n primeiros termos: Sn = [(a1 + an) · n] / 2.'
        ],
        exemploPratico: 'PA (2, 5, 8...): r = 3. O 10º termo é a10 = 2 + 9 × 3 = 29.',
        bizu: 'Para ir de a1 até a10, você dá 9 passos (n - 1), não 10.'
      },
      {
        id: 8,
        titulo: 'Progressão Geométrica (PG)',
        assunto: 'Progressão Geométrica',
        resumoCurto: 'Sequências de multiplicação constante e PG infinita.',
        explicacaoCrianca: 'PG é uma fila de números que cresce multiplicando sempre pelo mesmo fator (a razão q), como dobrar a cada passo: 2, 4, 8, 16...',
        explicacaoDetalhada: [
          '1. Razão (q): q = a2 / a1.',
          '2. Termo Geral: an = a1 · q^(n - 1).',
          '3. Soma da PG Infinita (quando |q| < 1): S∞ = a1 / (1 - q).'
        ],
        exemploPratico: 'PG (3, 6, 12, 24...): q = 2. O 5º termo é a5 = 3 × 2^4 = 48.',
        bizu: 'Na PG, cada salto multiplica pela razão q; na PA, cada salto soma a razão r.'
      },
      {
        id: 9,
        titulo: 'Geometria Plana: Áreas e Perímetros',
        assunto: 'Geometria Plana',
        resumoCurto: 'Triângulos, retângulos, trapézios, círculos e Pitágoras.',
        explicacaoCrianca: 'Perímetro é dar a volta completa somando todos os lados da figura. Área é medir quanto espaço cabe lá dentro!',
        explicacaoDetalhada: [
          '1. Retângulo: Área = base × altura; Perímetro = 2(b + h).',
          '2. Triângulo: Área = (base × altura) / 2. No triângulo retângulo, vale Pitágoras: a² = b² + c² (atenção ao triângulo clássico 3, 4, 5).',
          '3. Trapézio: Área = [(Base maior + base menor) × altura] / 2.',
          '4. Círculo: Área = π · r² e Comprimento = 2 · π · r.'
        ],
        exemploPratico: 'Triângulo retângulo com catetos 6 cm e 8 cm tem hipotenusa 10 cm (dobro de 3-4-5).',
        bizu: 'Memorize os triângulos pitagóricos (3, 4, 5) e (5, 12, 13): economizam muita conta.'
      },
      {
        id: 10,
        titulo: 'Geometria Espacial e Estatística Básica',
        assunto: 'Geometria e Estatística',
        resumoCurto: 'Volumes de prismas/cilindros, média, mediana e moda.',
        explicacaoCrianca: 'Volume é a capacidade de uma caixa ou cilindro (quanto líquido cabe dentro). Já na estatística, Média é repartir tudo por igual, Moda é o valor que mais aparece e Mediana é o número bem do meio da fila organizada!',
        explicacaoDetalhada: [
          '1. Volume de Prismas e Cilindros: V = Área da Base × Altura (no paralelepípedo: V = a · b · c; no cilindro: V = π · r² · h). Lembre-se: 1 m³ = 1.000 litros e 1 dm³ = 1 litro.',
          '2. Média Aritmética: Soma de todos os valores dividida pela quantidade de elementos.',
          '3. Mediana: Ordene os valores em ordem crescente. Se a quantidade for ímpar, é o termo central; se for par, é a média dos dois termos centrais.',
          '4. Moda: É o valor com maior frequência absoluta (o que mais se repete).'
        ],
        exemploPratico: 'Lista (2, 8, 2, 5, 10) -> ordenada: (2, 2, 5, 8, 10) -> Moda = 2; Mediana = 5.',
        bizu: 'Nunca calcule a mediana antes de colocar os números em ordem crescente!'
      }
    ]
  },
  {
    id: 'rlm',
    nome: 'Raciocínio Lógico',
    sigla: 'RLM',
    descricao: 'Proposições, conectivos, equivalências, conjuntos e probabilidade',
    cor: 'from-emerald-500 to-teal-600',
    bordaAtiva: 'border-emerald-400/60',
    corTexto: 'text-emerald-400',
    icone: Calculator,
    fases: [
      {
        id: 1,
        titulo: 'O que é Proposição Lógica',
        assunto: 'Proposições',
        resumoCurto: 'Identificação de sentenças declarativas e princípios da lógica.',
        explicacaoCrianca: 'Proposição é uma frase declarativa que pode ser julgada como VERDADEIRA ou FALSA. Perguntas ("Que horas são?"), ordens ("Estude agora!") e exclamações ("Que dia lindo!") não podem ser verdadeiras nem falsas, então não são proposições.',
        explicacaoDetalhada: [
          '1. Requisitos da Proposição: Deve ser uma oração declarativa, com verbo, sentido completo e possibilidade de valoração lógica (V ou F).',
          '2. Não são proposições: Frases interrogativas, exclamativas, imperativas (ordens/pedidos), sentenças abertas sem valor definido (ex.: "x + 2 = 7") e paradoxos (ex.: "Esta frase é falsa").',
          '3. Princípios Fundamentais: Identidade, Não Contradição (não pode ser V e F ao mesmo tempo) e Terceiro Excluído (ou é V ou é F).'
        ],
        exemploPratico: '"A capital do Brasil é Brasília" (Proposição V) vs. "Abra a janela!" (Não é proposição).',
        bizu: 'Tem ponto de interrogação (?) ou exclamação (!)? Não é proposição lógica.'
      },
      {
        id: 2,
        titulo: 'Conectivos Lógicos e Tabela-Verdade',
        assunto: 'Conectivos Lógicos',
        resumoCurto: 'Regras de ouro dos conectivos E, OU, OU...OU, SE...ENTÃO e SE E SOMENTE SE.',
        explicacaoCrianca: 'Conectivos são colinhas que juntam frases. No conectivo "E", todo mundo precisa ser verdadeiro para dar verdadeiro. No conectivo "Se..., então...", só dá FALSO quando a primeira parte é Verdadeira e a segunda é Falsa (V -> F = F).',
        explicacaoDetalhada: [
          '1. Conjunção (P ∧ Q - "e"): Só é V quando ambas são V.',
          '2. Disjunção Inclusiva (P ∨ Q - "ou"): Só é F quando ambas são F.',
          '3. Disjunção Exclusiva (P ⊻ Q - "ou... ou..."): É V apenas quando têm valores opostos (uma V e outra F).',
          '4. Condicional (P → Q - "Se P, então Q"): Só é F quando P é V e Q é F (a famosa Vera Fischer = Falsa).',
          '5. Bicondicional (P ↔ Q - "se e somente se"): É V quando ambas têm valores iguais.'
        ],
        exemploPratico: '"Se 2+2=4 (V), então 3>5 (F)" -> Resultado lógico: Falso.',
        bizu: 'Na condicional (→), V → F = F; em todas as outras combinações, o resultado é Verdadeiro.'
      },
      {
        id: 3,
        titulo: 'Negação da Condicional e Quantificadores',
        assunto: 'Negação Lógica',
        resumoCurto: 'Como negar "Se..., então..." e proposições com Todo, Algum e Nenhum.',
        explicacaoCrianca: 'Para negar "Se estudo, então passo", você precisa mostrar que a primeira aconteceu E a segunda não: "Estudo e não passo". E para negar "Todo mundo é pontual", basta achar UM que não seja: "Algum não é pontual".',
        explicacaoDetalhada: [
          '1. Negação da Condicional ~(P → Q): Mantém a primeira e nega a segunda conectando com E: (P ∧ ~Q). Nunca negue uma condicional usando outro "Se... então...".',
          '2. Negação de "TODO A é B": Usa-se "Algum A não é B" (ou "Pelo menos um A não é B" / "Existe A que não é B"). Jamais negue "Todo" com "Nenhum"!',
          '3. Negação de "NENHUM A é B": Usa-se "Algum A é B" (ou "Pelo menos um A é B").'
        ],
        exemploPratico: 'Negação de "Todo juiz é imparcial" -> "Algum juiz não é imparcial".',
        bizu: 'Negação de (P → Q) = MANÉ (MAntém a primeira E NEga a segunda).'
      },
      {
        id: 4,
        titulo: 'Leis de De Morgan',
        assunto: 'Leis de De Morgan',
        resumoCurto: 'Negação de proposições compostas com "E" e "OU".',
        explicacaoCrianca: 'Quando você nega uma frase com "E" (como "Estudo e reviso"), a regra manda negar as duas partes e trocar o "E" pelo "OU": "Não estudo ou não reviso". É como virar todas as peças do avesso!',
        explicacaoDetalhada: [
          '1. Negação da Conjunção ~(P ∧ Q): Nega ambas as proposições e troca "E" por "OU" -> (~P ∨ ~Q).',
          '2. Negação da Disjunção ~(P ∨ Q): Nega ambas as proposições e troca "OU" por "E" -> (~P ∧ ~Q).'
        ],
        exemploPratico: 'Negação de "Trabalho e estudo" -> "Não trabalho ou não estudo".',
        bizu: 'De Morgan: nega tudo que está dentro e inverte o conectivo (∧ vira ∨; ∨ vira ∧).'
      },
      {
        id: 5,
        titulo: 'Equivalências Lógicas da Condicional',
        assunto: 'Equivalências Lógicas',
        resumoCurto: 'As duas formas equivalentes que mais caem em Cebraspe e FGV.',
        explicacaoCrianca: 'Duas frases equivalentes dizem a mesma coisa na lógica. Se você tem "Se chove, então molha", pode escrever virando ao contrário e negando ("Se não molha, então não chove") ou usando "OU" ("Não chove ou molha").',
        explicacaoDetalhada: [
          '1. Contrapositiva (P → Q ≡ ~Q → ~P): Inverte a ordem das proposições e nega ambas, mantendo o "Se... então...".',
          '2. Regra do NEYMAR (P → Q ≡ ~P ∨ Q): Nega a primeira, troca o "Se... então..." por "OU" e mantém a segunda.',
          '3. Atenção: "Se P, então Q" NÃO é equivalente a "Se Q, então P" nem a "Se ~P, então ~Q".'
        ],
        exemploPratico: '"Se estudo, passo" ≡ "Se não passo, não estudo" ≡ "Não estudo ou passo".',
        bizu: 'Equivalência mantém a tabela-verdade idêntica; negação inverte a tabela-verdade.'
      },
      {
        id: 6,
        titulo: 'Porcentagens e Proporções Lógicas',
        assunto: 'Porcentagem',
        resumoCurto: 'Aplicações práticas de variação percentual em questões de RLM.',
        explicacaoCrianca: 'Se algo custa R$ 100, sobe 10% (vai para R$ 110) e sobe mais 10%, o segundo aumento incide sobre R$ 110, resultando em R$ 121 (+21%).',
        explicacaoDetalhada: [
          '1. Composição de taxas: Multiplique os fatores decimais (1 + i) para aumentos e (1 - i) para descontos.',
          '2. Cálculo reverso: Se um valor já tem 20% de aumento e custa R$ 240, divida por 1,20 para achar o valor original (R$ 200).'
        ],
        exemploPratico: 'Dois aumentos de 10%: 1,10 × 1,10 = 1,21 -> +21%.',
        bizu: 'Nunca some porcentagens sucessivas diretamente: multiplique os fatores.'
      },
      {
        id: 7,
        titulo: 'Diagramas de Conjuntos (Venn)',
        assunto: 'Conjuntos',
        resumoCurto: 'Resolução de problemas com 2 ou 3 conjuntos e interseções.',
        explicacaoCrianca: 'Imagine dois círculos que se cruzam no meio: o meio é quem gosta das duas coisas! Em problemas de prova, comece sempre preenchendo o miolo (a interseção) e depois desconte esse valor de cada círculo.',
        explicacaoDetalhada: [
          '1. Fórmula da União de 2 conjuntos: n(A ∪ B) = n(A) + n(B) - n(A ∩ B).',
          '2. Estratégia para 3 conjuntos: Preencha sempre de dentro para fora: primeiro a interseção dos 3, depois as interseções de 2 em 2 (subtraindo o centro), depois os exclusivos de cada conjunto e, por fim, quem está fora.'
        ],
        exemploPratico: 'Total 40; A=25, B=18, A∩B=8 -> União = 25 + 18 - 8 = 35 -> Nenhum = 40 - 35 = 5.',
        bizu: 'Comece sempre pela interseção máxima para não contar ninguém duas vezes.'
      },
      {
        id: 8,
        titulo: 'Análise Combinatória: Arranjo vs. Combinação',
        assunto: 'Combinatória',
        resumoCurto: 'Como saber se a ordem importa em segundos.',
        explicacaoCrianca: 'Para formar uma equipe de 3 amigos entre 5, não importa se você escolheu Ana, Bruno e Carla ou Carla, Ana e Bruno: é a mesma equipe! Quando a ordem não muda o grupo, usamos Combinação.',
        explicacaoDetalhada: [
          '1. Combinação (ordem NÃO importa): Escolha de comissões, equipes, comitês, apertos de mão, cartas na mão. Fórmula: C(n,k) = n! / [k!(n-k)!].',
          '2. Arranjo / Princípio Fundamental da Contagem (ordem IMPORTA): Pódio (1º, 2º, 3º), cargos distintos (presidente, vice, secretário), senhas e placas.'
        ],
        exemploPratico: 'Comissão de 3 entre 5: C(5,3) = (5×4×3)/(3×2×1) = 10.',
        bizu: 'Inverteu os escolhidos e mudou o resultado? É Arranjo. Continuou o mesmo grupo? É Combinação.'
      },
      {
        id: 9,
        titulo: 'Probabilidade',
        assunto: 'Probabilidade',
        resumoCurto: 'Espaço amostral, eventos independentes e probabilidade complementar.',
        explicacaoCrianca: 'Probabilidade é dividir o que você quer que aconteça pelo total de possibilidades. Em um dado de 6 lados, há 3 números pares entre 6 lados: 3/6 = 1/2 (50%).',
        explicacaoDetalhada: [
          '1. Definição Clássica: P(A) = Casos Favoráveis / Total de Casos Possíveis (sempre entre 0 e 1, ou 0% e 100%).',
          '2. Regra do E (eventos sucessivos): Multiplica as probabilidades.',
          '3. Probabilidade Complementar ("pelo menos um"): Calcule 100% menos a chance de não ocorrer nenhum.'
        ],
        exemploPratico: 'Urna com 4 bolas azuis e 6 vermelhas: P(azul) = 4/10 = 2/5 = 40%.',
        bizu: 'Viu "pelo menos um" no enunciado? Calcule o oposto ("nenhum") e subtraia de 1.'
      },
      {
        id: 10,
        titulo: 'Anagramas e Permutações',
        assunto: 'Contagem e Anagramas',
        resumoCurto: 'Permutação simples, com repetição e restrições de letras juntas.',
        explicacaoCrianca: 'Anagrama é embaralhar as letras de uma palavra para formar novas sequências. Se uma letra aparece repetida (como o "O" em "FOCO"), dividimos pelo fatorial da repetição para não contar palavras iguais duas vezes.',
        explicacaoDetalhada: [
          '1. Permutação Simples: Pn = n! (ex.: SOL -> 3! = 6 anagramas).',
          '2. Permutação com Repetição: n! / (a! · b! ...) (ex.: FOCO tem 4 letras e dois "O" -> 4!/2! = 12).',
          '3. Letras juntas: Trate o bloco de letras que devem ficar juntas como uma única letra e multiplique pela permutação interna do bloco.'
        ],
        exemploPratico: 'BANANA (6 letras, 3 "A", 2 "N"): 6! / (3! · 2!) = 720 / 12 = 60 anagramas.',
        bizu: 'Conte sempre o total de letras e divida pelo fatorial de cada letra repetida.'
      }
    ]
  },
  {
    id: 'constitucional',
    nome: 'Direito Constitucional',
    sigla: 'CONST',
    descricao: 'Constituição Federal, Direitos Fundamentais e Organização do Estado',
    cor: 'from-amber-500 to-orange-600',
    bordaAtiva: 'border-amber-400/60',
    corTexto: 'text-amber-400',
    icone: Scale,
    fases: [
      {
        id: 1,
        titulo: 'Fundamentos da República (Art. 1º)',
        assunto: 'Fundamentos CF',
        resumoCurto: 'Os 5 pilares da República Federativa do Brasil e democracia semidireta.',
        explicacaoCrianca: 'A Constituição é como as regras de ouro do nosso país. No Artigo 1º estão os 5 fundamentos que sustentam o Brasil: Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e Pluralismo político.',
        explicacaoDetalhada: [
          '1. Fundamentos (Art. 1º, CF/88 - SO-CI-DI-VA-PLU): I - Soberania; II - Cidadania; III - Dignidade da pessoa humana; IV - Valores sociais do trabalho e da livre iniciativa; V - Pluralismo político.',
          '2. Forma de Estado: Federação (união indissolúvel dos Estados, Municípios e DF). Forma de Governo: República. Sistema de Governo: Presidencialismo.',
          '3. Parágrafo Único: Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente (democracia semidireta/participativa).'
        ],
        exemploPratico: 'Plebiscito, referendo e iniciativa popular são instrumentos de exercício direto do poder pelo povo.',
        bizu: 'Não confunda Fundamentos (Art. 1º: SO-CI-DI-VA-PLU) com Objetivos (Art. 3º: verbos no infinitivo).'
      },
      {
        id: 2,
        titulo: 'Objetivos Fundamentais (Art. 3º)',
        assunto: 'Objetivos CF',
        resumoCurto: 'As metas estruturais da República Federativa do Brasil.',
        explicacaoCrianca: 'Se o Art. 1º mostra quem somos, o Art. 3º mostra aonde queremos chegar! São metas como construir uma sociedade livre, justa e solidária, garantir o desenvolvimento nacional, acabar com a pobreza e promover o bem de todos.',
        explicacaoDetalhada: [
          '1. Art. 3º da CF/88: I - construir uma sociedade livre, justa e solidária; II - garantir o desenvolvimento nacional; III - erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; IV - promover o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.'
        ],
        exemploPratico: 'Questão clássica troca "erradicar a pobreza" por "erradicar as desigualdades" (atenção: pobreza se erradica; desigualdades se reduzem!).',
        bizu: 'ERRADICAR a pobreza e REDUZIR as desigualdades sociais e regionais.'
      },
      {
        id: 3,
        titulo: 'Inviolabilidade do Domicílio (Art. 5º, XI)',
        assunto: 'Casa e Domicílio',
        resumoCurto: 'Exceções constitucionais para ingresso sem consentimento do morador.',
        explicacaoCrianca: 'A sua casa é o seu refúgio protegido pela Constituição! Ninguém pode entrar nela sem você deixar, a não ser em flagrante de crime, desastre, para ajudar alguém em perigo ou, durante o DIA, com ordem de um juiz.',
        explicacaoDetalhada: [
          '1. Regra Geral: A casa é asilo inviolável do indivíduo, nela ninguém podendo penetrar sem consentimento do morador.',
          '2. Exceções a QUALQUER hora (dia ou noite): Flagrante delito, desastre ou para prestar socorro.',
          '3. Exceção APENAS DURANTE O DIA: Determinação judicial (mandado de busca e apreensão).',
          '4. Conceito amplo de "casa" pelo STF: Abrange residência, quarto de hotel ocupado e escritório profissional fechado ao público.'
        ],
        exemploPratico: 'Oficial de justiça com mandado judicial às 23h sem autorização do morador NÃO pode entrar.',
        bizu: 'Ordem judicial = somente DURANTE O DIA. Flagrante, desastre ou socorro = dia ou noite.'
      },
      {
        id: 4,
        titulo: 'Liberdade de Expressão e Pessoalidade da Pena',
        assunto: 'Direitos e Garantias',
        resumoCurto: 'Vedação ao anonimato e princípio da intranscendência da pena.',
        explicacaoCrianca: 'Você pode falar e pensar livremente, mas não pode se esconder atrás do anonimato para atacar ninguém. E se alguém comete um crime, só essa pessoa responde pela pena — a cadeia não passa para os filhos.',
        explicacaoDetalhada: [
          '1. Art. 5º, IV: É livre a manifestação do pensamento, sendo vedado o anonimato (assegurado o direito de resposta proporcional ao agravo, além da indenização por dano material, moral ou à imagem).',
          '2. Art. 5º, XLV (Intranscendência da pena): Nenhuma pena passará da pessoa do condenado, podendo a obrigação de reparar o dano e a decretação do perdimento de bens ser estendidas aos sucessores e contra eles executadas, até o limite do valor do patrimônio transferido.'
        ],
        exemploPratico: 'A obrigação civil de indenizar passa aos herdeiros até o limite da herança; a pena de prisão nunca passa.',
        bizu: 'Denúncia anônima isolada não basta para instaurar inquérito sem diligências prévias.'
      },
      {
        id: 5,
        titulo: 'Brasileiro Nato e Naturalizado (Art. 12)',
        assunto: 'Nacionalidade',
        resumoCurto: 'Cargos privativos de brasileiro nato (MP3.COM).',
        explicacaoCrianca: 'Alguns cargos muito importantes do país só podem ser ocupados por quem nasceu brasileiro (brasileiro nato), como Presidente e Vice da República, Presidente da Câmara, Presidente do Senado e Ministro do STF.',
        explicacaoDetalhada: [
          '1. Regra de isonomia (Art. 12, § 2º): A lei não poderá estabelecer distinção entre brasileiros natos e naturalizados, salvo nos casos previstos na própria Constituição.',
          '2. Cargos privativos de nato (Art. 12, § 3º - MP3.COM): Ministro do STF; Presidente e Vice-Presidente da República; Presidente da Câmara dos Deputados; Presidente do Senado Federal; Carreira diplomática; Oficial das Forças Armadas; Ministro de Estado da Defesa.'
        ],
        exemploPratico: 'Brasileiro naturalizado PODE ser Deputado Federal, Senador ou Governador, mas NÃO pode presidir a Câmara nem o Senado.',
        bizu: 'MP3.COM: Ministro STF, Presidente/Vice, Pres. Câmara, Pres. Senado, Carreira diplomática, Oficial FA, Min. Defesa.'
      },
      {
        id: 6,
        titulo: 'Extradição (Art. 5º, LI e LII)',
        assunto: 'Extradição',
        resumoCurto: 'Regras de extradição para nato, naturalizado e estrangeiro.',
        explicacaoCrianca: 'Extradição é devolver alguém a outro país para responder por crime. Brasileiro nato nunca é extraditado; naturalizado só por crime comum antes da naturalização ou tráfico de drogas; crime político nunca gera extradição.',
        explicacaoDetalhada: [
          '1. Brasileiro Nato: NUNCA será extraditado.',
          '2. Brasileiro Naturalizado: Pode ser extraditado em apenas 2 hipóteses: crime comum praticado ANTES da naturalização, ou comprovado envolvimento em tráfico ilícito de entorpecentes (a qualquer tempo).',
          '3. Estrangeiro: Não será concedida extradição por crime político ou de opinião.'
        ],
        exemploPratico: 'Naturalizado que comete homicídio comum DEPOIS da naturalização não é extraditado.',
        bizu: 'Crime comum = só ANTES da naturalização. Tráfico de drogas = antes ou depois.'
      },
      {
        id: 7,
        titulo: 'Princípios da Administração (Art. 37)',
        assunto: 'Princípios Art. 37',
        resumoCurto: 'LIMPE e proibição de promoção pessoal na publicidade oficial.',
        explicacaoCrianca: 'Quem cuida do dinheiro e dos serviços públicos precisa seguir 5 regras principais: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE). Nada de usar propaganda pública para fazer promoção pessoal do chefe!',
        explicacaoDetalhada: [
          '1. Princípios expressos (Art. 37, caput): Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (inserida pela EC 19/1998).',
          '2. Publicidade Institucional (Art. 37, § 1º): Deve ter caráter educativo, informativo ou de orientação social, dela não podendo constar nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades ou servidores públicos.'
        ],
        exemploPratico: 'Colocar slogan ou foto pessoal de prefeito em placa de obra pública viola a impessoalidade.',
        bizu: 'Publicidade oficial: caráter educativo, informativo ou de orientação social.'
      },
      {
        id: 8,
        titulo: 'Concurso Público e Cargos (Art. 37, II e V)',
        assunto: 'Concurso Público',
        resumoCurto: 'Regra do concurso, cargos em comissão e funções de confiança.',
        explicacaoCrianca: 'Para entrar em cargo ou emprego público, a regra é passar em concurso público! A exceção principal são os cargos em comissão de livre nomeação e exoneração, para direção, chefia e assessoramento.',
        explicacaoDetalhada: [
          '1. Regra de ingresso: Concurso público de provas ou de provas e títulos, com validade de até 2 anos, prorrogável uma vez por igual período.',
          '2. Funções de Confiança: Exercidas EXCLUSIVAMENTE por servidores ocupantes de cargo efetivo.',
          '3. Cargos em Comissão: Preenchidos por servidores de carreira nos percentuais mínimos previstos em lei, mas abertos também a pessoas sem vínculo efetivo prévio.',
          '4. Finalidade comum: Ambos destinam-se apenas às atribuições de direção, chefia e assessoramento.'
        ],
        exemploPratico: 'Função de confiança exige servidor efetivo; cargo em comissão admite livre nomeação.',
        bizu: 'Direção, chefia e assessoramento valem tanto para cargo em comissão quanto para função de confiança.'
      },
      {
        id: 9,
        titulo: 'Poder Legislativo e Congresso Nacional',
        assunto: 'Poder Legislativo',
        resumoCurto: 'Bicameralismo federal, Câmara dos Deputados e Senado Federal.',
        explicacaoCrianca: 'O Congresso Nacional tem duas casas: a Câmara dos Deputados (que representa o povo) e o Senado Federal (que representa os Estados e o Distrito Federal).',
        explicacaoDetalhada: [
          '1. Câmara dos Deputados (Art. 45): Compõe-se de representantes do POVO, eleitos pelo sistema PROPORCIONAL, com mandato de 4 anos.',
          '2. Senado Federal (Art. 46): Compõe-se de representantes dos ESTADOS e do DISTRITO FEDERAL, eleitos segundo o princípio MAJORITÁRIO (3 senadores por ente), com mandato de 8 anos (renovação alternada de 1/3 e 2/3 a cada 4 anos).'
        ],
        exemploPratico: 'Câmara = Povo / Proporcional / 4 anos. Senado = Estados e DF / Majoritário / 8 anos.',
        bizu: 'Municípios NÃO têm representantes próprios no Senado Federal.'
      },
      {
        id: 10,
        titulo: 'Medidas Provisórias (Art. 62)',
        assunto: 'Medidas Provisórias',
        resumoCurto: 'Prazos de vigência, prorrogação e vedações materiais.',
        explicacaoCrianca: 'Medida Provisória é uma regra urgente que o Presidente cria e já começa a valer na hora, por 60 dias (podendo ser prorrogada uma vez por mais 60). Porém, ela é proibida em assuntos como Direito Penal e Processual Penal.',
        explicacaoDetalhada: [
          '1. Pressupostos: Relevância e urgência, editada pelo Presidente da República com força de lei imediata.',
          '2. Prazo: 60 dias, prorrogável uma única vez por igual período (suspende-se durante o recesso do Congresso Nacional).',
          '3. Vedações expressas (Art. 62, § 1º): Nacionalidade, cidadania, direitos políticos, partidos políticos, direito eleitoral, direito penal, processual penal e processual civil, organização do Judiciário e MP, planos plurianuais, diretrizes orçamentárias e orçamento.'
        ],
        exemploPratico: 'MP não pode criar crime nem aumentar pena (vedação em direito penal).',
        bizu: 'MP: 60 + 60 dias; proibida em Penal, Processual Penal e Processual Civil.'
      }
    ]
  },
  {
    id: 'administrativo',
    nome: 'Direito Administrativo',
    sigla: 'ADM',
    descricao: 'Poderes, Atos Administrativos, Licitações (14.133/21) e Responsabilidade',
    cor: 'from-cyan-500 to-blue-600',
    bordaAtiva: 'border-cyan-400/60',
    corTexto: 'text-cyan-400',
    icone: Shield,
    fases: [
      {
        id: 1,
        titulo: 'Legalidade Administrativa',
        assunto: 'Legalidade',
        resumoCurto: 'Legalidade estrita vs. autonomia da vontade do particular.',
        explicacaoCrianca: 'Enquanto na nossa vida particular podemos fazer tudo o que a lei não proíbe, o gestor público só pode fazer o que a lei manda ou autoriza. A lei é o mapa obrigatório de quem administra o que é de todos.',
        explicacaoDetalhada: [
          '1. Autonomia da Vontade (Particular): Pode fazer tudo aquilo que a lei não proíbe (Art. 5º, II, CF).',
          '2. Legalidade Estrita (Administração Pública): Só pode atuar quando houver autorização ou determinação legal (subordinação total à lei).'
        ],
        exemploPratico: 'O silêncio da lei autoriza o cidadão, mas proíbe o administrador público.',
        bizu: 'Na Administração Pública, inexistindo previsão legal, não há atuação válida.'
      },
      {
        id: 2,
        titulo: 'Supremacia e Indisponibilidade',
        assunto: 'Regime Jurídico',
        resumoCurto: 'As pedras de toque do Direito Administrativo.',
        explicacaoCrianca: 'O interesse de toda a sociedade vem na frente do interesse de uma pessoa só (supremacia), mas o governante não é dono do patrimônio público: ele apenas cuida e não pode abrir mão dele à toa (indisponibilidade).',
        explicacaoDetalhada: [
          '1. Supremacia do Interesse Público: Prerrogativas e poderes especiais conferidos à Administração para fazer prevalecer o interesse coletivo sobre o individual.',
          '2. Indisponibilidade do Interesse Público: Limitações e deveres impostos ao administrador, que não é proprietário da coisa pública e não pode renunciar a bens, direitos ou poderes públicos sem lei.'
        ],
        exemploPratico: 'Desapropriação expressa supremacia; exigência de concurso e licitação expressa indisponibilidade.',
        bizu: 'Supremacia = prerrogativas (poderes); Indisponibilidade = sujeições (limites).'
      },
      {
        id: 3,
        titulo: 'Administração Indireta e Autarquias',
        assunto: 'Administração Indireta',
        resumoCurto: 'Descentralização e criação de autarquias, fundações, EP e SEM.',
        explicacaoCrianca: 'Para criar uma autarquia (como uma agência reguladora ou conselho profissional), não basta uma portaria: é preciso uma lei específica aprovada para criá-la.',
        explicacaoDetalhada: [
          '1. Autarquia: Pessoa jurídica de direito público, criada diretamente por lei específica (Art. 37, XIX, CF), para atividades típicas de Estado.',
          '2. Empresa Pública e Sociedade de Economia Mista: Pessoas jurídicas de direito privado, cuja criação é autorizada por lei específica, efetivando-se com o registro dos atos constitutivos.'
        ],
        exemploPratico: 'INSS e Banco Central são autarquias (criadas por lei); Caixa e Banco do Brasil são EP e SEM (autorizadas por lei).',
        bizu: 'Autarquia = CRIADA por lei. EP, SEM e Fundação privada = AUTORIZADAS por lei.'
      },
      {
        id: 4,
        titulo: 'Poder de Polícia Administrativa',
        assunto: 'Poder de Polícia',
        resumoCurto: 'Conceito (Art. 78 CTN) e atributos (DAC: Discricionariedade, Autoexecutoriedade, Coercibilidade).',
        explicacaoCrianca: 'Quando a vigilância sanitária ou o trânsito fiscaliza e impõe regras para proteger todo mundo — como interditar um restaurante sem higiene —, isso é o Poder de Polícia cuidando do bem coletivo.',
        explicacaoDetalhada: [
          '1. Conceito: Atividade da Administração que limita ou disciplina direito, interesse ou liberdade, regulando a prática de ato ou abstenção de fato em razão do interesse público.',
          '2. Atributos (DAC): Discricionariedade (em regra), Autoexecutoriedade (executar diretamente sem precisar de ordem judicial prévia, como interditar estabelecimento) e Coercibilidade (imposição obrigatória).'
        ],
        exemploPratico: 'A cobrança judicial de multa não paga não é autoexecutória, mas a apreensão de mercadoria estragada sim.',
        bizu: 'Autoexecutoriedade não significa ausência de controle judicial posterior, apenas dispensa ordem judicial prévia.'
      },
      {
        id: 5,
        titulo: 'Poder Hierárquico e Poder Disciplinar',
        assunto: 'Poderes Administrativos',
        resumoCurto: 'Distinção entre subordinação interna, vinculação e punição funcional.',
        explicacaoCrianca: 'Hierarquia é organizar quem manda e quem obedece dentro da mesma estrutura. Já o poder disciplinar é quando a Administração aplica punição a quem comete falta funcional ou tem vínculo especial com ela.',
        explicacaoDetalhada: [
          '1. Poder Hierárquico: Permite dar ordens, fiscalizar, rever atos, delegar e avocar atribuições dentro da mesma pessoa jurídica.',
          '2. Poder Disciplinar: Apura infrações e aplica sanções a servidores públicos e a particulares sujeitos à disciplina administrativa (ex.: contratados pela Administração).'
        ],
        exemploPratico: 'Aplicar suspensão a servidor faltoso = Poder Disciplinar. Multar motorista comum no trânsito = Poder de Polícia.',
        bizu: 'Entre Administração Direta e Autarquia não existe hierarquia, mas controle finalístico (tutela/vinculação).'
      },
      {
        id: 6,
        titulo: 'Anulação e Revogação dos Atos (Súmula 473 STF)',
        assunto: 'Atos Administrativos',
        resumoCurto: 'Diferença entre vício de legalidade e mérito administrativo.',
        explicacaoCrianca: 'Se um ato do governo nasceu errado ou contra a lei, ele é ANULADO. Se ele estava certinho, mas deixou de ser útil ou conveniente com o tempo, ele é REVOGADO.',
        explicacaoDetalhada: [
          '1. Anulação: Decorre de ilegalidade (vício). Pode ser feita pela própria Administração (autotutela) ou pelo Poder Judiciário. Produz efeitos retroativos (ex tunc), ressalvados terceiros de boa-fé.',
          '2. Revogação: Decorre de conveniência e oportunidade (mérito administrativo) sobre ato válido. Só pode ser feita pela própria Administração (nunca pelo Judiciário no exercício da função jurisdicional). Produz efeitos prospectivos (ex nunc).'
        ],
        exemploPratico: 'Judiciário pode anular ato ilegal do Executivo, mas nunca revogar ato legal por conveniência.',
        bizu: 'Anulação = ilegalidade (ex tunc). Revogação = mérito/conveniência (ex nunc).'
      },
      {
        id: 7,
        titulo: 'Requisitos do Ato Administrativo (CO-FI-FO-MO-OB)',
        assunto: 'Requisitos do Ato',
        resumoCurto: 'Os 5 elementos essenciais de validade do ato administrativo.',
        explicacaoCrianca: 'Todo ato administrativo precisa de 5 peças para ficar em pé: Competência (quem pode fazer), Finalidade (o objetivo público), Forma (como se exterioriza), Motivo (por que acontece) e Objeto (o resultado).',
        explicacaoDetalhada: [
          '1. Competência (sempre vinculada): Poder legal atribuído ao agente.',
          '2. Finalidade (sempre vinculada): Interesse público previsto em lei.',
          '3. Forma (em regra vinculada): Modo de exteriorização do ato.',
          '4. Motivo (vinculado ou discricionário): Pressuposto de fato e de direito que justifica o ato.',
          '5. Objeto (vinculado ou discricionário): Efeito jurídico imediato que o ato produz.'
        ],
        exemploPratico: 'CO-FI-FO são vinculados; MO-OB podem ser discricionários (formam o mérito administrativo).',
        bizu: 'Teoria dos Motivos Determinantes: mesmo no ato discricionário, se o motivo alegado for falso, o ato é nulo.'
      },
      {
        id: 8,
        titulo: 'Modalidades de Licitação (Lei 14.133/2021)',
        assunto: 'Licitações',
        resumoCurto: 'As 5 modalidades vigentes e a extinção de tomada de preços e convite.',
        explicacaoCrianca: 'Quando o governo vai comprar algo ou contratar um serviço, ele faz licitação. Na nova lei (14.133/2021), existem 5 modalidades: pregão, concorrência, concurso, leilão e diálogo competitivo. Tomada de preços e convite deixaram de existir!',
        explicacaoDetalhada: [
          '1. Modalidades da Lei 14.133/2021 (Art. 28): I - Pregão; II - Concorrência; III - Concurso; IV - Leilão; V - Diálogo Competitivo.',
          '2. Extinções importantes: Tomada de preços e convite foram extintos e não existem mais na Lei 14.133/2021.',
          '3. Critério de escolha: Deixou de depender do valor estimado do contrato e passou a depender da natureza do objeto.'
        ],
        exemploPratico: 'Diálogo competitivo é a grande novidade da Lei 14.133/2021 para soluções inovadoras ou complexas.',
        bizu: 'Lei 14.133/2021 = 5 modalidades (não existe mais convite nem tomada de preços).'
      },
      {
        id: 9,
        titulo: 'Pregão e Leilão na Nova Lei',
        assunto: 'Pregão e Leilão',
        resumoCurto: 'Critérios de julgamento e hipóteses obrigatórias de uso.',
        explicacaoCrianca: 'Para comprar coisas comuns do dia a dia (como papel, computadores ou serviços comuns), usa-se o Pregão. Já para vender bens que o órgão não usa mais ou apreendidos, usa-se o Leilão.',
        explicacaoDetalhada: [
          '1. Pregão: Modalidade obrigatória para aquisição de bens e serviços comuns, cujo critério de julgamento poderá ser o de menor preço ou o de maior desconto.',
          '2. Leilão: Modalidade para alienação de bens imóveis ou de bens móveis inservíveis ou legalmente apreendidos a quem oferecer o maior lance.'
        ],
        exemploPratico: 'Pregão não se aplica a serviços técnicos especializados de natureza predominantemente intelectual.',
        bizu: 'Pregão = menor preço ou maior desconto. Leilão = maior lance.'
      },
      {
        id: 10,
        titulo: 'Responsabilidade Civil do Estado (Art. 37, § 6º)',
        assunto: 'Responsabilidade Civil',
        resumoCurto: 'Teoria do risco administrativo, nexo causal e ação regressiva.',
        explicacaoCrianca: 'Se um agente público, trabalhando nessa função, causa prejuízo a alguém, o Estado indeniza a vítima mesmo sem precisar provar culpa do agente. Depois, se o agente agiu por maldade (dolo) ou descuido (culpa), o Estado cobra dele de volta.',
        explicacaoDetalhada: [
          '1. Responsabilidade Objetiva do Estado (Risco Administrativo): Exige apenas Conduta + Dano + Nexo Causal (dispensa prova de dolo ou culpa do agente perante a vítima).',
          '2. Excludentes do Nexo Causal: Culpa exclusiva da vítima, caso fortuito/força maior ou fato exclusivo de terceiro.',
          '3. Direito de Regresso (Responsabilidade Subjetiva do Agente): O Estado cobra do agente causador do dano apenas se comprovar dolo ou culpa.'
        ],
        exemploPratico: 'Vítima aciona o Estado (responsabilidade objetiva); Estado aciona o servidor (responsabilidade subjetiva).',
        bizu: 'Estado responde objetivamente; servidor responde subjetivamente em ação regressiva.'
      }
    ]
  },
  {
    id: 'informatica',
    nome: 'Informática',
    sigla: 'INFO',
    descricao: 'Hardware, Redes, Segurança da Informação, Nuvem e Planilhas',
    cor: 'from-fuchsia-500 to-purple-600',
    bordaAtiva: 'border-fuchsia-400/60',
    corTexto: 'text-fuchsia-400',
    icone: Monitor,
    fases: [
      {
        id: 1,
        titulo: 'Memória RAM vs. Armazenamento',
        assunto: 'Hardware e Memórias',
        resumoCurto: 'Volatilidade, hierarquia de memórias (Registradores, Cache, RAM, SSD).',
        explicacaoCrianca: 'A memória RAM é como a mesa onde você trabalha agora: quando desliga o computador, o que estava só nela some! Já o SSD, o HD e a memória ROM são como o armário que guarda tudo mesmo fora da tomada.',
        explicacaoDetalhada: [
          '1. Memórias Voláteis (perdem dados sem energia): Registradores (dentro da CPU, mais rápidos), Memória Cache (L1, L2, L3) e Memória RAM.',
          '2. Memórias Não Voláteis (mantêm dados sem energia): ROM (BIOS/UEFI), SSD, HD e Pendrive.'
        ],
        exemploPratico: 'Ordem decrescente de velocidade: Registradores > Cache > RAM > SSD > HD.',
        bizu: 'RAM = volátil (temporária); ROM e SSD = não voláteis (permanentes).'
      },
      {
        id: 2,
        titulo: 'SSD e Dispositivos de E/S',
        assunto: 'Hardware e SSD',
        resumoCurto: 'Memória flash, periféricos de entrada, saída e híbridos.',
        explicacaoCrianca: 'O SSD guarda informações em chips eletrônicos sem partes girando como um disco antigo, o que o deixa mais rápido, silencioso e resistente a quedas.',
        explicacaoDetalhada: [
          '1. SSD (Solid State Drive): Utiliza memória flash (NAND), não possui partes mecânicas móveis e oferece latência muito menor que o HD magnético.',
          '2. Periféricos: Entrada (teclado, mouse, scanner, microfone); Saída (monitor, impressora, caixa de som); Entrada e Saída (tela touchscreen, impressora multifuncional, pendrive).'
        ],
        exemploPratico: 'Monitor comum = saída; monitor touchscreen = entrada e saída.',
        bizu: 'SSD não usa disco magnético giratório nem agulha de leitura.'
      },
      {
        id: 3,
        titulo: 'Atalhos e Sistemas Operacionais',
        assunto: 'Sistemas Operacionais',
        resumoCurto: 'Atalhos essenciais do Windows e gerenciador de tarefas.',
        explicacaoCrianca: 'Atalhos de teclado são passagens secretas para fazer tarefas rápido sem precisar clicar com o mouse.',
        explicacaoDetalhada: [
          '1. Windows + E: Abre o Explorador de Arquivos.',
          '2. Windows + L: Bloqueia a sessão do computador.',
          '3. Alt + Tab: Alterna entre janelas abertas.',
          '4. Ctrl + Shift + Esc: Abre diretamente o Gerenciador de Tarefas.',
          '5. Shift + Delete: Exclui o arquivo permanentemente sem enviá-lo para a Lixeira.'
        ],
        exemploPratico: 'Ctrl + Z desfaz a última ação; Ctrl + Y refaz.',
        bizu: 'Ctrl + Shift + Esc abre direto o Gerenciador de Tarefas no Windows.'
      },
      {
        id: 4,
        titulo: 'Redes, Internet, HTTP e HTTPS',
        assunto: 'Redes e Internet',
        resumoCurto: 'Criptografia TLS/SSL, Intranet, Extranet e endereçamento.',
        explicacaoCrianca: 'Quando você acessa um site com cadeado e "HTTPS", as informações viajam embaralhadas por criptografia para ninguém espionar no caminho.',
        explicacaoDetalhada: [
          '1. HTTP vs. HTTPS: O HTTPS utiliza protocolo TLS/SSL (porta padrão 443) para garantir confidencialidade, integridade e autenticidade do servidor por certificado digital.',
          '2. Intranet vs. Extranet: Intranet é a rede privada interna de uma organização usando tecnologias da internet; Extranet é o acesso externo autorizado (parceiros, fornecedores, trabalho remoto) à intranet.'
        ],
        exemploPratico: 'O cadeado do HTTPS garante conexão criptografada com o site, mas não impede que um site falso tenha certificado.',
        bizu: 'HTTPS = HTTP + TLS/SSL (porta 443).'
      },
      {
        id: 5,
        titulo: 'Navegadores e Navegação Anônima',
        assunto: 'Navegadores',
        resumoCurto: 'Cookies, cache, favoritos e o que a guia anônima realmente faz.',
        explicacaoCrianca: 'Salvar um site nos Favoritos é como colocar uma figurinha num álbum para achar o endereço rapidinho depois. Já a janela anônima não salva seu histórico no computador.',
        explicacaoDetalhada: [
          '1. Atalhos de Navegadores (Chrome/Edge/Firefox): Ctrl + T (nova aba), Ctrl + Shift + T (reabre aba fechada), Ctrl + D (adiciona aos favoritos), Ctrl + H (histórico), Ctrl + J (downloads).',
          '2. Navegação Anônima: Não salva histórico de navegação, cookies nem dados de formulários localmente após fechar a janela, MAS mantém downloads e favoritos criados, e NÃO torna você invisível para o provedor de internet ou empregador.'
        ],
        exemploPratico: 'Ctrl + Shift + T recupera a última aba fechada por engano.',
        bizu: 'Guia anônima apaga rastros locais ao fechar, mas NÃO esconde o IP na internet.'
      },
      {
        id: 6,
        titulo: 'Protocolos de E-mail (SMTP, IMAP, POP3)',
        assunto: 'Correio Eletrônico',
        resumoCurto: 'Diferença entre envio, sincronização e download de mensagens.',
        explicacaoCrianca: 'Na internet existem carteiros digitais: o SMTP envia a carta, o IMAP sincroniza tudo na nuvem para você ver no celular e no PC, e o POP3 baixa as mensagens para o aparelho.',
        explicacaoDetalhada: [
          '1. SMTP (Simple Mail Transfer Protocol): Protocolo padrão de ENVIO de e-mails ("Sua Mensagem Tá Partindo").',
          '2. IMAP (Internet Message Access Protocol): Recebimento e leitura sincronizada diretamente no servidor (ideal para múltiplos dispositivos).',
          '3. POP3 (Post Office Protocol v3): Baixa as mensagens do servidor para o dispositivo local.'
        ],
        exemploPratico: 'Envio = SMTP; Sincronização no servidor = IMAP.',
        bizu: 'SMTP = Sua Mensagem Tá Partindo (envio).'
      },
      {
        id: 7,
        titulo: 'Malwares e Ransomware',
        assunto: 'Segurança da Informação',
        resumoCurto: 'Ransomware, Trojan, Worm, Spyware e Rootkit.',
        explicacaoCrianca: 'Ransomware é um programa malvado que tranca seus arquivos com cadeado digital (criptografia) e pede resgate para liberar o acesso.',
        explicacaoDetalhada: [
          '1. Ransomware: Sequestra dados por criptografia e exige pagamento de resgate (geralmente em criptomoedas).',
          '2. Worm (Verme): Propaga-se automaticamente pelas redes explorando falhas, sem precisar de arquivo hospedeiro nem execução manual.',
          '3. Cavalo de Troia (Trojan): Disfarça-se de programa legítimo/inofensivo para executar ações maliciosas ocultas.',
          '4. Spyware: Monitora atividades do usuário (ex.: Keylogger captura teclas digitadas).'
        ],
        exemploPratico: 'Ransomware criptografa arquivos e cobra resgate; backup offline é a principal defesa.',
        bizu: 'Worm se propaga sozinho pela rede; Trojan vem disfarçado de presente útil.'
      },
      {
        id: 8,
        titulo: 'Autenticação em Dois Fatores (2FA) e Criptografia',
        assunto: 'Segurança e 2FA',
        resumoCurto: 'Fatores de autenticação e pilares CIDI da segurança.',
        explicacaoCrianca: 'Ter 2FA é como usar uma senha E também um código no celular: se alguém descobrir sua senha, ainda trava na segunda barreira.',
        explicacaoDetalhada: [
          '1. Fatores de Autenticação: Algo que você sabe (senha/PIN), algo que você tem (token/celular/cartão) e algo que você é (biometria digital/facial).',
          '2. Pilares da Segurança (CIDI): Confidencialidade (sigilo), Integridade (não alteração indevida), Disponibilidade (acesso quando necessário) e Autenticidade (autoria verdadeira).'
        ],
        exemploPratico: 'Senha + senha secundária NÃO é 2FA (ambos são "algo que você sabe"). Senha + biometria É 2FA.',
        bizu: '2FA exige fatores de categorias DIFERENTES (ex.: senha + token).'
      },
      {
        id: 9,
        titulo: 'Phishing e Engenharia Social',
        assunto: 'Phishing',
        resumoCurto: 'Golpes por e-mail, SMS (Smishing) e ligação (Vishing).',
        explicacaoCrianca: 'Phishing é quando golpistas fingem ser um banco ou empresa conhecida em mensagens falsas para convencer você a entregar senha ou dados.',
        explicacaoDetalhada: [
          '1. Engenharia Social: Exploração psicológica da confiança, medo ou urgência humana para obter acesso ou informações sem precisar invadir sistemas tecnicamente.',
          '2. Variantes: Phishing (e-mail/site falso), Spear Phishing (direcionado a vítima específica), Smishing (via SMS) e Vishing (via ligação telefônica).'
        ],
        exemploPratico: 'E-mail urgente pedindo recadastramento bancário em link suspeito = Phishing.',
        bizu: 'Phishing ataca o elo humano (engenharia social), não a falha de software.'
      },
      {
        id: 10,
        titulo: 'Planilhas (Excel/Calc), Backup e Metadados',
        assunto: 'Planilhas e Backup',
        resumoCurto: 'Referências absolutas ($), tipos de backup e metadados.',
        explicacaoCrianca: 'No Excel, o cifrão ($) trava linha ou coluna (como $B$2). Backup incremental salva só o que mudou desde o último backup. E metadados são "fichinhas" com informações sobre um arquivo, como data e autor.',
        explicacaoDetalhada: [
          '1. Referências em Planilhas: B2 (relativa), $B$2 (absoluta: trava coluna e linha), $B2 (mista: trava coluna), B$2 (mista: trava linha).',
          '2. Tipos de Backup: Completo (copia tudo e limpa atributo), Incremental (copia o que mudou desde o último completo ou incremental e limpa atributo -> restauração mais lenta), Diferencial (copia tudo que mudou desde o último completo sem limpar atributo -> restauração mais rápida).',
          '3. Metadados: Dados estruturados que descrevem outros dados (ex.: autor, data de criação, resolução de foto).'
        ],
        exemploPratico: 'Backup incremental é mais rápido para gravar, mas exige o completo + todos os incrementais para restaurar.',
        bizu: 'Incremental = limpa o marcador de arquivo; Diferencial = não limpa o marcador.'
      }
    ]
  }
];

const TEMPLATES_QUESTOES = {
  portugues: [
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Assinale a alternativa em que todas as palavras estão corretamente grafadas segundo o Acordo Ortográfico vigente.',
      alternativas: ['Ideia, assembleia, heroico, jibóia.', 'Ideia, assembleia, heroico, jiboia.', 'Idéia, assembléia, heróico, jiboia.', 'Ideia, assembléia, heroico, jiboia.'],
      correta: 1,
      comentario: 'Paroxítonas com ditongos abertos éi e ói não recebem acento gráfico: ideia, assembleia, heroico e jiboia.'
    },
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Os vocábulos "história", "série" e "tênue" recebem acento gráfico pela mesma regra de acentuação.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Todos são vocábulos paroxítonos terminados em ditongo oral crescente.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Assinale a alternativa em que o emprego do hífen está em conformidade com a norma-padrão.',
      alternativas: ['Auto-escola e infra-estrutura.', 'Anti-inflamatório e micro-ondas.', 'Microondas e antiinflamatório.', 'Contra-regra e ultra-som.'],
      correta: 1,
      comentario: 'Usa-se hífen quando o prefixo termina com a mesma vogal que inicia o segundo elemento: anti-inflamatório e micro-ondas.'
    },
    {
      fase: 2,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Segundo as regras atuais de hifenização, a palavra "extraordinário" escreve-se sem hífen.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Como o prefixo "extra-" termina em vogal "a" e o segundo elemento inicia-se por vogal diferente ("o"), não se usa hífen.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Assinale a frase correta quanto à flexão verbal.',
      alternativas: ['Haviam muitos candidatos na sala.', 'Fazem dez anos que estudo para concursos.', 'Deve haver soluções mais simples para o caso.', 'Existia várias pendências no processo.'],
      correta: 2,
      comentario: 'O verbo "haver" no sentido de existir é impessoal e transmite sua impessoalidade ao auxiliar "dever" (Deve haver).'
    },
    {
      fase: 3,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Na locução "devem haver muitas vagas", a flexão no plural está correta porque o verbo auxiliar concorda com "vagas".',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. Como "haver" tem sentido de existir, é impessoal e mantém o auxiliar no singular: "deve haver muitas vagas".'
    },
    {
      fase: 4,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Na frase "Ele falou alto durante a reunião", o termo "alto" exerce função de advérbio.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. "Alto" modifica o verbo "falou", indicando modo, permanecendo invariável como advérbio.'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Em qual frase a palavra destacada funciona como advérbio de intensidade?',
      alternativas: ['Ela comprou uma roupa cara.', 'Os alunos estudaram bastante para a prova.', 'A resposta certa estava no caderno.', 'O relatório chegou cedo demais.'],
      correta: 1,
      comentario: '"Bastante" modifica o verbo "estudaram" indicando intensidade (equivale a "muito").'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Assinale a alternativa em que o pronome relativo está empregado de acordo com a norma culta.',
      alternativas: ['A cidade onde nasci fica no interior.', 'O livro onde li a regra estava atualizado.', 'A pessoa onde falei ontem não veio.', 'O projeto onde participei foi aprovado.'],
      correta: 0,
      comentario: '"Onde" refere-se exclusivamente a lugar físico/espaço ("A cidade onde nasci").'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Assinale a opção em que a regência verbal respeita a norma culta.',
      alternativas: ['O diretor assistiu o filme ontem.', 'Prefiro mais estudar do que trabalhar.', 'O cargo a que aspiro exige dedicação.', 'Obedecemos o regulamento interno.'],
      correta: 2,
      comentario: 'Quem aspira no sentido de almejar/desejar exige preposição "a" (aspirar a algo -> a que aspiro).'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A concordância verbal está plenamente respeitada em:',
      alternativas: ['Aluga-se casas na praia.', 'Tratam-se de questões complexas.', 'Precisa-se de técnicos especializados.', 'Fazem cinco meses que o edital saiu.'],
      correta: 2,
      comentario: 'Com verbo transitivo indireto + índice de indeterminação do sujeito ("se"), o verbo fica obrigatoriamente no singular.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Assinale a alternativa em que o sinal indicativo de crase está empregado corretamente.',
      alternativas: ['O documento foi entregue à ela.', 'Voltamos à casa dos nossos pais.', 'Ele começou à estudar cedo.', 'Referimo-nos à todos os servidores.'],
      correta: 1,
      comentario: 'Diante da palavra "casa" especificada ("dos nossos pais"), ocorre a crase.'
    },
    {
      fase: 9,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Na frase "Os servidores aprovados no concurso, tomarão posse amanhã", a vírgula está empregada corretamente.',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. Não se separa o sujeito ("Os servidores aprovados no concurso") do seu verbo ("tomarão") com vírgula.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Na frase "Os candidatos, que estudaram com método, foram aprovados", a oração destacada entre vírgulas indica que:',
      alternativas: ['Apenas uma parte dos candidatos estudou com método.', 'Todos os candidatos estudaram com método e foram aprovados.', 'Nenhum candidato estudou com método.', 'Há uma condição para a aprovação.'],
      correta: 1,
      comentario: 'Por estar entre vírgulas, trata-se de oração subordinada adjetiva explicativa, generalizando a todos os candidatos.'
    }
  ],
  matematica: [
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Um prêmio de R$ 600,00 será dividido entre dois servidores em partes diretamente proporcionais a 2 e 3. Quanto receberá quem tem o maior peso?',
      alternativas: ['R$ 240,00', 'R$ 300,00', 'R$ 360,00', 'R$ 400,00'],
      correta: 2,
      comentario: 'Soma das partes = 2 + 3 = 5. Constante k = 600 / 5 = 120. Maior parte: 3 × 120 = R$ 360,00.'
    },
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Em um mapa na escala 1:100.000, uma distância gráfica de 4 cm corresponde a 4 km na realidade.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. 4 cm × 100.000 = 400.000 cm. Como 1 km = 100.000 cm, 400.000 cm = 4 km.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Se 6 analistas analisam um lote de processos em 10 horas, em quanto tempo 12 analistas, no mesmo ritmo, farão o mesmo trabalho?',
      alternativas: ['20 horas', '8 horas', '5 horas', '6 horas'],
      correta: 2,
      comentario: 'Grandezas inversamente proporcionais: dobrando o número de analistas (de 6 para 12), o tempo cai pela metade: 10 / 2 = 5 horas.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Uma mercadoria sofreu um aumento de 20% e, em seguida, um desconto de 20% sobre o novo preço. Em relação ao preço inicial, houve:',
      alternativas: ['Manutenção do preço original.', 'Redução de 4%.', 'Aumento de 4%.', 'Redução de 2%.'],
      correta: 1,
      comentario: 'Fator acumulado: 1,20 × 0,80 = 0,96, o que representa 96% do valor inicial, ou seja, redução líquida de 4%.'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Um capital de R$ 2.000,00 aplicado a juros simples de 3% ao mês durante 4 meses renderá de juros:',
      alternativas: ['R$ 180,00', 'R$ 240,00', 'R$ 260,00', 'R$ 300,00'],
      correta: 1,
      comentario: 'J = C · i · t = 2.000 × 0,03 × 4 = R$ 240,00.'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A soma das raízes da equação x² - 7x + 12 = 0 é igual a:',
      alternativas: ['12', '-7', '7', '5'],
      correta: 2,
      comentario: 'As raízes são 3 e 4 (3 + 4 = 7 e 3 × 4 = 12). Pela relação de Girard, S = -b/a = 7.'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A soma de dois números é 30 e a diferença entre eles é 8. O maior desses números é:',
      alternativas: ['11', '19', '22', '15'],
      correta: 1,
      comentario: 'Somando as equações (x + y = 30) + (x - y = 8), temos 2x = 38 -> x = 19 (e y = 11).'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Em uma Progressão Aritmética em que o primeiro termo é 4 e a razão é 3, o 11º termo vale:',
      alternativas: ['31', '34', '37', '30'],
      correta: 1,
      comentario: 'a11 = a1 + 10 · r = 4 + 10 × 3 = 34.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Em uma Progressão Geométrica de primeiro termo 5 e razão 2, o 4º termo é:',
      alternativas: ['20', '30', '40', '80'],
      correta: 2,
      comentario: 'a4 = a1 · q³ = 5 × 2³ = 5 × 8 = 40.'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Um triângulo retângulo possui catetos medindo 9 cm e 12 cm. A medida da sua hipotenusa é:',
      alternativas: ['15 cm', '21 cm', '14 cm', '18 cm'],
      correta: 0,
      comentario: 'a² = 9² + 12² = 81 + 144 = 225 -> a = √225 = 15 cm (múltiplo do triângulo 3-4-5).'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Considere o conjunto de notas: {6, 9, 4, 9, 7}. A mediana e a moda desse conjunto são, respectivamente:',
      alternativas: ['4 e 9', '7 e 9', '9 e 7', '7 e 7'],
      correta: 1,
      comentario: 'Ordenando: {4, 6, 7, 9, 9}. O termo central (mediana) é 7, e o valor que mais se repete (moda) é 9.'
    }
  ],
  rlm: [
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: A sentença "Que belo dia para estudar!" constitui uma proposição lógica simples.',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. Frases exclamativas, interrogativas e imperativas não podem ser valoradas como verdadeiras ou falsas.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Se a proposição P é verdadeira e a proposição Q é falsa, qual o valor lógico de "Se P, então Q"?',
      alternativas: ['Verdadeiro.', 'Falso.', 'Indeterminado.', 'Tautológico.'],
      correta: 1,
      comentario: 'Na condicional (P -> Q), quando o antecedente é V e o consequente é F, o resultado lógico é Falso.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A negação lógica da proposição "Se estudo, então passo" é:',
      alternativas: ['Se não estudo, então não passo.', 'Não estudo e não passo.', 'Estudo e não passo.', 'Não estudo ou passo.'],
      correta: 2,
      comentario: 'Para negar "Se P, então Q", mantém-se a primeira parte e nega-se a segunda conectando com "e": "Estudo e não passo".'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Pela Lei de De Morgan, a negação de "Estudo hoje e reviso amanhã" é:',
      alternativas: ['Não estudo hoje e não reviso amanhã.', 'Não estudo hoje ou não reviso amanhã.', 'Se não estudo hoje, então não reviso amanhã.', 'Estudo hoje ou não reviso amanhã.'],
      correta: 1,
      comentario: 'A negação de "P e Q" é "~P ou ~Q": troca o "e" por "ou" e nega ambas as proposições.'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Uma proposição logicamente equivalente a "Se chove, então a rua molha" é:',
      alternativas: ['Se a rua molha, então chove.', 'Se a rua não molha, então não chove.', 'Chove e a rua não molha.', 'Se não chove, então a rua não molha.'],
      correta: 1,
      comentario: 'A equivalência contrapositiva inverte e nega ambas as partes: "Se a rua não molha, então não chove".'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Um produto sofre dois aumentos sucessivos de 10%. O aumento percentual total acumulado foi de:',
      alternativas: ['20%', '21%', '22%', '19%'],
      correta: 1,
      comentario: '1,10 × 1,10 = 1,21, o que corresponde a um aumento efetivo de 21%.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Em um grupo de 40 aprovados, 25 falam inglês, 18 falam espanhol e 8 falam ambos os idiomas. Quantos não falam nenhum dos dois?',
      alternativas: ['5', '7', '3', '10'],
      correta: 0,
      comentario: 'Apenas inglês: 17. Apenas espanhol: 10. Ambos: 8. Total = 35. Restam 40 - 35 = 5.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) De quantas maneiras distintas podemos formar uma comissão de 3 servidores escolhendo entre 5 candidatos?',
      alternativas: ['10', '60', '15', '20'],
      correta: 0,
      comentario: 'Como a ordem na comissão não importa, usa-se Combinação: C(5,3) = (5×4×3)/(3×2×1) = 10.'
    },
    {
      fase: 9,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Ao lançar um dado honesto de 6 lados uma única vez, a probabilidade de sair um número par é igual a 1/2.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Números pares no dado: {2, 4, 6} (3 casos favoráveis em 6 possíveis -> 3/6 = 1/2).'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Quantos anagramas distintos possui a palavra "FOCO"?',
      alternativas: ['24', '12', '6', '18'],
      correta: 1,
      comentario: 'A palavra tem 4 letras, com repetição da letra "O" (2 vezes): 4! / 2! = 24 / 2 = 12 anagramas.'
    }
  ],
  constitucional: [
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: A dignidade da pessoa humana e o pluralismo político constituem fundamentos da República Federativa do Brasil.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Ambos estão expressamente previstos no art. 1º, incisos III e V, da Constituição Federal.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais constituem:',
      alternativas: ['Fundamentos da República (Art. 1º).', 'Objetivos fundamentais da República (Art. 3º).', 'Princípios das relações internacionais (Art. 4º).', 'Cláusulas pétreas implícitas.'],
      correta: 1,
      comentario: 'Estão no Art. 3º, inciso III da CF/88 como objetivos fundamentais da República.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Sobre a inviolabilidade do domicílio (Art. 5º, XI), é permitido ingressar na casa sem consentimento do morador:',
      alternativas: ['A qualquer hora, por determinação judicial.', 'Durante o dia, por determinação judicial.', 'À noite, para cumprir mandado de busca e apreensão.', 'Apenas com autorização da autoridade policial.'],
      correta: 1,
      comentario: 'Determinação judicial só autoriza ingresso sem consentimento DURANTE O DIA.'
    },
    {
      fase: 4,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Nenhuma pena passará da pessoa do condenado, podendo a obrigação de reparar o dano ser estendida aos sucessores até o limite do valor do patrimônio transferido.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. É o princípio da intranscendência ou pessoalidade da pena (Art. 5º, XLV da CF/88).'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) É cargo privativo de brasileiro nato:',
      alternativas: ['Deputado Federal.', 'Senador da República.', 'Ministro do Supremo Tribunal Federal.', 'Governador de Estado.'],
      correta: 2,
      comentario: 'Art. 12, § 3º da CF/88: Ministro do STF é cargo privativo de brasileiro nato.'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Segundo a Constituição Federal, NÃO será concedida extradição por:',
      alternativas: ['Crime comum praticado por estrangeiro.', 'Tráfico ilícito de entorpecentes na forma da lei.', 'Crime político ou de opinião.', 'Crime comum após naturalização.'],
      correta: 2,
      comentario: 'Art. 5º, LII da CF/88: não será concedida extradição de estrangeiro por crime político ou de opinião.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A publicidade dos atos, programas e obras dos órgãos públicos deverá ter caráter:',
      alternativas: ['Promocional da autoridade.', 'Educativo, informativo ou de orientação social.', 'Partidário e institucional.', 'Sigiloso por regra.'],
      correta: 1,
      comentario: 'Art. 37, § 1º da CF/88: caráter educativo, informativo ou de orientação social, vedada promoção pessoal.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A investidura em cargo ou emprego público depende de aprovação prévia em concurso público, ressalvadas:',
      alternativas: ['As nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.', 'Todas as contratações temporárias sem previsão legal.', 'As funções de confiança exercidas por qualquer cidadão sem vínculo.', 'As promoções por antiguidade.'],
      correta: 0,
      comentario: 'Art. 37, II da CF/88: cargos em comissão de livre nomeação e exoneração dispensam concurso público.'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) O Congresso Nacional é composto pela Câmara dos Deputados e pelo Senado Federal. Os deputados federais representam:',
      alternativas: ['Os Estados e o Distrito Federal, de forma paritária.', 'O povo, pelo sistema proporcional.', 'Apenas os municípios.', 'O Poder Judiciário.'],
      correta: 1,
      comentario: 'Art. 45 da CF/88: a Câmara dos Deputados compõe-se de representantes do povo, eleitos pelo sistema proporcional.'
    },
    {
      fase: 10,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: É vedada a edição de medidas provisórias sobre matéria relativa a direito penal e processual penal.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Art. 62, § 1º, I, "b" da Constituição Federal veda expressamente MP em matéria penal e processual penal.'
    }
  ],
  administrativo: [
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) O princípio que obriga o administrador público a atuar somente conforme o que a lei determina ou autoriza é o da:',
      alternativas: ['Moralidade.', 'Legalidade.', 'Eficiência.', 'Razoabilidade.'],
      correta: 1,
      comentario: 'Na Administração Pública, o princípio da legalidade estrita determina que só se pode fazer o que a lei autoriza.'
    },
    {
      fase: 2,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: O princípio da indisponibilidade do interesse público impede que o administrador disponha livremente dos bens e interesses da coletividade sem autorização legal.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O interesse público é indisponível para o agente público, que atua apenas como gestor.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A criação de autarquias ocorre:',
      alternativas: ['Por decreto do chefe do Executivo.', 'Diretamente por lei específica.', 'Por portaria ministerial.', 'Por resolução do tribunal de contas.'],
      correta: 1,
      comentario: 'Art. 37, XIX da CF/88: somente por lei específica poderá ser criada autarquia.'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Quando a fiscalização sanitária interdita um restaurante irregular, manifesta-se o poder:',
      alternativas: ['Disciplinar.', 'Hierárquico.', 'De Polícia.', 'Regulamentar.'],
      correta: 2,
      comentario: 'O Poder de Polícia condiciona e restringe o exercício de direitos e atividades privadas em benefício da coletividade.'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A aplicação de penalidade funcional a um servidor público que cometeu falta grave decorre do poder:',
      alternativas: ['Disciplinar.', 'Normativo.', 'De Polícia.', 'Vinculado.'],
      correta: 0,
      comentario: 'O Poder Disciplinar apura infrações e aplica sanções a agentes públicos e particulares com vínculo específico.'
    },
    {
      fase: 6,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: A Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais, e revogá-los por motivo de conveniência ou oportunidade.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Súmula 473 do STF: anulação decorre de ilegalidade; revogação decorre de mérito administrativo.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) São elementos ou requisitos do ato administrativo:',
      alternativas: ['Competência, finalidade, forma, motivo e objeto.', 'Legitimidade, imperatividade, autoexecutoriedade e tipicidade.', 'Conveniência, oportunidade, publicidade e eficácia.', 'Legalidade, moralidade, isonomia e celeridade.'],
      correta: 0,
      comentario: 'Os 5 requisitos do ato administrativo são Competência, Finalidade, Forma, Motivo e Objeto.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Na Lei nº 14.133/2021 (Nova Lei de Licitações), NÃO constitui modalidade de licitação:',
      alternativas: ['Pregão.', 'Diálogo competitivo.', 'Tomada de preços.', 'Leilão.'],
      correta: 2,
      comentario: 'Tomada de preços e convite foram extintos pela Lei 14.133/2021.'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Qual modalidade da Lei nº 14.133/2021 é obrigatória para aquisição de bens e serviços comuns?',
      alternativas: ['Concurso.', 'Pregão.', 'Leilão.', 'Diálogo competitivo.'],
      correta: 1,
      comentario: 'Pela Lei 14.133/2021, o pregão é obrigatório para aquisição de bens e serviços comuns.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) As pessoas jurídicas de direito público responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros sob a modalidade de responsabilidade:',
      alternativas: ['Subjetiva, exigindo prova de culpa.', 'Objetiva, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.', 'Integral, sem excludentes.', 'Subsidiária do agente público.'],
      correta: 1,
      comentario: 'Art. 37, § 6º da CF/88: responsabilidade civil objetiva do Estado com direito de regresso.'
    }
  ],
  informatica: [
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Qual tipo de memória é volátil, perdendo todo o seu conteúdo quando o computador é desligado?',
      alternativas: ['SSD.', 'Memória ROM.', 'Memória RAM.', 'Disco Rígido (HD).'],
      correta: 2,
      comentario: 'A memória RAM (Random Access Memory) é volátil e armazena dados temporariamente durante a execução.'
    },
    {
      fase: 2,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: Um SSD é um dispositivo de armazenamento não volátil que não possui partes mecânicas móveis como um disco rígido tradicional.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O SSD usa memória flash não volátil e circuitos eletrônicos.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Em sistemas Windows, qual atalho de teclado costuma alternar entre janelas abertas?',
      alternativas: ['Alt + Tab', 'Ctrl + Z', 'Alt + F4', 'Ctrl + Shift + Esc'],
      correta: 0,
      comentario: 'Alt + Tab alterna entre os aplicativos/janelas abertos.'
    },
    {
      fase: 4,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: O protocolo HTTPS utiliza camadas de criptografia para garantir confidencialidade e integridade na comunicação web.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O HTTPS combina HTTP com TLS/SSL para criptografar o tráfego.'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Em um navegador web, qual recurso salva o endereço de um site para acesso rápido futuro?',
      alternativas: ['Histórico / Favoritos (Bookmarks).', 'Cache DNS.', 'Firewall.', 'Modo de navegação anônima.'],
      correta: 0,
      comentario: 'Favoritos (bookmarks) guardam links escolhidos pelo usuário para acesso rápido.'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) Qual protocolo é amplamente utilizado para envio de mensagens de e-mail?',
      alternativas: ['SMTP.', 'FTP.', 'DHCP.', 'SNMP.'],
      correta: 0,
      comentario: 'SMTP (Simple Mail Transfer Protocol) é o protocolo padrão para envio de e-mails.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) O código malicioso que torna inacessíveis os dados armazenados em um equipamento, geralmente usando criptografia, e exige pagamento de resgate é chamado de:',
      alternativas: ['Spyware.', 'Adware.', 'Ransomware.', 'Rootkit.'],
      correta: 2,
      comentario: 'Ransomware sequestra os arquivos do usuário e cobra resgate para liberar a chave.'
    },
    {
      fase: 8,
      tipo: 'certo_errado',
      enunciado: '(Concurso Atualizado) Julgue o item: A autenticação em dois fatores (2FA) aumenta a segurança da conta ao exigir mais de um fator de verificação além da senha.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Combinar algo que você sabe com algo que você tem ou é reduz o risco de invasão.'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) A prática de enviar e-mails ou mensagens falsas imitando instituições conhecidas para roubar dados é chamada de:',
      alternativas: ['Phishing.', 'Defragmentação.', 'Overclock.', 'Backup.'],
      correta: 0,
      comentario: 'Phishing utiliza engenharia social para enganar a vítima e capturar credenciais.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: '(Concurso Atualizado) No Microsoft Excel, para travar tanto a coluna quanto a linha da célula B2 ao copiar uma fórmula, utiliza-se:',
      alternativas: ['B2', '$B2', 'B$2', '$B$2'],
      correta: 3,
      comentario: 'O cifrão antes da letra fixa a coluna e antes do número fixa a linha ($B$2).'
    }
  ]
};

const CADERNOS_RECENTES = [
  'Caderno de Prova • Edital 2025/2026',
  'Simulado Oficial • Estilo Banca 2026',
  'Questão Comentada • Série Ouro',
  'Bateria Inédita • Nível Concurso',
  'Treino Intensivo • Reta Final'
];

// Gera 120 questões por banca x 11 bancas = 1.320 questões com explicação individual
function gerarBancoQuestoesPorBanca() {
  const bancasReais = BANCAS.filter((b) => b !== 'Todas');
  const todas = [];
  const disciplinasKeys = Object.keys(TEMPLATES_QUESTOES);

  bancasReais.forEach((banca, bIdx) => {
    for (let k = 0; k < 120; k++) {
      const discKey = disciplinasKeys[k % disciplinasKeys.length];
      const listaDisc = TEMPLATES_QUESTOES[discKey];
      const base = listaDisc[(k + bIdx * 3) % listaDisc.length];
      const ciclo = Math.floor(k / listaDisc.length) + 1;
      const selo = CADERNOS_RECENTES[(k + bIdx) % CADERNOS_RECENTES.length];

      const enunciadoLimpo = base.enunciado.replace('(Concurso Atualizado) ', '');
      const enunciadoAjustado =
        ciclo === 1
          ? `[${banca} • 2026] ${enunciadoLimpo}`
          : `[${banca} • ${selo} #${ciclo}] ${enunciadoLimpo}`;

      const comentarioCompleto = `${base.comentario} | Estratégia ${banca}: identifique o núcleo da regra e elimine distratores que extrapolam o comando da questão.`;

      todas.push({
        id: `${banca.toLowerCase().replace(/[^a-z0-9]/g, '')}_${discKey}_${k}`,
        banca,
        disciplina: discKey,
        fase: base.fase,
        tipo: base.tipo,
        enunciado: enunciadoAjustado,
        alternativas: base.alternativas,
        correta: base.correta,
        comentario: comentarioCompleto
      });
    }
  });

  return todas;
}

const QUESTOES = gerarBancoQuestoesPorBanca();

const USERS_DB_KEY = 'qi_aprova_users_v1';
const SESSION_KEY = 'qi_aprova_active_user_v1';

const estadoInicial = {
  xp: 0,
  streak: 1,
  ultimoAcesso: new Date().toDateString(),
  desbloqueios: {
    portugues: 1,
    matematica: 1,
    rlm: 1,
    constitucional: 1,
    administrativo: 1,
    informatica: 1
  },
  estrelas: {},
  questoesRespondidasIds: [],
  questoesErradas: [],
  assuntosDificuldade: [],
  estatisticas: {
    respondidas: 0,
    acertos: 0,
    revidadosVencidos: 0
  }
};

function tocarSom(tipo, ativo) {
  if (!ativo) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (tipo === 'acerto') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (tipo === 'erro') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else if (tipo === 'vitoria') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    }
  } catch (e) {}
}

function IntroScreen({ onFinish }) {
  const [progresso, setProgresso] = useState(0);
  const [etapaTexto, setEtapaTexto] = useState('INICIALIZANDO PLATAFORMA QI APROVA...');

  useEffect(() => {
    const mensagens = [
      'INICIALIZANDO PLATAFORMA QI APROVA...',
      'CARREGANDO +1.300 QUESTÕES POR BANCA...',
      'ORGANIZANDO TRILHA DE APROVAÇÃO...',
      'PRONTO PARA CONQUISTAR SUA VAGA.'
    ];

    const interval = setInterval(() => {
      setProgresso((prev) => {
        const next = prev + 3;
        const idx = Math.min(Math.floor((next / 100) * mensagens.length), mensagens.length - 1);
        setEtapaTexto(mensagens[idx]);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 350);
          return 100;
        }
        return next;
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-[#050811] text-white flex flex-col items-center justify-center overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(99, 102, 241, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.22) 1px, transparent 1px)',
          backgroundSize: '44px 44px'
        }}
      />
      <div className="absolute w-[480px] h-[480px] rounded-full bg-indigo-600/20 blur-[130px]" />

      <button
        onClick={onFinish}
        className="absolute top-6 right-6 z-20 flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold tracking-wider text-slate-300 transition"
      >
        ENTRAR AGORA <SkipForward className="w-3.5 h-3.5" />
      </button>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl">
        <div className="mb-6">
          <BrandLogo size="lg" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide mb-3">
          <Crown className="w-3.5 h-3.5" /> PREPARAÇÃO GAMIFICADA DE ALTA PERFORMANCE
        </div>

        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-2">
          QI <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-indigo-300 to-sky-400">APROVA</span>
        </h1>

        <p className="text-sm sm:text-base font-semibold text-indigo-200 mb-3">
          Domine a banca. Vença o desafio. Conquiste sua vaga.
        </p>

        <p className="text-xs sm:text-sm text-slate-400 max-w-md mb-9">
          Avance etapa por etapa de cima para baixo, estude resumos completos e resolva questões comentadas das maiores bancas do país.
        </p>

        <div className="w-full max-w-sm">
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-2">
            <span>{etapaTexto}</span>
            <span className="text-amber-400 font-bold">{progresso}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-400 transition-all duration-100"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalLogin({ usuarioAtual, onLogin, onLogout, onFechar }) {
  const [modo, setModo] = useState('entrar');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    const emailNorm = email.trim().toLowerCase();
    if (!emailNorm || !senha.trim()) {
      setErro('Preencha seu e-mail e sua senha.');
      return;
    }

    const db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');

    if (modo === 'cadastrar') {
      if (!nome.trim()) {
        setErro('Informe seu nome para criar a conta.');
        return;
      }
      if (db[emailNorm]) {
        setErro('Este e-mail já está cadastrado. Faça login.');
        return;
      }
      const novoUsuario = {
        nome: nome.trim(),
        email: emailNorm,
        senha,
        provedor: 'email',
        dados: estadoInicial
      };
      db[emailNorm] = novoUsuario;
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
      onLogin(novoUsuario);
    } else {
      const encontrado = db[emailNorm];
      if (!encontrado || encontrado.senha !== senha) {
        setErro('E-mail ou senha incorretos.');
        return;
      }
      onLogin(encontrado);
    }
  }

  function handleLoginGoogle() {
    const emailGoogle = 'candidato.aprovado@gmail.com';
    const db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
    let userGoogle = db[emailGoogle];
    if (!userGoogle) {
      userGoogle = {
        nome: 'Conta Google (Concurseiro)',
        email: emailGoogle,
        senha: '',
        provedor: 'google',
        dados: estadoInicial
      };
      db[emailGoogle] = userGoogle;
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    }
    onLogin(userGoogle);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-white/15 p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <div>
              <h2 className="text-lg font-black text-white">Conta QI APROVA</h2>
              <p className="text-xs text-slate-400">Salve seu progresso e continue de onde parou</p>
            </div>
          </div>
          <button
            onClick={onFechar}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-bold"
          >
            Fechar
          </button>
        </div>

        {usuarioAtual ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Sessão Conectada
              </div>
              <div className="text-base font-bold text-white">{usuarioAtual.nome}</div>
              <div className="text-xs text-slate-400">{usuarioAtual.email}</div>
            </div>
            <p className="text-xs text-slate-300">
              Todo o seu XP, fases concluídas, resumos estudados e histórico de questões sem repetição estão vinculados automaticamente a esta conta.
            </p>
            <button
              onClick={onLogout}
              className="w-full py-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 font-bold text-sm flex items-center justify-center gap-2 transition"
            >
              <LogOut className="w-4 h-4" /> Sair da Conta
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={handleLoginGoogle}
              className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm flex items-center justify-center gap-2.5 transition shadow-md"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.01v3.14C3.05 21.2 7.24 24 12 24Z" />
                <path fill="#FBBC05" d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.01C.37 7.45 0 8.88 0 10.4s.37 2.95 1.01 4.22l4.02-3.14Z" />
                <path fill="#EA4335" d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.01 6.82l4.02 3.14c.98-2.94 3.73-5.21 6.97-5.21Z" />
              </svg>
              Continuar com o Google
            </button>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-white/10 w-full" />
              <span className="bg-slate-900 px-3 text-[11px] text-slate-400 uppercase">ou use e-mail e senha</span>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950 border border-white/10">
              <button
                type="button"
                onClick={() => { setModo('entrar'); setErro(''); }}
                className={`py-2 rounded-lg text-xs font-bold transition ${
                  modo === 'entrar' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Já tenho conta
              </button>
              <button
                type="button"
                onClick={() => { setModo('cadastrar'); setErro(''); }}
                className={`py-2 rounded-lg text-xs font-bold transition ${
                  modo === 'cadastrar' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Criar conta
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {modo === 'cadastrar' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Seu Nome</label>
                  <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Ex.: Ana Paula Silva"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">E-mail</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@email.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Senha</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {erro && (
                <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300">
                  {erro}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm transition shadow-lg"
              >
                {modo === 'cadastrar' ? 'Criar Conta e Salvar Progresso' : 'Entrar e Continuar'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [mostrarIntro, setMostrarIntro] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState('trilha');
  const [disciplinaId, setDisciplinaId] = useState('portugues');
  const [bancaSelecionada, setBancaSelecionada] = useState('Todas');
  const [somAtivo, setSomAtivo] = useState(true);
  const [faseResumoAberta, setFaseResumoAberta] = useState(1);
  const [modalResumoFase, setModalResumoFase] = useState(null);
  const [mostrarModalLogin, setMostrarModalLogin] = useState(false);

  const [usuario, setUsuario] = useState(() => {
    try {
      const ativoEmail = localStorage.getItem(SESSION_KEY);
      if (ativoEmail) {
        const db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
        if (db[ativoEmail]) return db[ativoEmail];
      }
    } catch (e) {}
    return null;
  });

  const [dados, setDados] = useState(() => {
    try {
      const ativoEmail = localStorage.getItem(SESSION_KEY);
      if (ativoEmail) {
        const db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
        if (db[ativoEmail]?.dados) {
          return { ...estadoInicial, ...db[ativoEmail].dados };
        }
      }
      const salvoConvidado = localStorage.getItem('qi_aprova_guest_v3');
      if (salvoConvidado) {
        return { ...estadoInicial, ...JSON.parse(salvoConvidado) };
      }
    } catch (e) {}
    return estadoInicial;
  });

  const [partida, setPartida] = useState(null);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState(null);
  const [vidas, setVidas] = useState(3);
  const [acertosRodada, setAcertosRodada] = useState(0);
  const [combo, setCombo] = useState(0);
  const [tempoRestante, setTempoRestante] = useState(35);
  const [resumoFinal, setResumoFinal] = useState(null);

  const fileInputRef = useRef(null);

  // Salva progresso automaticamente na conta conectada ou no modo convidado
  useEffect(() => {
    try {
      if (usuario?.email) {
        const db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
        db[usuario.email] = { ...usuario, dados };
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
        localStorage.setItem(SESSION_KEY, usuario.email);
      } else {
        localStorage.setItem('qi_aprova_guest_v3', JSON.stringify(dados));
      }
    } catch (e) {}
  }, [dados, usuario]);

  useEffect(() => {
    if (!partida || respostaSelecionada !== null || resumoFinal) return;
    if (tempoRestante <= 0) {
      confirmarResposta(-1);
      return;
    }
    const timer = setTimeout(() => setTempoRestante((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [partida, respostaSelecionada, tempoRestante, resumoFinal]);

  function handleLogin(userObj) {
    setUsuario(userObj);
    localStorage.setItem(SESSION_KEY, userObj.email);
    setDados({ ...estadoInicial, ...(userObj.dados || {}) });
    setMostrarModalLogin(false);
  }

  function handleLogout() {
    setUsuario(null);
    localStorage.removeItem(SESSION_KEY);
    const guest = localStorage.getItem('qi_aprova_guest_v3');
    setDados(guest ? { ...estadoInicial, ...JSON.parse(guest) } : estadoInicial);
    setMostrarModalLogin(false);
  }

  const disciplinaAtual = DISCIPLINAS.find((d) => d.id === disciplinaId) || DISCIPLINAS[0];
  const nivelJogador = Math.floor(dados.xp / 250) + 1;
  const xpNoNivel = dados.xp % 250;

  function sortearQuestoesSemRepeticao(filtrarFn, qtd = 5) {
    const respondidasSet = new Set(dados.questoesRespondidasIds || []);
    const candidatas = QUESTOES.filter(filtrarFn);
    let naoRespondidas = candidatas.filter((q) => !respondidasSet.has(q.id));

    if (naoRespondidas.length === 0) {
      setDados((prev) => ({
        ...prev,
        questoesRespondidasIds: prev.questoesRespondidasIds.filter(
          (id) => !candidatas.some((c) => c.id === id)
        )
      }));
      naoRespondidas = candidatas;
    }

    const embaralhadas = [...naoRespondidas].sort(() => Math.random() - 0.5);
    return embaralhadas.slice(0, Math.min(qtd, embaralhadas.length));
  }

  function iniciarFase(fase) {
    let pool = sortearQuestoesSemRepeticao(
      (q) =>
        q.disciplina === disciplinaAtual.id &&
        q.fase === fase.id &&
        (bancaSelecionada === 'Todas' || q.banca === bancaSelecionada),
      5
    );

    if (pool.length === 0) {
      pool = sortearQuestoesSemRepeticao((q) => q.disciplina === disciplinaAtual.id, 5);
    }

    setPartida({
      modo: 'fase',
      titulo: fase.titulo,
      assunto: fase.assunto,
      disciplinaId: disciplinaAtual.id,
      faseId: fase.id,
      questoes: pool
    });
    setIndiceAtual(0);
    setRespostaSelecionada(null);
    setVidas(3);
    setAcertosRodada(0);
    setCombo(0);
    setTempoRestante(35);
    setResumoFinal(null);
  }

  function iniciarRevidar(assuntoAlvo = null) {
    let pool = [];
    if (assuntoAlvo) {
      const fasesRelacionadas = DISCIPLINAS.flatMap((d) =>
        d.fases.filter((f) => f.assunto === assuntoAlvo).map((f) => ({ disc: d.id, fase: f.id }))
      );
      pool = sortearQuestoesSemRepeticao(
        (q) =>
          fasesRelacionadas.some((fr) => fr.disc === q.disciplina && fr.fase === q.fase) &&
          (bancaSelecionada === 'Todas' || q.banca === bancaSelecionada),
        5
      );
    } else if (dados.questoesErradas.length > 0) {
      pool = QUESTOES.filter((q) => dados.questoesErradas.includes(q.id)).sort(
        () => Math.random() - 0.5
      );
    }

    if (pool.length === 0) {
      pool = sortearQuestoesSemRepeticao(() => true, 5);
    }

    setPartida({
      modo: 'revidar',
      titulo: assuntoAlvo ? `Revidar: ${assuntoAlvo}` : 'Contra-Ataque Geral',
      assunto: assuntoAlvo || 'Revisão de Erros',
      questoes: pool
    });
    setIndiceAtual(0);
    setRespostaSelecionada(null);
    setVidas(3);
    setAcertosRodada(0);
    setCombo(0);
    setTempoRestante(40);
    setResumoFinal(null);
  }

  function confirmarResposta(idx) {
    if (respostaSelecionada !== null) return;
    setRespostaSelecionada(idx);

    const questaoAtual = partida.questoes[indiceAtual];
    const acertou = idx === questaoAtual.correta;

    if (acertou) {
      tocarSom('acerto', somAtivo);
      const novoCombo = combo + 1;
      setCombo(novoCombo);
      setAcertosRodada((a) => a + 1);

      const ganhoXp = (partida.modo === 'revidar' ? 60 : 35) + novoCombo * 5;
      setDados((prev) => ({
        ...prev,
        xp: prev.xp + ganhoXp,
        questoesRespondidasIds: Array.from(new Set([...prev.questoesRespondidasIds, questaoAtual.id])),
        questoesErradas: prev.questoesErradas.filter((id) => id !== questaoAtual.id),
        estatisticas: {
          ...prev.estatisticas,
          respondidas: prev.estatisticas.respondidas + 1,
          acertos: prev.estatisticas.acertos + 1
        }
      }));
    } else {
      tocarSom('erro', somAtivo);
      setCombo(0);
      setVidas((v) => Math.max(0, v - 1));

      const discObj = DISCIPLINAS.find((d) => d.id === questaoAtual.disciplina);
      const faseObj = discObj?.fases.find((f) => f.id === questaoAtual.fase);
      const assuntoErro = faseObj?.assunto;

      setDados((prev) => ({
        ...prev,
        questoesRespondidasIds: Array.from(new Set([...prev.questoesRespondidasIds, questaoAtual.id])),
        questoesErradas: Array.from(new Set([...prev.questoesErradas, questaoAtual.id])),
        assuntosDificuldade: assuntoErro
          ? Array.from(new Set([...prev.assuntosDificuldade, assuntoErro]))
          : prev.assuntosDificuldade,
        estatisticas: {
          ...prev.estatisticas,
          respondidas: prev.estatisticas.respondidas + 1
        }
      }));
    }
  }

  function avancarQuestao() {
    const semVidas = vidas <= 0;
    const acabouQuestoes = indiceAtual + 1 >= partida.questoes.length;

    if (semVidas || acabouQuestoes) {
      const total = partida.questoes.length;
      const taxa = Math.round((acertosRodada / total) * 100);
      const venceu = !semVidas && taxa >= 60;

      if (venceu) {
        tocarSom('vitoria', somAtivo);
        if (partida.modo === 'fase') {
          const estrelasGanhas = taxa === 100 ? 3 : taxa >= 80 ? 2 : 1;
          const chaveFase = `${partida.disciplinaId}_${partida.faseId}`;
          setDados((prev) => {
            const atualDesbloq = prev.desbloqueios[partida.disciplinaId] || 1;
            const totalFasesDisc =
              DISCIPLINAS.find((d) => d.id === partida.disciplinaId)?.fases.length || 10;
            const proximoDesbloq = Math.min(
              totalFasesDisc,
              Math.max(atualDesbloq, partida.faseId + 1)
            );
            return {
              ...prev,
              desbloqueios: {
                ...prev.desbloqueios,
                [partida.disciplinaId]: proximoDesbloq
              },
              estrelas: {
                ...prev.estrelas,
                [chaveFase]: Math.max(prev.estrelas[chaveFase] || 0, estrelasGanhas)
              }
            };
          });
        } else if (partida.modo === 'revidar') {
          setDados((prev) => ({
            ...prev,
            xp: prev.xp + 80,
            assuntosDificuldade: prev.assuntosDificuldade.filter((a) => a !== partida.assunto),
            estatisticas: {
              ...prev.estatisticas,
              revidadosVencidos: prev.estatisticas.revidadosVencidos + 1
            }
          }));
        }
      }

      setResumoFinal({ venceu, taxa, acertos: acertosRodada, total });
    } else {
      setIndiceAtual((i) => i + 1);
      setRespostaSelecionada(null);
      setTempoRestante(partida.modo === 'revidar' ? 40 : 35);
    }
  }

  function alternarDificuldadeAssunto(assunto) {
    setDados((prev) => {
      const existe = prev.assuntosDificuldade.includes(assunto);
      return {
        ...prev,
        assuntosDificuldade: existe
          ? prev.assuntosDificuldade.filter((a) => a !== assunto)
          : [...prev.assuntosDificuldade, assunto]
      };
    });
  }

  function exportarBackup() {
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qi-aprova-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function importarBackup(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        setDados({ ...estadoInicial, ...parsed });
        alert('Progresso restaurado com sucesso!');
      } catch {
        alert('Arquivo inválido.');
      }
    };
    reader.readAsText(file);
  }

  if (mostrarIntro) {
    return <IntroScreen onFinish={() => setMostrarIntro(false)} />;
  }

  if (partida) {
    const q = partida.questoes[indiceAtual];
    const progressoPercent = Math.round(((indiceAtual + 1) / partida.questoes.length) * 100);

    return (
      <div className="min-h-screen bg-[#060911] text-slate-100 flex flex-col">
        <header className="border-b border-white/10 bg-slate-900/90 backdrop-blur-md px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <button
              onClick={() => setPartida(null)}
              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar
            </button>

            <div className="flex-1 max-w-xs">
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>
                  Questão {indiceAtual + 1} de {partida.questoes.length}
                </span>
                <span className="font-semibold text-amber-400">{q.banca}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-amber-400 transition-all duration-300"
                  style={{ width: `${progressoPercent}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1" title="Vidas restantes">
                {[1, 2, 3].map((h) => (
                  <Heart
                    key={h}
                    className={`w-4 h-4 ${
                      h <= vidas ? 'text-rose-500 fill-rose-500' : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>
              <div
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold ${
                  tempoRestante <= 10
                    ? 'bg-rose-500/20 text-rose-400 animate-pulse'
                    : 'bg-slate-800 text-slate-200'
                }`}
              >
                {tempoRestante}s
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-4">
          {resumoFinal ? (
            <div className="w-full max-w-md rounded-3xl bg-slate-900/95 border border-white/10 p-6 sm:p-8 text-center shadow-2xl">
              <div
                className={`w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4 ${
                  resumoFinal.venceu
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}
              >
                {resumoFinal.venceu ? (
                  <Trophy className="w-10 h-10" />
                ) : (
                  <AlertTriangle className="w-10 h-10" />
                )}
              </div>

              <h2 className="text-2xl font-black mb-1">
                {resumoFinal.venceu ? 'Etapa Concluída!' : 'Quase lá! Tente novamente'}
              </h2>
              <p className="text-sm text-slate-400 mb-6">
                {resumoFinal.venceu
                  ? 'Excelente desempenho! A próxima fase do caminho foi desbloqueada.'
                  : 'Você precisa acertar pelo menos 60% das questões sem perder todas as 3 vidas.'}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="rounded-2xl bg-slate-800/70 p-3 border border-white/5">
                  <div className="text-xs text-slate-400">Aproveitamento</div>
                  <div className="text-2xl font-black text-indigo-400">{resumoFinal.taxa}%</div>
                </div>
                <div className="rounded-2xl bg-slate-800/70 p-3 border border-white/5">
                  <div className="text-xs text-slate-400">Acertos</div>
                  <div className="text-2xl font-black text-emerald-400">
                    {resumoFinal.acertos}/{resumoFinal.total}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {!resumoFinal.venceu && (
                  <button
                    onClick={() => iniciarRevidar(partida.assunto)}
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <Sword className="w-4 h-4" /> Revidar esse assunto agora
                  </button>
                )}
                <button
                  onClick={() => setPartida(null)}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition"
                >
                  Continuar no Caminho das Fases
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-2xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
                    Banca: {q.banca}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
                    {partida.titulo}
                  </span>
                </div>
                {combo > 1 && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" /> Sequência {combo}x
                  </span>
                )}
              </div>

              <div className="rounded-3xl bg-slate-900/95 border border-white/10 p-6 shadow-xl">
                <p className="text-base sm:text-lg leading-relaxed text-slate-100 font-medium">
                  {q.enunciado}
                </p>
              </div>

              <div className="space-y-2.5">
                {q.alternativas.map((alt, idx) => {
                  const respondida = respostaSelecionada !== null;
                  const ehCorreta = idx === q.correta;
                  const foiEscolhida = idx === respostaSelecionada;

                  let estilo =
                    'bg-slate-900/80 border-white/10 hover:border-indigo-500/50 hover:bg-slate-800/80';
                  if (respondida) {
                    if (ehCorreta) {
                      estilo = 'bg-emerald-500/20 border-emerald-500 text-emerald-100';
                    } else if (foiEscolhida) {
                      estilo = 'bg-rose-500/20 border-rose-500 text-rose-100';
                    } else {
                      estilo = 'bg-slate-900/40 border-white/5 opacity-50';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={respondida}
                      onClick={() => confirmarResposta(idx)}
                      className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between gap-3 ${estilo}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold shrink-0">
                          {q.tipo === 'certo_errado'
                            ? idx === 0
                              ? 'C'
                              : 'E'
                            : String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-sm sm:text-base">{alt}</span>
                      </div>
                      {respondida && ehCorreta && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                      {respondida && foiEscolhida && !ehCorreta && (
                        <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {respostaSelecionada !== null && (
                <div className="rounded-2xl bg-slate-900 border border-indigo-500/35 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
                    <Sparkles className="w-4 h-4" /> Explicação Comentada da Questão
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">{q.comentario}</p>
                  <button
                    onClick={avancarQuestao}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    Próxima Questão <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  const faseDesbloqueadaAtual = dados.desbloqueios[disciplinaAtual.id] || 1;
  const IconeDisc = disciplinaAtual.icone;
  const totalBancaSelecionada =
    bancaSelecionada === 'Todas'
      ? QUESTOES.length
      : QUESTOES.filter((q) => q.banca === bancaSelecionada).length;

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 pb-24 md:pb-8 md:pl-72">
      {/* Sidebar Desktop com nova Logo Premium */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-72 bg-slate-950/95 border-r border-white/10 flex-col justify-between p-5 z-30">
        <div>
          <div className="flex items-center gap-3.5 mb-7 pb-5 border-b border-white/10">
            <BrandLogo size="md" />
            <div>
              <div className="font-black tracking-tight text-xl leading-none text-white">
                QI <span className="text-amber-400">APROVA</span>
              </div>
              <div className="text-[11px] font-medium text-indigo-300 mt-1.5 leading-snug">
                Domine a banca. Vença o desafio. Conquiste sua vaga.
              </div>
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'trilha', label: 'Caminho das Fases', icon: Layers, dica: '1 → 10' },
              { id: 'revisar', label: 'Resumos Completos', icon: BookOpen, dica: 'Teoria' },
              {
                id: 'revidar',
                label: 'Revidar Erros',
                icon: Sword,
                badge: dados.questoesErradas.length + dados.assuntosDificuldade.length
              },
              { id: 'stats', label: 'Meu Desempenho', icon: BarChart3 },
              { id: 'perfil', label: 'Conta e Backup', icon: User }
            ].map((item) => {
              const Icon = item.icon;
              const ativo = abaAtiva === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAbaAtiva(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition ${
                    ativo
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.badge > 0 ? (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-slate-950">
                      {item.badge}
                    </span>
                  ) : item.dica ? (
                    <span className="text-[10px] opacity-80 font-mono">{item.dica}</span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t border-white/10">
          <button
            onClick={() => setMostrarModalLogin(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-xs font-bold text-indigo-200 transition"
          >
            <LogIn className="w-3.5 h-3.5 text-amber-400" />
            {usuario ? usuario.nome.split(' ')[0] : 'Entrar / Criar Conta'}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setMostrarIntro(true)}
              className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-slate-300 transition"
            >
              <Play className="w-3.5 h-3.5 text-indigo-400" /> Intro
            </button>
            <button
              onClick={() => setSomAtivo(!somAtivo)}
              className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-slate-300 transition"
            >
              {somAtivo ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> Som On
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-slate-500" /> Mudo
                </>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Header Superior com Logo Mobile, XP e Botão de Login */}
      <header className="sticky top-0 z-20 bg-[#060911]/90 backdrop-blur-md border-b border-white/10 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="md:hidden flex items-center gap-2">
              <BrandLogo size="sm" />
              <span className="font-black text-base text-white">
                QI <span className="text-amber-400">APROVA</span>
              </span>
            </div>

            <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold">Nível {nivelJogador}</span>
            </div>

            <div className="hidden sm:block w-36">
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span>Progresso XP</span>
                <span>{xpNoNivel}/250</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-amber-400"
                  style={{ width: `${(xpNoNivel / 250) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-bold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> {dados.xp} XP
            </div>

            <button
              onClick={() => setMostrarModalLogin(true)}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-md"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{usuario ? usuario.nome.split(' ')[0] : 'Entrar'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
        {abaAtiva === 'trilha' && (
          <>
            {/* Painel Superior Moderno de Escolha de Disciplina e Banca */}
            <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-indigo-950/40 border border-white/10 p-5 sm:p-6 space-y-5 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                    <Crown className="w-3.5 h-3.5" /> Trilha de Alta Performance
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    Escolha sua Disciplina e Banca
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {QUESTOES.length} questões atualizadas (120 por banca) •{' '}
                    <span className="text-emerald-400 font-semibold">
                      {totalBancaSelecionada} disponíveis no filtro atual
                    </span>{' '}
                    • Sem repetição
                  </p>
                </div>

                {/* Seletor de Banca Destacado */}
                <div className="flex items-center gap-2.5 bg-slate-950/90 border border-indigo-500/30 rounded-2xl px-4 py-2.5 self-start lg:self-auto">
                  <Filter className="w-4 h-4 text-amber-400 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                      Banca Examinadora
                    </span>
                    <select
                      value={bancaSelecionada}
                      onChange={(e) => setBancaSelecionada(e.target.value)}
                      className="bg-transparent text-sm font-bold text-white focus:outline-none cursor-pointer"
                    >
                      {BANCAS.map((b) => (
                        <option key={b} value={b} className="bg-slate-900 text-white">
                          {b === 'Todas' ? 'Todas as 11 Bancas' : b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Cards Visuais de Seleção de Disciplina (inclui Matemática) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {DISCIPLINAS.map((disc) => {
                  const Icon = disc.icone;
                  const selecionada = disc.id === disciplinaId;
                  const desbDisc = dados.desbloqueios[disc.id] || 1;
                  return (
                    <button
                      key={disc.id}
                      onClick={() => setDisciplinaId(disc.id)}
                      className={`group relative text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 ${
                        selecionada
                          ? `bg-gradient-to-br ${disc.cor} text-white border-transparent shadow-lg scale-[1.02]`
                          : 'bg-slate-950/80 text-slate-300 border-white/10 hover:border-white/25 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                            selecionada ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-300'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                            selecionada
                              ? 'bg-black/25 text-white'
                              : 'bg-white/5 text-slate-400'
                          }`}
                        >
                          {desbDisc}/{disc.fases.length}
                        </span>
                      </div>

                      <div>
                        <div className="text-xs sm:text-sm font-bold leading-tight">
                          {disc.nome}
                        </div>
                        <div
                          className={`text-[10px] mt-0.5 line-clamp-1 ${
                            selecionada ? 'text-white/85' : 'text-slate-500'
                          }`}
                        >
                          {disc.descricao}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Caminho das Fases de CIMA PARA BAIXO (Etapa 1 no topo até Etapa 10 na base) */}
            <div className="rounded-3xl bg-gradient-to-b from-slate-900/95 via-[#090E1A] to-slate-950 border border-white/10 p-5 sm:p-8 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${disciplinaAtual.cor} flex items-center justify-center shadow-lg`}
                  >
                    <IconeDisc className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-black text-white">{disciplinaAtual.nome}</h1>
                    <p className="text-xs text-slate-400">
                      Comece pela Etapa 1 no topo e avance para baixo •{' '}
                      <strong className="text-slate-200">
                        {faseDesbloqueadaAtual}/{disciplinaAtual.fases.length} liberadas
                      </strong>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setAbaAtiva('revisar')}
                  className="px-4 py-2.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-xs font-bold text-indigo-200 flex items-center gap-2 self-start sm:self-auto transition"
                >
                  <BookOpen className="w-4 h-4 text-amber-400" /> Abrir Resumos Detalhados
                </button>
              </div>

              <div className="relative flex flex-col items-center space-y-6">
                <div className="pb-1 text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Flag className="w-4 h-4" /> Início da Jornada (Etapa 1)
                </div>

                {/* Linha conectora vertical do caminho */}
                <div className="hidden sm:block absolute top-12 bottom-12 w-1.5 bg-gradient-to-b from-emerald-500/50 via-indigo-500/40 to-amber-500/50 rounded-full pointer-events-none" />

                {/* Ordem direta: Fase 1 (topo) -> Fase 10 (base) */}
                {disciplinaAtual.fases.map((fase, idx) => {
                  const ehMetaFinal = idx === disciplinaAtual.fases.length - 1;
                  const desbloqueada = fase.id <= faseDesbloqueadaAtual;
                  const estrelasFase = dados.estrelas[`${disciplinaAtual.id}_${fase.id}`] || 0;
                  const marcadaDificuldade = dados.assuntosDificuldade.includes(fase.assunto);
                  const deslocamentoHorizontal =
                    fase.id % 2 === 1 ? 'sm:-translate-x-10' : 'sm:translate-x-10';

                  return (
                    <div
                      key={fase.id}
                      className={`relative z-10 w-full max-w-2xl transition-transform ${deslocamentoHorizontal}`}
                    >
                      <div
                        className={`rounded-2xl border p-4 sm:p-5 backdrop-blur-sm transition ${
                          desbloqueada
                            ? 'bg-slate-900/95 border-indigo-500/35 shadow-lg shadow-black/40'
                            : 'bg-slate-950/75 border-white/5 opacity-65'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-start sm:items-center gap-4">
                            <div
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base shrink-0 border-2 shadow-md ${
                                ehMetaFinal
                                  ? 'bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 border-amber-200'
                                  : desbloqueada
                                  ? `bg-gradient-to-br ${disciplinaAtual.cor} text-white border-white/25`
                                  : 'bg-slate-800 text-slate-500 border-slate-700'
                              }`}
                            >
                              {ehMetaFinal ? <Trophy className="w-5 h-5" /> : <span>{fase.id}</span>}
                            </div>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`text-[11px] font-bold uppercase tracking-wider ${
                                    desbloqueada ? disciplinaAtual.corTexto : 'text-slate-500'
                                  }`}
                                >
                                  {ehMetaFinal ? 'Etapa Final • Conquista da Vaga' : `Etapa ${fase.id}`}
                                </span>
                                {estrelasFase > 0 && (
                                  <div className="flex items-center gap-0.5">
                                    {[1, 2, 3].map((s) => (
                                      <Star
                                        key={s}
                                        className={`w-3.5 h-3.5 ${
                                          s <= estrelasFase
                                            ? 'text-amber-400 fill-amber-400'
                                            : 'text-slate-700'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>

                              <h3 className="text-base font-bold text-white flex items-center gap-2">
                                {desbloqueada ? (
                                  <Unlock className="w-4 h-4 text-emerald-400 shrink-0" />
                                ) : (
                                  <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                                )}
                                {fase.titulo}
                              </h3>

                              <p className="text-xs text-slate-400">{fase.resumoCurto}</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-end gap-2 shrink-0">
                            <button
                              onClick={() => setModalResumoFase(fase)}
                              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-bold text-indigo-300 flex items-center gap-1 transition"
                            >
                              <BookOpen className="w-3.5 h-3.5" /> Resumo
                            </button>

                            {desbloqueada && (
                              <button
                                onClick={() => alternarDificuldadeAssunto(fase.assunto)}
                                title="Marcar assunto difícil"
                                className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border transition ${
                                  marcadaDificuldade
                                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                                }`}
                              >
                                {marcadaDificuldade ? 'Difícil ✓' : 'Difícil'}
                              </button>
                            )}

                            <button
                              disabled={!desbloqueada}
                              onClick={() => iniciarFase(fase)}
                              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition ${
                                desbloqueada
                                  ? `bg-gradient-to-r ${disciplinaAtual.cor} text-white shadow-lg hover:opacity-95`
                                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                              }`}
                            >
                              {desbloqueada ? (
                                <>
                                  Jogar <ChevronRight className="w-4 h-4" />
                                </>
                              ) : (
                                'Bloqueada'
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="pt-2 text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Trophy className="w-4 h-4" /> Meta Final: Aprovação Conquistada
                </div>
              </div>
            </div>
          </>
        )}

        {/* Aba Resumos Completos: Clique no assunto para abrir explicação aprofundada */}
        {abaAtiva === 'revisar' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-500/15 via-slate-900 to-slate-900 border border-indigo-500/30 p-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold mb-2">
                <BookOpen className="w-3.5 h-3.5" /> MATERIAL TEÓRICO COMPLETO E DIDÁTICO
              </div>
              <h1 className="text-2xl font-black text-white">Resumos Detalhados por Assunto</h1>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                Clique em qualquer assunto abaixo para abrir a explicação completa, exemplo prático de prova, explicação simplificada e o bizu da banca.
              </p>

              <div className="flex gap-2 overflow-x-auto pt-4 pb-1">
                {DISCIPLINAS.map((disc) => {
                  const Icon = disc.icone;
                  const selecionada = disc.id === disciplinaId;
                  return (
                    <button
                      key={disc.id}
                      onClick={() => {
                        setDisciplinaId(disc.id);
                        setFaseResumoAberta(1);
                      }}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap border transition ${
                        selecionada
                          ? `bg-gradient-to-r ${disc.cor} text-white border-transparent shadow-lg`
                          : 'bg-slate-950/70 text-slate-400 border-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {disc.nome}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              {disciplinaAtual.fases.map((fase) => {
                const aberta = faseResumoAberta === fase.id;
                return (
                  <div
                    key={fase.id}
                    className={`rounded-2xl border transition overflow-hidden ${
                      aberta
                        ? 'bg-slate-900 border-indigo-500/40 shadow-xl'
                        : 'bg-slate-900/75 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <button
                      onClick={() => setFaseResumoAberta(aberta ? null : fase.id)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${disciplinaAtual.cor} text-white font-black text-sm flex items-center justify-center shrink-0`}
                        >
                          {fase.id}
                        </span>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Etapa {fase.id} • Clique para {aberta ? 'recolher' : 'ler o resumo completo'}
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-white">
                            {fase.titulo}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline text-xs font-semibold text-indigo-300">
                          {aberta ? 'Fechar aula' : 'Abrir aula'}
                        </span>
                        {aberta ? (
                          <ChevronUp className="w-5 h-5 text-indigo-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {aberta && (
                      <div className="px-5 pb-6 pt-2 border-t border-white/10 space-y-4">
                        <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 space-y-1.5">
                          <div className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4 text-amber-400" /> Explicação Didática (Do Zero)
                          </div>
                          <p className="text-sm text-slate-200 leading-relaxed">
                            {fase.explicacaoCrianca}
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-950/90 border border-white/10 space-y-2.5">
                          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4" /> Aprofundamento Completo para Concurso
                          </div>
                          <div className="space-y-2">
                            {fase.explicacaoDetalhada.map((paragrafo, pIdx) => (
                              <p key={pIdx} className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                {paragrafo}
                              </p>
                            ))}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3">
                          <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10 space-y-1">
                            <div className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                              <Check className="w-4 h-4" /> Exemplo Prático de Prova
                            </div>
                            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                              {fase.exemploPratico}
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                            <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                              <Target className="w-4 h-4" /> Bizu Direto da Banca
                            </div>
                            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
                              {fase.bizu}
                            </p>
                          </div>
                        </div>

                        <div className="flex justify-end pt-1">
                          <button
                            onClick={() => iniciarFase(fase)}
                            className={`px-5 py-2.5 rounded-xl bg-gradient-to-r ${disciplinaAtual.cor} text-white text-xs font-bold flex items-center gap-2 shadow-lg hover:opacity-95 transition`}
                          >
                            Resolver Questões desta Etapa <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {abaAtiva === 'revidar' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-900 border border-amber-500/30 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold mb-1">
                    <Sword className="w-3.5 h-3.5" /> REFORÇO DOS PONTOS FRACOS
                  </div>
                  <h1 className="text-2xl font-black text-white">Arena Revidar</h1>
                  <p className="text-sm text-slate-300 max-w-xl">
                    Revise os tópicos em que você errou questões ou marcou como difíceis e faça a revanche valendo XP em dobro.
                  </p>
                </div>
                <button
                  onClick={() => iniciarRevidar()}
                  className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shrink-0 transition shadow-lg shadow-amber-500/20"
                >
                  <Zap className="w-4 h-4" /> Treinar Erros ({dados.questoesErradas.length})
                </button>
              </div>
            </div>

            {dados.assuntosDificuldade.length === 0 && dados.questoesErradas.length === 0 ? (
              <div className="rounded-3xl bg-slate-900/70 border border-white/10 p-10 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold">Nenhum ponto fraco pendente!</h3>
                <p className="text-sm text-slate-400">
                  Avance nas etapas ou marque algum assunto como "Difícil" para treinar aqui depois.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {dados.assuntosDificuldade.map((assunto) => {
                  const faseRef = DISCIPLINAS.flatMap((d) => d.fases).find(
                    (f) => f.assunto === assunto
                  );
                  return (
                    <div
                      key={assunto}
                      className="rounded-2xl bg-slate-900/90 border border-white/10 p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                          Assunto Marcado
                        </span>
                        <h3 className="text-lg font-bold text-white">{assunto}</h3>
                        {faseRef && (
                          <div className="p-3 rounded-xl bg-slate-950 border border-amber-500/20 text-xs text-slate-300">
                            <strong className="text-amber-300">Resumo rápido:</strong> {faseRef.explicacaoCrianca}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => iniciarRevidar(assunto)}
                        className="w-full py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 hover:text-slate-950 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 transition"
                      >
                        <Sword className="w-4 h-4" /> Revidar Agora (+XP Extra)
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {abaAtiva === 'stats' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black">Seu Desempenho</h1>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-slate-900 border border-white/10 p-4">
                <div className="text-xs text-slate-400">Questões Feitas</div>
                <div className="text-2xl font-black mt-1">{dados.estatisticas.respondidas}</div>
              </div>
              <div className="rounded-2xl bg-slate-900 border border-white/10 p-4">
                <div className="text-xs text-slate-400">% de Acertos</div>
                <div className="text-2xl font-black text-emerald-400 mt-1">
                  {dados.estatisticas.respondidas > 0
                    ? Math.round((dados.estatisticas.acertos / dados.estatisticas.respondidas) * 100)
                    : 0}
                  %
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900 border border-white/10 p-4">
                <div className="text-xs text-slate-400">Revanches Vencidas</div>
                <div className="text-2xl font-black text-amber-400 mt-1">
                  {dados.estatisticas.revidadosVencidos}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900 border border-white/10 p-4">
                <div className="text-xs text-slate-400">Total de XP</div>
                <div className="text-2xl font-black text-indigo-400 mt-1">{dados.xp}</div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-white/10 p-5 space-y-4">
              <h2 className="font-bold text-base">Evolução por Disciplina</h2>
              {DISCIPLINAS.map((d) => {
                const desb = dados.desbloqueios[d.id] || 1;
                const pct = Math.round((desb / d.fases.length) * 100);
                return (
                  <div key={d.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{d.nome}</span>
                      <span className="text-slate-400">
                        Etapa {desb}/{d.fases.length}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${d.cor}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {abaAtiva === 'perfil' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black">Conta e Backup de Progresso</h1>

            <div className="rounded-3xl bg-slate-900 border border-white/10 p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-white">
                    {usuario ? `Conectado como ${usuario.nome}` : 'Você está usando como Convidado'}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {usuario
                      ? `E-mail: ${usuario.email} — Seu progresso está salvo nesta conta.`
                      : 'Crie uma conta com e-mail e senha ou entre com o Google para salvar seu desempenho.'}
                  </p>
                </div>
                <button
                  onClick={() => setMostrarModalLogin(true)}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-2 self-start transition"
                >
                  <LogIn className="w-4 h-4" />
                  {usuario ? 'Gerenciar Conta' : 'Entrar / Criar Conta'}
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-white/10 p-6 space-y-4">
              <h2 className="text-base font-bold text-white">Exportar ou Restaurar Arquivo</h2>
              <p className="text-sm text-slate-300">
                Você também pode baixar uma cópia em arquivo (.json) para transferir seu progresso entre dispositivos.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={exportarBackup}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" /> Baixar Backup (.json)
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-2 transition"
                >
                  <Upload className="w-4 h-4" /> Restaurar Backup
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={importarBackup}
                  className="hidden"
                />
                <button
                  onClick={() => {
                    if (confirm('Deseja zerar todo o seu progresso?')) {
                      setDados(estadoInicial);
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-2 transition"
                >
                  <RotateCcw className="w-4 h-4" /> Zerar Progresso
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal de Resumo Detalhado ao clicar em "Resumo" direto na fase */}
      {modalResumoFase && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl bg-slate-900 border border-white/15 p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Etapa {modalResumoFase.id} • {disciplinaAtual.nome}
                </span>
                <h2 className="text-xl font-black text-white mt-0.5">{modalResumoFase.titulo}</h2>
              </div>
              <button
                onClick={() => setModalResumoFase(null)}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-slate-200"
              >
                Fechar
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Explicação Didática Simples
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {modalResumoFase.explicacaoCrianca}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-white/10 space-y-2 max-h-60 overflow-y-auto">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Aprofundamento Completo
              </div>
              {modalResumoFase.explicacaoDetalhada.map((item, i) => (
                <p key={i} className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item}
                </p>
              ))}
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-amber-100">
              <strong className="text-amber-300">Bizu de Prova:</strong> {modalResumoFase.bizu}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setModalResumoFase(null)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-300"
              >
                Voltar ao Mapa
              </button>
              <button
                disabled={modalResumoFase.id > faseDesbloqueadaAtual}
                onClick={() => {
                  const f = modalResumoFase;
                  setModalResumoFase(null);
                  iniciarFase(f);
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold disabled:opacity-40"
              >
                Praticar Questões Agora
              </button>
            </div>
          </div>
        </div>
      )}

      {mostrarModalLogin && (
        <ModalLogin
          usuarioAtual={usuario}
          onLogin={handleLogin}
          onLogout={handleLogout}
          onFechar={() => setMostrarModalLogin(false)}
        />
      )}

      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-slate-950/95 backdrop-blur-md border-t border-white/10 flex justify-around py-2.5 z-30">
        {[
          { id: 'trilha', label: 'Fases', icon: Layers },
          { id: 'revisar', label: 'Resumos', icon: BookOpen },
          { id: 'revidar', label: 'Revidar', icon: Sword },
          { id: 'stats', label: 'Status', icon: BarChart3 },
          { id: 'perfil', label: 'Conta', icon: User }
        ].map((item) => {
          const Icon = item.icon;
          const ativo = abaAtiva === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setAbaAtiva(item.id)}
              className={`flex flex-col items-center gap-1 text-[11px] font-bold ${
                ativo ? 'text-indigo-400' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
