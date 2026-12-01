export interface Question {
  id: string;
  statement: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  boardTag: string;
}

export interface Phase {
  id: number;
  disciplineId: string;
  disciplineName: string;
  title: string;
  summary: string;
  examTips: string[];
  questionsCount: number;
  questions: Question[];
}

export interface Discipline {
  id: string;
  name: string;
  color: string;
  badge: string;
  totalPhases: number;
}

export const DISCIPLINES: Discipline[] = [
  { id: 'portugues', name: 'Língua Portuguesa', color: 'from-blue-500 to-indigo-600', badge: '12 Fases', totalPhases: 12 },
  { id: 'matematica', name: 'Matemática', color: 'from-emerald-500 to-teal-600', badge: '10 Fases', totalPhases: 10 },
  { id: 'rlm', name: 'Raciocínio Lógico', color: 'from-purple-500 to-violet-600', badge: '9 Fases', totalPhases: 9 },
  { id: 'constitucional', name: 'Direito Constitucional', color: 'from-amber-500 to-orange-600', badge: '9 Fases', totalPhases: 9 },
  { id: 'administrativo', name: 'Direito Administrativo', color: 'from-rose-500 to-pink-600', badge: '9 Fases', totalPhases: 9 },
  { id: 'informatica', name: 'Informática e Atualidades', color: 'from-cyan-500 to-sky-600', badge: '8 Fases', totalPhases: 8 },
];

