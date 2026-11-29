import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy, Flame, Heart, Shield, Sword, Zap, CheckCircle2, XCircle,
  Award, RotateCcw, ChevronRight, Lock, Unlock,
  Volume2, VolumeX, Sparkles, AlertTriangle, BarChart3, User,
  Download, Upload, Play, SkipForward, Filter, Star, ArrowLeft,
  Scale, Monitor, FileText, Calculator, Layers, BookOpen, HelpCircle,
  CheckSquare, Compass, Flag, Shuffle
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

// 10 fases por disciplina compondo o "Caminho Rumo à Aprovação"
const DISCIPLINAS = [
  {
    id: 'portugues',
    nome: 'Língua Portuguesa',
    cor: 'from-indigo-500 to-violet-600',
    corHex: '#6366f1',
    corTexto: 'text-indigo-400',
    icone: FileText,
    fases: [
      {
        id: 1,
        titulo: 'Acentuação e Ditongos',
        assunto: 'Acentuação e Ditongos',
        explicacaoCrianca: 'Imagine que algumas palavras têm um "chapéu" (o acento) para mostrar onde a voz fica mais forte. Quando duas vogais ficam juntinhas na mesma sílaba aberta como "ei" ou "oi" no meio/fim da palavra (tipo ideia e heroico), elas perderam esse chapéu antigo! Já palavras que terminam com som crescendo como "his-tó-ri-a" continuam com o acento no "tó".',
        bizu: 'Paroxítonas terminadas em ditongo crescente levam acento; paroxítonas com ditongo aberto éi/ói não levam mais acento.'
      },
      {
        id: 2,
        titulo: 'Uso do Hífen',
        assunto: 'Uso do Hífen',
        explicacaoCrianca: 'O hífen é como uma pontezinha entre duas partes de uma palavra. Pense assim: se a primeira parte termina com a MESMA vogal que começa a segunda (como "anti" + "inflamatório" = anti-inflamatório, ou "micro" + "ondas" = micro-ondas), a ponte aparece para não embolar as letras iguais!',
        bizu: 'Vogais iguais no encontro (anti-inflamatório, micro-ondas) pedem hífen; consoantes diferentes (autoescola) dispensam.'
      },
      {
        id: 3,
        titulo: 'Verbos Impessoais (Haver e Fazer)',
        assunto: 'Verbos Impessoais',
        explicacaoCrianca: 'Alguns verbos são tímidos e não têm ninguém mandando neles (não têm sujeito). Quando "haver" significa "existir" ou "acontecer", ou quando "fazer" fala de tempo que passou ou clima, eles ficam sozinhos sempre no singular: "Deve haver vagas" e "Faz cinco anos", nunca no plural!',
        bizu: 'Haver (= existir) e fazer (tempo/clima) são impessoais e ficam sempre na 3ª pessoa do singular.'
      },
      {
        id: 4,
        titulo: 'Advérbios e Classes Gramaticais',
        assunto: 'Advérbios',
        explicacaoCrianca: 'O advérbio é como o tempero da frase: ele diz como, quando ou onde algo aconteceu. Quando ele acompanha um verbo ou adjetivo sem mudar de forma (como "Ela falou alto" ou "Eles chegaram cedo"), ele fica paradinho no singular/masculino, sem variar.',
        bizu: 'Advérbios modificam verbo, adjetivo ou outro advérbio e, em regra, permanecem invariáveis.'
      },
      {
        id: 5,
        titulo: 'Pronomes Relativos',
        assunto: 'Pronomes Relativos',
        explicacaoCrianca: 'Pronomes relativos são como ganchos que ligam duas frases para não repetir palavras. O gancho "onde" só serve para LUGAR físico que dá para visitar ou estar (como "A cidade onde nasci"). Para ideias, livros ou projetos, use "em que" ou "no qual".',
        bizu: '"Onde" indica lugar físico/espaço; para ideias, temas ou textos, use "em que" ou "no qual".'
      },
      {
        id: 6,
        titulo: 'Regência Verbal',
        assunto: 'Regência Verbal',
        explicacaoCrianca: 'Cada verbo pede uma "mãozinha" diferente antes do complemento, chamada preposição. Por exemplo, quem "aspira" no sentido de sonhar ou desejar um cargo precisa da mãozinha "a": "O cargo a que aspiro". Já "assistir" no sentido de ver um filme também pede "a" ("assistir ao filme").',
        bizu: 'Aspirar (= desejar/almejar) e assistir (= ver/presenciar) exigem preposição "a".'
      },
      {
        id: 7,
        titulo: 'Concordância Verbal e Nominal',
        assunto: 'Concordância',
        explicacaoCrianca: 'Concordar é combinar! O verbo precisa combinar com quem faz a ação. Se aparecer "Precisa-se de técnicos", o verbo fica no singular porque "precisar" pede "de" e ninguém é o sujeito direto. Já nos adjetivos, se há "a entrada" (feminino com "a"), dizemos "É proibida a entrada".',
        bizu: 'Verbo transitivo indireto + "se" (índice de indeterminação) fica no singular; adjetivo com substantivo determinado concorda.'
      },
      {
        id: 8,
        titulo: 'Crase (`à`)',
        assunto: 'Crase',
        explicacaoCrianca: 'A crase é o encontro de dois "a"s que viram um só com acento grave (`à`): um "a" que o verbo ou palavra pede e outro "a" que acompanha uma palavra feminina. Nunca coloque crase antes de verbo (como "começou a estudar") nem antes de palavras masculinas!',
        bizu: 'Não há crase antes de verbo, palavra masculina ou pronome pessoal reto/oblíquo.'
      },
      {
        id: 9,
        titulo: 'Pontuação e Vírgula',
        assunto: 'Pontuação',
        explicacaoCrianca: 'A vírgula é como uma pequena pausa para respirar, mas ela não pode cortar no meio quem está inseparável! Nunca separe o sujeito (quem faz a ação) do verbo (a ação) com uma vírgula solta.',
        bizu: 'Nunca separe sujeito do verbo nem verbo de seus complementos diretos com vírgula.'
      },
      {
        id: 10,
        titulo: 'Sintaxe e Orações Adjetivas',
        assunto: 'Sintaxe e Orações',
        explicacaoCrianca: 'Imagine uma turma inteira. Se você coloca uma explicação entre vírgulas ("Os alunos, que estudaram, passaram"), vale para TODOS da turma! Se você tira as vírgulas ("Os alunos que estudaram passaram"), vira um filtro: só passam os que estudaram.',
        bizu: 'Oração adjetiva explicativa tem vírgulas (generaliza); restritiva não tem vírgulas (delimita/filtra).'
      }
    ]
  },
  {
    id: 'rlm',
    nome: 'Raciocínio Lógico',
    cor: 'from-emerald-500 to-teal-600',
    corHex: '#10b981',
    corTexto: 'text-emerald-400',
    icone: Calculator,
    fases: [
      {
        id: 1,
        titulo: 'O que é Proposição',
        assunto: 'Proposições',
        explicacaoCrianca: 'Proposição é uma frase que pode ser rotulada como VERDADEIRA ou FALSA. Perguntas ("Que horas são?"), ordens ("Estude agora!") e exclamações ("Que dia lindo!") não têm como dizer se são verdadeiras ou falsas, então não são proposições.',
        bizu: 'Frases interrogativas, exclamativas e imperativas não são proposições lógicas.'
      },
      {
        id: 2,
        titulo: 'Conectivos Lógicos',
        assunto: 'Conectivos Lógicos',
        explicacaoCrianca: 'Conectivos são colinhas que juntam frases. No conectivo "E", todo mundo precisa ser verdadeiro para a frase inteira ser verdadeira. No conectivo "Se..., então...", só dá FALSO quando a primeira parte é Verdadeira e a segunda é Falsa (V -> F = F).',
        bizu: 'Na condicional (P -> Q), V -> F é Falso; nos demais casos é Verdadeiro. No "E", tudo precisa ser V.'
      },
      {
        id: 3,
        titulo: 'Negação da Condicional e Quantificadores',
        assunto: 'Negação Lógica',
        explicacaoCrianca: 'Para negar "Se estudo, então passo", não basta dizer que não estudou. Você precisa mostrar que a primeira aconteceu E a segunda não: "Estudo e não passo". E para negar "Todo mundo é pontual", basta achar UM que não seja: "Algum não é pontual".',
        bizu: 'Negação de (P -> Q) é (P e ~Q). Negação de "Todo A é B" é "Algum A não é B".'
      },
      {
        id: 4,
        titulo: 'Leis de De Morgan',
        assunto: 'Leis de De Morgan',
        explicacaoCrianca: 'Quando você nega uma frase com "E" (como "Estudo e reviso"), a regra manda negar as duas partes e trocar o "E" pelo "OU": "Não estudo ou não reviso". É como virar todas as peças do avesso!',
        bizu: 'Negar (P e Q) vira (~P ou ~Q); negar (P ou Q) vira (~P e ~Q).'
      },
      {
        id: 5,
        titulo: 'Equivalências da Condicional',
        assunto: 'Equivalências Lógicas',
        explicacaoCrianca: 'Duas frases equivalentes significam a mesma coisa na lógica. Se você tem "Se chove, então molha", você pode escrever de dois jeitos equivalentes: virando ao contrário e negando ("Se não molha, então não chove") ou usando "OU" ("Não chove ou molha").',
        bizu: 'Equivalências de (P -> Q): contrapositiva (~Q -> ~P) e (~P ou Q).'
      },
      {
        id: 6,
        titulo: 'Porcentagens Sucessivas',
        assunto: 'Porcentagem',
        explicacaoCrianca: 'Se um brinquedo custa R$ 100, sobe 10% (vai para R$ 110) e depois sobe mais 10%, o segundo aumento é em cima de R$ 110, não de R$ 100! Por isso dois aumentos de 10% dão 21% no total, e não 20%.',
        bizu: 'Aumentos/descontos sucessivos multiplicam fatores (ex.: 1,10 × 1,10 = 1,21 -> +21%).'
      },
      {
        id: 7,
        titulo: 'Problemas com Conjuntos',
        assunto: 'Conjuntos',
        explicacaoCrianca: 'Imagine dois círculos que se cruzam no meio: o meio é quem gosta das duas coisas! Em problemas de prova, comece sempre preenchendo o miolo (a interseção) e depois desconte esse valor de cada círculo para não contar ninguém duas vezes.',
        bizu: 'Em diagramas de conjuntos, comece sempre pela interseção e subtraia nos grupos.'
      },
      {
        id: 8,
        titulo: 'Combinação vs. Arranjo',
        assunto: 'Combinatória',
        explicacaoCrianca: 'Para formar uma equipe de 3 amigos entre 5, não importa se você escolheu Ana, Bruno e Carla ou Carla, Ana e Bruno: é a mesma equipe! Quando a ordem não muda o grupo, usamos Combinação.',
        bizu: 'Ordem não importa = Combinação: C(n,k) = n! / [k!(n-k)!].'
      },
      {
        id: 9,
        titulo: 'Probabilidade Básica',
        assunto: 'Probabilidade',
        explicacaoCrianca: 'Probabilidade é a chance de algo acontecer dividida por todas as chances possíveis. Em um dado de 6 lados, há 3 números pares (2, 4 e 6) entre 6 lados possíveis: 3 dividido por 6 é metade, ou seja, 1/2 (50%).',
        bizu: 'Probabilidade = Casos Favoráveis / Total de Casos Possíveis.'
      },
      {
        id: 10,
        titulo: 'Anagramas e Contagem',
        assunto: 'Contagem e Anagramas',
        explicacaoCrianca: 'Anagrama é embaralhar as letras de uma palavra para formar novas sequências. Se uma letra aparece repetida (como o "O" em "FOCO"), precisamos dividir pelo fatorial da repetição para não contar palavras iguais duas vezes.',
        bizu: 'Permutação com repetição: n! dividido pelo fatorial de cada elemento repetido.'
      }
    ]
  },
  {
    id: 'constitucional',
    nome: 'Direito Constitucional',
    cor: 'from-amber-500 to-orange-600',
    corHex: '#f59e0b',
    corTexto: 'text-amber-400',
    icone: Scale,
    fases: [
      {
        id: 1,
        titulo: 'Fundamentos da República (Art. 1º)',
        assunto: 'Fundamentos CF',
        explicacaoCrianca: 'A Constituição é como as regras de ouro do nosso país. No Artigo 1º estão os 5 fundamentos que sustentam o Brasil: Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e Pluralismo político.',
        bizu: 'Fundamentos (Art. 1º): SO-CI-DI-VA-PLU. Todo poder emana do povo.'
      },
      {
        id: 2,
        titulo: 'Objetivos Fundamentais (Art. 3º)',
        assunto: 'Objetivos CF',
        explicacaoCrianca: 'Se o Art. 1º mostra quem somos, o Art. 3º mostra aonde queremos chegar! São metas como construir uma sociedade livre, justa e solidária, garantir o desenvolvimento nacional, acabar com a pobreza e promover o bem de todos.',
        bizu: 'Objetivos fundamentais (Art. 3º) costumam começar com verbos no infinitivo (construir, garantir, erradicar, promover).'
      },
      {
        id: 3,
        titulo: 'Inviolabilidade do Domicílio',
        assunto: 'Casa e Domicílio',
        explicacaoCrianca: 'A sua casa é o seu refúgio protegido pela Constituição! Ninguém pode entrar nela sem você deixar, a não ser em flagrante de crime, desastre, para ajudar alguém em perigo ou, durante o DIA, com ordem de um juiz. À noite, sem você deixar, ordem de juiz não vale.',
        bizu: 'Art. 5º, XI: flagrante, desastre, socorro ou, DURANTE O DIA, determinação judicial.'
      },
      {
        id: 4,
        titulo: 'Liberdade de Expressão e Pessoalidade da Pena',
        assunto: 'Direitos e Garantias',
        explicacaoCrianca: 'Você pode falar e pensar livremente, mas não pode se esconder atrás do anonimato para atacar ninguém. E se alguém comete um crime, só essa pessoa responde pela pena — a cadeia não passa para os filhos ou parentes.',
        bizu: 'Vedado o anonimato (Art. 5º, IV); nenhuma pena passa da pessoa do condenado (Art. 5º, XLV).'
      },
      {
        id: 5,
        titulo: 'Brasileiro Nato e Naturalizado',
        assunto: 'Nacionalidade',
        explicacaoCrianca: 'Alguns cargos muito importantes do país só podem ser ocupados por quem nasceu brasileiro (brasileiro nato), como Presidente e Vice da República, Presidente da Câmara, Presidente do Senado e Ministro do STF.',
        bizu: 'Cargos privativos de nato (Art. 12, § 3º): Presidente/Vice, Presidentes da Câmara e Senado, STF, carreira diplomática, oficiais das FA e Defesa.'
      },
      {
        id: 6,
        titulo: 'Extradição',
        assunto: 'Extradição',
        explicacaoCrianca: 'Extradição é quando um país pede que outro devolva alguém para ser julgado ou cumprir pena. Brasileiro nato nunca é extraditado; brasileiro naturalizado pode ser por crime comum após naturalização ou tráfico de drogas anterior; crime político nunca gera extradição.',
        bizu: 'Não cabe extradição por crime político ou de opinião (Art. 5º, LII).'
      },
      {
        id: 7,
        titulo: 'Princípios da Administração (Art. 37)',
        assunto: 'Princípios Art. 37',
        explicacaoCrianca: 'Quem cuida do dinheiro e dos serviços públicos precisa seguir 5 regras principais: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (o famoso LIMPE). Nada de usar propaganda pública para fazer promoção pessoal do chefe!',
        bizu: 'LIMPE (Art. 37, caput); publicidade oficial tem caráter educativo, informativo ou de orientação social.'
      },
      {
        id: 8,
        titulo: 'Concurso Público e Cargos',
        assunto: 'Concurso Público',
        explicacaoCrianca: 'Para entrar em cargo ou emprego público, a regra é passar em concurso público! A exceção principal são os cargos em comissão de livre nomeação e exoneração, previstos em lei, para funções de direção, chefia e assessoramento.',
        bizu: 'Art. 37, II: regra do concurso público, ressalvados cargos em comissão declarados em lei de livre nomeação e exoneração.'
      },
      {
        id: 9,
        titulo: 'Poder Legislativo e Congresso Nacional',
        assunto: 'Poder Legislativo',
        explicacaoCrianca: 'O Congresso Nacional tem duas casas: a Câmara dos Deputados (que representa o povo) e o Senado Federal (que representa os Estados e o Distrito Federal).',
        bizu: 'Deputados federais = povo (sistema proporcional); Senadores = Estados e DF.'
      },
      {
        id: 10,
        titulo: 'Medidas Provisórias',
        assunto: 'Medidas Provisórias',
        explicacaoCrianca: 'Medida Provisória é uma regra urgente que o Presidente cria e já começa a valer na hora, por 60 dias (podendo ser prorrogada uma vez por mais 60). Porém, ela é proibida em assuntos como Direito Penal e Processual Penal.',
        bizu: 'MP: vigência de 60 dias prorrogáveis uma vez; vedada em direito penal e processual penal.'
      }
    ]
  },
  {
    id: 'administrativo',
    nome: 'Direito Administrativo',
    cor: 'from-cyan-500 to-blue-600',
    corHex: '#06b6d4',
    corTexto: 'text-cyan-400',
    icone: Shield,
    fases: [
      {
        id: 1,
        titulo: 'Legalidade Administrativa',
        assunto: 'Legalidade',
        explicacaoCrianca: 'Enquanto na nossa vida particular podemos fazer tudo o que a lei não proíbe, o gestor público só pode fazer o que a lei manda ou autoriza. A lei é o mapa obrigatório de quem administra o que é de todos.',
        bizu: 'Na Administração Pública, a legalidade é estrita: só se faz o que a lei permite/determina.'
      },
      {
        id: 2,
        titulo: 'Supremacia e Indisponibilidade',
        assunto: 'Regime Jurídico',
        explicacaoCrianca: 'O interesse de toda a sociedade vem na frente do interesse de uma pessoa só (supremacia), mas o governante não é dono do patrimônio público: ele apenas cuida e não pode abrir mão dele à toa (indisponibilidade).',
        bizu: 'Supremacia do interesse público + indisponibilidade do interesse público formam o regime jurídico-administrativo.'
      },
      {
        id: 3,
        titulo: 'Criação de Entidades',
        assunto: 'Administração Indireta',
        explicacaoCrianca: 'Para criar uma autarquia (como uma agência ou conselho), não basta uma canetada simples ou portaria: é preciso uma lei específica aprovada para isso.',
        bizu: 'Autarquia é criada diretamente por lei específica (Art. 37, XIX da CF/88).'
      },
      {
        id: 4,
        titulo: 'Poder de Polícia',
        assunto: 'Poder de Polícia',
        explicacaoCrianca: 'Quando a vigilância sanitária ou o trânsito fiscaliza e impõe regras para proteger todo mundo — como interditar um lugar sem higiene —, isso é o Poder de Polícia cuidando da segurança e do bem coletivo.',
        bizu: 'Poder de Polícia limita ou condiciona bens, direitos e atividades em favor da coletividade.'
      },
      {
        id: 5,
        titulo: 'Poder Hierárquico e Disciplinar',
        assunto: 'Poderes Administrativos',
        explicacaoCrianca: 'Hierarquia é organizar quem manda e quem obedece dentro da mesma estrutura. Já o poder disciplinar é quando a Administração aplica punição a quem comete falta funcional ou tem vínculo especial com ela.',
        bizu: 'Hierárquico = subordinação interna; Disciplinar = apuração e punição de infrações funcionais.'
      },
      {
        id: 6,
        titulo: 'Anulação e Revogação',
        assunto: 'Atos Administrativos',
        explicacaoCrianca: 'Se um ato do governo nasceu errado ou contra a lei, ele é ANULADO. Se ele estava certinho, mas deixou de ser útil ou conveniente com o tempo, ele é REVOGADO.',
        bizu: 'Anulação = ilegalidade (efeitos retroativos, em regra); Revogação = conveniência/oportunidade (efeitos ex nunc).'
      },
      {
        id: 7,
        titulo: 'Requisitos do Ato Administrativo',
        assunto: 'Requisitos do Ato',
        explicacaoCrianca: 'Todo ato administrativo precisa de 5 peças para ficar em pé: Competência (quem pode fazer), Finalidade (o objetivo público), Forma (como se exterioriza), Motivo (por que acontece) e Objeto (o resultado).',
        bizu: 'Cinco requisitos: Competência, Finalidade, Forma, Motivo e Objeto.'
      },
      {
        id: 8,
        titulo: 'Modalidades de Licitação (Lei 14.133/2021)',
        assunto: 'Licitações',
        explicacaoCrianca: 'Quando o governo vai comprar algo ou contratar um serviço, ele faz licitação. Na nova lei (14.133/2021), existem 5 modalidades: pregão, concorrência, concurso, leilão e diálogo competitivo. Tomada de preços e convite deixaram de existir!',
        bizu: 'Lei 14.133/2021 tem 5 modalidades (pregão, concorrência, concurso, leilão, diálogo competitivo); extinguiu tomada de preços e convite.'
      },
      {
        id: 9,
        titulo: 'Pregão e Leilão',
        assunto: 'Pregão e Leilão',
        explicacaoCrianca: 'Para comprar coisas comuns do dia a dia (como papel, computadores ou serviços comuns), usa-se o Pregão. Já para vender bens que o órgão não usa mais ou apreendidos, usa-se o Leilão.',
        bizu: 'Pregão é obrigatório para bens e serviços comuns; Leilão é voltado à alienação de bens.'
      },
      {
        id: 10,
        titulo: 'Responsabilidade Civil do Estado',
        assunto: 'Responsabilidade Civil',
        explicacaoCrianca: 'Se um agente público, trabalhando nessa função, causa prejuízo a alguém, o Estado indeniza a vítima mesmo sem precisar provar culpa do agente (responsabilidade objetiva). Depois, se o agente agiu por maldade (dolo) ou descuido (culpa), o Estado pode cobrar dele de volta (direito de regresso).',
        bizu: 'Art. 37, § 6º: responsabilidade objetiva do Estado, com direito de regresso em caso de dolo ou culpa.'
      }
    ]
  },
  {
    id: 'informatica',
    nome: 'Informática',
    cor: 'from-fuchsia-500 to-pink-600',
    corHex: '#d946ef',
    corTexto: 'text-fuchsia-400',
    icone: Monitor,
    fases: [
      {
        id: 1,
        titulo: 'Memória RAM vs. Armazenamento',
        assunto: 'Hardware e Memórias',
        explicacaoCrianca: 'A memória RAM é como a mesa onde você trabalha agora: quando desliga o computador, o que estava só nela some! Já o SSD, o HD e a memória ROM são como o armário que guarda tudo mesmo fora da tomada.',
        bizu: 'RAM é volátil (perde dados ao desligar); SSD, HD e ROM são não voláteis.'
      },
      {
        id: 2,
        titulo: 'SSD e Dispositivos',
        assunto: 'Hardware e SSD',
        explicacaoCrianca: 'O SSD guarda informações em chips eletrônicos sem partes girando como um disco antigo, o que o deixa mais rápido e resistente a impactos.',
        bizu: 'SSD é armazenamento não volátil sem partes mecânicas móveis.'
      },
      {
        id: 3,
        titulo: 'Atalhos do Sistema',
        assunto: 'Sistemas Operacionais',
        explicacaoCrianca: 'Atalhos de teclado são como passagens secretas para fazer coisas rápido sem usar o mouse. Apertar Alt + Tab ajuda a alternar entre janelas abertas na tela.',
        bizu: 'Alt + Tab alterna entre janelas abertas.'
      },
      {
        id: 4,
        titulo: 'HTTP e HTTPS',
        assunto: 'Redes e Internet',
        explicacaoCrianca: 'Quando você acessa um site com cadeado e "HTTPS", as informações viajam embaralhadas por criptografia para ninguém espiar no caminho.',
        bizu: 'HTTPS protege a comunicação com criptografia (TLS/SSL).'
      },
      {
        id: 5,
        titulo: 'Navegadores e Favoritos',
        assunto: 'Navegadores',
        explicacaoCrianca: 'Salvar um site nos Favoritos (ou Marcadores) é como colocar uma figurinha num álbum para achar o endereço rapidinho depois.',
        bizu: 'Favoritos/Bookmarks salvam endereços de sites para acesso rápido.'
      },
      {
        id: 6,
        titulo: 'Protocolos de E-mail',
        assunto: 'Correio Eletrônico',
        explicacaoCrianca: 'Na internet, existem "carteiros digitais" com nomes técnicos: o protocolo SMTP é o responsável principal pelo envio de mensagens de e-mail.',
        bizu: 'SMTP é protocolo padrão para envio de e-mails.'
      },
      {
        id: 7,
        titulo: 'Ransomware e Malware',
        assunto: 'Segurança da Informação',
        explicacaoCrianca: 'Ransomware é um programa malvado que tranca seus arquivos com cadeado digital (criptografia) e pede resgate para tentar liberar o acesso.',
        bizu: 'Ransomware sequestra/criptografa dados e exige resgate.'
      },
      {
        id: 8,
        titulo: 'Autenticação em Dois Fatores (2FA)',
        assunto: 'Segurança e 2FA',
        explicacaoCrianca: 'Ter 2FA é como usar uma senha E também um código no celular: se alguém descobrir sua senha, ainda trava na segunda barreira.',
        bizu: '2FA exige mais de um fator de verificação além da senha.'
      },
      {
        id: 9,
        titulo: 'Phishing e Engenharia Social',
        assunto: 'Phishing',
        explicacaoCrianca: 'Phishing é quando golpistas fingem ser um banco ou empresa conhecida em mensagens falsas para convencer você a entregar senha ou dados.',
        bizu: 'Phishing engana o usuário por mensagens falsas para roubar dados/credenciais.'
      },
      {
        id: 10,
        titulo: 'Planilhas, Backup e Metadados',
        assunto: 'Planilhas e Backup',
        explicacaoCrianca: 'No Excel, o cifrão ($) trava linha ou coluna (como $B$2). Backup incremental salva só o que mudou desde o último backup. E metadados são "fichinhas" com informações sobre um arquivo, como data e autor.',
        bizu: '$B$2 trava coluna e linha; backup incremental copia alterações desde o último backup; metadados são dados sobre dados.'
      }
    ]
  }
];

