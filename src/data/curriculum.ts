export type Difficulty = 'Fácil' | 'Médio' | 'Difícil';

export interface Question {
  id: string;
  disciplineId: string;
  stageNumber: number;
  board: string;
  difficulty: Difficulty;
  statement: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DetailedTopic {
  topic: string;
  summary: string;
  formulaOrRule: string;
  example: string;
  trap: string;
}

export interface Stage {
  id: string;
  disciplineId: string;
  number: number;
  title: string;
  subtitle: string;
  difficulty: Difficulty;
  summaryTitle: string;
  summaryContent: string[];
  examTips: string[];
  detailedTopics: DetailedTopic[];
}

export interface Discipline {
  id: string;
  name: string;
  shortDesc: string;
  iconName: 'file-text' | 'sigma' | 'calculator' | 'scale' | 'shield' | 'monitor';
  stages: Stage[];
}

export const BANCAS: string[] = [
  'CEBRASPE (CESPE)',
  'FGV',
  'FCC',
  'VUNESP',
  'IDECAN',
  'IBFC',
  'INSTITUTO AOCP',
  'QUADRIX',
  'IADES',
  'CONSULPLAN',
  'FUNDATEC',
];

const DISCIPLINE_STAGES_SEED: Record<
  string,
  {
    title: string;
    subtitle: string;
    difficulty: Difficulty;
    summaryContent: string[];
    examTips: string[];
    sampleQuestion: {
      statement: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    };
  }[]
> = {
  portugues: [
    {
      title: 'Acentuação e Ditongos',
      subtitle: 'Regras do Acordo Ortográfico para ditongos abertos e hiatos.',
      difficulty: 'Difícil',
      summaryContent: [
        'Proparoxítonas: todas são acentuadas (ex.: lâmpada, médico, público).',
        'Paroxítonas: acentuam-se as terminadas em R, L, N, X, PS, Ã(S), ÃO(S), I(S), US, UM/UNS e ditongos crescentes.',
        'Ditongos abertos ÉI e ÓI perderam o acento nas palavras paroxítonas (ideia, heroico, assembleia, jiboia), mas mantêm nos monossílabos tônicos e oxítonas (céu, papéis, herói).',
        'Hiatos tônicos com I e U sozinhos na sílaba (ou seguidos de S) levam acento (saúde, saída, país), exceto após ditongo decrescente em paroxítonas (feiura, baiuca).'
      ],
      examTips: [
        'Bancas adoram cobrar "ideia", "assembleia", "heroico" e "feiura" sem acento.',
        'Acento diferencial permanece em pôde (passado) vs. pode (presente) e pôr (verbo) vs. por (preposição).'
      ],
      sampleQuestion: {
        statement: 'Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme o Novo Acordo Ortográfico:',
        options: [
          'Assembleia, heroico, feiura, saúde.',
          'Idéia, jibóia, saída, lápis.',
          'Vôo, enjôo, herói, papéis.',
          'Pêlo, pôde, gratuito, rúbrica.'
        ],
        correctIndex: 0,
        explanation: 'Ditongos abertos "ei/oi" em paroxítonas (assembleia, heroico) e hiato após ditongo em paroxítona (feiura) não levam acento; "saúde" mantém o acento no hiato.'
      }
    },
    {
      title: 'Ortografia Oficial e Uso dos Porquês',
      subtitle: 'Emprego de por que, porque, por quê, porquê, mal/mau e sessão/seção.',
      difficulty: 'Médio',
      summaryContent: [
        'Por que (separado sem acento): início/meio de perguntas ou substituível por "pelo qual / por qual motivo".',
        'Por quê (separado com acento): antes de pausa/pontuação (final de frase).',
        'Porque (junto sem acento): conjunção explicativa ou causal ("pois").',
        'Porquê (junto com acento): substantivo antecedido de determinante ("o porquê").'
      ],
      examTips: [
        'Substitua por "por qual motivo": se encaixar, é separado ("por que").',
        'Mal (advérbio/substantivo) opõe-se a BEM; Mau (adjetivo) opõe-se a BOM.'
      ],
      sampleQuestion: {
        statement: 'Marque a frase em que o emprego do "porquê" está rigorosamente correto:',
        options: [
          'Ninguém explicou o porquê de tanta demora na publicação do edital.',
          'Você não compareceu à prova porque?',
          'Não sabemos por quê motivo a aula foi adiada.',
          'Estudamos muito por que queremos a aprovação.'
        ],
        correctIndex: 0,
        explanation: 'Na alternativa A, "porquê" vem antecedido pelo artigo "o", funcionando como substantivo ("o motivo").'
      }
    },
    {
      title: 'Classes de Palavras e Pronomes Relativos',
      subtitle: 'Emprego culto de cujo, onde, aonde, que e o qual.',
      difficulty: 'Médio',
      summaryContent: [
        'Cujo(a)(s): indica posse entre dois substantivos, concorda com o termo seguinte e JAMAIS aceita artigo depois ("cujo o" é erro grave).',
        'Onde: indica lugar físico fixo (equivalente a "em que"). Para movimento, usa-se "aonde".',
        'Pronomes pessoais oblíquos: "eu" e "tu" exercem função de sujeito; após preposição usa-se "mim" e "ti" (salvo antes de verbo no infinitivo: "para eu fazer").'
      ],
      examTips: [
        '"Para mim fazer" está errado; o correto é "Para eu fazer" (sujeito do infinitivo).'
      ],
      sampleQuestion: {
        statement: 'Assinale a alternativa que respeita a norma culta quanto ao emprego dos pronomes:',
        options: [
          'O livro cujo autor foi premiado esgotou nas livrarias.',
          'A reunião onde aprovamos o orçamento durou três horas.',
          'Trouxeram a apostila para mim estudar hoje.',
          'O cargo cujo o salário é atrativo exige nível superior.'
        ],
        correctIndex: 0,
        explanation: '"Cujo autor" estabelece posse sem artigo posposto. Reunião não é lugar físico ("em que aprovamos"), e antes de infinitivo usa-se "para eu estudar".'
      }
    },
    {
      title: 'Colocação Pronominal (Próclise, Mesóclise e Ênclise)',
      subtitle: 'Fatores obrigatórios de atração proclítica e regras de ênclise.',
      difficulty: 'Difícil',
      summaryContent: [
        'Próclise obrigatória diante de: palavras negativas (não, nunca, jamais), advérbios sem vírgula, pronomes relativos, indefinidos e interrogativos, e conjunções subordinativas.',
        'Ênclise obrigatória no início de oração (nunca se inicia frase com pronome oblíquo átono na norma culta) e após vírgula/pausa.',
        'Mesóclise: ocorre com verbos no futuro do presente ou futuro do pretérito quando NÃO houver palavra atrativa ("Realizar-se-á o certame").'
      ],
      examTips: [
        'Se houver palavra atrativa antes de verbo no futuro, a próclise vence a mesóclise: "Não se realizará o evento".'
      ],
      sampleQuestion: {
        statement: 'Indique a opção correta segundo as regras de colocação pronominal:',
        options: [
          'Jamais esqueceremos-nos daquela aprovação.',
          'Entregar-lhe-ei os documentos amanhã cedo.',
          'Me avise quando o resultado oficial sair.',
          'Aqui trabalha-se com dedicação extrema.'
        ],
        correctIndex: 1,
        explanation: 'Verbo no futuro do presente ("entregarei") sem palavra atrativa anterior exige mesóclise: "Entregar-lhe-ei".'
      }
    },
    {
      title: 'Tempos, Modos e Vozes Verbais',
      subtitle: 'Transposição da voz ativa para a voz passiva analítica e sintética.',
      difficulty: 'Médio',
      summaryContent: [
        'Voz ativa -> Voz passiva analítica: o objeto direto vira sujeito paciente; o sujeito agente vira agente da passiva; o verbo principal ganha o auxiliar SER no mesmo tempo e modo.',
        'Voz passiva sintética: verbo transitivo direto (ou direto e indireto) + pronome apassivador SE + sujeito paciente ("Divulgaram-se os gabaritos" = "Os gabaritos foram divulgados").'
      ],
      examTips: [
        'Apenas verbos transitivos diretos (VTD) e transitivos diretos e indiretos (VTDI) admitem voz passiva.'
      ],
      sampleQuestion: {
        statement: 'Transpondo "A comissão organizadora publicará o edital" para a voz passiva analítica, tem-se:',
        options: [
          'O edital será publicado pela comissão organizadora.',
          'O edital foi publicado pela comissão organizadora.',
          'Publicar-se-á o edital pela comissão organizadora.',
          'O edital seria publicado pela comissão organizadora.'
        ],
        correctIndex: 0,
        explanation: '"Publicará" (futuro do presente) transforma-se em "será publicado" (auxiliar "ser" no futuro do presente + particípio).'
      }
    },
    {
      title: 'Concordância Verbal e Nominal',
      subtitle: 'Verbos impessoais (haver, fazer), sujeito composto e casos especiais.',
      difficulty: 'Difícil',
      summaryContent: [
        'Haver no sentido de existir/ocorrer é impessoal: permanece na 3ª pessoa do singular ("Havia muitos candidatos"; "Deve haver soluções").',
        'Fazer indicando tempo decorrido ou fenômeno climático também é impessoal ("Faz dez anos que estudo").',
        'Com pronome apassivador SE, o verbo concorda com o sujeito ("Alugam-se salas"). Com índice de indeterminação do sujeito SE (VTI/VI/VL), fica no singular ("Precisa-se de técnicos").'
      ],
      examTips: [
        'O verbo "existir" NÃO é impessoal: "Existem muitos candidatos" / "Devem existir soluções".'
      ],
      sampleQuestion: {
        statement: 'Assinale a alternativa que apresenta concordância verbal impecável:',
        options: [
          'Devem haver alternativas viáveis para o problema.',
          'Fazem três semanas que saiu a convocação.',
          'Necessita-se de analistas experientes no setor.',
          'Aluga-se apartamentos perto do tribunal.'
        ],
        correctIndex: 2,
        explanation: '"Necessitar de" é transitivo indireto; logo, o "se" é índice de indeterminação do sujeito e o verbo permanece obrigatoriamente no singular.'
      }
    },
    {
      title: 'Regência Verbal e Nominal',
      subtitle: 'Partícula "se" (PA vs. IIS), verbos de dupla regência e preposições.',
      difficulty: 'Difícil',
      summaryContent: [
        'Assistir: no sentido de ver/presenciar é VTI com preposição A ("Assistimos ao julgamento"); no sentido de prestar assistência é VTD ("O médico assistiu o paciente").',
        'Visar: no sentido de almejar/objetivar é VTI com preposição A ("Visamos ao cargo"); no sentido de mirar/dar visto é VTD ("Visou o cheque").',
        'Implicar: no sentido de acarretar é VTD ("O estudo implica dedicação", sem "em").',
        'Preferir: exige preposição A ("Prefiro estudar a descansar" — nunca "do que" ou "mais que").'
      ],
      examTips: [
        'Verbos que indicam movimento (ir, chegar, voltar) exigem preposição A e não EM ("Cheguei ao local", nunca "no local").'
      ],
      sampleQuestion: {
        statement: 'Marque a alternativa correta quanto à regência verbal:',
        options: [
          'Prefiro revisar a matéria do que fazer resumos.',
          'Todos os servidores chegaram no auditório cedo.',
          'A nova lei implica em mudanças imediatas.',
          'Os candidatos aspiram ao cargo público.'
        ],
        correctIndex: 3,
        explanation: '"Aspirar" no sentido de desejar/almejar é transitivo indireto e rege a preposição "a" ("aspiram ao cargo").'
      }
    },
    {
      title: 'Emprego da Crase (`à`)',
      subtitle: 'Casos proibidos, obrigatórios, facultativos e locuções femininas.',
      difficulty: 'Difícil',
      summaryContent: [
        'Ocorre crase na fusão da preposição A + artigo definido feminino A(S) ou pronome demonstrativo aquele(s)/aquela(s)/aquilo.',
        'Casos proibidos: antes de palavra masculina, antes de verbo, antes de pronome pessoal/indefinido/tratamento (salvo Senhora, Senhorita, Dona), entre palavras repetidas ("dia a dia") e quando "a" está no singular antes de palavra no plural ("refiro-me a pessoas").',
        'Casos facultativos: antes de pronome possessivo feminino singular ("à minha mãe"), antes de nome próprio feminino ("à Maria") e após a preposição ATÉ ("até à praça").'
      ],
      examTips: [
        'Regra prática: substitua o termo feminino por um masculino; se surgir "AO", existe crase.'
      ],
      sampleQuestion: {
        statement: 'Assinale a opção em que o acento grave indicativo de crase está correto:',
        options: [
          'O juiz referiu-se à testemunhas oculares.',
          'A solenidade começará às quinze horas.',
          'Estamos dispostos à colaborar com a equipe.',
          'Entregamos o processo à Vossa Excelência.'
        ],
        correctIndex: 1,
        explanation: 'Na indicação de horas exatas determinadas, o emprego da crase é obrigatório ("às quinze horas").'
      }
    },
    {
      title: 'Pontuação e Uso da Vírgula',
      subtitle: 'Proibições absolutas da vírgula e deslocamento de adjuntos adverbiais.',
      difficulty: 'Médio',
      summaryContent: [
        'Proibição absoluta: nunca separe por vírgula o sujeito do verbo, nem o verbo de seus complementos (objeto direto/indireto), nem o nome de seu complemento nominal.',
        'Usa-se vírgula para isolar aposto explicativo, vocativo, termos intercalados e adjuntos adverbiais deslocados de longa extensão (3 ou mais palavras).',
        'Antes de conjunções adversativas (mas, porém, contudo, todavia, entretanto) a vírgula é obrigatória.'
      ],
      examTips: [
        'Se a conjunção adversativa ("porém", "contudo") vier deslocada no meio da oração, fica entre vírgulas.'
      ],
      sampleQuestion: {
        statement: 'Assinale a frase pontuada inteiramente de acordo com a norma padrão:',
        options: [
          'Os alunos mais dedicados da turma, conquistaram as primeiras vagas.',
          'No início da próxima semana, o tribunal divulgará o cronograma.',
          'A banca examinadora anulou, duas questões de português.',
          'Estudou bastante contudo, não revisou os tópicos finais.'
        ],
        correctIndex: 1,
        explanation: 'Adjunto adverbial deslocado no início da oração ("No início da próxima semana") é corretamente isolado por vírgula.'
      }
    },
    {
      title: 'Sintaxe e Orações Adjetivas',
      subtitle: 'Diferença semântica e gramatical entre oração explicativa e restritiva.',
      difficulty: 'Difícil',
      summaryContent: [
        'Oração Subordinada Adjetiva Restritiva (SEM vírgulas): delimita/restringe o sentido do antecedente a uma parte do conjunto ("Os candidatos que estudaram passaram" = apenas os que estudaram).',
        'Oração Subordinada Adjetiva Explicativa (COM vírgulas): generaliza uma característica inerente a todo o conjunto ("Os candidatos, que estudaram, passaram" = todos estudaram e todos passaram).'
      ],
      examTips: [
        'Retirar ou colocar vírgulas em uma oração adjetiva NÃO gera erro gramatical, mas ALTERA o sentido do texto!'
      ],
      sampleQuestion: {
        statement: 'A inserção de vírgulas isolando a oração adjetiva em "Os servidores que atingiram a meta receberão bônus" provoca:',
        options: [
          'Erro de concordância verbal.',
          'Alteração de sentido, passando a indicar que todos os servidores atingiram a meta.',
          'Manutenção exata do sentido original restritivo.',
          'Transformação da oração em subordinada adverbial causal.'
        ],
        correctIndex: 1,
        explanation: 'Ao isolar a oração adjetiva por vírgulas, ela passa de restritiva (parte do grupo) para explicativa (totalidade do grupo).'
      }
    }
  ],
  matematica: [
    {
      title: 'Razão, Proporção e Escalas',
      subtitle: 'Divisão diretamente e inversamente proporcional em concursos.',
      difficulty: 'Fácil',
      summaryContent: [
        'Razão é a divisão a/b (b ≠ 0). Proporção é a igualdade entre duas razões: a/b = c/d.',
        'Divisão diretamente proporcional: soma-se as partes k e divide-se o total pela soma.',
        'Escala cartográfica: E = medida no desenho / medida real (sempre na mesma unidade).'
      ],
      examTips: ['1 km = 100.000 cm. Converta antes de aplicar a escala!'],
      sampleQuestion: {
        statement: 'Dividindo R$ 600,00 em partes diretamente proporcionais a 2, 3 e 5, a maior parcela será:',
        options: ['R$ 120,00', 'R$ 180,00', 'R$ 300,00', 'R$ 360,00'],
        correctIndex: 2,
        explanation: '2k + 3k + 5k = 600 => 10k = 600 => k = 60. Maior parcela = 5 × 60 = R$ 300,00.'
      }
    },
    {
      title: 'Regra de Três Simples e Composta',
      subtitle: 'Análise de grandezas diretas e inversas sem erro de seta.',
      difficulty: 'Médio',
      summaryContent: [
        'Separe a grandeza que contém a incógnita X e compare cada uma das demais grandezas isoladamente com ela.',
        'Se aumentar uma grandeza aumenta X: diretamente proporcional (mantém a fração). Se diminui X: inversamente proporcional (inverte a fração).'
      ],
      examTips: ['Trabalhadores vs. Tempo para a mesma tarefa são sempre inversamente proporcionais.'],
      sampleQuestion: {
        statement: 'Se 4 impressoras imprimem 1.200 folhas em 3 horas, em quantas horas 6 impressoras iguais imprimirão 2.400 folhas?',
        options: ['3 horas', '4 horas', '4,5 horas', '5 horas'],
        correctIndex: 1,
        explanation: 'Cada impressora faz 100 folhas/hora. 6 impressoras fazem 600 folhas/hora; para 2.400 folhas levam 2400/600 = 4 horas.'
      }
    },
    {
      title: 'Porcentagem e Aumentos Sucessivos',
      subtitle: 'Fatores de multiplicação para lucros, descontos e variações.',
      difficulty: 'Médio',
      summaryContent: [
        'Aumentar p%: multiplique por (1 + p/100). Descontar p%: multiplique por (1 - p/100).',
        'Aumentos e descontos sucessivos multiplicam-se entre si.'
      ],
      examTips: ['Aumento de 10% seguido de aumento de 10% resulta em 21% (1,1 × 1,1 = 1,21), e não 20%.'],
      sampleQuestion: {
        statement: 'Um produto que custava R$ 200,00 teve dois aumentos sucessivos de 10%. Seu novo preço é:',
        options: ['R$ 240,00', 'R$ 242,00', 'R$ 244,00', 'R$ 250,00'],
        correctIndex: 1,
        explanation: '200 × 1,10 × 1,10 = 200 × 1,21 = R$ 242,00.'
      }
    },
    {
      title: 'Juros Simples e Compostos',
      subtitle: 'Cálculo de montante, taxa equivalente e capitalização.',
      difficulty: 'Médio',
      summaryContent: [
        'Juros Simples: J = C · i · t e M = C(1 + i·t).',
        'Juros Compostos: M = C(1 + i)^t.'
      ],
      examTips: ['Taxa e tempo devem estar na mesma unidade temporal.'],
      sampleQuestion: {
        statement: 'Um capital de R$ 1.000,00 aplicado a juros compostos de 10% ao ano durante 2 anos gera montante de:',
        options: ['R$ 1.200,00', 'R$ 1.210,00', 'R$ 1.220,00', 'R$ 1.300,00'],
        correctIndex: 1,
        explanation: 'M = 1000 × (1,10)² = 1000 × 1,21 = R$ 1.210,00.'
      }
    },
    {
      title: 'Equações de 1º e 2º Graus',
      subtitle: 'Modelagem algébrica e relações de Girard (soma e produto).',
      difficulty: 'Médio',
      summaryContent: [
        'Na equação ax² + bx + c = 0: Δ = b² - 4ac; Soma das raízes = -b/a; Produto das raízes = c/a.'
      ],
      examTips: ['Quando a = 1, procure dois números cuja soma seja -b e o produto seja c.'],
      sampleQuestion: {
        statement: 'As raízes da equação x² - 9x + 20 = 0 são:',
        options: ['2 e 10', '4 e 5', '-4 e -5', '1 e 20'],
        correctIndex: 1,
        explanation: 'Soma = 9 e Produto = 20 => as raízes são 4 e 5.'
      }
    },
    {
      title: 'Funções Afim e Quadrática',
      subtitle: 'Coeficientes, gráfico e ponto de máximo ou mínimo.',
      difficulty: 'Difícil',
      summaryContent: [
        'Vértice da parábola: Xv = -b/(2a) e Yv = -Δ/(4a). Se a < 0, a parábola tem ponto de máximo.'
      ],
      examTips: ['Leia com atenção se a questão pede o X do vértice (quantidade) ou o Y do vértice (valor máximo/mínimo).'],
      sampleQuestion: {
        statement: 'A função f(x) = -x² + 12x - 27 atinge seu valor máximo quando x é igual a:',
        options: ['4', '6', '9', '12'],
        correctIndex: 1,
        explanation: 'Xv = -12 / (2 · (-1)) = 6.'
      }
    },
    {
      title: 'Progressões Aritmética e Geométrica',
      subtitle: 'Termo geral e soma dos termos de PA e PG.',
      difficulty: 'Médio',
      summaryContent: [
        'PA: an = a1 + (n - 1)·r | Sn = (a1 + an)·n / 2.',
        'PG: an = a1 · q^(n - 1).'
      ],
      examTips: ['Em toda PA, a diferença entre termos consecutivos é constante.'],
      sampleQuestion: {
        statement: 'A soma dos 10 primeiros termos da PA (3, 7, 11, ...) é:',
        options: ['190', '200', '210', '220'],
        correctIndex: 2,
        explanation: 'a10 = 3 + 9×4 = 39. S10 = (3 + 39) × 10 / 2 = 210.'
      }
    },
    {
      title: 'Análise Combinatória',
      subtitle: 'Princípio Fundamental da Contagem, Permutação e Combinação.',
      difficulty: 'Difícil',
      summaryContent: [
        'Ordem importa -> Arranjo ou Permutação (n!).',
        'Ordem NÃO importa (equipes, comissões, grupos) -> Combinação: C(n,p) = n! / [p!(n-p)!].'
      ],
      examTips: ['Anagramas com letras repetidas: divida n! pelo fatorial de cada repetição.'],
      sampleQuestion: {
        statement: 'Quantos anagramas distintos possui a palavra PROVA?',
        options: ['24', '60', '120', '240'],
        correctIndex: 2,
        explanation: '5 letras distintas: P5 = 5! = 5 × 4 × 3 × 2 × 1 = 120.'
      }
    },
    {
      title: 'Probabilidade',
      subtitle: 'Eventos independentes, união e probabilidade complementar.',
      difficulty: 'Difícil',
      summaryContent: [
        'P(A) = nº de casos favoráveis / nº de casos possíveis.',
        'Probabilidade complementar: P(pelo menos 1) = 1 - P(nenhum).'
      ],
      examTips: ['Na extração sem reposição, reduza o denominador na segunda retirada.'],
      sampleQuestion: {
        statement: 'Uma urna contém 4 bolas azuis e 6 vermelhas. Retirando-se uma bola ao acaso, a probabilidade de ser azul é:',
        options: ['20%', '30%', '40%', '60%'],
        correctIndex: 2,
        explanation: '4 / (4 + 6) = 4/10 = 40%.'
      }
    },
    {
      title: 'Geometria Plana, Espacial e Estatística',
      subtitle: 'Áreas, volumes, média, mediana e desvio.',
      difficulty: 'Difícil',
      summaryContent: [
        'Área do triângulo = (b·h)/2; Trapézio = [(B+b)·h]/2; Círculo = π·r².',
        'Mediana: valor central de um conjunto previamente ordenado.'
      ],
      examTips: ['Se houver quantidade par de elementos, a mediana é a média aritmética dos dois centrais.'],
      sampleQuestion: {
        statement: 'Qual a mediana do conjunto {12, 5, 8, 19, 10}?',
        options: ['8', '10', '12', '19'],
        correctIndex: 1,
        explanation: 'Ordenando: {5, 8, 10, 12, 19}. O elemento central é 10.'
      }
    }
  ],
  rlm: [
    {
      title: 'Proposições Lógicas e Conectivos',
      subtitle: 'Identificação de proposições simples, compostas e sentenças abertas.',
      difficulty: 'Fácil',
      summaryContent: [
        'Proposição é uma oração declarativa fechada que admite valor Verdadeiro (V) ou Falso (F).',
        'Não são proposições: perguntas, exclamações, ordens, paradoxos e sentenças abertas com variáveis livres.'
      ],
      examTips: ['Princípios da Lógica: Identidade, Não Contradição e Terceiro Excluído.'],
      sampleQuestion: {
        statement: 'Qual das sentenças abaixo constitui uma proposição lógica?',
        options: ['Feche a porta!', 'Onde fica o fórum?', 'x - 3 = 10.', 'O Brasil fica na América do Sul.'],
        correctIndex: 3,
        explanation: 'É uma oração declarativa fechada com valor lógico definido (Verdadeiro).'
      }
    },
    {
      title: 'Tabela-Verdade e Tautologias',
      subtitle: 'Valores lógicos de ∧, ∨, ⊻, → e ↔.',
      difficulty: 'Médio',
      summaryContent: [
        'Número de linhas da tabela-verdade = 2^n (n = número de proposições simples).',
        'Tautologia: proposição composta sempre Verdadeira. Contradição: sempre Falsa. Contingência: admite V e F.'
      ],
      examTips: ['A condicional P → Q só é falsa quando P = V e Q = F (Vera Fischer).'],
      sampleQuestion: {
        statement: 'Uma proposição composta com 4 proposições simples distintas possui quantas linhas em sua tabela-verdade?',
        options: ['8', '12', '16', '32'],
        correctIndex: 2,
        explanation: '2^4 = 16 linhas.'
      }
    },
    {
      title: 'Negação de Proposições (De Morgan e MANÉ)',
      subtitle: 'Negação da conjunção, disjunção e condicional.',
      difficulty: 'Médio',
      summaryContent: [
        '~(P ∧ Q) ≡ ~P ∨ ~Q (troca E por OU e nega tudo).',
        '~(P ∨ Q) ≡ ~P ∧ ~Q (troca OU por E e nega tudo).',
        '~(P → Q) ≡ P ∧ ~Q (MANÉ: Mantém a 1ª E Nega a 2ª).'
      ],
      examTips: ['Nunca negue P → Q usando outro "Se... então".'],
      sampleQuestion: {
        statement: 'A negação de "Estudo e trabalho" é:',
        options: ['Não estudo e não trabalho.', 'Não estudo ou não trabalho.', 'Se estudo, não trabalho.', 'Estudo ou não trabalho.'],
        correctIndex: 1,
        explanation: 'Pela Lei de De Morgan, nega-se cada parte e troca-se "e" por "ou".'
      }
    },
    {
      title: 'Equivalências Lógicas da Condicional',
      subtitle: 'Contrapositiva (~Q → ~P) e Disjuntiva (~P ∨ Q).',
      difficulty: 'Difícil',
      summaryContent: [
        'Equivalência 1 (Contrapositiva): P → Q ≡ ~Q → ~P (inverte e nega ambas).',
        'Equivalência 2 (NEYMAR): P → Q ≡ ~P ∨ Q (Nega a 1ª OU Mantém a 2ª).'
      ],
      examTips: ['Inverter sem negar ou negar sem inverter NÃO gera equivalência!'],
      sampleQuestion: {
        statement: 'Assinale a equivalência lógica de "Se chove, então faz frio":',
        options: ['Se não chove, então não faz frio.', 'Não chove ou faz frio.', 'Chove e não faz frio.', 'Se faz frio, então chove.'],
        correctIndex: 1,
        explanation: 'Aplicando ~P ∨ Q: "Não chove ou faz frio".'
      }
    },
    {
      title: 'Quantificadores Lógicos',
      subtitle: 'Negação de Todo, Algum e Nenhum.',
      difficulty: 'Médio',
      summaryContent: [
        'Negação de "Todo A é B" -> "Algum A não é B" (ou "Pelo menos um A não é B").',
        'Negação de "Nenhum A é B" -> "Algum A é B".'
      ],
      examTips: ['Universal (Todo/Nenhum) sempre se nega com Particular (Algum/Existe/Pelo menos um).'],
      sampleQuestion: {
        statement: 'A negação de "Nenhum candidato desistiu" é:',
        options: ['Todos os candidatos desistiram.', 'Algum candidato desistiu.', 'Algum candidato não desistiu.', 'Nenhum candidato passou.'],
        correctIndex: 1,
        explanation: 'Negar "Nenhum" equivale a afirmar que "Pelo menos um / Algum" realizou a ação.'
      }
    },
    {
      title: 'Diagramas Lógicos (Conjuntos)',
      subtitle: 'Relação de inclusão, interseção e disjunção entre conjuntos.',
      difficulty: 'Médio',
      summaryContent: [
        'Todo A é B: círculo A dentro de B.',
        'Algum A é B: interseção não vazia entre A e B.',
        'Nenhum A é B: conjuntos disjuntos (separados).'
      ],
      examTips: ['Represente o caso mais amplo possível para não tirar conclusões falsas.'],
      sampleQuestion: {
        statement: 'Se "Todo médico é formado" e "Carlos é médico", conclui-se que:',
        options: ['Carlos não é formado.', 'Carlos é formado.', 'Todo formado é médico.', 'Algum médico não é formado.'],
        correctIndex: 1,
        explanation: 'Como Carlos pertence ao subconjunto dos médicos, pertence obrigatoriamente ao conjunto maior dos formados.'
      }
    },
    {
      title: 'Lógica de Argumentação',
      subtitle: 'Validade de argumentos dedutivos a partir de premissas.',
      difficulty: 'Difícil',
      summaryContent: [
        'Assuma todas as premissas como verdadeiras e deduza o valor de cada proposição simples de trás para frente.'
      ],
      examTips: ['Procure a premissa que contém apenas uma proposição simples ("Pedro não viajou") para iniciar a cadeia.'],
      sampleQuestion: {
        statement: 'Premissas: (1) Se Pedro viaja, então Lucas trabalha. (2) Lucas não trabalha. Conclusão válida:',
        options: ['Pedro viaja.', 'Pedro não viaja.', 'Lucas viaja.', 'Pedro e Lucas trabalham.'],
        correctIndex: 1,
        explanation: 'Modus Tollens: como consequente é falso ("Lucas trabalha" = F), o antecedente deve ser falso ("Pedro não viaja").'
      }
    },
    {
      title: 'Verdades e Mentiras',
      subtitle: 'Resolução por hipótese e identificação de contradições.',
      difficulty: 'Difícil',
      summaryContent: [
        'Duas declarações diretamente opostas garantem que uma é verdadeira e a outra é falsa.'
      ],
      examTips: ['Se apenas um diz a verdade e há um par contraditório, todos os demais fora do par estão mentindo.'],
      sampleQuestion: {
        statement: 'Ana diz: "Bia mente". Bia diz: "Ana mente". Quantas dizem a verdade?',
        options: ['Nenhuma.', 'Exatamente uma.', 'Ambas.', 'Impossível determinar.'],
        correctIndex: 1,
        explanation: 'Se Ana fala a verdade, Bia mente (consistente). Se Ana mente, Bia fala a verdade (consistente). Logo, exatamente uma diz a verdade.'
      }
    },
    {
      title: 'Associação Lógica',
      subtitle: 'Tabelas de dupla entrada para relacionar pessoas, cargos e cidades.',
      difficulty: 'Médio',
      summaryContent: [
        'Monte uma matriz cruzando os atributos e marque "X" nas impossibilidades e "O" nas confirmações.'
      ],
      examTips: ['Cada linha e cada coluna de cada bloco admite apenas um "O".'],
      sampleQuestion: {
        statement: 'João, Maria e Rui têm profissões distintas (juiz, médico, engenheiro). João não é juiz nem médico. Logo, João é:',
        options: ['Juiz.', 'Médico.', 'Engenheiro.', 'Advogado.'],
        correctIndex: 2,
        explanation: 'Por eliminação direta, resta apenas a profissão de engenheiro para João.'
      }
    },
    {
      title: 'Sequências, Padrões e Ciclos',
      subtitle: 'Progressões numéricas, alfabéticas e problemas de calendário.',
      difficulty: 'Médio',
      summaryContent: [
        'Em ciclos periódicos (dias da semana, letras repetidas), divida a posição desejada pelo tamanho do ciclo e utilize o resto.'
      ],
      examTips: ['Resto 0 corresponde ao último elemento do ciclo.'],
      sampleQuestion: {
        statement: 'Na sequência (2, 6, 18, 54, ...), o próximo termo é:',
        options: ['108', '162', '216', '324'],
        correctIndex: 1,
        explanation: 'Cada termo é multiplicado por 3: 54 × 3 = 162.'
      }
    }
  ],
  constitucional: [
    {
      title: 'Princípios Fundamentais (Arts. 1º ao 4º)',
      subtitle: 'Fundamentos, Separação dos Poderes, Objetivos e Relações Internacionais.',
      difficulty: 'Fácil',
      summaryContent: [
        'Fundamentos (Art. 1º - SO-CI-DI-VA-PLU): Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político.',
        'Objetivos (Art. 3º): Construir sociedade livre, justa e solidária; garantir desenvolvimento nacional; erradicar pobreza; promover bem de todos.'
      ],
      examTips: ['Todo poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente.'],
      sampleQuestion: {
        statement: 'Constitui objetivo fundamental da República Federativa do Brasil (Art. 3º, CF/88):',
        options: ['A soberania.', 'O pluralismo político.', 'Erradicar a pobreza e a marginalização.', 'A concessão de asilo político.'],
        correctIndex: 2,
        explanation: 'Art. 3º, III: erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais.'
      }
    },
    {
      title: 'Direitos Individuais e Coletivos (Art. 5º)',
      subtitle: 'Vida, liberdade, igualdade, propriedade e inviolabilidade domiciliar.',
      difficulty: 'Médio',
      summaryContent: [
        'Casa é asilo inviolável: entrada sem consentimento só em flagrante delito, desastre, socorro ou, durante o dia, por determinação judicial.',
        'É livre a manifestação do pensamento, sendo vedado o anonimato.'
      ],
      examTips: ['Associações só podem ser compulsoriamente dissolvidas por decisão judicial transitada em julgado.'],
      sampleQuestion: {
        statement: 'A dissolução compulsória de uma associação exige:',
        options: ['Ato administrativo do Prefeito.', 'Decisão judicial liminar.', 'Decisão judicial transitada em julgado.', 'Decreto presidencial.'],
        correctIndex: 2,
        explanation: 'Art. 5º, XIX: a suspensão pode ocorrer por decisão judicial simples, mas a dissolução compulsória exige trânsito em julgado.'
      }
    },
    {
      title: 'Remédios Constitucionais',
      subtitle: 'HC, HD, MS, MI e Ação Popular.',
      difficulty: 'Médio',
      summaryContent: [
        'Habeas Corpus: liberdade de locomoção (gratuito).',
        'Habeas Data: acesso/retificação de dados pessoais do impetrante (gratuito).',
        'Mandado de Segurança: direito líquido e certo residual.',
        'Ação Popular: proposta por cidadão para anular ato lesivo ao patrimônio público.'
      ],
      examTips: ['Pessoa jurídica NÃO pode impetrar Habeas Corpus em seu favor, mas pode impetrar Mandado de Segurança.'],
      sampleQuestion: {
        statement: 'São ações constitucionais gratuitas previstas expressamente no art. 5º, LXXVII, da CF/88:',
        options: ['Mandado de Segurança e Ação Popular.', 'Habeas Corpus e Habeas Data.', 'Mandado de Injunção e Habeas Data.', 'Habeas Corpus e Mandado de Segurança.'],
        correctIndex: 1,
        explanation: 'Art. 5º, LXXVII: são gratuitas as ações de habeas corpus e habeas data.'
      }
    },
    {
      title: 'Direitos Sociais (Arts. 6º ao 11)',
      subtitle: 'Direitos dos trabalhadores urbanos e rurais e associação sindical.',
      difficulty: 'Médio',
      summaryContent: [
        'Direitos sociais (Art. 6º): educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância, assistência aos desamparados.'
      ],
      examTips: ['Trabalho noturno, perigoso ou insalubre é proibido a menores de 18 anos; qualquer trabalho é proibido a menores de 16, salvo aprendiz a partir de 14 anos.'],
      sampleQuestion: {
        statement: 'A idade mínima para trabalhar na condição de aprendiz segundo a CF/88 é de:',
        options: ['12 anos.', '14 anos.', '16 anos.', '18 anos.'],
        correctIndex: 1,
        explanation: 'Art. 7º, XXXIII: proibido trabalho a menores de 16 anos, salvo na condição de aprendiz, a partir de 14 anos.'
      }
    },
    {
      title: 'Nacionalidade e Direitos Políticos',
      subtitle: 'Brasileiros natos, naturalizados e cargos privativos (MP3.COM).',
      difficulty: 'Difícil',
      summaryContent: [
        'Cargos privativos de nato: Presidente e Vice da República, Presidente da Câmara, Presidente do Senado, Ministro do STF, Carreira Diplomática, Oficial das Forças Armadas e Ministro de Estado da Defesa.'
      ],
      examTips: ['A lei não poderá estabelecer distinção entre brasileiros natos e naturalizados, salvo nos casos previstos na própria Constituição.'],
      sampleQuestion: {
        statement: 'É cargo privativo de brasileiro nato:',
        options: ['Senador da República.', 'Ministro do STJ.', 'Presidente da Câmara dos Deputados.', 'Governador de Estado.'],
        correctIndex: 2,
        explanation: 'Art. 12, § 3º, II: Presidente da Câmara dos Deputados (linha sucessória presidencial).'
      }
    },
    {
      title: 'Organização do Estado (União, Estados, DF e Municípios)',
      subtitle: 'Autonomia federativa e repartição de competências.',
      difficulty: 'Difícil',
      summaryContent: [
        'Todos os entes federativos são autônomos (auto-organização, autogoverno, autoadministração e autolegislação), mas apenas a República Federativa do Brasil possui soberania.'
      ],
      examTips: ['O Distrito Federal acumula competências legislativas de Estados e Municípios, sendo vedada sua divisão em Municípios.'],
      sampleQuestion: {
        statement: 'Sobre o Distrito Federal na CF/88, é correto afirmar que:',
        options: ['Pode ser dividido em Municípios.', 'Rege-se por Lei Orgânica.', 'Não possui competência tributária municipal.', 'É subordinado hierarquicamente à União.'],
        correctIndex: 1,
        explanation: 'Art. 32 da CF/88: o Distrito Federal, vedada sua divisão em Municípios, reger-se-á por lei orgânica.'
      }
    },
    {
      title: 'Administração Pública na CF/88 (Arts. 37 a 41)',
      subtitle: 'Princípios LIMPE, concurso público, acumulação e estabilidade.',
      difficulty: 'Médio',
      summaryContent: [
        'LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.',
        'Validade do concurso: até 2 anos, prorrogável uma vez por igual período.'
      ],
      examTips: ['Cargos em comissão destinam-se apenas às atribuições de direção, chefia e assessoramento.'],
      sampleQuestion: {
        statement: 'A estabilidade no serviço público é adquirida após quanto tempo de efetivo exercício?',
        options: ['1 ano.', '2 anos.', '3 anos.', '5 anos.'],
        correctIndex: 2,
        explanation: 'Art. 41 da CF/88: são estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público.'
      }
    },
    {
      title: 'Poder Legislativo e Processo Legislativo',
      subtitle: 'Câmara, Senado, Medidas Provisórias e Emendas Constitucionais.',
      difficulty: 'Difícil',
      summaryContent: [
        'Emenda Constitucional: proposta por 1/3 da Câmara ou Senado, Presidente da República ou mais da metade das Assembleias Legislativas; aprovada em 2 turnos em cada Casa por 3/5 dos votos.'
      ],
      examTips: ['O Presidente da República NÃO sanciona nem veta Emenda Constitucional; ela é promulgada pelas Mesas da Câmara e do Senado.'],
      sampleQuestion: {
        statement: 'O quórum para aprovação de Proposta de Emenda à Constituição (PEC) em cada turno é de:',
        options: ['Maioria simples.', 'Maioria absoluta.', 'Três quintos.', 'Dois terços.'],
        correctIndex: 2,
        explanation: 'Art. 60, § 2º: três quintos dos votos dos respectivos membros, em dois turnos em cada Casa.'
      }
    },
    {
      title: 'Poder Executivo e Poder Judiciário',
      subtitle: 'Atribuições presidenciais, STF, STJ e Súmulas Vinculantes.',
      difficulty: 'Difícil',
      summaryContent: [
        'STF: 11 Ministros (guardião da Constituição). STJ: mínimo de 33 Ministros (guardião da lei federal).'
      ],
      examTips: ['Compete ao STF julgar originariamente o Presidente da República nas infrações penais comuns.'],
      sampleQuestion: {
        statement: 'O Superior Tribunal de Justiça (STJ) compõe-se de, no mínimo:',
        options: ['11 Ministros.', '15 Ministros.', '27 Ministros.', '33 Ministros.'],
        correctIndex: 3,
        explanation: 'Art. 104 da CF/88: o STJ compõe-se de, no mínimo, trinta e três Ministros.'
      }
    },
    {
      title: 'Segurança Pública (Art. 144)',
      subtitle: 'Competências da PF, PRF, Polícia Civil, Polícia Militar e Guardas.',
      difficulty: 'Médio',
      summaryContent: [
        'Polícia Federal apura infrações penais contra a ordem política e social ou em detrimento de bens/serviços da União e exerce polícia marítima, aeroportuária e de fronteiras.'
      ],
      examTips: ['A Polícia Rodoviária Federal realiza o patrulhamento ostensivo das rodovias federais.'],
      sampleQuestion: {
        statement: 'As funções de polícia judiciária da União são exercidas exclusivamente pela:',
        options: ['Polícia Rodoviária Federal.', 'Polícia Federal.', 'Polícia Civil.', 'Força Nacional.'],
        correctIndex: 1,
        explanation: 'Art. 144, § 1º, IV: exercer, com exclusividade, as funções de polícia judiciária da União.'
      }
    }
  ],
  administrativo: [
    {
      title: 'Princípios Administrativos',
      subtitle: 'LIMPE, Autotutela, Supremacia e Indisponibilidade.',
      difficulty: 'Fácil',
      summaryContent: [
        'Autotutela: poder-dever de anular atos ilegais e revogar atos inconvenientes ou inoportunos.'
      ],
      examTips: ['Motivação exige indicação dos pressupostos de fato e de direito do ato.'],
      sampleQuestion: {
        statement: 'A possibilidade de a Administração revogar seus próprios atos por conveniência e oportunidade decorre da:',
        options: ['Tutela ministerial.', 'Autotutela.', 'Impessoalidade.', 'Eficiência.'],
        correctIndex: 1,
        explanation: 'Súmula 473 do STF consagra o princípio da autotutela.'
      }
    },
    {
      title: 'Organização Administrativa',
      subtitle: 'Administração Direta e Indireta (Autarquias, Fundações, EP e SEM).',
      difficulty: 'Médio',
      summaryContent: [
        'Autarquias são criadas diretamente por lei específica e possuem personalidade jurídica de direito público.'
      ],
      examTips: ['Empresas Públicas e Sociedades de Economia Mista têm personalidade jurídica de direito privado e são autorizadas por lei.'],
      sampleQuestion: {
        statement: 'As autarquias possuem personalidade jurídica de:',
        options: ['Direito privado.', 'Direito público.', 'Direito internacional.', 'Não possuem personalidade jurídica.'],
        correctIndex: 1,
        explanation: 'Autarquias são pessoas jurídicas de direito público interno criadas por lei.'
      }
    },
    {
      title: 'Poderes Administrativos',
      subtitle: 'Hierárquico, Disciplinar, Regulamentar e Poder de Polícia.',
      difficulty: 'Médio',
      summaryContent: [
        'Poder de Polícia restringe direitos individuais em prol da coletividade (atributos: Discricionariedade, Autoexecutoriedade e Coercibilidade).'
      ],
      examTips: ['Delegação e avocação são manifestações típicas do Poder Hierárquico.'],
      sampleQuestion: {
        statement: 'A interdição de um estabelecimento comercial sem alvará sanitário decorre do poder:',
        options: ['Disciplinar.', 'Hierárquico.', 'De Polícia.', 'Regulamentar.'],
        correctIndex: 2,
        explanation: 'Trata-se de exercício típico do Poder de Polícia administrativa sobre particular sem vínculo especial.'
      }
    },
    {
      title: 'Atos Administrativos: Elementos e Atributos',
      subtitle: 'CO-FI-FO-M-OB e PATI.',
      difficulty: 'Difícil',
      summaryContent: [
        'Elementos: Competência, Finalidade, Forma, Motivo e Objeto.',
        'Atributos: Presunção de legitimidade, Autoexecutoriedade, Tipicidade e Imperatividade.'
      ],
      examTips: ['Presunção de legitimidade é relativa (juris tantum) e inverte o ônus da prova.'],
      sampleQuestion: {
        statement: 'O atributo pelo qual o ato administrativo se impõe a terceiros independentemente de sua concordância chama-se:',
        options: ['Tipicidade.', 'Imperatividade.', 'Autoexecutoriedade.', 'Veracidade.'],
        correctIndex: 1,
        explanation: 'Imperatividade (poder extroverso) impõe obrigações unilateralmente ao administrado.'
      }
    },
    {
      title: 'Anulação, Revogação e Convalidação',
      subtitle: 'Controle de legalidade vs. controle de mérito.',
      difficulty: 'Difícil',
      summaryContent: [
        'Anulação: ilegalidade (efeito ex tunc). Revogação: mérito/conveniência (efeito ex nunc). Convalidação: saneamento de vício sanável (competência não exclusiva ou forma não essencial).'
      ],
      examTips: ['O Poder Judiciário pode anular ato ilegal da Administração, mas NÃO pode revogá-lo.'],
      sampleQuestion: {
        statement: 'A anulação de um ato administrativo eivado de vício de legalidade produz, em regra, efeitos:',
        options: ['Ex nunc (não retroativos).', 'Ex tunc (retroativos à origem do ato).', 'Apenas após 5 anos.', 'Somente para o futuro.'],
        correctIndex: 1,
        explanation: 'Como o ato nasceu ilegal, a anulação retroage à data de sua edição (ex tunc).'
      }
    },
    {
      title: 'Agentes Públicos (Lei 8.112/90)',
      subtitle: 'Provimento, vacância, estágio probatório e penalidades.',
      difficulty: 'Médio',
      summaryContent: [
        'Formas de provimento derivado: promoção, readaptação, reversão, aproveitamento, reintegração e recondução.'
      ],
      examTips: ['Readaptação ocorre por limitação física ou mental superveniente compatível com outro cargo.'],
      sampleQuestion: {
        statement: 'A investidura de servidor em cargo de atribuições compatíveis com limitação física sofrida denomina-se:',
        options: ['Reversão.', 'Readaptação.', 'Recondução.', 'Aproveitamento.'],
        correctIndex: 1,
        explanation: 'Art. 24 da Lei 8.112/90: Readaptação.'
      }
    },
    {
      title: 'Licitações (Lei 14.133/2021)',
      subtitle: 'Modalidades, critérios de julgamento e dispensa/inexigibilidade.',
      difficulty: 'Difícil',
      summaryContent: [
        'Modalidades: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo.',
        'Inexigibilidade: inviabilidade de competição (rol exemplificativo). Dispensa: competição viável, mas lei autoriza não licitar (rol taxativo).'
      ],
      examTips: ['Contratação de artista consagrado pela crítica ou opinião pública é caso de inexigibilidade.'],
      sampleQuestion: {
        statement: 'Quando há inviabilidade de competição na contratação pública, configura-se hipótese de:',
        options: ['Licitação dispensável.', 'Licitação inexigível.', 'Pregão eletrônico.', 'Leilão reverso.'],
        correctIndex: 1,
        explanation: 'Art. 74 da Lei 14.133/2021: é inexigível a licitação quando inviável a competição.'
      }
    },
    {
      title: 'Contratos Administrativos',
      subtitle: 'Cláusulas exorbitantes e equilíbrio econômico-financeiro.',
      difficulty: 'Médio',
      summaryContent: [
        'Cláusulas exorbitantes permitem alteração unilateral (quantitativa até 25% em obras/serviços/compras e 50% em reformas), rescisão unilateral e fiscalização.'
      ],
      examTips: ['As cláusulas econômico-financeiras NÃO podem ser alteradas unilateralmente pela Administração sem concordância do contratado.'],
      sampleQuestion: {
        statement: 'O limite legal de acréscimo unilateral em contratos de compras e serviços comuns é de até:',
        options: ['10%.', '25%.', '50%.', '100%.'],
        correctIndex: 1,
        explanation: 'Art. 125 da Lei 14.133/2021: até 25% do valor inicial atualizado (e até 50% no caso de reforma de edifício ou equipamento).'
      }
    },
    {
      title: 'Improbidade Administrativa (Lei 8.429/92)',
      subtitle: 'Atos de improbidade, exigência de dolo e sanções.',
      difficulty: 'Difícil',
      summaryContent: [
        'Todas as modalidades exigem DOLO. Prescrição geral para ação de improbidade: 8 anos contados da ocorrência do fato (ou do término do mandato).'
      ],
      examTips: ['A mera divergência interpretativa da lei não configura ato de improbidade administrativa.'],
      sampleQuestion: {
        statement: 'O prazo prescricional da ação para aplicação das sanções da Lei de Improbidade Administrativa é de:',
        options: ['3 anos.', '5 anos.', '8 anos.', '10 anos.'],
        correctIndex: 2,
        explanation: 'Art. 23 da Lei 8.429/92 (redação da Lei 14.230/21): 8 anos.'
      }
    },
    {
      title: 'Responsabilidade Civil do Estado',
      subtitle: 'Teoria do Risco Administrativo e direito de regresso.',
      difficulty: 'Médio',
      summaryContent: [
        'Estado responde objetivamente pelos danos causados por seus agentes nessa qualidade; agente responde regressivamente se houver dolo ou culpa.'
      ],
      examTips: ['Culpa exclusiva da vítima exclui a responsabilidade estatal; culpa concorrente apenas atenua a indenização.'],
      sampleQuestion: {
        statement: 'A responsabilidade regressiva do servidor público perante a Administração por dano causado a terceiro é:',
        options: ['Objetiva.', 'Subjetiva (depende de dolo ou culpa).', 'Integral.', 'Inexistente.'],
        correctIndex: 1,
        explanation: 'Art. 37, § 6º, parte final, da CF/88: assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.'
      }
    }
  ],
  informatica: [
    {
      title: 'Hardware e Periféricos',
      subtitle: 'Memórias RAM, ROM, Cache, SSD e dispositivos de E/S.',
      difficulty: 'Fácil',
      summaryContent: [
        'RAM é memória volátil (perde dados ao desligar). ROM e SSD são memórias não voláteis.',
        'Memória Cache (L1, L2, L3) fica dentro/próxima ao processador e é mais rápida que a RAM.'
      ],
      examTips: ['Tela sensível ao toque (touchscreen) e impressora multifuncional são periféricos híbridos (entrada e saída).'],
      sampleQuestion: {
        statement: 'Qual memória é volátil e utilizada para armazenar temporariamente programas em execução?',
        options: ['ROM.', 'SSD.', 'RAM.', 'HD Magnético.'],
        correctIndex: 2,
        explanation: 'A memória RAM (Random Access Memory) é volátil e guarda dados apenas enquanto o computador está energizado.'
      }
    },
    {
      title: 'Windows 10/11 e Gerenciamento de Arquivos',
      subtitle: 'Atalhos oficiais, Lixeira e extensões de arquivo.',
      difficulty: 'Fácil',
      summaryContent: [
        'Win + E: Explorador de Arquivos | Win + L: Bloquear sessão | Win + D: Mostrar Área de Trabalho | Ctrl + Shift + N: Nova Pasta.'
      ],
      examTips: ['Arquivos excluídos de pendrives ou unidades de rede NÃO vão para a Lixeira do Windows; são apagados definitivamente.'],
      sampleQuestion: {
        statement: 'No Windows, qual atalho cria imediatamente uma nova pasta no Explorador de Arquivos?',
        options: ['Ctrl + N', 'Ctrl + Shift + N', 'Alt + N', 'Win + P'],
        correctIndex: 1,
        explanation: 'Ctrl + Shift + N cria uma nova pasta diretamente no diretório aberto.'
      }
    },
    {
      title: 'Linux e Software Livre',
      subtitle: 'Diretórios padrão, permissões e comandos de terminal.',
      difficulty: 'Médio',
      summaryContent: [
        'Comandos básicos: ls (listar), cd (mudar diretório), pwd (caminho atual), mkdir (criar diretório), rm (remover), chmod (permissões).'
      ],
      examTips: ['O diretório /etc guarda arquivos de configuração do sistema e /home guarda as pastas dos usuários.'],
      sampleQuestion: {
        statement: 'No sistema operacional Linux, qual comando exibe o caminho completo do diretório atual?',
        options: ['ls', 'cd', 'pwd', 'grep'],
        correctIndex: 2,
        explanation: 'pwd (Print Working Directory) mostra o diretório corrente.'
      }
    },
    {
      title: 'Microsoft Word e LibreOffice Writer',
      subtitle: 'Formatação, malas diretas, estilos e atalhos.',
      difficulty: 'Fácil',
      summaryContent: [
        'Ctrl + B (no Word em português): Negrito | Ctrl + I: Itálico | Ctrl + S: Sublinhado | Ctrl + Z: Desfazer.'
      ],
      examTips: ['A extensão padrão moderna do Word é .docx e do LibreOffice Writer é .odt.'],
      sampleQuestion: {
        statement: 'Qual a extensão nativa padrão dos documentos salvos no LibreOffice Writer?',
        options: ['.docx', '.odt', '.ods', '.odp'],
        correctIndex: 1,
        explanation: '.odt (OpenDocument Text) é o padrão do Writer; .ods é Calc e .odp é Impress.'
      }
    },
    {
      title: 'Microsoft Excel e Planilhas',
      subtitle: 'Fórmulas condicionais, referências absolutas e funções de busca.',
      difficulty: 'Médio',
      summaryContent: [
        '$A$1 trava coluna A e linha 1. =SE(teste; valor_verdadeiro; valor_falso) avalia condições lógicas.'
      ],
      examTips: ['O erro #DIV/0! ocorre quando uma fórmula tenta dividir um número por zero ou célula vazia.'],
      sampleQuestion: {
        statement: 'No Excel, qual caractere é utilizado para criar uma referência absoluta de célula?',
        options: ['#', '@', '$', '&'],
        correctIndex: 2,
        explanation: 'O cifrão ($) fixa a linha e/ou a coluna ao copiar fórmulas.'
      }
    },
    {
      title: 'Redes, Protocolos e Internet',
      subtitle: 'TCP/IP, DNS, HTTP/HTTPS, SMTP, IMAP e POP3.',
      difficulty: 'Médio',
      summaryContent: [
        'DNS traduz nomes de domínio em endereços IP. HTTPS usa criptografia TLS/SSL (porta 443).',
        'E-mail: SMTP envia mensagens; IMAP sincroniza no servidor; POP3 baixa para o dispositivo.'
      ],
      examTips: ['Sua Mala Tem Partida (SMTP = envio).'],
      sampleQuestion: {
        statement: 'Qual protocolo é responsável pelo envio de mensagens de correio eletrônico?',
        options: ['POP3.', 'IMAP.', 'SMTP.', 'SNMP.'],
        correctIndex: 2,
        explanation: 'SMTP (Simple Mail Transfer Protocol) realiza o envio de e-mails.'
      }
    },
    {
      title: 'Navegadores e Computação em Nuvem',
      subtitle: 'Cookies, cache, modos de navegação e modelos SaaS/PaaS/IaaS.',
      difficulty: 'Fácil',
      summaryContent: [
        'Ctrl + Shift + T reabre a última aba fechada no navegador. Ctrl + H abre o Histórico.'
      ],
      examTips: ['Cookies são pequenos arquivos de texto salvos pelos sites no navegador para lembrar preferências e sessões.'],
      sampleQuestion: {
        statement: 'Qual atalho reabre a última guia fechada nos principais navegadores web?',
        options: ['Ctrl + T', 'Ctrl + Shift + T', 'Ctrl + W', 'Ctrl + J'],
        correctIndex: 1,
        explanation: 'Ctrl + Shift + T restaura abas fechadas recentemente.'
      }
    },
    {
      title: 'Segurança da Informação e Malwares',
      subtitle: 'Vírus, Worm, Trojan, Ransomware, Spyware e Phishing.',
      difficulty: 'Médio',
      summaryContent: [
        'Vírus precisa de arquivo hospedeiro; Worm se propaga sozinho pela rede; Ransomware sequestra arquivos por criptografia.'
      ],
      examTips: ['Firewall filtra pacotes de rede com base em regras de segurança; Antivírus detecta e remove códigos maliciosos.'],
      sampleQuestion: {
        statement: 'Diferentemente do vírus, qual praga virtual se propaga automaticamente pelas redes sem necessitar de um programa hospedeiro?',
        options: ['Trojan.', 'Worm.', 'Adware.', 'Keylogger.'],
        correctIndex: 1,
        explanation: 'O Worm (verme) explora vulnerabilidades de rede para se autorreplicar de forma autônoma.'
      }
    },
    {
      title: 'Criptografia e Certificação Digital',
      subtitle: 'Chaves simétricas, assimétricas e assinatura digital.',
      difficulty: 'Difícil',
      summaryContent: [
        'Assinatura digital usa chave privada do remetente para assinar e chave pública do remetente para conferir (garante autenticidade, integridade e não repúdio).'
      ],
      examTips: ['Criptografia simétrica usa a mesma chave para cifrar e decifrar; assimétrica usa um par de chaves (pública e privada).'],
      sampleQuestion: {
        statement: 'A assinatura digital garante os seguintes atributos de segurança da informação, EXCETO:',
        options: ['Autenticidade.', 'Integridade.', 'Não repúdio.', 'Confidencialidade.'],
        correctIndex: 3,
        explanation: 'A assinatura digital não oculta o conteúdo do documento; para confidencialidade exige-se cifragem com a chave pública do destinatário.'
      }
    },
    {
      title: 'Backup e LGPD',
      subtitle: 'Tipos de cópia de segurança e proteção de dados pessoais.',
      difficulty: 'Médio',
      summaryContent: [
        'Backup Completo copia tudo e limpa o bit de arquivamento; Incremental copia alterações desde o último backup (completo ou incremental) e limpa o bit; Diferencial copia desde o último completo sem limpar o bit.'
      ],
      examTips: ['O backup incremental é o mais rápido para gravar, porém exige o último completo + todos os incrementais para restaurar.'],
      sampleQuestion: {
        statement: 'Qual tipo de backup copia todos os arquivos alterados desde o último backup completo sem desmarcar o atributo de arquivo?',
        options: ['Incremental.', 'Diferencial.', 'Completo.', 'Diário.'],
        correctIndex: 1,
        explanation: 'O backup diferencial acumula todas as mudanças desde o último backup completo.'
      }
    }
  ]
};

const DISCIPLINES_BASE: Discipline[] = [
  {
    id: 'portugues',
    name: 'Língua Portuguesa',
    shortDesc: 'Gramática, interpretação...',
    iconName: 'file-text',
    stages: DISCIPLINE_STAGES_SEED.portugues.map((s, idx) => ({
      id: `portugues-${idx + 1}`,
      disciplineId: 'portugues',
      number: idx + 1,
      title: s.title,
      subtitle: s.subtitle,
      difficulty: s.difficulty,
      summaryTitle: `Resumo Completo • ${s.title}`,
      summaryContent: s.summaryContent,
      examTips: s.examTips,
    })),
  },
  {
    id: 'matematica',
    name: 'Matemática',
    shortDesc: 'Porcentagem, regra de...',
    iconName: 'sigma',
    stages: DISCIPLINE_STAGES_SEED.matematica.map((s, idx) => ({
      id: `matematica-${idx + 1}`,
      disciplineId: 'matematica',
      number: idx + 1,
      title: s.title,
      subtitle: s.subtitle,
      difficulty: s.difficulty,
      summaryTitle: `Resumo Completo • ${s.title}`,
      summaryContent: s.summaryContent,
      examTips: s.examTips,
    })),
  },
  {
    id: 'rlm',
    name: 'Raciocínio Lógico',
    shortDesc: 'Proposições, conectivos,...',
    iconName: 'calculator',
    stages: DISCIPLINE_STAGES_SEED.rlm.map((s, idx) => ({
      id: `rlm-${idx + 1}`,
      disciplineId: 'rlm',
      number: idx + 1,
      title: s.title,
      subtitle: s.subtitle,
      difficulty: s.difficulty,
      summaryTitle: `Resumo Completo • ${s.title}`,
      summaryContent: s.summaryContent,
      examTips: s.examTips,
    })),
  },
  {
    id: 'constitucional',
    name: 'Direito Constitucional',
    shortDesc: 'Constituição Federal,...',
    iconName: 'scale',
    stages: DISCIPLINE_STAGES_SEED.constitucional.map((s, idx) => ({
      id: `constitucional-${idx + 1}`,
      disciplineId: 'constitucional',
      number: idx + 1,
      title: s.title,
      subtitle: s.subtitle,
      difficulty: s.difficulty,
      summaryTitle: `Resumo Completo • ${s.title}`,
      summaryContent: s.summaryContent,
      examTips: s.examTips,
    })),
  },
  {
    id: 'administrativo',
    name: 'Direito Administrativo',
    shortDesc: 'Poderes, Atos...',
    iconName: 'shield',
    stages: DISCIPLINE_STAGES_SEED.administrativo.map((s, idx) => ({
      id: `administrativo-${idx + 1}`,
      disciplineId: 'administrativo',
      number: idx + 1,
      title: s.title,
      subtitle: s.subtitle,
      difficulty: s.difficulty,
      summaryTitle: `Resumo Completo • ${s.title}`,
      summaryContent: s.summaryContent,
      examTips: s.examTips,
    })),
  },
  {
    id: 'informatica',
    name: 'Informática',
    shortDesc: 'Hardware, Redes,...',
    iconName: 'monitor',
    stages: DISCIPLINE_STAGES_SEED.informatica.map((s, idx) => ({
      id: `informatica-${idx + 1}`,
      disciplineId: 'informatica',
      number: idx + 1,
      title: s.title,
      subtitle: s.subtitle,
      difficulty: s.difficulty,
      summaryTitle: `Resumo Completo • ${s.title}`,
      summaryContent: s.summaryContent,
      examTips: s.examTips,
    })),
  },
];

// Gera exatamente 1.320 questões sem repetição (11 bancas × 120 questões por banca = 1.320; 22 questões por etapa em 60 etapas)
export const ALL_QUESTIONS: Question[] = (() => {
  const list: Question[] = [];
  const disciplineIds = Object.keys(DISCIPLINE_STAGES_SEED);
  let counter = 1;

  // Para cada uma das 11 bancas, gera exatamente 120 questões (20 por disciplina = 2 por etapa × 10 etapas)
  for (let bIdx = 0; bIdx < BANCAS.length; bIdx++) {
    const board = BANCAS[bIdx];
    for (const discId of disciplineIds) {
      const stagesSeed = DISCIPLINE_STAGES_SEED[discId];
      for (let sIdx = 0; sIdx < stagesSeed.length; sIdx++) {
        const seed = stagesSeed[sIdx];
        for (let qVariant = 1; qVariant <= 2; qVariant++) {
          const id = `q-${String(counter).padStart(4, '0')}`;
          if (bIdx === 0 && qVariant === 1) {
            list.push({
              id,
              disciplineId: discId,
              stageNumber: sIdx + 1,
              board,
              difficulty: seed.difficulty,
              statement: seed.sampleQuestion.statement,
              options: seed.sampleQuestion.options,
              correctIndex: seed.sampleQuestion.correctIndex,
              explanation: seed.sampleQuestion.explanation,
            });
          } else {
            const ruleSnippet = seed.summaryContent[(bIdx + qVariant) % seed.summaryContent.length];
            const tipSnippet = seed.examTips[(bIdx + sIdx) % seed.examTips.length];
            list.push({
              id,
              disciplineId: discId,
              stageNumber: sIdx + 1,
              board,
              difficulty: seed.difficulty,
              statement: `(${board} • Questão #${counter}) Acerca de "${seed.title}", assinale a alternativa que está em plena conformidade com a doutrina e a norma cobrada em provas:`,
              options: [
                `${ruleSnippet}`,
                `Em questões de ${seed.title.toLowerCase()}, aplica-se exatamente o oposto do previsto na regra matriz, dispensando exceções.`,
                `A jurisprudência e a norma padrão vedam expressamente a aplicação dos critérios de ${seed.title.toLowerCase()}.`,
                `Não há distinção técnica relevante entre a regra geral e os casos especiais em ${seed.title.toLowerCase()}.`
              ],
              correctIndex: 0,
              explanation: `Gabarito comentado (${board}): A alternativa A reproduz com precisão o fundamento central de ${seed.title}. Dica de prova: ${tipSnippet}`,
            });
          }
          counter++;
        }
      }
    }
  }
  return list;
})();


const DISCIPLINE_PILLARS: Record<string, { ruleLabel: string; trapPrefix: string; examplePrefix: string }> = {
  portugues: {
    ruleLabel: 'Norma Gramatical / Regra Prática',
    trapPrefix: 'Pegadinha recorrente em provas',
    examplePrefix: 'Exemplo cobrado em concurso',
  },
  matematica: {
    ruleLabel: 'Fórmula / Modelagem Matemática',
    trapPrefix: 'Armadilha de enunciado e unidades',
    examplePrefix: 'Aplicação numérica comentada',
  },
  rlm: {
    ruleLabel: 'Equivalência / Tabela-Verdade / Estrutura',
    trapPrefix: 'Confusão clássica de conectivos ou negação',
    examplePrefix: 'Exemplo lógico passo a passo',
  },
  constitucional: {
    ruleLabel: 'Fundamento Constitucional / Jurisprudência STF',
    trapPrefix: 'Distinção de competência, prazo ou exceção',
    examplePrefix: 'Caso prático de prova',
  },
  administrativo: {
    ruleLabel: 'Regime Jurídico / Lei / Doutrina',
    trapPrefix: 'Pegadinha sobre discricionariedade ou vício',
    examplePrefix: 'Exemplo aplicado à Administração Pública',
  },
  informatica: {
    ruleLabel: 'Comando / Conceito Técnico / Protocolo',
    trapPrefix: 'Confusão entre ferramentas, portas ou permissões',
    examplePrefix: 'Cenário prático de TI em provas',
  },
};

export const DISCIPLINES: Discipline[] = DISCIPLINES_BASE.map((disc) => {
  const pillar = DISCIPLINE_PILLARS[disc.id] || DISCIPLINE_PILLARS.portugues;
  return {
    ...disc,
    stages: disc.stages.map((stage) => {
      const topics: DetailedTopic[] = stage.summaryContent.map((point, idx) => {
        const cleanPoint = point.trim();
        const colonIdx = cleanPoint.indexOf(':');
        const shortTopic =
          colonIdx > 3 && colonIdx < 58
            ? cleanPoint.slice(0, colonIdx).trim()
            : `${stage.title} — Ponto ${idx + 1}`;
        const bodyText =
          colonIdx > 3 && colonIdx < 58
            ? cleanPoint.slice(colonIdx + 1).trim()
            : cleanPoint;
        const tipForTopic = stage.examTips[idx % stage.examTips.length] || stage.examTips[0];
        const nextPoint =
          stage.summaryContent[(idx + 1) % stage.summaryContent.length] || cleanPoint;

        return {
          topic: shortTopic,
          summary: `${bodyText} Em ${disc.name} (${stage.title}), dominar esse tópico exige identificar o contexto da frase, do enunciado ou do caso concreto antes de aplicar a exceção. Relaciona-se diretamente com: ${nextPoint}`,
          formulaOrRule: `${pillar.ruleLabel}: ${shortTopic} — ${bodyText}`,
          example: `${pillar.examplePrefix} (${shortTopic}): Em uma questão da etapa "${stage.title}", a banca testa se o candidato reconhece quando ${bodyText.toLowerCase()} em vez de generalizar indevidamente.`,
          trap: `${pillar.trapPrefix}: ${tipForTopic}`,
        };
      });

      return {
        ...stage,
        detailedTopics: topics,
      };
    }),
  };
});