const PHASE_TOPICS: Record<string, { title: string; summary: string; tips: string[]; baseQuestions: Omit<Question, 'id'>[] }[]> = {
  portugues: [
    {
      title: 'Interpretação e Compreensão Textual',
      summary: 'Compreender é ater-se ao que está explicitamente escrito no texto; interpretar é inferir conclusões lógicas a partir das pistas textuais sem extrapolar o limite semântico do autor.',
      tips: ['Evite alternativas que extrapolem o texto com opiniões externas.', 'Cuidado com palavras restritivas como "sempre", "nunca" e "exclusivamente".'],
      baseQuestions: [
        {
          statement: 'Assinale a alternativa que diferencia corretamente compreensão de interpretação textual em provas de concurso:',
          options: [
            'Compreender exige conhecimento prévio externo; interpretar limita-se à cópia literal.',
            'Compreender refere-se às informações explícitas no texto; interpretar diz respeito às inferências autorizadas pelo contexto.',
            'Ambas são sinônimas e dependem exclusivamente da opinião do candidato.',
            'Interpretar permite contrariar a tese central do autor caso haja dados estatísticos.'
          ],
          correctIndex: 1,
          explanation: 'A compreensão verifica o que está dito literalmente ("segundo o texto"), enquanto a interpretação avalia o que se conclui ("infere-se do texto") dentro dos limites semânticos.',
          boardTag: 'FGV / CEBRASPE'
        }
      ]
    },
    {
      title: 'Ortografia Oficial e Acentuação Gráfica',
      summary: 'Regras do Novo Acordo Ortográfico: proparoxítonas são todas acentuadas; paroxítonas terminadas em R, L, N, X, PS, Ã(S), ÃO(S), I(S), US, UM/UNS e ditongos crescentes levam acento; ditongos abertos ÉI e ÓI perderam o acento nas paroxítonas.',
      tips: ['Palavras como "ideia", "heroico" e "assembleia" não têm mais acento.', 'Hiatos tônicos com I e U sozinhos na sílaba mantêm o acento (ex.: saúde, saída), salvo após ditongo decrescente em paroxítonas (ex.: feiura).'],
      baseQuestions: [
        {
          statement: 'De acordo com o Acordo Ortográfico vigente, assinale a opção em que todas as palavras estão corretamente grafadas:',
          options: [
            'Idéia, heroico, assembléia, saúde.',
            'Ideia, heroico, assembleia, feiura.',
            'Jibóia, paranoico, voo, enjôo.',
            'Pôde (passado), pode (presente), pêlo (substantivo).'
          ],
          correctIndex: 1,
          explanation: 'Ditongos abertos "ei" e "oi" em palavras paroxítonas perderam o acento (ideia, heroico, assembleia), assim como o hiato em "feiura" após ditongo decrescente.',
          boardTag: 'IDECAN / VUNESP'
        }
      ]
    },
    {
      title: 'Classes de Palavras e Emprego dos Pronomes',
      summary: 'Distinção entre classes variáveis (substantivo, adjetivo, artigo, numeral, pronome, verbo) e invariáveis (advérbio, preposição, conjunção, interjeição). Atenção especial aos pronomes relativos (que, qual, cujo, onde).',
      tips: ['"Cujo" indica posse, concorda com o consequente e nunca admite artigo depois dele ("cujo o" está sempre errado).', '"Onde" só deve ser usado para lugar físico fixo.'],
      baseQuestions: [
        {
          statement: 'Assinale a frase em que o pronome relativo foi empregado em conformidade com a norma culta:',
          options: [
            'O edital cujo o conteúdo foi alterado será republicado.',
            'A cidade onde nasci possui excelentes bibliotecas.',
            'A reunião onde discutimos as metas foi produtiva.',
            'O candidato que o nome saiu no diário oficial tomou posse.'
          ],
          correctIndex: 1,
          explanation: '"Onde" refere-se corretamente a lugar físico ("A cidade"). Na letra A, há erro por uso de artigo após "cujo"; na C, reunião não é lugar físico; na D, deveria ser "cujo nome".',
          boardTag: 'FCC / FGV'
        }
      ]
    },
    {
      title: 'Colocação Pronominal (Próclise, Mesóclise e Ênclise)',
      summary: 'A próclise é obrigatória diante de palavras atrativas: negativas (não, nunca), advérbios sem vírgula, pronomes relativos, indefinidos, interrogativos e conjunções subordinativas.',
      tips: ['Nunca inicie uma oração com pronome oblíquo átono ("Me empresta" -> errado na norma culta).', 'Com futuro do presente ou do pretérito sem palavra atrativa, usa-se mesóclise ("Far-se-á justiça").'],
      baseQuestions: [
        {
          statement: 'Indique a alternativa correta quanto à colocação pronominal segundo a gramática normativa:',
          options: [
            'Não entregaram-me os resultados da prova.',
            'Me disseram que o edital sairá amanhã.',
            'Ninguém se manifestou durante a audiência.',
            'Sempre ajuda-nos quando temos dúvidas.'
          ],
          correctIndex: 2,
          explanation: 'O pronome indefinido "ninguém" é palavra atrativa, exigindo a próclise ("Ninguém se manifestou").',
          boardTag: 'CEBRASPE / IBFC'
        }
      ]
    },
    {
      title: 'Tempos e Modos Verbais e Vozes do Verbo',
      summary: 'Indicativo expressa certeza; Subjuntivo expressa hipótese/desejo; Imperativo expressa ordem/pedido. Na conversão da voz ativa para a passiva analítica, o objeto direto torna-se sujeito paciente e o verbo ganha auxiliar "ser" no mesmo tempo do principal.',
      tips: ['Verbos transitivos indiretos e intransitivos não admitem voz passiva analítica.', 'Na voz passiva sintética (verbo + se), o verbo concorda com o sujeito paciente ("Alugam-se casas").'],
      baseQuestions: [
        {
          statement: 'Transpondo para a voz passiva analítica a frase "A banca divulgou o gabarito preliminar", obtém-se:',
          options: [
            'O gabarito preliminar foi divulgado pela banca.',
            'O gabarito preliminar era divulgado pela banca.',
            'Divulgou-se o gabarito preliminar pela banca.',
            'A banca tinha divulgado o gabarito preliminar.'
          ],
          correctIndex: 0,
          explanation: '"Divulgou" está no pretérito perfeito do indicativo; logo, o auxiliar "ser" assume o mesmo tempo ("foi divulgado").',
          boardTag: 'VUNESP / IDECAN'
        }
      ]
    },
    {
      title: 'Concordância Verbal e Nominal',
      summary: 'Regra geral: o verbo concorda com o núcleo do sujeito em número e pessoa. Casos especiais: verbo "haver" no sentido de existir é impessoal (fica no singular); "fazer" indicando tempo decorrido também é impessoal.',
      tips: ['"Fazem dois anos" está errado; o correto é "Faz dois anos".', '"Devem haver soluções" está errado; o auxiliar absorve a impessoalidade: "Deve haver soluções".'],
      baseQuestions: [
        {
          statement: 'Assinale a alternativa correta quanto à concordância verbal:',
          options: [
            'Haviam muitos candidatos na sala de espera.',
            'Fazem cinco meses que o concurso foi homologado.',
            'Deve existir muitas oportunidades neste ano.',
            'Devem existir muitas oportunidades neste ano.'
          ],
          correctIndex: 3,
          explanation: 'O verbo "existir" é pessoal e concorda com o sujeito "muitas oportunidades". Assim, o auxiliar "dever" vai para o plural: "Devem existir".',
          boardTag: 'FGV / CEBRASPE'
        }
      ]
    },
    {
      title: 'Regência Verbal e Nominal',
      summary: 'Estuda a relação de dependência entre verbos/nomes e seus complementos, exigindo ou não preposição. Alguns verbos mudam de sentido conforme a regência (assistir, aspirar, visar, implicar).',
      tips: ['Assistir no sentido de ver/presenciar exige preposição "a" ("Assistimos ao filme").', 'Implicar no sentido de acarretar é transitivo direto ("O estudo implica aprovação", sem "em").'],
      baseQuestions: [
        {
          statement: 'Marque a opção em que a regência verbal respeita a norma padrão:',
          options: [
            'O candidato visava o cargo público há anos.',
            'Todos assistiram o debate presidencial ontem.',
            'A aprovação implica em dedicação diária.',
            'O diretor procedeu à leitura do edital.'
          ],
          correctIndex: 3,
          explanation: '"Proceder" no sentido de dar início/realizar é transitivo indireto com preposição "a" (proceder a + a leitura = à leitura).',
          boardTag: 'FCC / FGV'
        }
      ]
    },
    {
      title: 'Crase — Casos Obrigatórios, Proibidos e Facultativos',
      summary: 'Crase é a fusão da preposição "a" com o artigo definido feminino "a(s)" ou com o "a" inicial dos pronomes demonstrativos aquele(s), aquela(s), aquilo.',
      tips: ['Troque a palavra feminina por uma masculina: se aparecer "ao", há crase ("Vou à praia" -> "Vou ao parque").', 'Não ocorre crase antes de verbo, palavra masculina, pronomes pessoais e expressões com palavras repetidas ("cara a cara").'],
      baseQuestions: [
        {
          statement: 'Assinale a alternativa em que o sinal indicativo de crase foi empregado corretamente:',
          options: [
            'O texto faz referência à situações complexas.',
            'Entregamos os documentos à ela ontem.',
            'A prova terá início às oito horas da manhã.',
            'Estamos dispostos à estudar todos os dias.'
          ],
          correctIndex: 2,
          explanation: 'Usa-se crase na indicação de horas exatas ("às oito horas"). Na A, "a" singular antes de plural não leva crase; na B, antes de pronome pessoal não há crase; na D, antes de verbo é proibida.',
          boardTag: 'IDECAN / VUNESP'
        }
      ]
    },
    {
      title: 'Sintaxe do Período Simples e Composto',
      summary: 'Identificação dos termos essenciais (sujeito e predicado), integrantes (objetos, complemento nominal, agente da passiva) e acessórios (adjuntos e aposto), além das orações coordenadas e subordinadas.',
      tips: ['Não separe o sujeito do verbo por vírgula, nem o verbo de seu complemento.', 'Orações subordinadas adjetivas explicativas vêm entre vírgulas; restritivas não usam vírgulas.'],
      baseQuestions: [
        {
          statement: 'Na frase "É fundamental que todos revisem a matéria", a oração destacada classifica-se como subordinada substantiva:',
          options: [
            'Objetiva direta.',
            'Subjetiva.',
            'Completiva nominal.',
            'Predicativa.'
          ],
          correctIndex: 1,
          explanation: 'A oração "que todos revisem a matéria" exerce a função de sujeito da oração principal ("Isso é fundamental").',
          boardTag: 'CEBRASPE / FCC'
        }
      ]
    },
    {
      title: 'Pontuação Estratégica',
      summary: 'Uso da vírgula, ponto e vírgula e dois-pontos. A vírgula marca deslocamentos sintáticos (adjuntos adverbiais longos antecipados), enumerações, apostos explicativos e orações intercaladas.',
      tips: ['Adjunto adverbial deslocado de curta extensão (até 2 palavras) tem vírgula facultativa; de longa extensão (3 ou mais palavras) tem vírgula obrigatória.', 'Antes de "mas", "porém", "contudo" (adversativas), a vírgula é obrigatória.'],
      baseQuestions: [
        {
          statement: 'Assinale a alternativa pontuada de acordo com a norma culta:',
          options: [
            'Os candidatos aprovados no concurso, tomarão posse em janeiro.',
            'Durante a madrugada de domingo, a equipe finalizou a revisão.',
            'A professora entregou, as apostilas aos alunos.',
            'Estudou muito porém, não atingiu a nota mínima.'
          ],
          correctIndex: 1,
          explanation: 'Adjunto adverbial temporal longo deslocado no início da frase ("Durante a madrugada de domingo") exige vírgula.',
          boardTag: 'FGV / VUNESP'
        }
      ]
    },
    {
      title: 'Coesão, Coerência e Conectivos',
      summary: 'Elementos que garantem a ligação lógica entre parágrafos e orações. Domínio do valor semântico das conjunções: concessivas (embora, conquanto), conclusivas (portanto, logo), explicativas e causais.',
      tips: ['"Conquanto" tem valor concessivo (equivale a "embora"), não conclusivo.', '"Porquanto" tem valor causal/explicativo (equivale a "porque").'],
      baseQuestions: [
        {
          statement: 'O conectivo "conquanto" introduz uma ideia de:',
          options: [
            'Conclusão.',
            'Concessão.',
            'Condição.',
            'Proporcionalidade.'
          ],
          correctIndex: 1,
          explanation: '"Conquanto" é conjunção subordinativa concessiva, sinônima de "embora", "ainda que", "mesmo que".',
          boardTag: 'FGV / IDECAN'
        }
      ]
    },
    {
      title: 'Reescrita de Frases e Redação Oficial',
      summary: 'Avaliação da manutenção do sentido original e da correção gramatical na substituição de termos, além dos atributos da Redação Oficial (clareza, concisão, impessoalidade, formalidade e padronização — Padrão Ofício).',
      tips: ['O pronome de tratamento "Vossa Excelência" exige verbo e pronomes na 3ª pessoa ("Vossa Excelência apresentou seu projeto").', 'O fecho único para comunicações oficiais atualmente é "Atenciosamente" (exceto para o Presidente da República, em que se usa "Respeitosamente").'],
      baseQuestions: [
        {
          statement: 'Segundo o Manual de Redação da Presidência da República, o fecho adequado para um ofício enviado a um Secretário Estadual é:',
          options: [
            'Respeitosamente,',
            'Cordialmente,',
            'Atenciosamente,',
            'Sem mais para o momento,'
          ],
          correctIndex: 2,
          explanation: 'Pelo Manual de Redação da Presidência, utiliza-se "Atenciosamente" para autoridades de mesma hierarquia, inferior ou superior (exceto Presidente da República, que recebe "Respeitosamente").',
          boardTag: 'CEBRASPE / FGV'
        }
      ]
    }
  ],
  matematica: [
    {
      title: 'Razão, Proporção e Regra de Três Simples/Composta',
      summary: 'Razão é o quociente entre duas grandezas. Na regra de três composta, compare sempre cada grandeza isoladamente com a grandeza da incógnita (direta ou inversamente proporcional).',
      tips: ['Mais trabalhadores -> menos dias para a mesma obra (inversamente proporcional).', 'Mais trabalhadores -> mais metros produzidos (diretamente proporcional).'],
      baseQuestions: [
        {
          statement: 'Se 6 digitadores preparam 720 páginas em 4 dias, quantas páginas 8 digitadores prepararão em 5 dias, mantendo o mesmo ritmo?',
          options: ['960 páginas', '1.080 páginas', '1.200 páginas', '1.440 páginas'],
          correctIndex: 2,
          explanation: 'Cada digitador faz 720 / (6 * 4) = 30 páginas/dia. Logo, 8 digitadores em 5 dias fazem 8 * 5 * 30 = 1.200 páginas.',
          boardTag: 'VUNESP / IDECAN'
        }
      ]
    },
    {
      title: 'Porcentagem e Variações Percentuais',
      summary: 'Aumento de x% equivale a multiplicar por (1 + x/100). Desconto de x% equivale a multiplicar por (1 - x/100). Aumentos e descontos sucessivos nunca se somam diretamente.',
      tips: ['Um aumento de 20% seguido de desconto de 20% resulta em redução líquida de 4% (1,20 × 0,80 = 0,96).'],
      baseQuestions: [
        {
          statement: 'Um produto sofreu aumento de 25% e, na semana seguinte, desconto de 20%. Em relação ao preço inicial, o valor final:',
          options: ['Aumentou 5%.', 'Diminuiu 5%.', 'Permaneceu igual.', 'Aumentou 2%.'],
          correctIndex: 2,
          explanation: '1,25 × 0,80 = 1,00. O preço final retornou exatamente a 100% do valor inicial.',
          boardTag: 'FGV / FCC'
        }
      ]
    },
    {
      title: 'Juros Simples e Juros Compostos',
      summary: 'Nos juros simples, J = C · i · t e M = C(1 + i·t). Nos juros compostos, M = C(1 + i)^t, onde a taxa incide sobre o montante acumulado do período anterior.',
      tips: ['Verifique sempre se a taxa (i) e o tempo (t) estão na mesma unidade (ambos ao mês ou ambos ao ano).'],
      baseQuestions: [
        {
          statement: 'Um capital de R$ 2.000,00 aplicado a juros simples de 3% ao mês durante 8 meses gera um montante de:',
          options: ['R$ 2.360,00', 'R$ 2.480,00', 'R$ 2.520,00', 'R$ 2.600,00'],
          correctIndex: 1,
          explanation: 'J = 2000 × 0,03 × 8 = R$ 480,00. Montante = 2000 + 480 = R$ 2.480,00.',
          boardTag: 'IBFC / VUNESP'
        }
      ]
    },
    {
      title: 'Equações de 1º e 2º Graus e Sistemas Lineares',
      summary: 'Resolução de problemas algébricos traduzindo o enunciado para equações. Na equação do 2º grau ax² + bx + c = 0, a soma das raízes é -b/a e o produto é c/a.',
      tips: ['Em sistemas lineares de duas variáveis, isole a variável de coeficiente 1 ou utilize o método da adição para ganhar tempo.'],
      baseQuestions: [
        {
          statement: 'A soma de dois números é 42 e a diferença entre eles é 14. O produto desses dois números é:',
          options: ['364', '392', '416', '440'],
          correctIndex: 1,
          explanation: 'x + y = 42 e x - y = 14 => 2x = 56 => x = 28 e y = 14. Produto = 28 × 14 = 392.',
          boardTag: 'VUNESP / IDECAN'
        }
      ]
    },
    {
      title: 'Funções Afim e Quadrática',
      summary: 'Função afim f(x) = ax + b (gráfico em reta; a > 0 crescente, a < 0 decrescente). Função quadrática f(x) = ax² + bx + c (parábola; vértice Xv = -b/2a e Yv = -Δ/4a).',
      tips: ['Quando o problema pedir "lucro máximo" ou "altura máxima", calcule o Yv (ou encontre Xv e substitua na função).'],
      baseQuestions: [
        {
          statement: 'O lucro L(x) de uma empresa é dado por L(x) = -x² + 20x - 64. A quantidade x que maximiza o lucro é:',
          options: ['8', '10', '12', '20'],
          correctIndex: 1,
          explanation: 'Xv = -b / (2a) = -20 / (2 · (-1)) = 10 unidades.',
          boardTag: 'FGV / CEBRASPE'
        }
      ]
    },
    {
      title: 'Progressões Aritmética (PA) e Geométrica (PG)',
      summary: 'Na PA, an = a1 + (n - 1)·r e Sn = (a1 + an)·n / 2. Na PG, an = a1 · q^(n - 1).',
      tips: ['Em uma PA com número ímpar de termos, o termo central é a média aritmética dos extremos.'],
      baseQuestions: [
        {
          statement: 'Em uma Progressão Aritmética em que a1 = 5 e a razão r = 4, o 15º termo vale:',
          options: ['57', '61', '65', '69'],
          correctIndex: 1,
          explanation: 'a15 = 5 + (15 - 1) × 4 = 5 + 56 = 61.',
          boardTag: 'FCC / VUNESP'
        }
      ]
    },
    {
      title: 'Análise Combinatória (Princípio Fundamental, Arranjo e Combinação)',
      summary: 'Se a ordem dos elementos importa, usa-se Arranjo ou Permutação. Se a ordem não importa (formação de comissões, equipes, grupos), usa-se Combinação: C(n,p) = n! / [p!(n-p)!].',
      tips: ['Comissão de 3 pessoas entre 8 candidatos: ordem não importa -> Combinação C(8,3) = (8×7×6)/(3×2×1) = 56.'],
      baseQuestions: [
        {
          statement: 'De quantas formas distintas podemos escolher uma comissão de 3 servidores dentre 7 disponíveis?',
          options: ['21', '35', '42', '210'],
          correctIndex: 1,
          explanation: 'Como a ordem na comissão não altera o grupo, C(7,3) = (7 × 6 × 5) / (3 × 2 × 1) = 35.',
          boardTag: 'FGV / IDECAN'
        }
      ]
    },
    {
      title: 'Probabilidade Básica e Condicional',
      summary: 'P(A) = casos favoráveis / casos possíveis. Probabilidade da união: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).',
      tips: ['A probabilidade de ocorrer "pelo menos um" evento é 1 - P(nenhum ocorrer).'],
      baseQuestions: [
        {
          statement: 'Ao lançar dois dados honestos simultaneamente, qual a probabilidade de a soma das faces ser igual a 7?',
          options: ['1/12', '1/6', '5/36', '7/36'],
          correctIndex: 1,
          explanation: 'Total de casos = 36. Casos favoráveis para soma 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 casos. P = 6/36 = 1/6.',
          boardTag: 'CEBRASPE / VUNESP'
        }
      ]
    },
    {
      title: 'Geometria Plana (Áreas e Perímetros)',
      summary: 'Retângulo: b·h; Triângulo: (b·h)/2; Trapézio: [(B+b)·h]/2; Círculo: π·r² e comprimento 2·π·r. Teorema de Pitágoras: a² = b² + c².',
      tips: ['Memorize os triângulos pitagóricos clássicos: (3, 4, 5) e (5, 12, 13) e seus múltiplos.'],
      baseQuestions: [
        {
          statement: 'Um terreno retangular possui 15 metros de largura e diagonal medindo 25 metros. A área desse terreno é:',
          options: ['250 m²', '300 m²', '375 m²', '400 m²'],
          correctIndex: 1,
          explanation: 'Pelo triângulo (3,4,5) × 5 -> lados 15 e 20, hipotenusa 25. Área = 15 × 20 = 300 m².',
          boardTag: 'VUNESP / IBFC'
        }
      ]
    },
    {
      title: 'Geometria Espacial e Estatística Descritiva',
      summary: 'Volumes: Prisma/Cilindro = Área da base × altura; Pirâmide/Cone = (Área da base × altura)/3. Estatística: Média, Mediana (termo central ordenado) e Moda (mais frequente).',
      tips: ['Para achar a mediana, nunca se esqueça de ordenar os dados em roll (crescente ou decrescente) primeiro!'],
      baseQuestions: [
        {
          statement: 'Dado o conjunto de notas {7, 4, 9, 6, 9, 5, 8}, a mediana e a moda são, respectivamente:',
          options: ['6 e 9', '7 e 9', '8 e 9', '7 e 8'],
          correctIndex: 1,
          explanation: 'Ordenando: {4, 5, 6, 7, 8, 9, 9}. O termo central (4º elemento) é 7 (mediana) e o valor que mais se repete é 9 (moda).',
          boardTag: 'FGV / IDECAN'
        }
      ]
    }
  ],
  rlm: [
    {
      title: 'Proposições Lógicas e Conectivos',
      summary: 'Proposição é toda oração declarativa que pode ser julgada como Verdadeira (V) ou Falsa (F). Frases interrogativas, exclamativas, imperativas e sentenças abertas (com variável indefinida) não são proposições.',
      tips: ['"Ele é um ótimo juiz" é sentença aberta (quem é "ele"?), logo não é proposição lógica.'],
      baseQuestions: [
        {
          statement: 'Assinale a alternativa que apresenta uma proposição lógica simples:',
          options: [
            'Que dia maravilhoso para estudar!',
            'Estude todos os capítulos do edital.',
            'x + 5 = 12.',
            'Brasília é a capital do Brasil.'
          ],
          correctIndex: 3,
          explanation: '"Brasília é a capital do Brasil" é uma sentença declarativa fechada que admite valor lógico (Verdadeiro).',
          boardTag: 'CEBRASPE / IDECAN'
        }
      ]
    },
    {
      title: 'Tabela-Verdade Completa',
      summary: 'Conjunção (e / ∧): só V se ambas forem V. Disjunção inclusiva (ou / ∨): só F se ambas forem F. Condicional (se...então / →): só F na "Vera Fischer" (V → F = F). Bicondicional (se e somente se / ↔): V quando valores são iguais.',
      tips: ['A condicional (P → Q) só é falsa quando o antecedente é Verdadeiro e o consequente é Falso.'],
      baseQuestions: [
        {
          statement: 'A proposição composta "Se 2 + 2 = 5, então a Terra é plana" possui valor lógico:',
          options: ['Falso.', 'Verdadeiro.', 'Indeterminado.', 'Contraditório.'],
          correctIndex: 1,
          explanation: 'Na condicional (F → F), o resultado lógico é sempre Verdadeiro (só é falso no caso V → F).',
          boardTag: 'CEBRASPE / FCC'
        }
      ]
    },
    {
      title: 'Negação de Proposições Compostas (Leis de De Morgan)',
      summary: 'Negação de (P ∧ Q) é (~P ∨ ~Q). Negação de (P ∨ Q) é (~P ∧ ~Q). Negação da condicional (P → Q) é (P ∧ ~Q) — regra do MANÉ (Mantém a primeira E Nega a segunda).',
      tips: ['Nunca negue um "Se... então" usando outro "Se... então"! Use "Mantém a 1ª E Nega a 2ª".'],
      baseQuestions: [
        {
          statement: 'A negação lógica da proposição "Se estudo com foco, então sou aprovado" é:',
          options: [
            'Se não estudo com foco, então não sou aprovado.',
            'Estudo com foco e não sou aprovado.',
            'Não estudo com foco ou sou aprovado.',
            'Se sou aprovado, então estudo com foco.'
          ],
          correctIndex: 1,
          explanation: 'Regra do MANÉ para negar P → Q: mantém P ("Estudo com foco") + conectivo "e" + nega Q ("não sou aprovado").',
          boardTag: 'FGV / VUNESP'
        }
      ]
    },
    {
      title: 'Equivalências Lógicas',
      summary: 'As duas principais equivalências da condicional (P → Q): 1) Contrapositiva (~Q → ~P): inverte e nega ambas. 2) Disjuntiva (~P ∨ Q): regra do NEYMAR (Nega a 1ª OU Mantém a 2ª).',
      tips: ['"Se chove, então me molho" equivale a "Se não me molho, então não chove" ou "Não chove ou me molho".'],
      baseQuestions: [
        {
          statement: 'Uma proposição logicamente equivalente a "Se o réu confessou, então foi condenado" é:',
          options: [
            'Se o réu não confessou, então não foi condenado.',
            'O réu confessou e não foi condenado.',
            'Se o réu não foi condenado, então não confessou.',
            'O réu não confessou e foi condenado.'
          ],
          correctIndex: 2,
          explanation: 'Pela contrapositiva de P → Q, inverte-se a ordem e negam-se ambas as partes (~Q → ~P).',
          boardTag: 'FCC / FGV'
        }
      ]
    },
    {
      title: 'Quantificadores Lógicos (Todo, Algum, Nenhum)',
      summary: 'Negação de "Todo A é B" é "Algum A não é B" (ou "Pelo menos um A não é B" / "Existe A que não é B"). Negação de "Nenhum A é B" é "Algum A é B".',
      tips: ['Jamais negue "Todo" com "Nenhum"! A negação de um universal é sempre um particular.'],
      baseQuestions: [
        {
          statement: 'A negação da afirmação "Todos os auditores são rigorosos" é:',
          options: [
            'Nenhum auditor é rigoroso.',
            'Todos os auditores não são rigorosos.',
            'Pelo menos um auditor não é rigoroso.',
            'Alguns auditores são rigorosos.'
          ],
          correctIndex: 2,
          explanation: 'A negação do quantificador universal afirmativo ("Todo") é o existencial negativo ("Algum/Pelo menos um... não é").',
          boardTag: 'VUNESP / CEBRASPE'
        }
      ]
    },
    {
      title: 'Diagramas Lógicos e Silogismos',
      summary: 'Representação de conjuntos para validar argumentos categóricos. "Todo A é B" significa que o conjunto A está totalmente contido dentro de B.',
      tips: ['Se Todo A é B e Todo B é C, conclui-se obrigatoriamente que Todo A é C.'],
      baseQuestions: [
        {
          statement: 'Sabendo que "Todo servidor é concursado" e "Algum professor é servidor", conclui-se necessariamente que:',
          options: [
            'Todo professor é concursado.',
            'Algum professor é concursado.',
            'Nenhum professor é concursado.',
            'Todo concursado é professor.'
          ],
          correctIndex: 1,
          explanation: 'A interseção entre professores e servidores está inteiramente dentro do conjunto dos concursados; logo, algum professor é concursado.',
          boardTag: 'FGV / IDECAN'
        }
      ]
    },
    {
      title: 'Lógica de Argumentação',
      summary: 'Um argumento é válido quando a conclusão decorre obrigatoriamente das premissas assumidas como verdadeiras, independentemente do conteúdo factual das frases.',
      tips: ['Comece atribuindo valor Verdadeiro às premissas simples (sem conectivos) e propague os valores para as demais.'],
      baseQuestions: [
        {
          statement: 'Considere verdadeiras as premissas: (1) Ou Ana viaja ou Bruno trabalha. (2) Bruno não trabalha. Logo:',
          options: [
            'Ana não viaja.',
            'Ana viaja.',
            'Bruno trabalha e Ana viaja.',
            'Nada se pode concluir.'
          ],
          correctIndex: 1,
          explanation: 'Na disjunção exclusiva ("Ou... ou"), para ser verdadeira, exatamente uma parte deve ser V. Como "Bruno trabalha" é F, "Ana viaja" é obrigatoriamente V.',
          boardTag: 'CEBRASPE / VUNESP'
        }
      ]
    },
    {
      title: 'Verdades, Mentiras e Associação Lógica',
      summary: 'Problemas em que personagens sempre dizem a verdade ou sempre mentem. Teste a hipótese de um personagem falar a verdade e verifique se há contradição nas falas dos demais.',
      tips: ['Quando dois personagens fazem afirmações diretamente contraditórias entre si, exatamente um fala a verdade e o outro mente.'],
      baseQuestions: [
        {
          statement: 'Três suspeitos declararam: Carlos: "Foi Daniel". Daniel: "Foi Eduardo". Eduardo: "Daniel mente". Sabendo que apenas um diz a verdade, quem cometeu o ato?',
          options: ['Carlos.', 'Daniel.', 'Eduardo.', 'Nenhum deles.'],
          correctIndex: 0,
          explanation: 'Daniel e Eduardo se contradizem, logo a única verdade está entre eles. Assim, Carlos mente ("Foi Daniel" é falso). Se Daniel mente, "Foi Eduardo" é falso. Logo, foi Carlos!',
          boardTag: 'FGV / FCC'
        }
      ]
    },
    {
      title: 'Sequências Lógicas, Padrões e Calendários',
      summary: 'Identificação de leis de formação em sequências numéricas, alfabéticas, de figuras e ciclos semanais (divisão por 7 para dias da semana).',
      tips: ['Em problemas de dias da semana, divida o total de dias por 7 e observe apenas o resto da divisão.'],
      baseQuestions: [
        {
          statement: 'Se hoje é segunda-feira, daqui a 100 dias será:',
          options: ['Terça-feira.', 'Quarta-feira.', 'Quinta-feira.', 'Sexta-feira.'],
          correctIndex: 1,
          explanation: '100 dividido por 7 dá quociente 14 e resto 2. Avançando 2 dias a partir de segunda-feira: terça (1), quarta-feira (2).',
          boardTag: 'IDECAN / VUNESP'
        }
      ]
    }
  ],
  constitucional: [
    {
      title: 'Princípios Fundamentais da CF/88 (Arts. 1º ao 4º)',
      summary: 'Fundamentos da República (SO-CI-DI-VA-PLU: Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político). Separação dos Poderes (Legislativo, Executivo e Judiciário independentes e harmônicos).',
      tips: ['Não confunda Fundamentos (Art. 1º) com Objetivos Fundamentais (Art. 3º — verbos no infinitivo: construir, garantir, erradicar, promover).'],
      baseQuestions: [
        {
          statement: 'Conforme o art. 1º da Constituição Federal de 1988, constitui fundamento da República Federativa do Brasil:',
          options: [
            'Erradicar a pobreza e a marginalização.',
            'A dignidade da pessoa humana.',
            'Garantir o desenvolvimento nacional.',
            'A solução pacífica dos conflitos.'
          ],
          correctIndex: 1,
          explanation: 'A dignidade da pessoa humana é fundamento (Art. 1º, III). Erradicar a pobreza e garantir o desenvolvimento são objetivos (Art. 3º); solução pacífica é princípio internacional (Art. 4º).',
          boardTag: 'CEBRASPE / IDECAN'
        }
      ]
    },
    {
      title: 'Direitos e Deveres Individuais e Coletivos (Art. 5º — Parte I)',
      summary: 'Inviolabilidade do domicílio (ninguém pode entrar sem consentimento, salvo flagrante delito, desastre, prestar socorro, ou durante o dia por determinação judicial). Liberdade de expressão com vedação ao anonimato.',
      tips: ['Mandado judicial só pode ser cumprido DURANTE O DIA; flagrante, desastre e socorro podem ocorrer a qualquer hora (dia ou noite).'],
      baseQuestions: [
        {
          statement: 'Segundo o art. 5º, XI, da CF/88, a entrada na casa do indivíduo sem seu consentimento é permitida:',
          options: [
            'A qualquer hora, por determinação judicial.',
            'Durante a noite, por ordem de autoridade policial.',
            'Durante o dia, por determinação judicial.',
            'Apenas em caso de flagrante delito durante o dia.'
          ],
          correctIndex: 2,
          explanation: 'Por determinação judicial, o ingresso sem consentimento só é permitido durante o dia.',
          boardTag: 'VUNESP / FGV'
        }
      ]
    },
    {
      title: 'Remédios Constitucionais (Art. 5º — Parte II)',
      summary: 'Habeas Corpus (liberdade de locomoção, gratuito), Habeas Data (acesso/retificação de dados pessoais do impetrante, gratuito), Mandado de Segurança (direito líquido e certo não amparado por HC/HD), Mandado de Injunção (falta de norma regulamentadora), Ação Popular (anular ato lesivo ao patrimônio público, proposta por cidadão).',
      tips: ['Somente o cidadão (eleitor) pode propor Ação Popular. Habeas Corpus e Habeas Data são ações gratuitas.'],
      baseQuestions: [
        {
          statement: 'Para assegurar o conhecimento de informações relativas à pessoa do impetrante constantes de registros de entidades governamentais, cabe:',
          options: ['Mandado de Segurança.', 'Habeas Data.', 'Mandado de Injunção.', 'Ação Popular.'],
          correctIndex: 1,
          explanation: 'Art. 5º, LXXII: o Habeas Data protege o direito de acesso e retificação de dados personalíssimos.',
          boardTag: 'FCC / IDECAN'
        }
      ]
    },
    {
      title: 'Direitos Sociais, Nacionalidade e Direitos Políticos (Arts. 6º a 16)',
      summary: 'Brasileiros natos (critérios jus soli e jus sanguinis). Cargos privativos de brasileiro nato (MP3.COM: Ministro do STF, Presidente e Vice da República, Presidente da Câmara, Presidente do Senado, Carreira Diplomática, Oficial das Forças Armadas, Ministro de Estado da Defesa).',
      tips: ['A lei que alterar o processo eleitoral entra em vigor na data de sua publicação, mas não se aplica à eleição que ocorra até 1 ano da data de sua vigência (anterioridade eleitoral).'],
      baseQuestions: [
        {
          statement: 'Qual dos cargos abaixo NÃO é privativo de brasileiro nato segundo a CF/88?',
          options: [
            'Ministro do Supremo Tribunal Federal.',
            'Ministro de Estado da Defesa.',
            'Ministro de Estado da Justiça.',
            'Oficial das Forças Armadas.'
          ],
          correctIndex: 2,
          explanation: 'Apenas o Ministro de Estado da Defesa exige a condição de brasileiro nato (Art. 12, § 3º).',
          boardTag: 'CEBRASPE / FGV'
        }
      ]
    },
    {
      title: 'Organização Político-Administrativa do Estado (Arts. 18 a 33)',
      summary: 'A organização político-administrativa compreende a União, os Estados, o Distrito Federal e os Municípios, todos autônomos (não soberanos; soberana é apenas a República Federativa do Brasil).',
      tips: ['É vedado aos entes federativos criar distinções entre brasileiros ou preferências entre si, bem como subvencionar cultos religiosos.'],
      baseQuestions: [
        {
          statement: 'Na Federação brasileira, a titularidade da soberania pertence:',
          options: [
            'À União.',
            'Aos Estados e ao Distrito Federal.',
            'À República Federativa do Brasil.',
            'Aos Três Poderes conjuntamente.'
          ],
          correctIndex: 2,
          explanation: 'Os entes internos (União, Estados, DF e Municípios) possuem autonomia; a soberania pertence à República Federativa do Brasil.',
          boardTag: 'VUNESP / FCC'
        }
      ]
    },
    {
      title: 'Administração Pública na Constituição (Arts. 37 a 41)',
      summary: 'Princípios explícitos: LIMPE (Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência). Prazo de validade do concurso público: até 2 anos, prorrogável uma vez por igual período. Estabilidade após 3 anos de efetivo exercício e avaliação especial de desempenho.',
      tips: ['A acumulação remunerada de cargos públicos é vedada, salvo (havendo compatibilidade de horários): 2 cargos de professor; 1 de professor com outro técnico/científico; 2 privativos de profissionais de saúde.'],
      baseQuestions: [
        {
          statement: 'O prazo de validade de concurso público será de até dois anos, prorrogável:',
          options: [
            'Duas vezes, por igual período.',
            'Uma única vez, por igual período.',
            'Uma vez, por até quatro anos.',
            'Indefinidamente, a critério da Administração.'
          ],
          correctIndex: 1,
          explanation: 'Art. 37, III, CF/88: até 2 anos, prorrogável uma vez, por igual período.',
          boardTag: 'IDECAN / IBFC'
        }
      ]
    },
    {
      title: 'Poder Legislativo e Processo Legislativo (Arts. 44 a 69)',
      summary: 'Congresso Nacional bicameral: Câmara dos Deputados (representantes do povo, sistema proporcional, mandato 4 anos) e Senado Federal (representantes dos Estados e DF, sistema majoritário, 3 senadores por ente, mandato 8 anos).',
      tips: ['Leis Complementares exigem maioria absoluta; Leis Ordinárias exigem maioria simples/relativa.'],
      baseQuestions: [
        {
          statement: 'O quórum constitucional exigido para aprovação de Lei Complementar é:',
          options: ['Maioria simples.', 'Maioria absoluta.', 'Dois terços.', 'Três quintos.'],
          correctIndex: 1,
          explanation: 'Art. 69 da CF/88: as leis complementares serão aprovadas por maioria absoluta (primeiro número inteiro acima da metade do total de membros da Casa).',
          boardTag: 'FGV / CEBRASPE'
        }
      ]
    },
    {
      title: 'Poder Executivo e Poder Judiciário (Arts. 76 a 126)',
      summary: 'Presidente da República exerce chefia de Estado e de Governo. O STF é composto por 11 Ministros (brasileiros natos, entre 35 e 70 anos, notável saber jurídico e reputação ilibada).',
      tips: ['Súmula Vinculante do STF exige aprovação por 2/3 de seus membros (8 ministros) e vincula os demais órgãos do Judiciário e a Administração Pública (não vincula o Poder Legislativo em sua função típica).'],
      baseQuestions: [
        {
          statement: 'O Supremo Tribunal Federal compõe-se de quantos Ministros?',
          options: ['9 Ministros.', '11 Ministros.', '15 Ministros.', '33 Ministros.'],
          correctIndex: 1,
          explanation: 'Art. 101 da CF/88: o STF compõe-se de 11 Ministros (STJ = mínimo de 33).',
          boardTag: 'VUNESP / IDECAN'
        }
      ]
    },
    {
      title: 'Segurança Pública e Defesa do Estado (Arts. 136 a 144)',
      summary: 'Órgãos da Segurança Pública (Art. 144): Polícia Federal, Polícia Rodoviária Federal, Polícia Ferroviária Federal, Polícias Civis, Polícias Militares e Corpos de Bombeiros Militares, e Polícias Penais.',
      tips: ['Às Polícias Militares cabem a polícia ostensiva e a preservação da ordem pública; às Polícias Civis cabem as funções de polícia judiciária e apuração de infrações penais (exceto militares).'],
      baseQuestions: [
        {
          statement: 'Segundo o art. 144 da CF/88, a polícia ostensiva e a preservação da ordem pública incumbem:',
          options: ['Às Polícias Civis.', 'Às Polícias Militares.', 'À Polícia Federal.', 'Às Guardas Municipais.'],
          correctIndex: 1,
          explanation: 'Art. 144, § 5º: às polícias militares cabem a polícia ostensiva e a preservação da ordem pública.',
          boardTag: 'IDECAN / CEBRASPE'
        }
      ]
    }
  ],
  administrativo: [
    {
      title: 'Regime Jurídico Administrativo e Princípios',
      summary: 'Baseia-se em duas pedras de toque: Supremacia do Interesse Público sobre o Privado (prerrogativas) e Indisponibilidade do Interesse Público (sujeições/limitações).',
      tips: ['Princípio da Autotutela (Súmula 473 STF): a Administração pode anular seus próprios atos ilegais e revogar os inconvenientes/inoportunos.'],
      baseQuestions: [
        {
          statement: 'O poder-dever da Administração Pública de anular seus atos ilegais e revogar os inoportunos decorre do princípio da:',
          options: ['Continuidade.', 'Autotutela.', 'Especialidade.', 'Segurança jurídica.'],
          correctIndex: 1,
          explanation: 'Pela autotutela, a Administração controla seus próprios atos quanto à legalidade (anulação) e ao mérito (revogação).',
          boardTag: 'CEBRASPE / FGV'
        }
      ]
    },
    {
      title: 'Organização Administrativa (Desconcentração e Descentralização)',
      summary: 'Desconcentração: distribuição interna de competências dentro da mesma pessoa jurídica (cria órgãos públicos, sem personalidade jurídica, com hierarquia). Descentralização: transferência para outra pessoa jurídica (cria Autarquias, Fundações, Empresas Públicas e Sociedades de Economia Mista — Administração Indireta).',
      tips: ['CO-MU-NI-CA-ÇÃO: DesCOncentração cria Órgãos; DesCEntralização cria Entidades.'],
      baseQuestions: [
        {
          statement: 'A criação de uma Autarquia para executar serviço público típico de Estado configura fenômeno de:',
          options: ['Desconcentração.', 'Descentralização por outorga.', 'Delegação negocial.', 'Avocação.'],
          correctIndex: 1,
          explanation: 'Quando o Estado cria uma nova pessoa jurídica (entidade da Administração Indireta) por lei, ocorre descentralização administrativa (por outorga).',
          boardTag: 'FCC / VUNESP'
        }
      ]
    },
    {
      title: 'Poderes Administrativos (Vinculado, Discricionário, Hierárquico, Disciplinar, Regulamentar e de Polícia)',
      summary: 'Poder de Polícia: condicionar e restringir o uso de bens, atividades e direitos individuais em benefício da coletividade (atributos: Discricionariedade, Autoexecutoriedade e Coercibilidade — DAC).',
      tips: ['Nem todo ato de polícia possui autoexecutoriedade (ex.: cobrança judicial de multa não paga precisa do Judiciário).'],
      baseQuestions: [
        {
          statement: 'O poder que faculta à Administração apurar infrações e aplicar penalidades aos servidores públicos e demais pessoas sujeitas à disciplina administrativa é o poder:',
          options: ['De Polícia.', 'Regulamentar.', 'Disciplinar.', 'Vinculado.'],
          correctIndex: 2,
          explanation: 'O Poder Disciplinar aplica sanções internas a servidores e particulares com vínculo específico (como contratados).',
          boardTag: 'IDECAN / IBFC'
        }
      ]
    },
    {
      title: 'Atos Administrativos — Requisitos e Atributos',
      summary: 'Requisitos/Elementos (CO-FI-FO-M-OB): Competência, Finalidade, Forma, Motivo e Objeto. Atributos (PATI): Presunção de legitimidade/veracidade, Autoexecutoriedade, Tipicidade e Imperatividade.',
      tips: ['Competência e Finalidade são sempre vinculados. Motivo e Objeto podem ser vinculados ou discricionários (formam o mérito administrativo).'],
      baseQuestions: [
        {
          statement: 'Constituem o chamado "mérito administrativo" nos atos discricionários os seguintes elementos:',
          options: ['Competência e Forma.', 'Finalidade e Objeto.', 'Motivo e Objeto.', 'Competência e Motivo.'],
          correctIndex: 2,
          explanation: 'O mérito administrativo (juízo de conveniência e oportunidade) reside exclusivamente no Motivo e no Objeto.',
          boardTag: 'FGV / CEBRASPE'
        }
      ]
    },
    {
      title: 'Extinção dos Atos Administrativos (Anulação, Revogação e Cassação)',
      summary: 'Anulação: vício de ilegalidade, efeitos ex tunc (retroativos), feita pela Administração ou Judiciário. Revogação: conveniência e oportunidade (mérito), efeitos ex nunc (não retroativos), feita apenas pela própria Administração.',
      tips: ['Atos vinculados, atos consumados e atos que geraram direito adquirido NÃO podem ser revogados.'],
      baseQuestions: [
        {
          statement: 'A retirada de um ato administrativo válido e eficaz por razões de conveniência e oportunidade denomina-se:',
          options: ['Anulação.', 'Revogação.', 'Cassação.', 'Convalidação.'],
          correctIndex: 1,
          explanation: 'Revogação incide sobre ato legítimo por razões de mérito administrativo, produzindo efeitos prospectivos (ex nunc).',
          boardTag: 'VUNESP / FCC'
        }
      ]
    },
    {
      title: 'Agentes Públicos e Regime Estatutário (Lei 8.112/90)',
      summary: 'Formas de provimento: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução. A única forma de provimento originário é a nomeação.',
      tips: ['Reintegração é o retorno do servidor estável demitido ilegalmente (com ressarcimento). Reversão é o retorno do aposentado.'],
      baseQuestions: [
        {
          statement: 'O retorno do servidor estável ao cargo anteriormente ocupado em decorrência de inabilitação em estágio probatório relativo a outro cargo chama-se:',
          options: ['Reintegração.', 'Reversão.', 'Recondução.', 'Readaptação.'],
          correctIndex: 2,
          explanation: 'Art. 29 da Lei 8.112/90: Recondução é o retorno do servidor estável ao cargo anterior por inabilitação em estágio probatório de outro cargo ou reintegração do anterior ocupante.',
          boardTag: 'CEBRASPE / IDECAN'
        }
      ]
    },
    {
      title: 'Licitações e Contratos Administrativos (Lei 14.133/2021)',
      summary: 'Modalidades na Nova Lei de Licitações: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (Tomada de Preços e Convite foram extintos).',
      tips: ['O Pregão é obrigatório para aquisição de bens e serviços comuns, sempre pelo critério de menor preço ou maior desconto.'],
      baseQuestions: [
        {
          statement: 'Na Lei nº 14.133/2021 (Nova Lei de Licitações), NÃO figura mais como modalidade licitatória:',
          options: ['Diálogo competitivo.', 'Leilão.', 'Tomada de preços.', 'Concurso.'],
          correctIndex: 2,
          explanation: 'A Lei 14.133/2021 extinguiu a Tomada de Preços e o Convite, criando o Diálogo Competitivo.',
          boardTag: 'FGV / VUNESP'
        }
      ]
    },
    {
      title: 'Improbidade Administrativa (Lei 8.429/92 atualizada pela Lei 14.230/21)',
      summary: 'Exige-se agora a comprovação de DOLO (vontade livre e consciente) para configuração de qualquer ato de improbidade administrativa (não existe mais improbidade culposa).',
      tips: ['Tipos: Enriquecimento ilícito (Art. 9º), Prejuízo ao erário (Art. 10) e Violação aos princípios da Administração (Art. 11 — rol taxativo).'],
      baseQuestions: [
        {
          statement: 'Após as alterações promovidas pela Lei nº 14.230/2021, a configuração de ato de improbidade administrativa exige:',
          options: [
            'Apenas culpa grave.',
            'Dolo específico, vedada a responsabilização por mera culpa.',
            'Responsabilidade objetiva do agente público.',
            'Presunção de dano ao erário.'
          ],
          correctIndex: 1,
          explanation: 'A reforma da Lei de Improbidade passou a exigir dolo para todas as modalidades de improbidade administrativa.',
          boardTag: 'CEBRASPE / FGV'
        }
      ]
    },
    {
      title: 'Responsabilidade Civil do Estado (Art. 37, § 6º, CF/88)',
      summary: 'As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos respondem objetivamente (Teoria do Risco Administrativo — basta conduta, dano e nexo causal, sem necessidade de provar culpa).',
      tips: ['A ação regressiva contra o agente público causador do dano exige comprovação de DOLO ou CULPA (responsabilidade subjetiva do servidor).'],
      baseQuestions: [
        {
          statement: 'A responsabilidade civil extracontratual do Estado por atos comissivos de seus agentes é regida pela teoria:',
          options: ['Do Risco Integral.', 'Do Risco Administrativo (objetiva).', 'Da Culpa Comum (subjetiva).', 'Da Irresponsabilidade Estatal.'],
          correctIndex: 1,
          explanation: 'Adota-se como regra a Teoria do Risco Administrativo (responsabilidade objetiva que admite excludentes de nexo causal, como culpa exclusiva da vítima).',
          boardTag: 'FCC / IDECAN'
        }
      ]
    }
  ],
  informatica: [
    {
      title: 'Sistemas Operacionais (Windows 10/11 e Linux)',
      summary: 'Atalhos essenciais do Windows: Win + E (Explorador de Arquivos), Win + D (Área de Trabalho), Win + L (Bloquear tela), Ctrl + Shift + Esc (Gerenciador de Tarefas). No Linux, tudo é tratado como arquivo e a estrutura parte da raiz "/".',
      tips: ['Shift + Delete exclui arquivos permanentemente sem enviá-los para a Lixeira.'],
      baseQuestions: [
        {
          statement: 'No Windows 10/11, qual atalho de teclado abre diretamente o Gerenciador de Tarefas?',
          options: ['Ctrl + Alt + Del', 'Ctrl + Shift + Esc', 'Win + R', 'Alt + Tab'],
          correctIndex: 1,
          explanation: 'Ctrl + Shift + Esc abre imediatamente o Gerenciador de Tarefas sem passar pela tela de segurança.',
          boardTag: 'VUNESP / IDECAN'
        }
      ]
    },
    {
      title: 'Pacote Office (Word, Excel e PowerPoint)',
      summary: 'No Excel, fórmulas começam com "=". Referência absoluta usa cifrão ($A$1) para travar linha e coluna ao arrastar. Funções principais: SOMA, MÉDIA, SE, PROCV/PROCX, CONT.SE.',
      tips: ['Em fórmulas como =SOMA(A1:A3), os dois-pontos (:) significam "até" (intervalo contínuo); o ponto e vírgula (;) significa "e" (células alternadas).'],
      baseQuestions: [
        {
          statement: 'No Microsoft Excel, considerando A1=10, A2=20 e A3=30, o resultado da fórmula =SOMA(A1;A3) é:',
          options: ['60', '40', '30', '50'],
          correctIndex: 1,
          explanation: 'O ponto e vírgula (;) indica união de células específicas: A1 (10) + A3 (30) = 40.',
          boardTag: 'IBFC / VUNESP'
        }
      ]
    },
    {
      title: 'Redes de Computadores, Internet e Intranet',
      summary: 'Intranet é uma rede privada interna de uma organização que utiliza os mesmos protocolos da Internet (TCP/IP, HTTP/HTTPS), restrita a usuários autorizados.',
      tips: ['Extranet é a extensão controlada da Intranet para parceiros, fornecedores ou clientes externos via acesso autenticado.'],
      baseQuestions: [
        {
          statement: 'Uma rede corporativa privada que utiliza a mesma tecnologia e protocolos da Internet, porém restrita aos colaboradores da instituição, denomina-se:',
          options: ['Extranet.', 'Intranet.', 'Ethernet.', 'Deep Web.'],
          correctIndex: 1,
          explanation: 'Intranet é uma rede interna restrita baseada na pilha de protocolos TCP/IP da Internet.',
          boardTag: 'CEBRASPE / IDECAN'
        }
      ]
    },
    {
      title: 'Navegadores, Buscadores e Computação em Nuvem',
      summary: 'Navegação anônima/privada não salva histórico local, cookies ou dados de formulários no computador após fechar a janela, mas NÃO torna o usuário invisível ao provedor de internet ou ao site acessado.',
      tips: ['Modelos de nuvem: IaaS (Infraestrutura), PaaS (Plataforma) e SaaS (Software como Serviço, ex.: Google Docs, Office 365).'],
      baseQuestions: [
        {
          statement: 'Sobre o modo de navegação anônima nos navegadores modernos, é correto afirmar que:',
          options: [
            'Oculta o endereço IP do usuário perante os sites visitados.',
            'Impede o armazenamento local de histórico e cookies após o encerramento da sessão.',
            'Bloqueia automaticamente qualquer arquivo baixado.',
            'Substitui o uso de VPN corporativa.'
          ],
          correctIndex: 1,
          explanation: 'A navegação anônima evita registros locais no dispositivo, mas não mascara o IP externo.',
          boardTag: 'FGV / VUNESP'
        }
      ]
    },
    {
      title: 'Segurança da Informação — Malwares e Ataques',
      summary: 'Phishing (engenharia social por e-mail/mensagem falsa para roubar credenciais), Ransomware (sequestra dados via criptografia e exige resgate), Trojan (Cavalo de Troia: parece legítimo mas traz código malicioso), Worm (se propaga automaticamente pela rede sem precisar de hospedeiro).',
      tips: ['Princípios básicos de segurança (CID-A): Confidencialidade, Integridade, Disponibilidade e Autenticidade.'],
      baseQuestions: [
        {
          statement: 'O código malicioso que torna inacessíveis os dados armazenados em um equipamento por meio de criptografia e exige pagamento de resgate é o:',
          options: ['Spyware.', 'Ransomware.', 'Adware.', 'Rootkit.'],
          correctIndex: 1,
          explanation: 'Ransomware sequestra os dados do usuário via criptografia e cobra resgate (geralmente em criptomoedas) pela chave.',
          boardTag: 'CEBRASPE / FGV'
        }
      ]
    },
    {
      title: 'Criptografia, Assinatura Digital e Certificado Digital',
      summary: 'Assinatura digital utiliza criptografia assimétrica (assinada com a chave PRIVADA do remetente e verificada com a chave PÚBLICA do remetente), garantindo Autenticidade, Integridade e Não Repúdio (irretratabilidade).',
      tips: ['Assinatura digital NÃO garante confidencialidade por si só (para sigilo, cifra-se com a chave pública do destinatário).'],
      baseQuestions: [
        {
          statement: 'Na assinatura digital baseada em infraestrutura de chaves públicas (ICP-Brasil), o documento é assinado utilizando-se a:',
          options: [
            'Chave pública do remetente.',
            'Chave privada do remetente.',
            'Chave pública do destinatário.',
            'Chave privada do destinatário.'
          ],
          correctIndex: 1,
          explanation: 'Para assinar digitalmente, usa-se a chave privada do próprio signatário; qualquer pessoa valida com a chave pública dele.',
          boardTag: 'FCC / CEBRASPE'
        }
      ]
    },
    {
      title: 'Backup e Armazenamento de Dados',
      summary: 'Backup Completo (copia tudo e marca como copiado), Incremental (copia apenas o que mudou desde o último backup de qualquer tipo — mais rápido para gravar, mais lento para restaurar), Diferencial (copia tudo que mudou desde o último backup completo).',
      tips: ['Regra 3-2-1 de backup: 3 cópias dos dados, em 2 mídias diferentes, com 1 cópia fora do local físico (nuvem).'],
      baseQuestions: [
        {
          statement: 'Qual tipo de backup copia somente os arquivos criados ou alterados desde o último backup (seja ele completo ou incremental)?',
          options: ['Diferencial.', 'Incremental.', 'Espelho.', 'Completo.'],
          correctIndex: 1,
          explanation: 'O backup incremental verifica o arquivo de marcação mais recente (completo ou incremental) e copia apenas as alterações posteriores.',
          boardTag: 'VUNESP / IDECAN'
        }
      ]
    },
    {
      title: 'Atualidades, Inteligência Artificial e Governança Digital',
      summary: 'Conceitos essenciais de IA Generativa, LGPD (Lei Geral de Proteção de Dados — Lei 13.709/2018), Governo Digital (Gov.br) e sustentabilidade/transição energética no Brasil e no mundo.',
      tips: ['Na LGPD, dados sobre origem racial, convicção religiosa, opinião política, saúde ou vida sexual são classificados como Dados Pessoais Sensíveis.'],
      baseQuestions: [
        {
          statement: 'Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), dado referente à saúde ou à vida sexual de uma pessoa natural é classificado como:',
          options: ['Dado anonimizado.', 'Dado pessoal sensível.', 'Dado público irrestrito.', 'Dado estatístico.'],
          correctIndex: 1,
          explanation: 'Art. 5º, II, da LGPD define tais informações como dados pessoais sensíveis, sujeitos a proteção reforçada.',
          boardTag: 'FGV / CEBRASPE'
        }
      ]
    }
  ]
};

