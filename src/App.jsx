import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy, Flame, Heart, Shield, Sword, Zap, CheckCircle2, XCircle,
  Award, RotateCcw, ChevronRight, Lock, Unlock,
  Volume2, VolumeX, Sparkles, AlertTriangle, BarChart3, User,
  Download, Upload, Play, SkipForward, Filter, Star, ArrowLeft,
  Scale, Monitor, FileText, Calculator, Layers, BookOpen, HelpCircle,
  CheckSquare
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

const DISCIPLINAS = [
  {
    id: 'portugues',
    nome: 'Língua Portuguesa',
    descricaoCurta: 'Gramática aplicada, crase, regência, pontuação e interpretação de texto.',
    cor: 'from-indigo-500 to-violet-600',
    corTexto: 'text-indigo-400',
    icone: FileText,
    fases: [
      {
        id: 1,
        nivel: 'Fase 1 • Básico',
        titulo: 'Ortografia e Acentuação',
        assunto: 'Ortografia e Acentuação',
        bizu: 'Paroxítonas terminadas em ditongo crescente (ex.: história, série) levam acento. Não se acentuam mais ditongos abertos éi/ói em paroxítonas (ex.: ideia, heroico).',
        resumoMateria: 'Pelo Novo Acordo Ortográfico, palavras paroxítonas com ditongos abertos "ei" e "oi" (como ideia, assembleia, heroico, jiboia) não levam mais acento. Já as paroxítonas terminadas em ditongo oral crescente (história, série, tênue) continuam acentuadas. O hífen é usado quando o prefixo termina na mesma vogal que inicia a palavra seguinte (anti-inflamatório, micro-ondas).'
      },
      {
        id: 2,
        nivel: 'Fase 2 • Fundamentos',
        titulo: 'Classes de Palavras e Verbos',
        assunto: 'Classes de Palavras',
        bizu: 'Verbos haver (sentido de existir) e fazer (tempo decorrido) são impessoais e ficam sempre na 3ª pessoa do singular.',
        resumoMateria: 'Advérbios modificam verbo, adjetivo ou outro advérbio e, em regra, ficam invariáveis (ex.: "Ele falou alto"). O verbo "haver" no sentido de "existir" ou "ocorrer" é impessoal: não tem sujeito e fica sempre no singular (ex.: "Deve haver vagas", nunca "Devem haver"). O mesmo vale para "fazer" indicando tempo ou clima ("Faz três anos").'
      },
      {
        id: 3,
        nivel: 'Fase 3 • Intermediário',
        titulo: 'Concordância e Regência',
        assunto: 'Concordância e Regência',
        bizu: 'Quem assiste no sentido de ver/presenciar exige preposição A (assistir ao filme). No sentido de ajudar, é transitivo direto (assistir o paciente).',
        resumoMateria: 'Regência verbal é a relação de dependência entre o verbo e seus complementos. "Aspirar" no sentido de desejar/almejar pede preposição "a" ("O cargo a que aspiro"). Na concordância com "se" como índice de indeterminação do sujeito (junto de verbo transitivo indireto, intransitivo ou de ligação), o verbo fica sempre no singular ("Precisa-se de técnicos").'
      },
      {
        id: '4',
        nivel: 'Fase 4 • Avançado',
        titulo: 'Crase e Pontuação',
        assunto: 'Crase e Pontuação',
        bizu: 'Nunca ocorre crase antes de verbo, palavra masculina ou pronome indefinido. Nunca separe sujeito do verbo com vírgula.',
        resumoMateria: 'A crase (`à`) é a fusão da preposição "a" com o artigo definido feminino "a". Não ocorre antes de verbos ("começou a estudar"), pronomes pessoais retos/oblíquos ("entregue a ela") ou palavras masculinas. Diante de "casa", só há crase se vier especificada ("voltamos à casa dos nossos pais"). Na pontuação, não se separa o sujeito do seu verbo com vírgula.'
      },
      {
        id: 5,
        nivel: 'Fase 5 • Chefão',
        titulo: 'Sintaxe e Interpretação',
        assunto: 'Sintaxe e Interpretação',
        bizu: 'Orações subordinadas adjetivas explicativas vêm entre vírgulas (generalizam); restritivas vêm sem vírgulas (limitam o sentido).',
        resumoMateria: 'Orações adjetivas explicativas vêm separadas por vírgulas e aplicam a ideia a todo o conjunto citado ("Os candidatos, que estudaram com método, foram aprovados" = todos). Já as restritivas não têm vírgulas e delimitam apenas uma parte. Na análise sintática, identifique quem pratica e quem recebe a ação (objeto direto sem preposição obrigatória vs. objeto indireto com preposição).'
      }
    ]
  },
  {
    id: 'rlm',
    nome: 'Raciocínio Lógico',
    descricaoCurta: 'Proposições, negação, equivalências, porcentagem, conjuntos e combinatória.',
    cor: 'from-emerald-500 to-teal-600',
    corTexto: 'text-emerald-400',
    icone: Calculator,
    fases: [
      {
        id: 1,
        nivel: 'Fase 1 • Básico',
        titulo: 'Proposições e Conectivos',
        assunto: 'Proposições e Conectivos',
        bizu: 'Na condicional (Se P, então Q), o único caso FALSO é Vera Fischer (V -> F = F). Em todos os outros casos, a condicional é verdadeira.',
        resumoMateria: 'Proposição é uma declaração que pode ser julgada como verdadeira (V) ou falsa (F). Frases interrogativas, exclamativas ou imperativas não são proposições. Na condicional ("Se P, então Q"), o resultado só é Falso quando a primeira parte é Verdadeira e a segunda é Falsa (regra "Vera Fischer": V -> F = F).'
      },
      {
        id: 2,
        nivel: 'Fase 2 • Fundamentos',
        titulo: 'Tabela-Verdade e Negação',
        assunto: 'Tabela-Verdade e Negação',
        bizu: 'Negação de "Se P, então Q": mantém a primeira E nega a segunda (P e ~Q). Negação de "Todo A é B": "Algum A não é B".',
        resumoMateria: 'Para negar "Se P, então Q", usa-se a regra do "Mané": mantém a primeira proposição e nega a segunda trocando o "se... então" por "e" ("P e não Q"). Para negar "Todo A é B", não basta dizer que nenhum é: basta que "Algum A não é B" (ou "Pelo menos um A não é B").'
      },
      {
        id: 3,
        nivel: 'Fase 3 • Intermediário',
        titulo: 'Equivalências Lógicas',
        assunto: 'Equivalências Lógicas',
        bizu: 'Equivalência da condicional (P -> Q): Contrapositiva (~Q -> ~P) ou Neymar (~P ou Q).',
        resumoMateria: 'Duas proposições são equivalentes quando têm exatamente a mesma tabela-verdade. Para "Se P, então Q", as duas equivalências clássicas são: 1) Contrapositiva: inverte e nega ambos ("Se não Q, então não P"); 2) Regra do "OU/NEUSA": nega a primeira, troca por "ou" e mantém a segunda ("Não P ou Q").'
      },
      {
        id: 4,
        nivel: 'Fase 4 • Avançado',
        titulo: 'Conjuntos e Porcentagem',
        assunto: 'Conjuntos e Porcentagem',
        bizu: 'Dois aumentos sucessivos de 10% não somam 20%, mas sim 21% (1,10 × 1,10 = 1,21).',
        resumoMateria: 'Percentuais sucessivos incidem sobre o valor já atualizado, e não sobre o valor inicial. Um aumento de 10% multiplica por 1,10; outro aumento de 10% sobre esse novo valor multiplica por 1,10 novamente (1,10 × 1,10 = 1,21 -> +21%). Em problemas de conjuntos, comece sempre pela interseção.'
      },
      {
        id: 5,
        nivel: 'Fase 5 • Chefão',
        titulo: 'Combinatória e Probabilidade',
        assunto: 'Combinatória e Probabilidade',
        bizu: 'Se a ordem importa, use Arranjo. Se a ordem NÃO importa (ex.: formar comissões), use Combinação.',
        resumoMateria: 'Na análise combinatória, pergunte se mudar a ordem dos elementos cria um grupo diferente. Se a ordem não altera o grupo (como escolher 3 pessoas para uma comissão), é Combinação: C(n, k) = n! / [k! · (n - k)!]. A probabilidade de um evento é Casos Favoráveis dividido pelo Total de Casos Possíveis.'
      }
    ]
  },
  {
    id: 'constitucional',
    nome: 'Direito Constitucional',
    descricaoCurta: 'Princípios fundamentais, Art. 5º, nacionalidade, administração e poderes.',
    cor: 'from-amber-500 to-orange-600',
    corTexto: 'text-amber-400',
    icone: Scale,
    fases: [
      {
        id: 1,
        nivel: 'Fase 1 • Básico',
        titulo: 'Princípios Fundamentais',
        assunto: 'Princípios Fundamentais',
        bizu: 'Fundamentos da República (Art. 1º): SO-CI-DI-VA-PLU (Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho, Pluralismo político).',
        resumoMateria: 'O Art. 1º da Constituição traz os 5 fundamentos da República Federativa do Brasil (mnemônico SO-CI-DI-VA-PLU) e estabelece que todo poder emana do povo, exercido por representantes eleitos ou diretamente. Já os 4 objetivos fundamentais estão no Art. 3º (construir sociedade livre, justa e solidária, garantir o desenvolvimento nacional, erradicar a pobreza/marginalização e reduzir desigualdades, promover o bem de todos).'
      },
      {
        id: 2,
        nivel: 'Fase 2 • Fundamentos',
        titulo: 'Direitos e Garantias (Art. 5º)',
        assunto: 'Direitos Fundamentais',
        bizu: 'A casa é asilo inviolável: só se entra sem consentimento em flagrante delito, desastre, para prestar socorro ou, DURANTE O DIA, por determinação judicial.',
        resumoMateria: 'Pelo Art. 5º, XI, a casa é asilo inviolável do indivíduo. Sem o consentimento do morador, só é permitida a entrada em caso de flagrante delito ou desastre, para prestar socorro, ou, durante o dia, por determinação judicial. À noite, ordem judicial sem consentimento não autoriza entrada.'
      },
      {
        id: 3,
        nivel: 'Fase 3 • Intermediário',
        titulo: 'Direitos Sociais e Nacionalidade',
        assunto: 'Nacionalidade',
        bizu: 'Cargos privativos de brasileiro nato (MP3.COM): Ministro do STF, Presidente/Vice da República, Presidente da Câmara, Presidente do Senado, Carreira diplomática, Oficial das Forças Armadas, Ministro de Estado da Defesa.',
        resumoMateria: 'O Art. 12, § 3º reserva certos cargos exclusivamente a brasileiros natos (mnemônico MP3.COM): Ministro do STF, Presidente e Vice da República, Presidente da Câmara dos Deputados, Presidente do Senado Federal, carreira diplomática, oficial das Forças Armadas e Ministro de Estado da Defesa.'
      },
      {
        id: 4,
        nivel: 'Fase 4 • Avançado',
        titulo: 'Administração Pública (Art. 37)',
        assunto: 'Administração Pública CF',
        bizu: 'Princípios expressos do Art. 37: LIMPE (Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência).',
        resumoMateria: 'O caput do Art. 37 apresenta os 5 princípios expressos da Administração Pública: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE). Pelo § 1º, a publicidade de atos, programas e obras deve ter caráter educativo, informativo ou de orientação social, sendo proibida a promoção pessoal de autoridades ou servidores.'
      },
      {
        id: 5,
        nivel: 'Fase 5 • Chefão',
        titulo: 'Organização dos Poderes',
        assunto: 'Organização dos Poderes',
        bizu: 'Medida Provisória tem força de lei imediata, vigência de 60 dias prorrogáveis uma vez por igual período, mas é vedada em matéria penal e processual penal.',
        resumoMateria: 'Medidas Provisórias são editadas pelo Presidente da República em casos de relevância e urgência, com força de lei imediata e prazo inicial de 60 dias (prorrogável por mais 60). O Art. 62, § 1º proíbe expressamente a edição de MP sobre nacionalidade, cidadania, direitos políticos, partidos, direito eleitoral, direito penal, processual penal e processual civil.'
      }
    ]
  },
  {
    id: 'administrativo',
    nome: 'Direito Administrativo',
    descricaoCurta: 'Princípios, poderes, atos administrativos, licitações (Lei 14.133) e responsabilidade.',
    cor: 'from-cyan-500 to-blue-600',
    corTexto: 'text-cyan-400',
    icone: Shield,
    fases: [
      {
        id: 1,
        nivel: 'Fase 1 • Básico',
        titulo: 'Regime Jurídico e Princípios',
        assunto: 'Princípios Administrativos',
        bizu: 'Supremacia do interesse público e indisponibilidade do interesse público são as duas pedras de toque do Direito Administrativo.',
        resumoMateria: 'O regime jurídico-administrativo apoia-se em dois pilares: supremacia do interesse público sobre o particular e indisponibilidade do interesse público (o administrador não é dono da coisa pública, apenas gere o que pertence à coletividade). Pela legalidade administrativa, o gestor só pode fazer o que a lei permite.'
      },
      {
        id: 2,
        nivel: 'Fase 2 • Fundamentos',
        titulo: 'Poderes Administrativos',
        assunto: 'Poderes Administrativos',
        bizu: 'Poder de Polícia restringe direitos individuais em favor da coletividade; Poder Disciplinar pune servidores e particulares com vínculo específico.',
        resumoMateria: 'Os poderes administrativos são instrumentos da Administração para cumprir suas funções. O Poder de Polícia limita ou condiciona bens, direitos e atividades em prol do interesse coletivo (ex.: vigilância sanitária interditando local irregular). O Poder Disciplinar apura infrações e aplica sanções a quem tem vínculo específico com a Administração.'
      },
      {
        id: 3,
        nivel: 'Fase 3 • Intermediário',
        titulo: 'Atos Administrativos',
        assunto: 'Atos Administrativos',
        bizu: 'Atributos dos atos (PATI): Presunção de legitimidade, Autoexecutoriedade, Tipicidade e Imperatividade. Anulação = ilegalidade; Revogação = conveniência e oportunidade.',
        resumoMateria: 'Pela Súmula 473 do STF, a Administração pode anular seus próprios atos quando ilegais (efeitos retroativos, em regra) e revogá-los por motivo de conveniência ou oportunidade (efeitos não retroativos, respeitando direitos adquiridos). Atos ilegais não podem ser revogados; atos legais não são anulados.'
      },
      {
        id: 4,
        nivel: 'Fase 4 • Avançado',
        titulo: 'Licitações (Lei 14.133/2021)',
        assunto: 'Licitações',
        bizu: 'Modalidades na Nova Lei de Licitações: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (extinguiu Tomada de Preços e Convite).',
        resumoMateria: 'A Lei nº 14.133/2021 estabelece cinco modalidades licitatórias: pregão, concorrência, concurso, leilão e diálogo competitivo. As antigas modalidades "tomada de preços" e "convite" foram extintas na nova lei.'
      },
      {
        id: 5,
        nivel: 'Fase 5 • Chefão',
        titulo: 'Responsabilidade Civil do Estado',
        assunto: 'Responsabilidade Civil',
        bizu: 'A regra geral no Brasil (Art. 37, § 6º) é a responsabilidade objetiva (teoria do risco administrativo), cabendo direito de regresso contra o agente em caso de dolo ou culpa.',
        resumoMateria: 'Pelo Art. 37, § 6º da Constituição, pessoas jurídicas de direito público e prestadoras de serviços públicos respondem objetivamente (independe de dolo ou culpa da vítima) pelos danos que seus agentes, nessa qualidade, causarem a terceiros. Caso o agente tenha agido com dolo ou culpa, cabe ação de regresso contra ele.'
      }
    ]
  },
  {
    id: 'informatica',
    nome: 'Informática',
    descricaoCurta: 'Hardware, redes e internet, segurança da informação, planilhas e backup.',
    cor: 'from-fuchsia-500 to-pink-600',
    corTexto: 'text-fuchsia-400',
    icone: Monitor,
    fases: [
      {
        id: 1,
        nivel: 'Fase 1 • Básico',
        titulo: 'Hardware e Sistemas Operacionais',
        assunto: 'Hardware e SO',
        bizu: 'Memória RAM é volátil (perde dados ao desligar); SSD/HD e ROM são não voláteis.',
        resumoMateria: 'A memória RAM é volátil: armazena temporariamente dados e programas em uso e perde seu conteúdo quando o computador é desligado. Já SSD, HD e memória ROM mantêm os dados mesmo sem energia elétrica.'
      },
      {
        id: 2,
        nivel: 'Fase 2 • Fundamentos',
        titulo: 'Redes e Internet',
        assunto: 'Redes e Internet',
        bizu: 'HTTPS usa criptografia (TLS/SSL) na porta 443; HTTP trafega em texto claro na porta 80.',
        resumoMateria: 'O protocolo HTTPS adiciona uma camada de criptografia (TLS/SSL) ao HTTP tradicional para proteger a confidencialidade e a integridade dos dados transmitidos entre navegador e servidor (padrão na porta 443).'
      },
      {
        id: 3,
        nivel: 'Fase 3 • Intermediário',
        titulo: 'Segurança da Informação',
        assunto: 'Segurança da Informação',
        bizu: 'Phishing usa engenharia social para enganar o usuário; Ransomware sequestra dados mediante criptografia e exige resgate.',
        resumoMateria: 'Ransomware é um tipo de malware que bloqueia ou criptografa os arquivos/sistemas da vítima e exige pagamento de resgate (geralmente em criptomoedas) para restaurar o acesso. Phishing busca enganar pessoas por meio de mensagens falsas.'
      },
      {
        id: 4,
        nivel: 'Fase 4 • Avançado',
        titulo: 'Pacote Office e Atalhos',
        assunto: 'Pacote Office',
        bizu: 'No Excel, o cifrão ($) trava linha ou coluna na referência absoluta (ex.: $A$1).',
        resumoMateria: 'Em planilhas como o Microsoft Excel, o símbolo `$` antes da letra da coluna e antes do número da linha (ex.: `$B$2`) cria uma referência absoluta, impedindo que a referência mude ao arrastar ou copiar a fórmula para outras células.'
      },
      {
        id: 5,
        nivel: 'Fase 5 • Chefão',
        titulo: 'Nuvem, Backup e Metadados',
        assunto: 'Nuvem e Backup',
        bizu: 'Backup incremental copia apenas o que mudou desde o último backup (completo ou incremental) e desmarca o atributo de arquivamento.',
        resumoMateria: 'O backup incremental copia apenas os arquivos criados ou modificados desde o último backup (seja ele completo ou incremental) e limpa o atributo de arquivamento, tornando o processo diário mais rápido e econômico em armazenamento.'
      }
    ]
  }
];