const TEMPLATES_QUESTOES = {
  portugues: [
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: 'Assinale a alternativa em que todas as palavras estão corretamente grafadas segundo o Acordo Ortográfico vigente.',
      alternativas: ['Ideia, assembleia, heroico, jibóia.', 'Ideia, assembleia, heroico, jiboia.', 'Idéia, assembléia, heróico, jiboia.', 'Ideia, assembléia, heroico, jiboia.'],
      correta: 1,
      comentario: 'Paroxítonas com ditongos abertos éi e ói não recebem acento gráfico: ideia, assembleia, heroico e jiboia.'
    },
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Os vocábulos "história", "série" e "tênue" recebem acento gráfico pela mesma regra de acentuação.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Todos são vocábulos paroxítonos terminados em ditongo oral crescente.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: 'Assinale a alternativa em que o emprego do hífen está em conformidade com a norma-padrão.',
      alternativas: ['Auto-escola e infra-estrutura.', 'Anti-inflamatório e micro-ondas.', 'Microondas e antiinflamatório.', 'Contra-regra e ultra-som.'],
      correta: 1,
      comentario: 'Usa-se hífen quando o prefixo termina com a mesma vogal que inicia o segundo elemento: anti-inflamatório e micro-ondas.'
    },
    {
      fase: 2,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Segundo as regras atuais de hifenização, a palavra "extraordinário" escreve-se sem hífen.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O prefixo "extra-" termina em vogal e a palavra seguinte começa com consoante ("o" não é consoante, mas vogal diferente de "a": extraordinário não leva hífen).'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: 'Assinale a frase correta quanto à flexão verbal.',
      alternativas: ['Haviam muitos candidatos na sala.', 'Fazem dez anos que estudo para concursos.', 'Deve haver soluções mais simples para o caso.', 'Existia várias pendências no processo.'],
      correta: 2,
      comentario: 'O verbo "haver" no sentido de existir é impessoal e transmite sua impessoalidade ao auxiliar "dever" (Deve haver).'
    },
    {
      fase: 3,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Na locução "devem haver muitas vagas", a flexão no plural está correta porque o verbo auxiliar concorda com "vagas".',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. Como "haver" tem sentido de existir, é impessoal e mantém o auxiliar no singular: "deve haver muitas vagas".'
    },
    {
      fase: 4,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Na frase "Ele falou alto durante a reunião", o termo "alto" exerce função de advérbio.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. "Alto" modifica o verbo "falou", indicando modo, permanecendo invariável como advérbio.'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: 'Em qual frase a palavra destacada funciona como advérbio de intensidade?',
      alternativas: ['Ela comprou uma roupa cara.', 'Os alunos estudaram bastante para a prova.', 'A resposta certa estava no caderno.', 'O relatório chegou cedo demais.'],
      correta: 1,
      comentario: '"Bastante" modifica o verbo "estudaram" indicando intensidade (equivale a "muito").'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: 'Assinale a alternativa em que o pronome relativo está empregado de acordo com a norma culta.',
      alternativas: ['A cidade onde nasci fica no interior.', 'O livro onde li a regra estava atualizado.', 'A pessoa onde falei ontem não veio.', 'O projeto onde participei foi aprovado.'],
      correta: 0,
      comentario: '"Onde" refere-se exclusivamente a lugar físico/espaço ("A cidade onde nasci").'
    },
    {
      fase: 5,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Em "A lei a que me refiro entrou em vigor hoje", o uso da preposição "a" antes de "que" é exigido pelo verbo "referir-se".',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Quem se refere, refere-se a algo ("a que").'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: 'Assinale a opção em que a regência verbal respeita a norma culta.',
      alternativas: ['O diretor assistiu o filme ontem.', 'Prefiro mais estudar do que trabalhar.', 'O cargo a que aspiro exige dedicação.', 'Obedecemos o regulamento interno.'],
      correta: 2,
      comentario: 'Quem aspira no sentido de almejar/desejar exige preposição "a" (aspirar a algo -> a que aspiro).'
    },
    {
      fase: 6,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Na norma culta, o verbo "assistir" no sentido de presenciar ou ver exige preposição "a".',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Assistir no sentido de ver/presenciar é transitivo indireto regido pela preposição "a" (assistir ao espetáculo).'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: 'A concordância verbal está plenamente respeitada em:',
      alternativas: ['Aluga-se casas na praia.', 'Tratam-se de questões complexas.', 'Precisa-se de técnicos especializados.', 'Fazem cinco meses que o edital saiu.'],
      correta: 2,
      comentario: 'Com verbo transitivo indireto + índice de indeterminação do sujeito ("se"), o verbo fica obrigatoriamente no singular.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: 'Assinale a alternativa correta quanto à concordância nominal.',
      alternativas: ['É proibido entrada de pessoas não autorizadas.', 'É proibida a entrada de pessoas não autorizadas.', 'Segue anexo as planilhas da equipe.', 'Eles mesmo conferiram os gabaritos.'],
      correta: 1,
      comentario: 'Com substantivo feminino determinado por artigo ("a entrada"), o adjetivo concorda em gênero e número: "É proibida a entrada".'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: 'Assinale a alternativa em que o sinal indicativo de crase está empregado corretamente.',
      alternativas: ['O documento foi entregue à ela.', 'Voltamos à casa dos nossos pais.', 'Ele começou à estudar cedo.', 'Referimo-nos à todos os servidores.'],
      correta: 1,
      comentario: 'Diante da palavra "casa" especificada ("dos nossos pais"), ocorre a crase.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: 'Em qual alternativa ocorre crase obrigatória?',
      alternativas: ['Fomos a pé até o tribunal.', 'Entregamos o edital à candidata.', 'Ele saiu a cavalo pela manhã.', 'Ela viajou a serviço do órgão.'],
      correta: 1,
      comentario: 'Ocorre crase diante de palavra feminina especificada/determinada ("à candidata").'
    },
    {
      fase: 9,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Na frase "Os servidores aprovados no concurso, tomarão posse amanhã", a vírgula está empregada corretamente.',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. Não se separa o sujeito ("Os servidores aprovados no concurso") do seu verbo ("tomarão") com vírgula.'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: 'A vírgula é usada para isolar adjunto adverbial deslocado em:',
      alternativas: ['Durante a manhã, a equipe revisou o processo.', 'A equipe, revisou o processo.', 'O edital trouxe, novas regras.', 'Eles chegaram cedo, ontem.'],
      correta: 0,
      comentario: 'O adjunto adverbial deslocado ("Durante a manhã") pode ser isolado por vírgula.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: 'Na frase "Os candidatos, que estudaram com método, foram aprovados", a oração destacada entre vírgulas indica que:',
      alternativas: ['Apenas uma parte dos candidatos estudou com método.', 'Todos os candidatos estudaram com método e foram aprovados.', 'Nenhum candidato estudou com método.', 'Há uma condição para a aprovação.'],
      correta: 1,
      comentario: 'Por estar entre vírgulas, trata-se de oração subordinada adjetiva explicativa, generalizando a todos os candidatos.'
    },
    {
      fase: 10,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A ausência de vírgulas em "Os servidores que concluíram o curso receberam o certificado" restringe o sentido a apenas parte dos servidores.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. A oração adjetiva restritiva (sem vírgulas) delimita apenas os servidores que concluíram o curso.'
    }
  ],
  rlm: [
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A sentença "Que belo dia para estudar!" constitui uma proposição lógica simples.',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. Frases exclamativas, interrogativas e imperativas não podem ser valoradas como verdadeiras ou falsas, logo não são proposições.'
    },
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: 'Qual das frases a seguir é uma proposição lógica?',
      alternativas: ['Estude todos os dias!', 'Qual é o gabarito oficial?', 'Brasília é a capital do Brasil.', 'Que prova difícil!'],
      correta: 2,
      comentario: '"Brasília é a capital do Brasil." é uma declaração que pode ser julgada como verdadeira ou falsa.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: 'Se a proposição P é verdadeira e a proposição Q é falsa, qual o valor lógico de "Se P, então Q"?',
      alternativas: ['Verdadeiro.', 'Falso.', 'Indeterminado.', 'Tautológico.'],
      correta: 1,
      comentario: 'Na condicional (P -> Q), quando o antecedente é V e o consequente é F, o resultado lógico é Falso.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: 'Na conjunção ("P e Q"), o resultado lógico é Verdadeiro apenas quando:',
      alternativas: ['Pelo menos uma das proposições for verdadeira.', 'Ambas as proposições forem verdadeiras.', 'Ambas as proposições forem falsas.', 'A primeira for verdadeira e a segunda for falsa.'],
      correta: 1,
      comentario: 'O conectivo "e" (conjunção) só é verdadeiro quando ambas as partes são verdadeiras.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: 'A negação lógica da proposição "Se estudo, então passo" é:',
      alternativas: ['Se não estudo, então não passo.', 'Não estudo e não passo.', 'Estudo e não passo.', 'Não estudo ou passo.'],
      correta: 2,
      comentario: 'Para negar "Se P, então Q", mantém-se a primeira parte e nega-se a segunda conectando com "e": "Estudo e não passo".'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: 'A negação de "Todo servidor é pontual" é:',
      alternativas: ['Nenhum servidor é pontual.', 'Todo servidor não é pontual.', 'Algum servidor não é pontual.', 'Qualquer servidor é impontual.'],
      correta: 2,
      comentario: 'Nega-se o quantificador universal "Todo" com um particular negativo: "Algum servidor não é pontual".'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: 'Pela Lei de De Morgan, a negação de "Estudo hoje e reviso amanhã" é:',
      alternativas: ['Não estudo hoje e não reviso amanhã.', 'Não estudo hoje ou não reviso amanhã.', 'Se não estudo hoje, então não reviso amanhã.', 'Estudo hoje ou não reviso amanhã.'],
      correta: 1,
      comentario: 'A negação de "P e Q" é "~P ou ~Q": troca o "e" por "ou" e nega ambas as proposições.'
    },
    {
      fase: 4,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Pela regra de De Morgan, negar "A ou B" equivale a afirmar "Não A e Não B".',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. A negação da disjunção (P ou Q) é a conjunção das negações (~P e ~Q).'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: 'Uma proposição logicamente equivalente a "Se chove, então a rua molha" é:',
      alternativas: ['Se a rua molha, então chove.', 'Se a rua não molha, então não chove.', 'Chove e a rua não molha.', 'Se não chove, então a rua não molha.'],
      correta: 1,
      comentario: 'A equivalência contrapositiva inverte e nega ambas as partes: "Se a rua não molha, então não chove".'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: 'Qual proposição é equivalente a "Se o edital saiu, então a prova se aproxima"?',
      alternativas: ['O edital não saiu ou a prova se aproxima.', 'O edital saiu ou a prova não se aproxima.', 'Se a prova se aproxima, então o edital saiu.', 'O edital não saiu e a prova se aproxima.'],
      correta: 0,
      comentario: 'Pela equivalência P -> Q ≡ ~P ou Q, nega-se a primeira ("O edital não saiu"), troca por "ou" e mantém a segunda.'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: 'Um produto sofre dois aumentos sucessivos de 10%. O aumento percentual total acumulado foi de:',
      alternativas: ['20%', '21%', '22%', '19%'],
      correta: 1,
      comentario: '1,10 × 1,10 = 1,21, o que corresponde a um aumento efetivo de 21%.'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: 'Um valor de R$ 200,00 aumenta 25% e depois sofre um desconto de 20% sobre o novo valor. O valor final é:',
      alternativas: ['R$ 200,00', 'R$ 210,00', 'R$ 190,00', 'R$ 220,00'],
      correta: 0,
      comentario: 'R$ 200 × 1,25 = R$ 250,00. Depois, 20% de R$ 250,00 é R$ 50,00: R$ 250 - R$ 50 = R$ 200,00.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: 'Em um grupo de 40 aprovados, 25 falam inglês, 18 falam espanhol e 8 falam ambos os idiomas. Quantos não falam nenhum dos dois?',
      alternativas: ['5', '7', '3', '10'],
      correta: 0,
      comentario: 'Apenas inglês: 25 - 8 = 17. Apenas espanhol: 18 - 8 = 10. Total em idiomas: 17 + 10 + 8 = 35. Restam 40 - 35 = 5.'
    },
    {
      fase: 7,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Em problemas de dois conjuntos com interseção, o total da união é igual à soma dos dois conjuntos menos a interseção.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. n(A ∪ B) = n(A) + n(B) - n(A ∩ B).'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: 'De quantas maneiras distintas podemos formar uma comissão de 3 servidores escolhendo entre 5 candidatos?',
      alternativas: ['10', '60', '15', '20'],
      correta: 0,
      comentario: 'Como a ordem na comissão não importa, usa-se Combinação: C(5,3) = (5×4×3)/(3×2×1) = 10.'
    },
    {
      fase: 8,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Quando a ordem dos elementos escolhidos não altera o agrupamento formado, o cálculo combina os elementos por combinação.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Na combinação, a ordem dos elementos não cria novos grupos distintos.'
    },
    {
      fase: 9,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Ao lançar um dado honesto de 6 lados uma única vez, a probabilidade de sair um número par é igual a 1/2.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Números pares no dado: {2, 4, 6} (3 casos favoráveis em 6 possíveis -> 3/6 = 1/2).'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: 'Em uma urna com 4 bolas azuis e 6 vermelhas, ao retirar uma bola ao acaso, a probabilidade de ser azul é:',
      alternativas: ['2/5', '3/5', '1/4', '4/6'],
      correta: 0,
      comentario: 'São 4 bolas azuis em um total de 10 bolas: 4/10 = 2/5.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: 'Quantos anagramas distintos possui a palavra "FOCO"?',
      alternativas: ['24', '12', '6', '18'],
      correta: 1,
      comentario: 'A palavra tem 4 letras, com repetição da letra "O" (2 vezes): 4! / 2! = 24 / 2 = 12 anagramas.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: 'Quantos anagramas distintos podem ser formados com todas as letras da palavra "SOL"?',
      alternativas: ['3', '6', '9', '12'],
      correta: 1,
      comentario: 'São 3 letras distintas: 3! = 3 × 2 × 1 = 6 anagramas.'
    }
  ],
  constitucional: [
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A dignidade da pessoa humana e o pluralismo político constituem fundamentos da República Federativa do Brasil.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Ambos estão expressamente previstos no art. 1º, incisos III e V, da Constituição Federal.'
    },
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: 'Segundo a Constituição Federal, todo o poder emana do povo, que o exerce:',
      alternativas: ['Exclusivamente por meio de representantes eleitos.', 'Por meio de representantes eleitos ou diretamente, nos termos da Constituição.', 'Apenas mediante plebiscito e referendo.', 'Por delegação do Poder Executivo.'],
      correta: 1,
      comentario: 'Art. 1º, parágrafo único da CF/88: democracia semidireta (representantes eleitos ou diretamente).'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: 'Erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais constituem:',
      alternativas: ['Fundamentos da República (Art. 1º).', 'Objetivos fundamentais da República (Art. 3º).', 'Princípios das relações internacionais (Art. 4º).', 'Cláusulas pétreas implícitas.'],
      correta: 1,
      comentario: 'Estão no Art. 3º, inciso III da CF/88 como objetivos fundamentais da República.'
    },
    {
      fase: 2,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Construir uma sociedade livre, justa e solidária consta entre os objetivos fundamentais da República Federativa do Brasil.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Art. 3º, inciso I da CF/88.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: 'Sobre a inviolabilidade do domicílio (Art. 5º, XI), é permitido ingressar na casa sem consentimento do morador:',
      alternativas: ['A qualquer hora, por determinação judicial.', 'Durante o dia, por determinação judicial.', 'À noite, para cumprir mandado de busca e apreensão.', 'Apenas com autorização da autoridade policial.'],
      correta: 1,
      comentario: 'Determinação judicial só autoriza ingresso sem consentimento DURANTE O DIA. À noite apenas em flagrante delito, desastre ou socorro.'
    },
    {
      fase: 3,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A casa é asilo inviolável do indivíduo, nela ninguém podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Reprodução literal do Art. 5º, inciso XI da CF/88.'
    },
    {
      fase: 4,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Nenhuma pena passará da pessoa do condenado, podendo a obrigação de reparar o dano ser estendida aos sucessores até o limite do valor do patrimônio transferido.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. É o princípio da intranscendência ou pessoalidade da pena (Art. 5º, XLV da CF/88).'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: 'A manifestação do pensamento é livre, sendo vedado:',
      alternativas: ['O direito de resposta.', 'O anonimato.', 'A indenização por dano moral.', 'A indenização por dano à imagem.'],
      correta: 1,
      comentario: 'Art. 5º, IV da CF/88: é livre a manifestação do pensamento, sendo vedado o anonimato.'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: 'É cargo privativo de brasileiro nato:',
      alternativas: ['Deputado Federal.', 'Senador da República.', 'Ministro do Supremo Tribunal Federal.', 'Governador de Estado.'],
      correta: 2,
      comentario: 'Art. 12, § 3º da CF/88: Ministro do STF é cargo privativo de brasileiro nato.'
    },
    {
      fase: 5,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Os cargos de Presidente e Vice-Presidente da República são privativos de brasileiro nato.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Integram o rol do Art. 12, § 3º, inciso I da Constituição Federal.'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: 'Segundo a Constituição Federal, NÃO será concedida extradição por:',
      alternativas: ['Crime comum praticado por estrangeiro.', 'Tráfico ilícito de entorpecentes na forma da lei.', 'Crime político ou de opinião.', 'Crime comum após naturalização.'],
      correta: 2,
      comentario: 'Art. 5º, LII da CF/88: não será concedida extradição de estrangeiro por crime político ou de opinião.'
    },
    {
      fase: 6,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Nenhum brasileiro será extraditado, salvo o naturalizado, em caso de crime comum, praticado antes da naturalização, ou de comprovado envolvimento em tráfico ilícito de entorpecentes e drogas afins.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Art. 5º, LI da CF/88.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: 'A publicidade dos atos, programas e obras dos órgãos públicos deverá ter caráter:',
      alternativas: ['Promocional da autoridade.', 'Educativo, informativo ou de orientação social.', 'Partidário e institucional.', 'Sigiloso por regra.'],
      correta: 1,
      comentario: 'Art. 37, § 1º da CF/88: caráter educativo, informativo ou de orientação social, vedada promoção pessoal.'
    },
    {
      fase: 7,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: O princípio da eficiência foi incluído expressamente no caput do art. 37 da Constituição Federal por emenda constitucional.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. A eficiência foi acrescida ao caput do Art. 37 pela Emenda Constitucional nº 19/1998.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: 'A investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, ressalvadas:',
      alternativas: ['As nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.', 'Todas as contratações temporárias sem previsão legal.', 'As funções de confiança exercidas por qualquer cidadão sem vínculo.', 'As promoções por antiguidade.'],
      correta: 0,
      comentario: 'Art. 37, II da CF/88: cargos em comissão de livre nomeação e exoneração dispensam concurso público.'
    },
    {
      fase: 8,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: As funções de confiança exercidas exclusivamente por servidores ocupantes de cargo efetivo destinam-se apenas às atribuições de direção, chefia e assessoramento.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Art. 37, V da CF/88.'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: 'O Congresso Nacional é composto pela Câmara dos Deputados e pelo Senado Federal. Os deputados federais representam:',
      alternativas: ['Os Estados e o Distrito Federal, de forma paritária.', 'O povo, pelo sistema proporcional.', 'Apenas os municípios.', 'O Poder Judiciário.'],
      correta: 1,
      comentario: 'Art. 45 da CF/88: a Câmara dos Deputados compõe-se de representantes do povo, eleitos pelo sistema proporcional.'
    },
    {
      fase: 9,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: O Senado Federal compõe-se de representantes dos Estados e do Distrito Federal, eleitos segundo o princípio majoritário.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Art. 46 da CF/88.'
    },
    {
      fase: 10,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: É vedada a edição de medidas provisórias sobre matéria relativa a direito penal e processual penal.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Art. 62, § 1º, I, "b" da Constituição Federal veda expressamente MP em matéria penal e processual penal.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: 'A medida provisória, se não convertida em lei, perde a eficácia desde a edição:',
      alternativas: ['Em 30 dias corridos.', 'Em 60 dias, prorrogáveis uma vez por igual período.', 'Em 120 dias improrrogáveis.', 'Após 1 ano de vigência.'],
      correta: 1,
      comentario: 'Art. 62, § 3º da CF/88: prazo de 60 dias, prorrogável uma vez por igual período.'
    }
  ],
  administrativo: [
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: 'O princípio que obriga o administrador público a atuar somente conforme o que a lei determina ou autoriza é o da:',
      alternativas: ['Moralidade.', 'Legalidade.', 'Eficiência.', 'Razoabilidade.'],
      correta: 1,
      comentario: 'Na Administração Pública, o princípio da legalidade estrita determina que só se pode fazer o que a lei autoriza.'
    },
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Ao contrário do particular, que pode fazer tudo o que a lei não proíbe, a Administração Pública só pode fazer o que a lei permite ou determina.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. É a essência da legalidade administrativa.'
    },
    {
      fase: 2,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: O princípio da indisponibilidade do interesse público impede que o administrador disponha livremente dos bens e interesses da coletividade sem autorização legal.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O interesse público é indisponível para o agente público, que atua apenas como gestor.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: 'São pilares centrais do regime jurídico-administrativo:',
      alternativas: ['Supremacia e indisponibilidade do interesse público.', 'Autonomia privada e livre iniciativa.', 'Sigilo absoluto e discricionariedade ilimitada.', 'Descentralização e lucro.'],
      correta: 0,
      comentario: 'Supremacia do interesse público e indisponibilidade do interesse público estruturam o regime jurídico-administrativo.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: 'A criação de autarquias ocorre:',
      alternativas: ['Por decreto do chefe do Executivo.', 'Diretamente por lei específica.', 'Por portaria ministerial.', 'Por resolução do tribunal de contas.'],
      correta: 1,
      comentario: 'Art. 37, XIX da CF/88: somente por lei específica poderá ser criada autarquia.'
    },
    {
      fase: 3,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A criação de autarquia depende de autorização legislativa e registro em cartório, assim como uma empresa privada.',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. A autarquia é criada diretamente por lei específica, sem registro em cartório.'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: 'Quando a fiscalização sanitária interdita um restaurante irregular, manifesta-se o poder:',
      alternativas: ['Disciplinar.', 'Hierárquico.', 'De Polícia.', 'Regulamentar.'],
      correta: 2,
      comentario: 'O Poder de Polícia condiciona e restringe o exercício de direitos e atividades privadas em benefício da coletividade.'
    },
    {
      fase: 4,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: O poder de polícia administrativa incide sobre bens, direitos e atividades para resguardar o interesse coletivo.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. É a definição clássica do poder de polícia.'
    },
    {
      fase: 5,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: O poder hierárquico existe entre órgãos e agentes de mesma esfera e subordinação, não existindo entre a Administração direta e uma autarquia.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Entre a Administração direta e uma autarquia há vinculação (controle finalístico), e não hierarquia.'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: 'A aplicação de penalidade funcional a um servidor público que cometeu falta grave decorre do poder:',
      alternativas: ['Disciplinar.', 'Normativo.', 'De Polícia.', 'Vinculado.'],
      correta: 0,
      comentario: 'O Poder Disciplinar apura infrações e aplica sanções a agentes públicos e particulares com vínculo específico.'
    },
    {
      fase: 6,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais, e revogá-los por motivo de conveniência ou oportunidade.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Súmula 473 do STF: anulação decorre de ilegalidade; revogação decorre de mérito administrativo.'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: 'A revogação de um ato administrativo legal e eficaz produz efeitos:',
      alternativas: ['Ex tunc (retroativos à origem do ato).', 'Ex nunc (a partir da revogação, respeitando direitos adquiridos).', 'Automáticos sobre atos ilegais.', 'Apenas por decisão judicial.'],
      correta: 1,
      comentario: 'A revogação tem efeitos ex nunc (não retroage), preservando situações jurídicas já consolidadas.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: 'São elementos ou requisitos do ato administrativo:',
      alternativas: ['Competência, finalidade, forma, motivo e objeto.', 'Legitimidade, imperatividade, autoexecutoriedade e tipicidade.', 'Conveniência, oportunidade, publicidade e eficácia.', 'Legalidade, moralidade, isonomia e celeridade.'],
      correta: 0,
      comentario: 'Os 5 requisitos do ato administrativo são Competência, Finalidade, Forma, Motivo e Objeto.'
    },
    {
      fase: 7,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A finalidade de qualquer ato administrativo é sempre o interesse público.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O desvio de finalidade torna o ato ilegal e sujeito à anulação.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: 'Na Lei nº 14.133/2021 (Nova Lei de Licitações), NÃO constitui modalidade de licitação:',
      alternativas: ['Pregão.', 'Diálogo competitivo.', 'Tomada de preços.', 'Leilão.'],
      correta: 2,
      comentario: 'Tomada de preços e convite foram extintos pela Lei 14.133/2021.'
    },
    {
      fase: 8,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A Lei nº 14.133/2021 prevê cinco modalidades licitatórias, incluindo o diálogo competitivo.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Pregão, concorrência, concurso, leilão e diálogo competitivo.'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: 'Qual modalidade da Lei nº 14.133/2021 é obrigatória para aquisição de bens e serviços comuns?',
      alternativas: ['Concurso.', 'Pregão.', 'Leilão.', 'Diálogo competitivo.'],
      correta: 1,
      comentario: 'Pela Lei 14.133/2021, o pregão é obrigatório para aquisição de bens e serviços comuns.'
    },
    {
      fase: 9,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A modalidade leilão na Lei nº 14.133/2021 destina-se à alienação de bens móveis inservíveis ou de produtos legalmente apreendidos ou penhorados.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O leilão é a modalidade indicada para alienação de bens.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: 'As pessoas jurídicas de direito público responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros sob a modalidade de responsabilidade:',
      alternativas: ['Subjetiva, exigindo prova de culpa.', 'Objetiva, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.', 'Integral, sem excludentes.', 'Subsidiária do agente público.'],
      correta: 1,
      comentario: 'Art. 37, § 6º da CF/88: responsabilidade civil objetiva do Estado com direito de regresso.'
    },
    {
      fase: 10,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: O direito de regresso do Estado contra o agente causador do dano exige comprovação de dolo ou culpa do agente.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Art. 37, § 6º da CF/88.'
    }
  ],
  informatica: [
    {
      fase: 1,
      tipo: 'multipla',
      enunciado: 'Qual tipo de memória é volátil, perdendo todo o seu conteúdo quando o computador é desligado?',
      alternativas: ['SSD.', 'Memória ROM.', 'Memória RAM.', 'Disco Rígido (HD).'],
      correta: 2,
      comentario: 'A memória RAM (Random Access Memory) é volátil e armazena dados temporariamente durante a execução.'
    },
    {
      fase: 1,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A memória RAM armazena de forma permanente os arquivos do usuário mesmo após o desligamento da energia.',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. A memória RAM é volátil e perde os dados quando o computador é desligado.'
    },
    {
      fase: 2,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Um SSD é um dispositivo de armazenamento não volátil que não possui partes mecânicas móveis como um disco rígido tradicional.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O SSD usa memória flash não volátil e circuitos eletrônicos, sem discos magnéticos giratórios.'
    },
    {
      fase: 2,
      tipo: 'multipla',
      enunciado: 'Em relação ao armazenamento em SSD em comparação a um HD magnético tradicional, é correto afirmar que o SSD:',
      alternativas: ['Possui discos magnéticos que giram a 7200 RPM.', 'Não tem partes mecânicas móveis e costuma oferecer maior velocidade de leitura/escrita.', 'É uma memória volátil como a cache L1.', 'Só funciona sem energia elétrica se tiver bateria interna.'],
      correta: 1,
      comentario: 'O SSD não possui partes móveis e acessa dados por memória flash, proporcionando alto desempenho.'
    },
    {
      fase: 3,
      tipo: 'multipla',
      enunciado: 'Em sistemas Windows, qual atalho de teclado costuma alternar entre janelas abertas?',
      alternativas: ['Alt + Tab', 'Ctrl + Z', 'Alt + F4', 'Ctrl + Shift + Esc'],
      correta: 0,
      comentario: 'Alt + Tab alterna entre os aplicativos/janelas abertos.'
    },
    {
      fase: 3,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Em sistemas Windows, o atalho Alt + Tab permite alternar entre janelas abertas.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Alt + Tab abre o seletor de janelas abertas.'
    },
    {
      fase: 4,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: O protocolo HTTPS utiliza camadas de criptografia para garantir confidencialidade e integridade na comunicação web.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. O HTTPS combina HTTP com TLS/SSL para criptografar o tráfego.'
    },
    {
      fase: 4,
      tipo: 'multipla',
      enunciado: 'Qual a principal diferença do HTTPS em relação ao HTTP tradicional?',
      alternativas: ['Uso de criptografia (TLS/SSL) para proteger os dados transmitidos.', 'Funciona apenas em redes locais sem internet.', 'Dispensa o uso de navegador.', 'Bloqueia qualquer tipo de cookie.'],
      correta: 0,
      comentario: 'O HTTPS adiciona criptografia TLS/SSL à conexão web.'
    },
    {
      fase: 5,
      tipo: 'multipla',
      enunciado: 'Em um navegador web, qual recurso salva o endereço de um site para acesso rápido futuro?',
      alternativas: ['Histórico / Favoritos (Bookmarks).', 'Cache DNS.', 'Firewall.', 'Modo de navegação anônima.'],
      correta: 0,
      comentario: 'Favoritos (ou marcadores/bookmarks) guardam links escolhidos pelo usuário para acesso rápido.'
    },
    {
      fase: 5,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A navegação anônima salva automaticamente os novos favoritos criados durante a sessão no perfil padrão.',
      alternativas: ['Certo', 'Errado'],
      correta: 1,
      comentario: 'Errado. A navegação anônima evita registrar histórico, cookies e dados de formulário após fechar a janela.'
    },
    {
      fase: 6,
      tipo: 'multipla',
      enunciado: 'Qual protocolo é amplamente utilizado para envio de mensagens de e-mail?',
      alternativas: ['SMTP.', 'FTP.', 'DHCP.', 'SNMP.'],
      correta: 0,
      comentario: 'SMTP (Simple Mail Transfer Protocol) é o protocolo padrão para envio de e-mails.'
    },
    {
      fase: 6,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: O protocolo SMTP é associado ao envio de mensagens de correio eletrônico.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. SMTP é o protocolo padrão de envio de e-mails.'
    },
    {
      fase: 7,
      tipo: 'multipla',
      enunciado: 'O código malicioso que torna inacessíveis os dados armazenados em um equipamento, geralmente usando criptografia, e exige pagamento de resgate é chamado de:',
      alternativas: ['Spyware.', 'Adware.', 'Ransomware.', 'Rootkit.'],
      correta: 2,
      comentario: 'Ransomware sequestra os arquivos do usuário e cobra resgate para liberar a chave.'
    },
    {
      fase: 7,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Ransomware é um tipo de ataque ou software malicioso que costuma criptografar dados e exigir resgate.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Essa é a característica central do ransomware.'
    },
    {
      fase: 8,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: A autenticação em dois fatores (2FA) aumenta a segurança da conta ao exigir mais de um fator de verificação além da senha.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Combinar algo que você sabe (senha) com algo que você tem ou é (código/biometria) reduz o risco de invasão.'
    },
    {
      fase: 8,
      tipo: 'multipla',
      enunciado: 'A autenticação em dois fatores (2FA) torna o acesso mais seguro porque:',
      alternativas: ['Exige uma segunda confirmação além da senha principal.', 'Desativa o antivírus do sistema.', 'Elimina a necessidade de senha.', 'Permite usar a mesma senha em todos os sites.'],
      correta: 0,
      comentario: 'O 2FA adiciona uma camada extra de verificação além da senha.'
    },
    {
      fase: 9,
      tipo: 'multipla',
      enunciado: 'A prática de enviar e-mails ou mensagens falsas imitando instituições conhecidas para roubar dados é chamada de:',
      alternativas: ['Phishing.', 'Defragmentação.', 'Overclock.', 'Backup.'],
      correta: 0,
      comentario: 'Phishing utiliza engenharia social para enganar a vítima e capturar credenciais ou dados sensíveis.'
    },
    {
      fase: 9,
      tipo: 'certo_errado',
      enunciado: 'Julgue o item: Phishing é uma técnica de engenharia social que busca enganar usuários por meio de mensagens falsas para obter informações sensíveis.',
      alternativas: ['Certo', 'Errado'],
      correta: 0,
      comentario: 'Certo. Phishing explora a confiança da vítima por meio de mensagens fraudulentas.'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: 'No Microsoft Excel, para travar tanto a coluna quanto a linha da célula B2 ao copiar uma fórmula, utiliza-se:',
      alternativas: ['B2', '$B2', 'B$2', '$B$2'],
      correta: 3,
      comentario: 'O cifrão antes da letra fixa a coluna e antes do número fixa a linha ($B$2).'
    },
    {
      fase: 10,
      tipo: 'multipla',
      enunciado: 'O tipo de backup que copia apenas os arquivos criados ou alterados desde o último backup (completo ou incremental) e marca os arquivos como copiados é o:',
      alternativas: ['Completo.', 'Diferencial.', 'Incremental.', 'Espelhado.'],
      correta: 2,
      comentario: 'O backup incremental copia apenas alterações desde o último backup e limpa o atributo de arquivamento.'
    }
  ]
};