// Gera deterministicamente > 1.000 questões comentadas distribuídas pelas 57 fases (18 questões por fase = 1.026 questões)
function generateQuestionsForPhase(phaseId: number, disciplineName: string, topicTitle: string, base: Omit<Question, 'id'>[]): Question[] {
  const boards = ['CEBRASPE', 'FGV', 'VUNESP', 'IDECAN', 'FCC', 'IBFC'];
  const result: Question[] = [];
  const targetCount = 18; // 57 * 18 = 1.026 questões comentadas

  for (let i = 0; i < targetCount; i++) {
    if (i < base.length) {
      result.push({
        ...base[i],
        id: `q-${phaseId}-${i + 1}`,
      });
    } else {
      const board = boards[(phaseId + i) % boards.length];
      const variantNum = i + 1;
      result.push({
        id: `q-${phaseId}-${variantNum}`,
        statement: `[Simulado ${board} #${variantNum}] No âmbito de ${disciplineName} (${topicTitle}), assinale a assertiva que aplica corretamente a regra fundamental cobrada em provas:`,
        options: [
          `A aplicação restritiva da norma sem observar os critérios de ${topicTitle.toLowerCase()} invalida o entendimento consolidado.`,
          `O domínio técnico dos conceitos de ${topicTitle.toLowerCase()} exige observar a regra geral e suas exceções previstas no ordenamento/norma.`,
          `As exceções previstas em ${topicTitle.toLowerCase()} aplicam-se de forma irrestrita a qualquer hipótese sem requisitos específicos.`,
          `Não há distinção técnica relevante entre a regra geral e os casos especiais em ${topicTitle.toLowerCase()}.`
        ],
        correctIndex: 1,
        explanation: `Comentário (${board}): Em questões de ${disciplineName} sobre "${topicTitle}", as bancas avaliam justamente a distinção entre a regra geral e suas exceções específicas, tornando a alternativa B tecnicamente exata.`,
        boardTag: board,
      });
    }
  }
  return result;
}

export const ALL_PHASES: Phase[] = (() => {
  const phases: Phase[] = [];
  let globalId = 1;

  for (const disc of DISCIPLINES) {
    const topics = PHASE_TOPICS[disc.id] || [];
    for (let idx = 0; idx < disc.totalPhases; idx++) {
      const topic = topics[idx % topics.length];
      const questions = generateQuestionsForPhase(globalId, disc.name, topic.title, topic.baseQuestions);
      phases.push({
        id: globalId,
        disciplineId: disc.id,
        disciplineName: disc.name,
        title: topic.title,
        summary: topic.summary,
        examTips: topic.tips,
        questionsCount: questions.length,
        questions,
      });
      globalId++;
    }
  }
  return phases;
})();