const QUESTOES = [
  // PORTUGUES - FASE 1 (3 questões)
  { id: 'p1_1', disciplina: 'portugues', fase: 1, banca: 'FGV', tipo: 'multipla', enunciado: 'Assinale a alternativa em que todas as palavras estão corretamente grafadas segundo o Acordo Ortográfico vigente.', alternativas: ['Ideia, assembleia, heroico, jibóia.', 'Ideia, assembleia, heroico, jiboia.', 'Idéia, assembléia, heróico, jiboia.', 'Ideia, assembléia, heroico, jiboia.'], correta: 1, comentario: 'Ditongos abertos éi e ói em palavras paroxítonas perderam o acento gráfico: ideia, assembleia, heroico e jiboia.' },
  { id: 'p1_2', disciplina: 'portugues', fase: 1, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Os vocábulos "história", "série" e "tênue" recebem acento gráfico pela mesma regra de acentuação.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Todas são palavras paroxítonas terminadas em ditongo crescente.' },
  { id: 'p1_3', disciplina: 'portugues', fase: 1, banca: 'Vunesp', tipo: 'multipla', enunciado: 'Assinale a alternativa em que o emprego do hífen está em conformidade com a norma-padrão.', alternativas: ['Auto-escola e infra-estrutura.', 'Anti-inflamatório e micro-ondas.', 'Microondas e antiinflamatório.', 'Contra-regra e ultra-som.'], correta: 1, comentario: 'Usa-se hífen quando o prefixo termina com a mesma vogal que inicia o segundo elemento: anti-inflamatório e micro-ondas.' },

  // PORTUGUES - FASE 2 (3 questões)
  { id: 'p2_1', disciplina: 'portugues', fase: 2, banca: 'FCC', tipo: 'multipla', enunciado: 'Assinale a frase correta quanto à flexão verbal.', alternativas: ['Haviam muitos candidatos na sala.', 'Fazem dez anos que estudo para concursos.', 'Deve haver soluções mais simples para o caso.', 'Existia várias pendências no processo.'], correta: 2, comentario: 'O verbo "haver" no sentido de existir é impessoal e transmite sua impessoalidade ao auxiliar "dever" (Deve haver).' },
  { id: 'p2_2', disciplina: 'portugues', fase: 2, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Na frase "Ele falou alto durante a reunião", o termo "alto" exerce função de advérbio.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. "Alto" modifica o verbo "falou", indicando modo, permanecendo invariável como advérbio.' },
  { id: 'p2_3', disciplina: 'portugues', fase: 2, banca: 'IBFC', tipo: 'multipla', enunciado: 'Assinale a alternativa em que o pronome relativo está empregado de acordo com a norma culta.', alternativas: ['A cidade onde nasci fica no interior.', 'O livro onde li a regra estava atualizado.', 'A pessoa onde falei ontem não veio.', 'O projeto onde participei foi aprovado.'], correta: 0, comentario: '"Onde" refere-se exclusivamente a lugar físico/espaço ("A cidade onde nasci"). Para ideias, projetos ou livros, usam-se "em que" ou "no qual".' },

  // PORTUGUES - FASE 3 (3 questões)
  { id: 'p3_1', disciplina: 'portugues', fase: 3, banca: 'FGV', tipo: 'multipla', enunciado: 'Assinale a opção em que a regência verbal respeita a norma culta.', alternativas: ['O diretor assistiu o filme ontem.', 'Prefiro mais estudar do que trabalhar.', 'O cargo a que aspiro exige dedicação.', 'Obedecemos o regulamento interno.'], correta: 2, comentario: 'Quem aspira no sentido de almejar/desejar exige preposição "a" (aspirar a algo -> a que aspiro).' },
  { id: 'p3_2', disciplina: 'portugues', fase: 3, banca: 'Cesgranrio', tipo: 'multipla', enunciado: 'A concordância verbal está plenamente respeitada em:', alternativas: ['Aluga-se casas na praia.', 'Tratam-se de questões complexas.', 'Precisa-se de técnicos especializados.', 'Fazem cinco meses que o edital saiu.'], correta: 2, comentario: 'Com verbo transitivo indireto + índice de indeterminação do sujeito ("se"), o verbo fica obrigatoriamente no singular.' },
  { id: 'p3_3', disciplina: 'portugues', fase: 3, banca: 'Vunesp', tipo: 'multipla', enunciado: 'Assinale a alternativa correta quanto à concordância nominal.', alternativas: ['É proibido entrada de pessoas não autorizadas.', 'É proibida a entrada de pessoas não autorizadas.', 'Segue anexo as planilhas da equipe.', 'Eles mesmo conferiram os gabaritos.'], correta: 1, comentario: 'Com substantivo feminino determinado por artigo ("a entrada"), o adjetivo concorda em gênero e número: "É proibida a entrada".' },

  // PORTUGUES - FASE 4 (3 questões)
  { id: 'p4_1', disciplina: 'portugues', fase: 4, banca: 'Vunesp', tipo: 'multipla', enunciado: 'Assinale a alternativa em que o sinal indicativo de crase está empregado corretamente.', alternativas: ['O documento foi entregue à ela.', 'Voltamos à casa dos nossos pais.', 'Ele começou à estudar cedo.', 'Referimo-nos à todos os servidores.'], correta: 1, comentario: 'Diante da palavra "casa" especificada ("dos nossos pais"), ocorre a crase.' },
  { id: 'p4_2', disciplina: 'portugues', fase: 4, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Na frase "Os servidores aprovados no concurso, tomarão posse amanhã", a vírgula está empregada corretamente.', alternativas: ['Certo', 'Errado'], correta: 1, comentario: 'Errado. Não se separa o sujeito ("Os servidores aprovados no concurso") do seu verbo ("tomarão") com vírgula.' },
  { id: 'p4_3', disciplina: 'portugues', fase: 4, banca: 'FCC', tipo: 'multipla', enunciado: 'Em qual alternativa ocorre crase obrigatória?', alternativas: ['Fomos a pé até o tribunal.', 'Entregamos o edital à candidata.', 'Ele saiu a cavalo pela manhã.', 'Ela viajou a serviço do órgão.'], correta: 1, comentario: 'Ocorre crase diante de palavra feminina especificada/determinada ("à candidata"). Locuções adverbiais masculinas ou de meio/instrumento não levam crase.' },

  // PORTUGUES - FASE 5 (3 questões)
  { id: 'p5_1', disciplina: 'portugues', fase: 5, banca: 'FGV', tipo: 'multipla', enunciado: 'Na frase "Os candidatos, que estudaram com método, foram aprovados", a oração destacada entre vírgulas indica que:', alternativas: ['Apenas uma parte dos candidatos estudou com método.', 'Todos os candidatos estudaram com método e foram aprovados.', 'Nenhum candidato estudou com método.', 'Há uma condição para a aprovação.'], correta: 1, comentario: 'Por estar entre vírgulas, trata-se de oração subordinada adjetiva explicativa, generalizando a característica a todos os candidatos.' },
  { id: 'p5_2', disciplina: 'portugues', fase: 5, banca: 'IDECAN', tipo: 'multipla', enunciado: 'Em "Entregaram o relatório ao juiz", o termo "ao juiz" classifica-se sintaticamente como:', alternativas: ['Objeto direto.', 'Objeto indireto.', 'Complemento nominal.', 'Agente da passiva.'], correta: 1, comentario: 'Quem entrega, entrega algo (objeto direto: o relatório) a alguém (objeto indireto: ao juiz).' },
  { id: 'p5_3', disciplina: 'portugues', fase: 5, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A ausência de vírgulas em "Os servidores que concluíram o curso receberam o certificado" restringe o sentido a apenas parte dos servidores.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. A oração subordinada adjetiva restritiva (sem vírgulas) delimita apenas os servidores que concluíram o curso.' },

  // RLM - FASE 1 (3 questões)
  { id: 'r1_1', disciplina: 'rlm', fase: 1, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A sentença "Que belo dia para estudar!" constitui uma proposição lógica simples.', alternativas: ['Certo', 'Errado'], correta: 1, comentario: 'Errado. Frases exclamativas, interrogativas e imperativas não podem ser valoradas como verdadeiras ou falsas, logo não são proposições.' },
  { id: 'r1_2', disciplina: 'rlm', fase: 1, banca: 'FGV', tipo: 'multipla', enunciado: 'Se a proposição P é verdadeira e a proposição Q é falsa, qual o valor lógico de "Se P, então Q"?', alternativas: ['Verdadeiro.', 'Falso.', 'Indeterminado.', 'Tautológico.'], correta: 1, comentario: 'Na condicional (P -> Q), quando o antecedente é V e o consequente é F, o resultado lógico é Falso.' },
  { id: 'r1_3', disciplina: 'rlm', fase: 1, banca: 'Quadrix', tipo: 'multipla', enunciado: 'Na conjunção ("P e Q"), o resultado lógico é Verdadeiro apenas quando:', alternativas: ['Pelo menos uma das proposições for verdadeira.', 'Ambas as proposições forem verdadeiras.', 'Ambas as proposições forem falsas.', 'A primeira for verdadeira e a segunda for falsa.'], correta: 1, comentario: 'O conectivo "e" (conjunção) só é verdadeiro quando todas as partes são verdadeiras.' },

  // RLM - FASE 2 (3 questões)
  { id: 'r2_1', disciplina: 'rlm', fase: 2, banca: 'Vunesp', tipo: 'multipla', enunciado: 'A negação lógica da proposição "Se estudo, então passo" é:', alternativas: ['Se não estudo, então não passo.', 'Não estudo e não passo.', 'Estudo e não passo.', 'Não estudo ou passo.'], correta: 2, comentario: 'Para negar "Se P, então Q", mantém-se a primeira parte e nega-se a segunda conectando com "e": "Estudo e não passo".' },
  { id: 'r2_2', disciplina: 'rlm', fase: 2, banca: 'IBFC', tipo: 'multipla', enunciado: 'A negação de "Todo servidor é pontual" é:', alternativas: ['Nenhum servidor é pontual.', 'Todo servidor não é pontual.', 'Algum servidor não é pontual.', 'Qualquer servidor é impontual.'], correta: 2, comentario: 'Nega-se o quantificador universal "Todo" com um particular negativo: "Algum servidor não é pontual".' },
  { id: 'r2_3', disciplina: 'rlm', fase: 2, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A negação da proposição "Nenhum candidato faltou à prova" é "Todos os candidatos faltaram à prova".', alternativas: ['Certo', 'Errado'], correta: 1, comentario: 'Errado. Negar "Nenhum A é B" equivale a dizer que "Algum A é B" (pelo menos um candidato faltou à prova).' },

  // RLM - FASE 3 (3 questões)
  { id: 'r3_1', disciplina: 'rlm', fase: 3, banca: 'FCC', tipo: 'multipla', enunciado: 'Uma proposição logicamente equivalente a "Se chove, então a rua molha" é:', alternativas: ['Se a rua molha, então chove.', 'Se a rua não molha, então não chove.', 'Chove e a rua não molha.', 'Se não chove, então a rua não molha.'], correta: 1, comentario: 'A equivalência contrapositiva inverte e nega ambas as partes: "Se a rua não molha, então não chove".' },
  { id: 'r3_2', disciplina: 'rlm', fase: 3, banca: 'FGV', tipo: 'multipla', enunciado: 'Qual proposição é equivalente a "Se o edital saiu, então a prova se aproxima"?', alternativas: ['O edital não saiu ou a prova se aproxima.', 'O edital saiu ou a prova não se aproxima.', 'Se a prova se aproxima, então o edital saiu.', 'O edital não saiu e a prova se aproxima.'], correta: 0, comentario: 'Pela equivalência P -> Q ≡ ~P ou Q ("Neymar"), nega-se a primeira ("O edital não saiu"), troca por "ou" e mantém a segunda.' },
  { id: 'r3_3', disciplina: 'rlm', fase: 3, banca: 'Vunesp', tipo: 'multipla', enunciado: 'Pela Lei de De Morgan, a negação de "Estudo hoje e reviso amanhã" é:', alternativas: ['Não estudo hoje e não reviso amanhã.', 'Não estudo hoje ou não reviso amanhã.', 'Se não estudo hoje, então não reviso amanhã.', 'Estudo hoje ou não reviso amanhã.'], correta: 1, comentario: 'A negação de "P e Q" é "~P ou ~Q": troca o "e" por "ou" e nega ambas as proposições.' },

  // RLM - FASE 4 (3 questões)
  { id: 'r4_1', disciplina: 'rlm', fase: 4, banca: 'Cesgranrio', tipo: 'multipla', enunciado: 'Um produto sofre dois aumentos sucessivos de 10%. O aumento percentual total acumulado foi de:', alternativas: ['20%', '21%', '22%', '19%'], correta: 1, comentario: '1,10 × 1,10 = 1,21, o que corresponde a um aumento efetivo de 21%.' },
  { id: 'r4_2', disciplina: 'rlm', fase: 4, banca: 'FGV', tipo: 'multipla', enunciado: 'Um valor de R$ 200,00 aumenta 25% e depois sofre um desconto de 20% sobre o novo valor. O valor final é:', alternativas: ['R$ 200,00', 'R$ 210,00', 'R$ 190,00', 'R$ 220,00'], correta: 0, comentario: 'R$ 200 × 1,25 = R$ 250,00. Depois, 20% de R$ 250,00 é R$ 50,00: R$ 250 - R$ 50 = R$ 200,00.' },
  { id: 'r4_3', disciplina: 'rlm', fase: 4, banca: 'Consulplan', tipo: 'multipla', enunciado: 'Em um grupo de 40 aprovados, 25 falam inglês, 18 falam espanhol e 8 falam ambos os idiomas. Quantos não falam nenhum dos dois?', alternativas: ['5', '7', '3', '10'], correta: 0, comentario: 'Apenas inglês: 25 - 8 = 17. Apenas espanhol: 18 - 8 = 10. Total em idiomas: 17 + 10 + 8 = 35. Restam 40 - 35 = 5.' },

  // RLM - FASE 5 (3 questões)
  { id: 'r5_1', disciplina: 'rlm', fase: 5, banca: 'Instituto AOCP', tipo: 'multipla', enunciado: 'De quantas maneiras distintas podemos formar uma comissão de 3 servidores escolhendo entre 5 candidatos?', alternativas: ['10', '60', '15', '20'], correta: 0, comentario: 'Como a ordem na comissão não importa, usa-se Combinação: C(5,3) = (5×4×3)/(3×2×1) = 10.' },
  { id: 'r5_2', disciplina: 'rlm', fase: 5, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Ao lançar um dado honesto de 6 lados uma única vez, a probabilidade de sair um número par é igual a 1/2.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Números pares no dado: {2, 4, 6} (3 casos favoráveis em 6 possíveis -> 3/6 = 1/2).' },
  { id: 'r5_3', disciplina: 'rlm', fase: 5, banca: 'FCC', tipo: 'multipla', enunciado: 'Quantos anagramas distintos possui a palavra "FOCO"?', alternativas: ['24', '12', '6', '18'], correta: 1, comentario: 'A palavra tem 4 letras, com repetição da letra "O" (2 vezes): 4! / 2! = 24 / 2 = 12 anagramas.' },

  // CONSTITUCIONAL - FASE 1 (3 questões)
  { id: 'c1_1', disciplina: 'constitucional', fase: 1, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A dignidade da pessoa humana e o pluralismo político constituem fundamentos da República Federativa do Brasil.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Ambos estão expressamente previstos no art. 1º, incisos III e V, da Constituição Federal.' },
  { id: 'c1_2', disciplina: 'constitucional', fase: 1, banca: 'Quadrix', tipo: 'multipla', enunciado: 'Segundo a Constituição Federal, todo o poder emana do povo, que o exerce:', alternativas: ['Exclusivamente por meio de representantes eleitos.', 'Por meio de representantes eleitos ou diretamente, nos termos da Constituição.', 'Apenas mediante plebiscito e referendo.', 'Por delegação do Poder Executivo.'], correta: 1, comentario: 'Art. 1º, parágrafo único da CF/88: democracia semidireta (representantes eleitos ou diretamente).' },
  { id: 'c1_3', disciplina: 'constitucional', fase: 1, banca: 'FGV', tipo: 'multipla', enunciado: 'Erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais constituem:', alternativas: ['Fundamentos da República (Art. 1º).', 'Objetivos fundamentais da República (Art. 3º).', 'Princípios das relações internacionais (Art. 4º).', 'Cláusulas pétreas implícitas.'], correta: 1, comentario: 'Estão no Art. 3º, inciso III da CF/88 como objetivos fundamentais da República.' },

  // CONSTITUCIONAL - FASE 2 (3 questões)
  { id: 'c2_1', disciplina: 'constitucional', fase: 2, banca: 'FGV', tipo: 'multipla', enunciado: 'Sobre a inviolabilidade do domicílio (Art. 5º, XI), é permitido ingressar na casa sem consentimento do morador:', alternativas: ['A qualquer hora, por determinação judicial.', 'Durante o dia, por determinação judicial.', 'À noite, para cumprir mandado de busca e apreensão.', 'Apenas com autorização da autoridade policial.'], correta: 1, comentario: 'Determinação judicial só autoriza ingresso sem consentimento DURANTE O DIA. À noite apenas em flagrante delito, desastre ou socorro.' },
  { id: 'c2_2', disciplina: 'constitucional', fase: 2, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Nenhuma pena passará da pessoa do condenado, podendo a obrigação de reparar o dano ser estendida aos sucessores até o limite do valor do patrimônio transferido.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. É o princípio da intranscendência ou pessoalidade da pena (Art. 5º, XLV da CF/88).' },
  { id: 'c2_3', disciplina: 'constitucional', fase: 2, banca: 'Vunesp', tipo: 'multipla', enunciado: 'A manifestação do pensamento é livre, sendo vedado:', alternativas: ['O direito de resposta.', 'O anonimato.', 'A indenização por dano moral.', 'A indenização por dano à imagem.'], correta: 1, comentario: 'Art. 5º, IV da CF/88: é livre a manifestação do pensamento, sendo vedado o anonimato.' },

  // CONSTITUCIONAL - FASE 3 (3 questões)
  { id: 'c3_1', disciplina: 'constitucional', fase: 3, banca: 'Vunesp', tipo: 'multipla', enunciado: 'É cargo privativo de brasileiro nato:', alternativas: ['Deputado Federal.', 'Senador da República.', 'Ministro do Supremo Tribunal Federal.', 'Governador de Estado.'], correta: 2, comentario: 'Art. 12, § 3º da CF/88: Ministro do STF é cargo privativo de brasileiro nato.' },
  { id: 'c3_2', disciplina: 'constitucional', fase: 3, banca: 'FCC', tipo: 'multipla', enunciado: 'Segundo o Art. 12 da Constituição Federal, brasileiro naturalizado NÃO pode ser extraditado por:', alternativas: ['Crime comum praticado antes da naturalização.', 'Comprovado envolvimento em tráfico ilícito de entorpecentes antes da naturalização.', 'Crime político ou de opinião.', 'Crime comum praticado após a naturalização, na forma da lei.'], correta: 2, comentario: 'Art. 5º, LII da CF/88: não será concedida extradição de estrangeiro por crime político ou de opinião.' },
  { id: 'c3_3', disciplina: 'constitucional', fase: 3, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Os cargos de Presidente e Vice-Presidente da República são privativos de brasileiro nato.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Integram o rol do Art. 12, § 3º, inciso I da Constituição Federal.' },

  // CONSTITUCIONAL - FASE 4 (3 questões)
  { id: 'c4_1', disciplina: 'constitucional', fase: 4, banca: 'Consulplan', tipo: 'multipla', enunciado: 'A publicidade dos atos, programas e obras dos órgãos públicos deverá ter caráter:', alternativas: ['Promocional da autoridade.', 'Educativo, informativo ou de orientação social.', 'Partidário e institucional.', 'Sigiloso por regra.'], correta: 1, comentario: 'Art. 37, § 1º da CF/88: caráter educativo, informativo ou de orientação social, vedada promoção pessoal.' },
  { id: 'c4_2', disciplina: 'constitucional', fase: 4, banca: 'FGV', tipo: 'multipla', enunciado: 'A investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, ressalvadas:', alternativas: ['As nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.', 'Todas as contratações temporárias sem previsão legal.', 'As funções de confiança exercidas por qualquer cidadão sem vínculo.', 'As promoções por antiguidade.'], correta: 0, comentario: 'Art. 37, II da CF/88: cargos em comissão de livre nomeação e exoneração dispensam concurso público.' },
  { id: 'c4_3', disciplina: 'constitucional', fase: 4, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: O princípio da eficiência foi incluído expressamente no caput do art. 37 da Constituição Federal por emenda constitucional.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. A eficiência foi acrescida ao caput do Art. 37 pela Emenda Constitucional nº 19/1998.' },

  // CONSTITUCIONAL - FASE 5 (3 questões)
  { id: 'c5_1', disciplina: 'constitucional', fase: 5, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: É vedada a edição de medidas provisórias sobre matéria relativa a direito penal e processual penal.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Art. 62, § 1º, I, "b" da Constituição Federal veda expressamente MP em matéria penal e processual penal.' },
  { id: 'c5_2', disciplina: 'constitucional', fase: 5, banca: 'Vunesp', tipo: 'multipla', enunciado: 'O Congresso Nacional é composto pela Câmara dos Deputados e pelo Senado Federal. Os deputados federais representam:', alternativas: ['Os Estados e o Distrito Federal, de forma paritária.', 'O povo, pelo sistema proporcional.', 'Apenas os municípios.', 'O Poder Judiciário.'], correta: 1, comentario: 'Art. 45 da CF/88: a Câmara dos Deputados compõe-se de representantes do povo, eleitos pelo sistema proporcional.' },
  { id: 'c5_3', disciplina: 'constitucional', fase: 5, banca: 'FCC', tipo: 'multipla', enunciado: 'A medida provisória, se não convertida em lei, perde a eficácia desde a edição:', alternativas: ['Em 30 dias corridos.', 'Em 60 dias, prorrogáveis uma vez por igual período.', 'Em 120 dias improrrogáveis.', 'Após 1 ano de vigência.'], correta: 1, comentario: 'Art. 62, § 3º da CF/88: prazo de 60 dias, prorrogável uma vez por igual período.' },

  // ADMINISTRATIVO - FASE 1 (3 questões)
  { id: 'a1_1', disciplina: 'administrativo', fase: 1, banca: 'Fundatec', tipo: 'multipla', enunciado: 'O princípio que obriga o administrador público a atuar somente conforme o que a lei determina ou autoriza é o da:', alternativas: ['Moralidade.', 'Legalidade.', 'Eficiência.', 'Razoabilidade.'], correta: 1, comentario: 'Na Administração Pública, o princípio da legalidade estrita determina que só se pode fazer o que a lei autoriza.' },
  { id: 'a1_2', disciplina: 'administrativo', fase: 1, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: O princípio da indisponibilidade do interesse público impede que o administrador disponha livremente dos bens e interesses da coletividade sem autorização legal.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. O interesse público é indisponível para o agente público, que atua apenas como gestor.' },
  { id: 'a1_3', disciplina: 'administrativo', fase: 1, banca: 'FGV', tipo: 'multipla', enunciado: 'A criação de autarquias ocorre:', alternativas: ['Por decreto do chefe do Executivo.', 'Diretamente por lei específica.', 'Por portaria ministerial.', 'Por resolução do tribunal de contas.'], correta: 1, comentario: 'Art. 37, XIX da CF/88: somente por lei específica poderá ser criada autarquia.' },

  // ADMINISTRATIVO - FASE 2 (3 questões)
  { id: 'a2_1', disciplina: 'administrativo', fase: 2, banca: 'FGV', tipo: 'multipla', enunciado: 'Quando a fiscalização sanitária interdita um restaurante irregular, manifesta-se o poder:', alternativas: ['Disciplinar.', 'Hierárquico.', 'De Polícia.', 'Regulamentar.'], correta: 2, comentario: 'O Poder de Polícia condiciona e restringe o exercício de direitos e atividades privadas em benefício da coletividade.' },
  { id: 'a2_2', disciplina: 'administrativo', fase: 2, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: O poder hierárquico existe entre órgãos e agentes de mesma esfera e subordinação, não existindo entre a Administração direta e uma autarquia.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Entre o ente da Administração direta e uma autarquia há vinculação (controle finalístico), e não hierarquia.' },
  { id: 'a2_3', disciplina: 'administrativo', fase: 2, banca: 'Vunesp', tipo: 'multipla', enunciado: 'A aplicação de penalidade funcional a um servidor público que cometeu falta grave decorre do poder:', alternativas: ['Disciplinar.', 'Normativo.', 'De Polícia.', 'Vinculado.'], correta: 0, comentario: 'O Poder Disciplinar apura infrações e aplica sanções a agentes públicos e particulares com vínculo específico.' },

  // ADMINISTRATIVO - FASE 3 (3 questões)
  { id: 'a3_1', disciplina: 'administrativo', fase: 3, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais, e revogá-los por motivo de conveniência ou oportunidade.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Súmula 473 do STF: anulação decorre de ilegalidade; revogação decorre de mérito administrativo.' },
  { id: 'a3_2', disciplina: 'administrativo', fase: 3, banca: 'FCC', tipo: 'multipla', enunciado: 'A revogação de um ato administrativo legal e eficaz produz efeitos:', alternativas: ['Ex tunc (retroativos à origem do ato).', 'Ex nunc (a partir da revogação, respeitando direitos adquiridos).', 'Automáticos sobre atos ilegais.', 'Apenas por decisão judicial.'], correta: 1, comentario: 'A revogação tem efeitos ex nunc (não retroage), preservando situações jurídicas já consolidadas.' },
  { id: 'a3_3', disciplina: 'administrativo', fase: 3, banca: 'FGV', tipo: 'multipla', enunciado: 'São elementos ou requisitos do ato administrativo:', alternativas: ['Competência, finalidade, forma, motivo e objeto.', 'Legitimidade, imperatividade, autoexecutoriedade e tipicidade.', 'Conveniência, oportunidade, publicidade e eficácia.', 'Legalidade, moralidade, isonomia e celeridade.'], correta: 0, comentario: 'Os 5 requisitos do ato administrativo são CO-FI-FO-MO-OB (Competência, Finalidade, Forma, Motivo e Objeto).' },

  // ADMINISTRATIVO - FASE 4 (3 questões)
  { id: 'a4_1', disciplina: 'administrativo', fase: 4, banca: 'FCC', tipo: 'multipla', enunciado: 'Na Lei nº 14.133/2021 (Nova Lei de Licitações), NÃO constitui modalidade de licitação:', alternativas: ['Pregão.', 'Diálogo competitivo.', 'Tomada de preços.', 'Leilão.'], correta: 2, comentario: 'Tomada de preços e convite foram extintos pela Lei 14.133/2021.' },
  { id: 'a4_2', disciplina: 'administrativo', fase: 4, banca: 'FGV', tipo: 'multipla', enunciado: 'Qual modalidade da Lei nº 14.133/2021 é obrigatória para aquisição de bens e serviços comuns?', alternativas: ['Concurso.', 'Pregão.', 'Leilão.', 'Diálogo competitivo.'], correta: 1, comentario: 'Pela Lei 14.133/2021, o pregão é obrigatório para aquisição de bens e serviços comuns.' },
  { id: 'a4_3', disciplina: 'administrativo', fase: 4, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A modalidade leilão na Lei nº 14.133/2021 destina-se à alienação de bens móveis inservíveis ou de produtos legalmente apreendidos ou penhorados.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. O leilão é a modalidade indicada para alienação de bens (móveis ou imóveis nas hipóteses legais).' },

  // ADMINISTRATIVO - FASE 5 (3 questões)
  { id: 'a5_1', disciplina: 'administrativo', fase: 5, banca: 'Vunesp', tipo: 'multipla', enunciado: 'As pessoas jurídicas de direito público responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros sob a modalidade de responsabilidade:', alternativas: ['Subjetiva, exigindo prova de culpa.', 'Objetiva, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.', 'Integral, sem excludentes.', 'Subsidiária do agente público.'], correta: 1, comentario: 'Art. 37, § 6º da CF/88: responsabilidade civil objetiva do Estado com direito de regresso.' },
  { id: 'a5_2', disciplina: 'administrativo', fase: 5, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A culpa exclusiva da vítima exclui ou atenua o nexo causal na responsabilidade civil objetiva do Estado.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Culpa exclusiva da vítima rompe o nexo de causalidade e afasta a responsabilidade objetiva do Estado.' },
  { id: 'a5_3', disciplina: 'administrativo', fase: 5, banca: 'FCC', tipo: 'multipla', enunciado: 'O direito de regresso do Estado contra o agente causador do dano exige que o agente tenha atuado com:', alternativas: ['Apenas responsabilidade objetiva.', 'Dolo ou culpa.', 'Estrito cumprimento do dever legal sem excesso.', 'Autorização expressa do superior.'], correta: 1, comentario: 'Art. 37, § 6º da CF/88: direito de regresso cabível nos casos de dolo ou culpa do agente.' },

  // INFORMATICA - FASE 1 (3 questões)
  { id: 'i1_1', disciplina: 'informatica', fase: 1, banca: 'Cesgranrio', tipo: 'multipla', enunciado: 'Qual tipo de memória é volátil, perdendo todo o seu conteúdo quando o computador é desligado?', alternativas: ['SSD.', 'Memória ROM.', 'Memória RAM.', 'Disco Rígido (HD).'], correta: 2, comentario: 'A memória RAM (Random Access Memory) é volátil e armazena dados temporariamente durante a execução.' },
  { id: 'i1_2', disciplina: 'informatica', fase: 1, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Um SSD é um dispositivo de armazenamento não volátil que não possui partes mecânicas móveis como um disco rígido tradicional.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. O SSD usa memória flash não volátil e circuitos eletrônicos, sem discos magnéticos giratórios.' },
  { id: 'i1_3', disciplina: 'informatica', fase: 1, banca: 'FGV', tipo: 'multipla', enunciado: 'Em sistemas Windows, qual atalho de teclado costuma alternar entre janelas abertas?', alternativas: ['Alt + Tab', 'Ctrl + Z', 'Alt + F4', 'Ctrl + Shift + Esc'], correta: 0, comentario: 'Alt + Tab alterna entre os aplicativos/janelas abertos.' },

  // INFORMATICA - FASE 2 (3 questões)
  { id: 'i2_1', disciplina: 'informatica', fase: 2, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: O protocolo HTTPS utiliza camadas de criptografia para garantir confidencialidade e integridade na comunicação web.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. O HTTPS combina HTTP com TLS/SSL para criptografar o tráfego.' },
  { id: 'i2_2', disciplina: 'informatica', fase: 2, banca: 'Vunesp', tipo: 'multipla', enunciado: 'Em um navegador web, qual recurso salva o endereço de um site para acesso rápido futuro?', alternativas: ['Histórico / Favoritos (Bookmarks).', 'Cache DNS.', 'Firewall.', 'Modo de navegação anônima.'], correta: 0, comentario: 'Favoritos (ou marcadores/bookmarks) guardam links escolhidos pelo usuário para acesso rápido.' },
  { id: 'i2_3', disciplina: 'informatica', fase: 2, banca: 'FCC', tipo: 'multipla', enunciado: 'Qual protocolo é amplamente utilizado para envio de mensagens de e-mail?', alternativas: ['SMTP.', 'FTP.', 'DHCP.', 'SNMP.'], correta: 0, comentario: 'SMTP (Simple Mail Transfer Protocol) é o protocolo padrão para envio de e-mails.' },

  // INFORMATICA - FASE 3 (3 questões)
  { id: 'i3_1', disciplina: 'informatica', fase: 3, banca: 'FGV', tipo: 'multipla', enunciado: 'O código malicioso que torna inacessíveis os dados armazenados em um equipamento, geralmente usando criptografia, e exige pagamento de resgate é chamado de:', alternativas: ['Spyware.', 'Adware.', 'Ransomware.', 'Rootkit.'], correta: 2, comentario: 'Ransomware sequestra os arquivos do usuário e cobra resgate para liberar a chave.' },
  { id: 'i3_2', disciplina: 'informatica', fase: 3, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A autenticação em dois fatores (2FA) aumenta a segurança da conta ao exigir mais de um fator de verificação além da senha.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Combinar algo que você sabe (senha) com algo que você tem ou é (código/biometria) reduz o risco de invasão.' },
  { id: 'i3_3', disciplina: 'informatica', fase: 3, banca: 'IBFC', tipo: 'multipla', enunciado: 'A prática de enviar e-mails ou mensagens falsas imitando instituições conhecidas para roubar dados é chamada de:', alternativas: ['Phishing.', 'Defragmentação.', 'Overclock.', 'Backup.'], correta: 0, comentario: 'Phishing utiliza engenharia social para enganar a vítima e capturar credenciais ou dados sensíveis.' },

  // INFORMATICA - FASE 4 (3 questões)
  { id: 'i4_1', disciplina: 'informatica', fase: 4, banca: 'Vunesp', tipo: 'multipla', enunciado: 'No Microsoft Excel, para travar tanto a coluna quanto a linha da célula B2 ao copiar uma fórmula, utiliza-se:', alternativas: ['B2', '$B2', 'B$2', '$B$2'], correta: 3, comentario: 'O cifrão antes da letra fixa a coluna e antes do número fixa a linha ($B$2).' },
  { id: 'i4_2', disciplina: 'informatica', fase: 4, banca: 'FGV', tipo: 'multipla', enunciado: 'No Excel, qual função retorna a média aritmética dos valores numéricos no intervalo de A1 até A10?', alternativas: ['=MEDIA(A1:A10)', '=SOMA(A1:A10)', '=CONT.SE(A1:A10)', '=SE(A1:A10)'], correta: 0, comentario: 'A função =MÉDIA(A1:A10) calcula a média aritmética simples do intervalo.' },
  { id: 'i4_3', disciplina: 'informatica', fase: 4, banca: 'Cesgranrio', tipo: 'multipla', enunciado: 'Em editores de texto como o Microsoft Word, o atalho Ctrl + B geralmente executa qual ação?', alternativas: ['Salvar o documento.', 'Aplicar ou remover negrito no texto selecionado.', 'Abrir um novo documento.', 'Imprimir a página.'], correta: 1, comentario: 'No Word em português, Ctrl + B formata o texto selecionado em negrito (e Ctrl + S salva).' },

  // INFORMATICA - FASE 5 (3 questões)
  { id: 'i5_1', disciplina: 'informatica', fase: 5, banca: 'IBFC', tipo: 'multipla', enunciado: 'O tipo de backup que copia apenas os arquivos criados ou alterados desde o último backup (completo ou incremental) e marca os arquivos como copiados é o:', alternativas: ['Completo.', 'Diferencial.', 'Incremental.', 'Espelhado.'], correta: 2, comentario: 'O backup incremental copia apenas alterações desde o último backup e limpa o atributo de arquivamento.' },
  { id: 'i5_2', disciplina: 'informatica', fase: 5, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: O armazenamento em nuvem permite acessar arquivos de diferentes dispositivos conectados à internet, dependendo de sincronização e permissões de acesso.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Serviços em nuvem disponibilizam armazenamento remoto acessível via internet.' },
  { id: 'i5_3', disciplina: 'informatica', fase: 5, banca: 'Vunesp', tipo: 'multipla', enunciado: 'Metadados de um arquivo digital são:', alternativas: ['Dados sobre os dados (como autor, data de criação e tamanho).', 'Vírus escondidos em imagens.', 'Drivers de impressora.', 'Cabos de rede óptica.'], correta: 0, comentario: 'Metadados descrevem informações do arquivo, como data de criação, autor, formato e dimensões.' }
];

const STORAGE_KEY = 'qi_aprova_save_v2';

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
  const [etapaTexto, setEtapaTexto] = useState('INICIALIZANDO ARSENAL DE QUESTÕES...');

  useEffect(() => {
    const mensagens = [
      'INICIALIZANDO ARSENAL DE QUESTÕES...',
      'CALIBRANDO PADRÕES DE BANCAS...',
      'CARREGANDO TRILHAS DE APROVAÇÃO...',
      'SISTEMA PRONTO PARA COMBATE.'
    ];

    const interval = setInterval(() => {
      setProgresso((prev) => {
        const next = prev + 2;
        const idx = Math.min(Math.floor((next / 100) * mensagens.length), mensagens.length - 1);
        setEtapaTexto(mensagens[idx]);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 450);
          return 100;
        }
        return next;
      });
    }, 55);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-[#060913] text-white flex flex-col items-center justify-center overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(99, 102, 241, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.2) 1px, transparent 1px)',
          backgroundSize: '44px 44px'
        }}
      />
      <div className="absolute w-[480px] h-[480px] rounded-full bg-indigo-600/20 blur-[120px] animate-pulse" />
      <div className="absolute w-[320px] h-[320px] rounded-full bg-emerald-500/10 blur-[100px] translate-x-32 translate-y-24" />

      <button
        onClick={onFinish}
        className="absolute top-6 right-6 z-20 flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold tracking-wider text-slate-300 transition"
      >
        PULAR INTRO <SkipForward className="w-3.5 h-3.5" />
      </button>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500 to-emerald-400 blur-xl opacity-60 animate-pulse" />
          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-indigo-400/40 flex items-center justify-center shadow-2xl">
            <Sword className="w-12 h-12 text-indigo-400" />
          </div>
        </div>

        <span className="text-sm sm:text-base font-medium tracking-normal text-indigo-300 mb-2">
          Domine a banca. Vença o desafio. Conquiste sua vaga.
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-200 to-emerald-300 bg-clip-text text-transparent mb-3">
          QI APROVA
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-md mb-10">
          Escolha uma matéria, revise o conteúdo em poucos minutos, responda questões de banca e avance fase por fase.
        </p>

        <div className="w-full max-w-sm">
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-2">
            <span>{etapaTexto}</span>
            <span className="text-indigo-400 font-bold">{progresso}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 transition-all duration-100"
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

  function iniciarFase(fase) {
    let pool = QUESTOES.filter(
      (q) => q.disciplina === disciplinaAtual.id && q.fase === fase.id
    );
    if (bancaSelecionada !== 'Todas') {
      const filtradas = pool.filter((q) => q.banca === bancaSelecionada);
      if (filtradas.length > 0) pool = filtradas;
    }
    if (pool.length === 0) {
      pool = QUESTOES.filter((q) => q.disciplina === disciplinaAtual.id);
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
      pool = QUESTOES.filter((q) =>
        fasesRelacionadas.some((fr) => fr.disc === q.disciplina && fr.fase === q.fase)
      );
    } else {
      pool = QUESTOES.filter((q) => dados.questoesErradas.includes(q.id));
    }

    if (pool.length === 0) {
      pool = QUESTOES.slice(0, 4);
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
            const proximoDesbloq = Math.min(5, Math.max(atualDesbloq, partida.faseId + 1));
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
      <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col">
        <header className="border-b border-white/10 bg-slate-900/70 backdrop-blur-md px-4 py-3">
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
            <div className="w-full max-w-md rounded-3xl bg-slate-900/90 border border-white/10 p-6 sm:p-8 text-center shadow-2xl">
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
                {resumoFinal.venceu ? 'Fase Dominada!' : 'Quase lá! Tente novamente'}
              </h2>
              <p className="text-sm text-slate-400 mb-6">
                {resumoFinal.venceu
                  ? 'Excelente desempenho! A próxima fase foi liberada.'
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
                  Voltar para as Fases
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

              <div className="rounded-3xl bg-slate-900/90 border border-white/10 p-6 shadow-xl">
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
                    <Sparkles className="w-4 h-4" /> Explicação da Questão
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
  const totalQuestoesModulo = QUESTOES.filter((q) => q.disciplina === disciplinaAtual.id).length;

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 pb-24 md:pb-8 md:pl-64">
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-64 bg-slate-900/90 border-r border-white/10 flex-col justify-between p-5 z-30">
        <div>
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center shadow-lg">
              <Sword className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="font-black tracking-tight text-lg leading-none">QI APROVA</div>
              <div className="text-[11px] text-slate-400 mt-1">Concursos Gamificados</div>
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'trilha', label: 'Jogar Fases', icon: Layers, dica: 'Questões' },
              { id: 'revisar', label: 'Revisar Matérias', icon: BookOpen, dica: 'Resumos' },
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

      <header className="sticky top-0 z-20 bg-[#0B0F19]/85 backdrop-blur-md border-b border-white/10 px-4 py-3">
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
                <CheckSquare className="w-4 h-4" /> Passo a passo simples para começar
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                1) Escolha uma matéria abaixo • 2) Se quiser ler o resumo antes, clique em <strong>Revisar Matérias</strong> • 3) Clique em <strong>Jogar</strong> para responder às questões e liberar a próxima fase.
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
            <section className="rounded-3xl bg-slate-900/70 border border-white/10 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-white">1. Escolha a Matéria</h2>
                  <p className="text-xs text-slate-400">
                    Cada matéria tem 5 fases (do básico ao nível avançado) e {totalQuestoesModulo} questões neste módulo.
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
                          : 'bg-slate-950/60 text-slate-400 border-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {disc.nome}
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${disciplinaAtual.cor} flex items-center justify-center shadow-lg`}
                >
                  <IconeDisc className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-black">{disciplinaAtual.nome}</h1>
                  <p className="text-xs text-slate-400">
                    Fase {faseDesbloqueadaAtual} de {disciplinaAtual.fases.length} liberadas •{' '}
                    {totalQuestoesModulo} questões • Banca:{' '}
                    <strong className="text-slate-200">{bancaSelecionada}</strong>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setAbaAtiva('revisar')}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-bold text-indigo-300 flex items-center gap-2 self-start sm:self-auto transition"
              >
                <BookOpen className="w-4 h-4" /> Ler Resumos desta Matéria
              </button>
            </div>

            <div className="space-y-3">
              {disciplinaAtual.fases.map((fase) => {
                const desbloqueada = fase.id <= faseDesbloqueadaAtual;
                const estrelasFase = dados.estrelas[`${disciplinaAtual.id}_${fase.id}`] || 0;
                const marcadaDificuldade = dados.assuntosDificuldade.includes(fase.assunto);
                const qtdQuestoesFase = QUESTOES.filter(
                  (q) => q.disciplina === disciplinaAtual.id && q.fase === fase.id
                ).length;

                return (
                  <div
                    key={fase.id}
                    className={`rounded-2xl border p-4 sm:p-5 transition ${
                      desbloqueada
                        ? 'bg-slate-900/90 border-white/10 hover:border-indigo-500/40'
                        : 'bg-slate-950/50 border-white/5 opacity-60'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider ${
                              desbloqueada ? disciplinaAtual.corTexto : 'text-slate-500'
                            }`}
                          >
                            {fase.nivel}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            • {qtdQuestoesFase} questões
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
                        <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                          {desbloqueada ? (
                            <Unlock className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                          )}
                          {fase.titulo}
                        </h3>
                        <p className="text-xs text-slate-400">{fase.bizu}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {desbloqueada && (
                          <button
                            onClick={() => alternarDificuldadeAssunto(fase.assunto)}
                            title="Marcar assunto para revisar depois no modo Revidar"
                            className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition ${
                              marcadaDificuldade
                                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                            }`}
                          >
                            {marcadaDificuldade ? 'Marcado ✓' : 'Difícil'}
                          </button>
                        )}
                        <button
                          disabled={!desbloqueada}
                          onClick={() => iniciarFase(fase)}
                          className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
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
                );
              })}
            </div>
          </>
        )}

        {abaAtiva === 'revisar' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-500/15 via-slate-900 to-slate-900 border border-indigo-500/30 p-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold mb-2">
                <BookOpen className="w-3.5 h-3.5" /> CENTRAL DE REVISÃO
              </div>
              <h1 className="text-2xl font-black text-white">Revisar Matérias</h1>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                Aqui você encontra resumos diretos e dicas práticas de cada assunto para estudar ou relembrar antes de fazer as questões. (Em breve, você também poderá incluir aqui os tópicos exatos dos editais que forem saindo.)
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
                          {fase.nivel} • {fase.assunto}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-0.5">{fase.titulo}</h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setFaseRevisaoAberta(aberta ? null : fase.id)}
                          className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 transition"
                        >
                          {aberta ? 'Fechar Resumo' : 'Ler Resumo'}
                        </button>
                        <button
                          onClick={() => iniciarFase(fase)}
                          className={`px-4 py-2 rounded-xl bg-gradient-to-r ${disciplinaAtual.cor} text-white text-xs font-bold transition`}
                        >
                          Praticar Fase
                        </button>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/80 border border-indigo-500/20 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <strong className="text-indigo-300">Resumo essencial:</strong> {fase.resumoMateria}
                    </div>

                    {aberta && (
                      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-amber-100 leading-relaxed">
                        <strong className="text-amber-300">Macete rápido para a prova:</strong> {fase.bizu}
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
                    Aqui ficam os assuntos em que você errou questões ou marcou como difíceis. Revise o macete e faça a revanche ganhando mais XP.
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
                  Continue jogando as fases ou clique em "Difícil" em algum assunto para treinar aqui depois.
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
                            <strong className="text-amber-300">Macete:</strong> {faseRef.bizu}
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
                        Fase {desb}/{d.fases.length}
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
          { id: 'trilha', label: 'Fases', icon: Layers },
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