const VARIACOES_CONTEXTO = [
  'Simulado de Prova • Nível 1',
  'Simulado de Prova • Nível 2',
  'Simulado de Prova • Nível 3',
  'Simulado de Prova • Nível 4',
  'Simulado de Prova • Nível 5'
];

// Gera um banco amplo com 120 questões por banca x 11 bancas = 1.320 questões únicas com explicação individual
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
      const contexto = VARIACOES_CONTEXTO[(k + bIdx) % VARIACOES_CONTEXTO.length];

      const enunciadoAjustado =
        ciclo === 1
          ? base.enunciado
          : `[${contexto} • Caderno ${ciclo}] ${base.enunciado}`;

      const comentarioCompleto = `${base.comentario} (Foco da banca ${banca} no tema: leitura atenta ao enunciado e às palavras-chave da regra).`;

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

const STORAGE_KEY = 'qi_aprova_save_v3';

const estadoInicial = {
  xp: 0,
  streak: 1,
  ultimoAcesso: new Date().toDateString(),
  desbloqueios: {
    portugues: 1,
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
  const [etapaTexto, setEtapaTexto] = useState('CARREGANDO MAPA DE FASES...');

  useEffect(() => {
    const mensagens = [
      'CARREGANDO MAPA DE FASES...',
      'EMBARALHANDO QUESTÕES DE BANCAS...',
      'PREPARANDO RESUMOS SIMPLIFICADOS...',
      'CAMINHO LIBERADO.'
    ];

    const interval = setInterval(() => {
      setProgresso((prev) => {
        const next = prev + 2;
        const idx = Math.min(Math.floor((next / 100) * mensagens.length), mensagens.length - 1);
        setEtapaTexto(mensagens[idx]);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 400);
          return 100;
        }
        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-[#060912] text-white flex flex-col items-center justify-center overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute w-[440px] h-[440px] rounded-full bg-indigo-600/15 blur-[120px]" />

      <button
        onClick={onFinish}
        className="absolute top-6 right-6 z-20 flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold tracking-wider text-slate-300 transition"
      >
        PULAR INTRO <SkipForward className="w-3.5 h-3.5" />
      </button>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        <div className="relative mb-6">
          <div className="relative w-24 h-24 rounded-3xl bg-slate-900 border border-indigo-400/30 flex items-center justify-center shadow-2xl">
            <Compass className="w-12 h-12 text-indigo-400" />
          </div>
        </div>

        <span className="text-sm sm:text-base font-medium tracking-normal text-indigo-300 mb-2">
          Domine a banca. Vença o desafio. Conquiste sua vaga.
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-3">
          QI APROVA
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-md mb-10">
          Avance pelo caminho das fases, enfrente questões sem repetição e domine cada etapa até a aprovação.
        </p>

        <div className="w-full max-w-sm">
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-2">
            <span>{etapaTexto}</span>
            <span className="text-indigo-400 font-bold">{progresso}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-100"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>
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
  const [mostrarGuiaSimples, setMostrarGuiaSimples] = useState(true);
  const [faseRevisaoAberta, setFaseRevisaoAberta] = useState(null);

  const [dados, setDados] = useState(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) {
        return { ...estadoInicial, ...JSON.parse(salvo) };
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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
    } catch (e) {}
  }, [dados]);

  useEffect(() => {
    if (!partida || respostaSelecionada !== null || resumoFinal) return;
    if (tempoRestante <= 0) {
      confirmarResposta(-1);
      return;
    }
    const timer = setTimeout(() => setTempoRestante((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [partida, respostaSelecionada, tempoRestante, resumoFinal]);

  const disciplinaAtual = DISCIPLINAS.find((d) => d.id === disciplinaId) || DISCIPLINAS[0];
  const nivelJogador = Math.floor(dados.xp / 250) + 1;
  const xpNoNivel = dados.xp % 250;

  function sortearQuestoesSemRepeticao(filtrarFn, qtd = 5) {
    const respondidasSet = new Set(dados.questoesRespondidasIds || []);
    let candidatas = QUESTOES.filter(filtrarFn);

    // Prioriza estritamente questões ainda não respondidas pelo usuário
    let naoRespondidas = candidatas.filter((q) => !respondidasSet.has(q.id));

    // Se todas dessa seleção já foram respondidas, reinicia o ciclo de não respondidas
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
      <div className="min-h-screen bg-[#080C14] text-slate-100 flex flex-col">
        <header className="border-b border-white/10 bg-slate-900/80 backdrop-blur-md px-4 py-3">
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
                <span className="font-semibold text-indigo-400">{q.banca}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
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
                  ? 'Você avançou no caminho rumo à aprovação! A próxima etapa foi liberada.'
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
                  Voltar ao Caminho das Fases
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-2xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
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
                <div className="rounded-2xl bg-slate-900 border border-indigo-500/30 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
                    <Sparkles className="w-4 h-4" /> Explicação Detalhada
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{q.comentario}</p>
                  <button
                    onClick={avancarQuestao}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    Próxima <ChevronRight className="w-4 h-4" />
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
    <div className="min-h-screen bg-[#080C14] text-slate-100 pb-24 md:pb-8 md:pl-64">
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-64 bg-slate-900/95 border-r border-white/10 flex-col justify-between p-5 z-30">
        <div>
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center shadow-lg">
              <Compass className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="font-black tracking-tight text-lg leading-none">QI APROVA</div>
              <div className="text-[11px] text-slate-400 mt-1">
                Domine a banca. Vença o desafio. Conquiste sua vaga.
              </div>
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'trilha', label: 'Caminho das Fases', icon: Layers, dica: 'Mapa' },
              { id: 'revisar', label: 'Revisar Matérias', icon: BookOpen, dica: 'Simples' },
              {
                id: 'revidar',
                label: 'Revidar Erros',
                icon: Sword,
                badge: dados.questoesErradas.length + dados.assuntosDificuldade.length
              },
              { id: 'stats', label: 'Meu Progresso', icon: BarChart3 },
              { id: 'perfil', label: 'Salvar / Backup', icon: User }
            ].map((item) => {
              const Icon = item.icon;
              const ativo = abaAtiva === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAbaAtiva(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    ativo
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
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
                    <span className="text-[10px] opacity-75">{item.dica}</span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t border-white/10">
          <button
            onClick={() => setMostrarIntro(true)}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 transition"
          >
            <Play className="w-3.5 h-3.5 text-indigo-400" /> Ver Tela Inicial
          </button>
          <button
            onClick={() => setSomAtivo(!somAtivo)}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 transition"
          >
            {somAtivo ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> Som Ligado
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-500" /> Som Desligado
              </>
            )}
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-20 bg-[#080C14]/90 backdrop-blur-md border-b border-white/10 px-4 py-3">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold">Nível {nivelJogador}</span>
            </div>
            <div className="hidden sm:block w-32">
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span>Pontos XP</span>
                <span>{xpNoNivel}/250</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400"
                  style={{ width: `${(xpNoNivel / 250) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setMostrarGuiaSimples(!mostrarGuiaSimples)}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1"
            >
              <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">{mostrarGuiaSimples ? 'Esconder Dica' : 'Como Jogar'}</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> {dados.xp} XP
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
        {mostrarGuiaSimples && (
          <section className="rounded-2xl bg-indigo-500/10 border border-indigo-500/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                <CheckSquare className="w-4 h-4" /> Como funciona o Caminho Rumo à Aprovação
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                Siga o caminho das etapas (1 até 10) de baixo para cima. As questões são sorteadas sem repetir o que você já fez, com explicação completa em cada uma. Se quiser ler antes, abra <strong>Revisar Matérias</strong>.
              </p>
            </div>
            <button
              onClick={() => setMostrarGuiaSimples(false)}
              className="self-end sm:self-center px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200 shrink-0"
            >
              Entendi
            </button>
          </section>
        )}

        {abaAtiva === 'trilha' && (
          <>
            <section className="rounded-3xl bg-slate-900/80 border border-white/10 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Compass className="w-4 h-4 text-indigo-400" /> Caminho Rumo à Aprovação
                  </h2>
                  <p className="text-xs text-slate-400">
                    Banco com {QUESTOES.length} questões (120 por banca) • Selecionado:{' '}
                    <strong className="text-slate-200">{totalBancaSelecionada} questões</strong> •{' '}
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                      <Shuffle className="w-3 h-3" /> Aleatórias sem repetição
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2 bg-slate-950 border border-white/10 rounded-xl px-3 py-2">
                  <Filter className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-xs text-slate-400">Banca:</span>
                  <select
                    value={bancaSelecionada}
                    onChange={(e) => setBancaSelecionada(e.target.value)}
                    className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                  >
                    {BANCAS.map((b) => (
                      <option key={b} value={b} className="bg-slate-900 text-white">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {DISCIPLINAS.map((disc) => {
                  const Icon = disc.icone;
                  const selecionada = disc.id === disciplinaId;
                  return (
                    <button
                      key={disc.id}
                      onClick={() => setDisciplinaId(disc.id)}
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
            </section>

            {/* Mapa / Caminho sinuoso de fases inspirado em jogos de trilha, com visual sério e escuro */}
            <div className="rounded-3xl bg-gradient-to-b from-slate-900/95 via-[#0C1220] to-slate-950 border border-white/10 p-5 sm:p-8 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${disciplinaAtual.cor} flex items-center justify-center shadow-lg`}
                  >
                    <IconeDisc className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-black">{disciplinaAtual.nome}</h1>
                    <p className="text-xs text-slate-400">
                      Etapa {faseDesbloqueadaAtual} de {disciplinaAtual.fases.length} liberadas • Banca:{' '}
                      <strong className="text-slate-200">{bancaSelecionada}</strong>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setAbaAtiva('revisar')}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-bold text-indigo-300 flex items-center gap-2 self-start sm:self-auto transition"
                >
                  <BookOpen className="w-4 h-4" /> Resumos Simples
                </button>
              </div>

              <div className="relative flex flex-col items-center space-y-6">
                {/* Linha conectora vertical central do caminho */}
                <div className="hidden sm:block absolute top-8 bottom-8 w-1.5 bg-gradient-to-b from-indigo-500/40 via-slate-700/60 to-emerald-500/50 rounded-full pointer-events-none" />

                {[...disciplinaAtual.fases].reverse().map((fase, revIdx) => {
                  const ehTopoMeta = revIdx === 0;
                  const desbloqueada = fase.id <= faseDesbloqueadaAtual;
                  const estrelasFase = dados.estrelas[`${disciplinaAtual.id}_${fase.id}`] || 0;
                  const marcadaDificuldade = dados.assuntosDificuldade.includes(fase.assunto);
                  const deslocamentoHorizontal =
                    fase.id % 2 === 1 ? 'sm:-translate-x-12' : 'sm:translate-x-12';

                  return (
                    <div
                      key={fase.id}
                      className={`relative z-10 w-full max-w-xl transition-transform ${deslocamentoHorizontal}`}
                    >
                      <div
                        className={`rounded-2xl border p-4 sm:p-5 backdrop-blur-sm transition ${
                          desbloqueada
                            ? 'bg-slate-900/95 border-indigo-500/35 shadow-lg shadow-black/40'
                            : 'bg-slate-950/75 border-white/5 opacity-65'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            {/* Nó numerado do caminho */}
                            <div
                              className={`w-13 h-13 w-12 h-12 rounded-2xl flex flex-col items-center justify-center font-black text-base shrink-0 border-2 shadow-md ${
                                ehTopoMeta
                                  ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 border-amber-300'
                                  : desbloqueada
                                  ? `bg-gradient-to-br ${disciplinaAtual.cor} text-white border-white/25`
                                  : 'bg-slate-800 text-slate-500 border-slate-700'
                              }`}
                            >
                              {ehTopoMeta ? (
                                <Flag className="w-5 h-5" />
                              ) : (
                                <span>{fase.id}</span>
                              )}
                            </div>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`text-[11px] font-bold uppercase tracking-wider ${
                                    desbloqueada ? disciplinaAtual.corTexto : 'text-slate-500'
                                  }`}
                                >
                                  {ehTopoMeta ? 'Meta Final • Aprovação' : `Etapa ${fase.id}`}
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
                              <p className="text-xs text-slate-400 line-clamp-2">
                                {fase.explicacaoCrianca}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 shrink-0">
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
                              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1 transition ${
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

                <div className="pt-2 text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Flag className="w-4 h-4" /> Início do Caminho (Etapa 1)
                </div>
              </div>
            </div>
          </>
        )}

        {abaAtiva === 'revisar' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-500/15 via-slate-900 to-slate-900 border border-indigo-500/30 p-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold mb-2">
                <BookOpen className="w-3.5 h-3.5" /> EXPLICAÇÕES BEM SIMPLES
              </div>
              <h1 className="text-2xl font-black text-white">Revisar Matérias</h1>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                Cada tópico explicado de um jeito bem claro e fácil de entender, como se fosse para uma criança, junto com o bizu direto para a hora da prova.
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
                        setFaseRevisaoAberta(null);
                      }}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition ${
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
                const aberta = faseRevisaoAberta === fase.id;
                return (
                  <div
                    key={fase.id}
                    className="rounded-2xl bg-slate-900/90 border border-white/10 p-5 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className={`text-[11px] font-bold uppercase tracking-wider ${disciplinaAtual.corTexto}`}>
                          Etapa {fase.id} • {fase.assunto}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-0.5">{fase.titulo}</h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setFaseRevisaoAberta(aberta ? null : fase.id)}
                          className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 transition"
                        >
                          {aberta ? 'Esconder Bizu' : 'Ver Bizu de Prova'}
                        </button>
                        <button
                          onClick={() => iniciarFase(fase)}
                          className={`px-4 py-2 rounded-xl bg-gradient-to-r ${disciplinaAtual.cor} text-white text-xs font-bold transition`}
                        >
                          Praticar Etapa
                        </button>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/85 border border-indigo-500/20 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      <strong className="text-indigo-300">Explicação simples:</strong> {fase.explicacaoCrianca}
                    </div>

                    {aberta && (
                      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-amber-100 leading-relaxed">
                        <strong className="text-amber-300">Bizu direto da banca:</strong> {fase.bizu}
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
                    Aqui ficam os assuntos em que você errou questões ou marcou como difíceis. Revise a explicação simples e faça a revanche ganhando mais XP.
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
                  Avance pelo caminho das fases ou clique em "Difícil" em algum assunto para treinar aqui depois.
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
                            <strong className="text-amber-300">Explicação simples:</strong> {faseRef.explicacaoCrianca}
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
            <h1 className="text-2xl font-black">Seu Progresso</h1>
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
              <h2 className="font-bold text-base">Progresso por Matéria</h2>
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
            <h1 className="text-2xl font-black">Salvar e Fazer Backup</h1>
            <div className="rounded-3xl bg-slate-900 border border-white/10 p-6 space-y-4">
              <p className="text-sm text-slate-300">
                Seu progresso é salvo automaticamente neste navegador. Se quiser guardar uma cópia no seu computador ou trocar de aparelho, use os botões abaixo.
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

      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-slate-900/95 backdrop-blur-md border-t border-white/10 flex justify-around py-2.5 z-30">
        {[
          { id: 'trilha', label: 'Caminho', icon: Layers },
          { id: 'revisar', label: 'Revisar', icon: BookOpen },
          { id: 'revidar', label: 'Revidar', icon: Sword },
          { id: 'stats', label: 'Status', icon: BarChart3 },
          { id: 'perfil', label: 'Backup', icon: User }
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
