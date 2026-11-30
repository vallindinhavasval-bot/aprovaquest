export const BANCAS_LIST = [
  "CEBRASPE",
  "FGV",
  "FCC",
  "VUNESP",
  "IBFC",
  "IDECAN",
  "AOCP",
  "QUADRIX",
  "CONSULPLAN",
  "IADES",
  "FGV / CESPE"
];

export const DISCIPLINES_DATA = [
  {
    id: "portugues",
    name: "Língua Portuguesa",
    shortDesc: "Gramática, interpretação...",
    icon: "doc",
    stages: [
      {
        id: 1,
        title: "Interpretação e Tipologia Textual",
        subtitle: "Compreensão literal vs. inferência, coesão, coerência e funções da linguagem.",
        difficulty: "Médio",
        lesson: {
          conceito: "A interpretação de texto exige extrair informações explícitas e implícitas com base estrita no que o texto autoriza, diferenciando compreensão de inferência.",
          desenvolvimento: [
            "Compreensão vs. Inferência: Compreensão limita-se ao que está dito explicitamente no texto; inferência deduz conclusões lógicas a partir das ideias apresentadas sem extrapolar para opiniões externas.",
            "Coesão e Coerência: Coesão refere-se aos mecanismos linguísticos de ligação (pronomes, conjunções, elipses); coerência refere-se à harmonia lógica e semântica do texto.",
            "Modalizadores e Pressupostos: Palavras como 'supostamente', 'talvez' ou 'segundo especialistas' indicam atenuação ou atribuição de responsabilidade."
          ],
          dica: "Cuidado com expressões como 'o texto afirma que', 'segundo o autor' (compreensão) versus 'infere-se', 'deduz-se' (inferência)."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Em questões de interpretação textual, quando um enunciado pede o que se pode 'inferir' a partir do texto, ele exige:",
            options: [
              "Apenas a cópia literal de um trecho que já está explícito no primeiro parágrafo.",
              "Uma conclusão deduzida logicamente das informações fornecidas pelo texto, sem contrariar seu sentido.",
              "Uma opinião pessoal do candidato baseada em conhecimentos externos não mencionados.",
              "A análise morfológica exclusiva dos verbos no pretérito."
            ],
            correct: 1,
            explanation: "Inferir significa deduzir ou concluir a partir de indícios e premissas dadas pelo próprio texto.",
            dica: "Inferência = dedução amparada no texto, nunca achismo externo."
          },
          {
            banca: "FGV",
            text: "A coesão textual difere da coerência porque a coesão está diretamente ligada:",
            options: [
              "Ao encadeamento formal entre palavras, orações e parágrafos por meio de conectivos e referentes.",
              "Ao número de parágrafos que um texto dissertativo possui.",
              "Ao uso exclusivo da norma culta em diálogos informais.",
              "À ausência de figuras de linguagem."
            ],
            correct: 0,
            explanation: "Coesão é a conexão sintático-semântica na superfície do texto (pronomes, conjunções, advérbios); coerência é a unidade de sentido global.",
            dica: "Coesão = costura/ligação das partes. Coerência = sentido lógico do todo."
          },
          {
            banca: "VUNESP",
            text: "Assinale a alternativa em que o conectivo 'embora' pode ser substituído sem alteração de sentido por:",
            options: [
              "Portanto.",
              "Conquanto.",
              "Porquanto.",
              "Visto que."
            ],
            correct: 1,
            explanation: "'Embora' e 'conquanto' são conjunções subordinativas concessivas.",
            dica: "Concessivas: embora, conquanto, ainda que, mesmo que, apesar de."
          },
          {
            banca: "FCC",
            text: "Sobre a função referencial (ou denotativa) da linguagem, é correto afirmar que ela:",
            options: [
              "Centraliza-se na emoção e na subjetividade do emissor.",
              "Busca convencer ou dar ordens ao receptor.",
              "Prioriza a informação objetiva, clara e precisa sobre o referente.",
              "Explora o próprio código linguístico como tema."
            ],
            correct: 2,
            explanation: "A função referencial volta-se ao contexto/assunto, com foco na objetividade informativa.",
            dica: "Referente = informação objetiva; Emotiva = eu/sentimentos; Conativa = você/ordem."
          }
        ]
      }
    ]
  },
  {
    id: "matematica",
    name: "Matemática",
    shortDesc: "Porcentagem, regra de...",
    icon: "sigma",
    stages: [
      {
        id: 1,
        title: "Porcentagem, Razão e Regra de Três",
        subtitle: "Aumentos e descontos sucessivos, proporções diretas e inversas.",
        difficulty: "Médio",
        lesson: {
          conceito: "A matemática aplicada a concursos avalia raciocínio proporcional, leitura de enunciados e conversão rápida entre frações, decimais e porcentagens.",
          desenvolvimento: [
            "Aumentos e Descontos Sucessivos: Um aumento de 20% seguido de desconto de 20% não retorna ao valor original (1,20 x 0,80 = 0,96, ou seja, redução líquida de 4%).",
            "Regra de Três Simples e Composta: Identifique grandezas diretamente proporcionais (aumentam ou diminuem juntas) e inversamente proporcionais (quando uma aumenta, a outra diminui na mesma razão).",
            "Fator Multiplicador: Facilitar cálculos usando (1 + i) para acréscimos e (1 - i) para descontos."
          ],
          dica: "Em regra de três composta, compare sempre cada grandeza separadamente com a grandeza onde está o X."
        },
        questions: [
          {
            banca: "FGV",
            text: "Um produto custa R$ 200,00. Recebe um aumento de 10% e, em seguida, um desconto de 10% sobre o novo preço. O valor final do produto é:",
            options: [
              "R$ 200,00",
              "R$ 198,00",
              "R$ 202,00",
              "R$ 180,00"
            ],
            correct: 1,
            explanation: "200 x 1,10 = 220; depois 220 x 0,90 = 198,00.",
            dica: "Percentuais sucessivos incidem sobre bases diferentes; use o fator multiplicador."
          },
          {
            banca: "VUNESP",
            text: "Se 6 impressoras produzem 1.800 cópias em 4 horas, quantas cópias 9 impressoras iguais produzirão no mesmo tempo de 4 horas?",
            options: [
              "2.400 cópias",
              "2.700 cópias",
              "3.000 cópias",
              "3.600 cópias"
            ],
            correct: 1,
            explanation: "Com tempo constante, cópias e impressoras são diretamente proporcionais: (1800 / 6) = 300 por impressora; 300 x 9 = 2.700.",
            dica: "Mais impressoras no mesmo tempo geram mais cópias proporcionalmente."
          },
          {
            banca: "CEBRASPE",
            text: "Uma redução de 25% em uma quantidade corresponde a multiplicá-la por:",
            options: [
              "0,25",
              "0,75",
              "1,25",
              "1,75"
            ],
            correct: 1,
            explanation: "100% - 25% = 75% = 0,75.",
            dica: "Desconto de d% equivale ao fator (1 - d/100)."
          },
          {
            banca: "FCC",
            text: "Se 8 técnicos realizam um serviço em 15 dias, mantendo o mesmo ritmo, 12 técnicos realizarão o mesmo serviço em:",
            options: [
              "10 dias",
              "12 dias",
              "18 dias",
              "22,5 dias"
            ],
            correct: 0,
            explanation: "Mais técnicos reduzem o tempo (grandezas inversamente proporcionais): 8 x 15 = 120; 120 / 12 = 10 dias.",
            dica: "Inversamente proporcionais: o produto permanece constante."
          }
        ]
      }
    ]
  },
  {
    id: "raciocinio-logico",
    name: "Raciocínio Lógico",
    shortDesc: "Proposições, conectivos,...",
    icon: "calc",
    stages: [
      {
        id: 1,
        title: "Proposições, Conectivos e Equivalências",
        subtitle: "Tabela-verdade, condicional (se... então), negação e leis de De Morgan.",
        difficulty: "Médio / Difícil",
        lesson: {
          conceito: "A lógica proposicional trabalha com sentenças declarativas que assumem um único valor lógico: verdadeiro (V) ou falso (F).",
          desenvolvimento: [
            "Conjunção (e / ^): Só é verdadeira quando ambas as proposições são verdadeiras.",
            "Disjunção Inclusiva (ou / v): Só é falsa quando ambas as proposições são falsas.",
            "Condicional (se p, então q): Só é falsa no caso 'Vera Fischer' (p verdadeira e q falsa).",
            "Equivalência da Condicional: 'Se p, então q' equivale a 'Se não q, então não p' (contrapositiva) e também a 'Não p ou q' (NE / regra do Neymar)."
          ],
          dica: "Negação de 'Se p, então q' (MANÉ): Mantém a primeira e NEGA a segunda ('p e não q')."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "A proposição condicional 'Se chove, então a rua fica molhada' é logicamente equivalente a:",
            options: [
              "Se a rua não fica molhada, então não chove.",
              "Se não chove, então a rua não fica molhada.",
              "Se a rua fica molhada, então chove.",
              "Chove e a rua não fica molhada."
            ],
            correct: 0,
            explanation: "A contrapositiva ('Se ~q, então ~p') é sempre logicamente equivalente à condicional original.",
            dica: "Contrapositiva: inverte a ordem e nega ambas as partes."
          },
          {
            banca: "FGV",
            text: "Qual é a negação lógica da proposição composta 'Estudo para o concurso e passo na prova'?",
            options: [
              "Não estudo para o concurso e não passo na prova.",
              "Não estudo para o concurso ou não passo na prova.",
              "Se não estudo para o concurso, não passo na prova.",
              "Estudo para o concurso ou passo na prova."
            ],
            correct: 1,
            explanation: "Pela 1ª Lei de De Morgan, nega-se cada parte e troca-se 'e' por 'ou'.",
            dica: "Negação do 'E' vira 'OU' (e nega as proposições)."
          },
          {
            banca: "VUNESP",
            text: "Na tabela-verdade da condicional 'p -> q', em qual situação o resultado é FALSO?",
            options: [
              "p é V e q é V.",
              "p é F e q é V.",
              "p é V e q é F.",
              "p é F e q é F."
            ],
            correct: 2,
            explanation: "A condicional só falha quando a premissa é verdadeira (V) e a conclusão é falsa (F).",
            dica: "V -> F = F (a famosa 'Vera Fischer')."
          },
          {
            banca: "FCC",
            text: "A negação da proposição 'Todos os servidores chegaram no horário' é:",
            options: [
              "Nenhum servidor chegou no horário.",
              "Pelo menos um servidor não chegou no horário.",
              "Todos os servidores não chegaram no horário.",
              "A maioria dos servidores chegou atrasada."
            ],
            correct: 1,
            explanation: "Negar 'Todo A é B' equivale a dizer 'Pelo menos um A não é B' (ou 'Algum A não é B').",
            dica: "Para negar 'Todo', use 'Algum / Pelo menos um ... não'."
          }
        ]
      }
    ]
  },
  {
    id: "direito-constitucional",
    name: "Direito Constitucional",
    shortDesc: "Constituição Federal,...",
    icon: "scale",
    stages: [
      {
        id: 1,
        title: "Direitos e Garantias Fundamentais (Art. 5º)",
        subtitle: "Igualdade, liberdade de expressão, inviolabilidade de domicílio e remédios constitucionais.",
        difficulty: "Médio",
        lesson: {
          conceito: "O artigo 5º da Constituição Federal de 1988 consagra os direitos e garantias individuais e coletivos, aplicáveis a brasileiros e estrangeiros residentes no País.",
          desenvolvimento: [
            "Inviolabilidade do Domicílio: A casa é asilo inviolável do indivíduo; ninguém nela pode penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.",
            "Liberdade de Manifestação e Anonimato: É livre a manifestação do pensamento, sendo vedado o anonimato.",
            "Remédios Constitucionais: Habeas Corpus (liberdade de locomoção), Mandado de Segurança (direito líquido e certo não amparado por HC ou HD), Habeas Data (acesso/retificação de dados pessoais) e Ação Popular (anular ato lesivo ao patrimônio público, moralidade administrativa, meio ambiente etc.)."
          ],
          dica: "Guarde as exceções à entrada na casa sem consentimento: flagrante, desastre, socorro (dia ou noite) e ordem judicial (apenas durante o dia)."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Nos termos do art. 5º da Constituição Federal, a entrada na casa de alguém sem o consentimento do morador, por determinação judicial, somente pode ocorrer:",
            options: [
              "A qualquer hora do dia ou da noite.",
              "Durante o dia.",
              "Apenas no período noturno.",
              "Mediante autorização do prefeito."
            ],
            correct: 1,
            explanation: "Por determinação judicial, o ingresso sem consentimento só é permitido durante o dia (art. 5º, XI, CF/88).",
            dica: "Ordem judicial = só de DIA."
          },
          {
            banca: "FGV",
            text: "Qual remédio constitucional é cabível para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade for autoridade pública?",
            options: [
              "Habeas Corpus",
              "Habeas Data",
              "Mandado de Segurança",
              "Ação Popular"
            ],
            correct: 2,
            explanation: "O Mandado de Segurança tutela direito líquido e certo residual quando não cabem HC ou HD.",
            dica: "Direito líquido e certo residual = Mandado de Segurança."
          },
          {
            banca: "VUNESP",
            text: "De acordo com a Constituição Federal de 1988, em relação à manifestação do pensamento:",
            options: [
              "É livre, sendo vedado o anonimato.",
              "Depende de licença prévia da autoridade policial.",
              "É permitida de forma anônima em redes sociais.",
              "Pode ser suspensa por decreto municipal."
            ],
            correct: 0,
            explanation: "O art. 5º, IV, estabelece que é livre a manifestação do pensamento, sendo vedado o anonimato.",
            dica: "Manifestação livre, anonimato proibido."
          },
          {
            banca: "FCC",
            text: "Para assegurar o conhecimento de informações relativas à pessoa do impetrante constantes de registros ou bancos de dados de entidades governamentais ou de caráter público, utiliza-se:",
            options: [
              "Habeas Data",
              "Habeas Corpus",
              "Mandado de Injunção",
              "Ação Civil Pública"
            ],
            correct: 0,
            explanation: "O Habeas Data protege o direito de conhecer ou retificar dados pessoais em bancos públicos ou de caráter público.",
            dica: "Dados pessoais = Habeas Data; Locomoção = Habeas Corpus."
          }
        ]
      }
    ]
  },
  {
    id: "direito-administrativo",
    name: "Direito Administrativo",
    shortDesc: "Poderes, Atos,...",
    icon: "shield",
    stages: [
      {
        id: 1,
        title: "Princípios da Administração e Atos Administrativos",
        subtitle: "LIMPE, autotutela, atributos do ato administrativo e vícios de competência/forma.",
        difficulty: "Médio",
        lesson: {
          conceito: "A Administração Pública direta e indireta rege-se pelos princípios expressos no art. 37 da Constituição (LIMPE) e por princípios implícitos como supremacia do interesse público e autotutela.",
          desenvolvimento: [
            "Princípios Expressos (LIMPE): Legalidade (a Administração só pode fazer o que a lei permite), Impessoalidade, Moralidade, Publicidade e Eficiência.",
            "Autotutela: A Administração pode anular seus próprios atos quando eivados de ilegalidade e revogá-los por motivo de conveniência ou oportunidade.",
            "Elementos/Requisitos do Ato Administrativo: Competência, Finalidade, Forma, Motivo e Objeto. Competência e Forma são, em regra, vinculados."
          ],
          dica: "Anulação = ilegalidade (efeitos retroativos / ex tunc). Revogação = conveniência e oportunidade (efeitos não retroativos / ex nunc)."
        },
        questions: [
          {
            banca: "FCC",
            text: "A possibilidade de a Administração Pública rever seus próprios atos, anulando os ilegais e revogando os inconvenientes ou inoportunos, decorre do princípio da:",
            options: [
              "Autotutela",
              "Insignificância",
              "Reserva do possível",
              "Fungibilidade"
            ],
            correct: 0,
            explanation: "A autotutela permite o controle interno dos próprios atos administrativos sem depender do Judiciário.",
            dica: "Anular por ilegalidade / Revogar por mérito = Autotutela."
          },
          {
            banca: "CEBRASPE",
            text: "Enquanto o particular pode fazer tudo o que a lei não proíbe, o agente público, no exercício de suas funções, somente pode atuar nos limites autorizados pela lei, em razão do princípio da:",
            options: [
              "Impessoalidade",
              "Legalidade administrativa",
              "Publicidade",
              "Razoabilidade"
            ],
            correct: 1,
            explanation: "Na Administração Pública, a legalidade é estrita: subordinação à lei.",
            dica: "Particular: o que a lei não proíbe. Administração: o que a lei permite."
          },
          {
            banca: "VUNESP",
            text: "O ato administrativo que apresenta vício de ilegalidade deve ser:",
            options: [
              "Revogado pela autoridade judiciária.",
              "Anulado, pois atos ilegais não geram direito adquirido contra a lei.",
              "Convertido em lei municipal.",
              "Mantido se trouxer vantagem financeira ao agente."
            ],
            correct: 1,
            explanation: "Atos ilegais são anulado(s); a revogação recai sobre atos válidos, mas inoportunos ou inconvenientes.",
            dica: "Ilegal = Anula. Inoportuno/Inconveniente = Revoga."
          },
          {
            banca: "FGV",
            text: "A exigência de que a atuação administrativa vise ao interesse público, sem favorecimentos ou perseguições pessoais, relaciona-se diretamente ao princípio da:",
            options: [
              "Impessoalidade",
              "Publicidade",
              "Continuidade",
              "Especialidade"
            ],
            correct: 0,
            explanation: "A impessoalidade veda promoções pessoais e direcionamentos indevidos, exigindo objetividade no atendimento ao interesse coletivo.",
            dica: "Impessoalidade = sem favoritismo nem promoção pessoal."
          }
        ]
      }
    ]
  },
  {
    id: "informatica",
    name: "Informática",
    shortDesc: "Hardware, Redes,...",
    icon: "desktop",
    stages: [
      {
        id: 1,
        title: "Memória RAM vs. Armazenamento",
        subtitle: "Volatilidade, hierarquia de memórias (Registradores, Cache, RAM, SSD).",
        difficulty: "Médio / Difícil",
        lesson: {
          conceito: "A arquitetura de computadores organiza as memórias em uma pirâmide hierárquica equilibrando três fatores inversamente proporcionais: velocidade de acesso, capacidade de armazenamento e custo por byte.",
          desenvolvimento: [
            "Registradores: Localizados dentro do núcleo da UCP (CPU). É a memória mais rápida e cara do computador, porém de capacidade minúscula (alguns bytes). Armazena instruções e dados em execução imediata.",
            "Memória Cache (L1, L2, L3): Memória estática (SRAM) ultrarrápida posicionada entre o processador e a RAM. Reduz o gargalo de processamento guardando dados acessados com frequência. L1 é interna ao núcleo e mais rápida; L3 é compartilhada entre núcleos.",
            "Memória Principal (RAM - Random Access Memory): Memória dinâmica (DRAM), volátil (perde todos os dados quando a energia é interrompida) e de acesso aleatório. Todo programa em execução precisa ser carregado do disco para a RAM.",
            "Memória Secundária (SSD, HD, NVMe): Não volátil (mantém os dados mesmo sem energia elétrica), alta capacidade e menor custo por gigabyte. Usada para armazenamento permanente de arquivos e do sistema operacional."
          ],
          dica: "Memorize a regra de ouro das bancas: quanto mais perto do processador (Registradores > Cache > RAM > SSD/HD), MAIOR a velocidade, MAIOR o custo por byte e MENOR a capacidade de armazenamento. Além disso, RAM, Cache e Registradores são VOLÁTEIS; ROM, HD, SSD e Pen Drive são NÃO VOLÁTEIS."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Acerca da hierarquia e das características das memórias computacionais, assinale a alternativa correta:",
            options: [
              "A memória Cache possui capacidade superior à memória RAM, porém velocidade de acesso inferior.",
              "Os registradores situam-se no topo da hierarquia de velocidade, integrados à própria CPU, sendo memórias voláteis.",
              "A memória RAM é classificada como não volátil, mantendo o sistema operacional intacto após o desligamento.",
              "O SSD NVMe substitui integralmente a necessidade de memória Cache nos processadores modernos."
            ],
            correct: 1,
            explanation: "Os registradores ficam dentro da CPU e representam o nível mais rápido (e de menor capacidade) da hierarquia de memória, sendo voláteis.",
            dica: "Na pirâmide de memórias: Registradores > Cache > RAM > SSD. Volatilidade significa depender de energia elétrica para reter dados."
          },
          {
            banca: "FGV",
            text: "Um analista precisa explicar por que um computador com pouca memória RAM apresenta lentidão extrema ao abrir várias abas do navegador simultaneamente. O fenômeno técnico envolvido é:",
            options: [
              "A ativação da memória virtual (paginação/swap) no disco secundário, que é muito mais lento que a RAM.",
              "O esgotamento definitivo da memória ROM da placa-mãe.",
              "A conversão automática dos registradores da CPU em memória flash.",
              "O bloqueio do barramento SATA pela BIOS."
            ],
            correct: 0,
            explanation: "Quando a RAM lota, o sistema operacional transfere páginas inativas para o SSD/HD (memória virtual/swap), reduzindo drasticamente o desempenho.",
            dica: "Memória Virtual (Swap) usa espaço do HD/SSD como extensão emergencial da RAM, mas com perda considerável de velocidade."
          },
          {
            banca: "FCC",
            text: "Sobre os níveis de memória Cache (L1, L2 e L3) presentes nos processadores atuais, é correto afirmar que:",
            options: [
              "A Cache L3 é a mais rápida de todas e fica dentro da Unidade Lógica e Aritmética.",
              "A Cache utiliza tecnologia DRAM, idêntica à utilizada nos pentes de memória RAM DDR4.",
              "A Cache L1 é a mais rápida e próxima do núcleo de execução, possuindo menor capacidade que a L2 e a L3.",
              "A memória Cache preserva seus dados após o desligamento completo do equipamento."
            ],
            correct: 2,
            explanation: "A Cache L1 é a mais veloz e menor, seguida pela L2 e pela L3 (maior capacidade e compartilhada entre os núcleos). Todas usam SRAM e são voláteis.",
            dica: "Cache usa SRAM (Estática — mais rápida, não precisa de refresh). RAM principal usa DRAM (Dinâmica — precisa de refresh elétrico constante)."
          },
          {
            banca: "VUNESP",
            text: "Qual componente é responsável por armazenar o firmware básico de inicialização do computador (BIOS/UEFI), mantendo suas informações gravadas mesmo na ausência de energia elétrica?",
            options: [
              "Memória Cache L1",
              "Memória RAM DDR5",
              "Memória ROM (ou Flash ROM)",
              "Registrador de Instrução"
            ],
            correct: 2,
            explanation: "A memória ROM (Read-Only Memory), hoje implementada em chips Flash reprogramáveis, armazena o firmware de boot de forma não volátil.",
            dica: "ROM = não volátil, guarda BIOS/UEFI. Cuidado: a bateria da placa-mãe (CMOS) alimenta apenas as configurações de data/hora e preferências do Setup, não a ROM em si."
          }
        ]
      },
      {
        id: 2,
        title: "SSD, Armazenamento e Dispositivos de E/S",
        subtitle: "Memória flash, interfaces NVMe/SATA, periféricos de entrada, saída e híbridos.",
        difficulty: "Médio",
        lesson: {
          conceito: "Os dispositivos de armazenamento e periféricos de Entrada e Saída (E/S ou I/O) permitem a persistência dos dados e a comunicação entre o usuário e a Unidade Central de Processamento.",
          desenvolvimento: [
            "HD (Hard Disk) vs. SSD (Solid State Drive): O HD utiliza discos magnéticos giratórios e cabeça mecânica de leitura, sendo mais suscetível a impactos físicos e mais lento. O SSD usa circuitos integrados de memória Flash NAND, sem partes móveis, garantindo silêncio, resistência e altíssima velocidade.",
            "Interfaces SATA vs. NVMe (PCIe): Um SSD SATA está limitado ao barramento SATA III (até ~600 MB/s). Já um SSD M.2 NVMe comunica-se diretamente pelo barramento PCI Express, atingindo velocidades superiores a 3.500 MB/s ou 7.000 MB/s.",
            "Periféricos de Entrada: Enviam dados do usuário para o computador (Teclado, Mouse, Scanner, Microfone, Webcam, Leitor de código de barras).",
            "Periféricos de Saída: Recebem dados processados do computador e exibem ao usuário (Monitor comum, Impressora simples, Caixa de som, Projetor).",
            "Periféricos Híbridos (Entrada e Saída): Realizam ambas as funções (Tela Touchscreen, Impressora Multifuncional, Pen Drive, HD Externo, Headset, Placa de Rede)."
          ],
          dica: "Pegadinha clássica de concurso: Monitor comum é apenas SAÍDA; Monitor Touchscreen é ENTRADA E SAÍDA (híbrido). Impressora comum é SAÍDA; Impressora Multifuncional (com scanner) é ENTRADA E SAÍDA."
        },
        questions: [
          {
            banca: "FGV",
            text: "Em relação às tecnologias de armazenamento secundário, a principal vantagem do protocolo NVMe sobre a interface SATA III em unidades SSD reside no fato de que o NVMe:",
            options: [
              "Utiliza discos ópticos de alta densidade em vez de memória Flash.",
              "Comunica-se diretamente com o processador através do barramento PCI Express, reduzindo latência e ampliando a taxa de transferência.",
              "Transforma o SSD em memória volátil de acesso sequencial.",
              "Elimina a necessidade de sistema de arquivos como NTFS ou ext4."
            ],
            correct: 1,
            explanation: "O protocolo NVMe (Non-Volatile Memory Express) opera sobre o barramento PCIe, superando o gargalo histórico da interface SATA.",
            dica: "M.2 é o formato físico (encaixe). Um SSD M.2 pode ser SATA ou NVMe; o NVMe é muito mais rápido porque usa pistas PCIe."
          },
          {
            banca: "VUNESP",
            text: "Assinale a alternativa que contém exclusivamente periféricos híbridos (que operam simultaneamente como entrada e saída de dados):",
            options: [
              "Teclado, Scanner e Projetor Multimídia.",
              "Monitor Touchscreen, Impressora Multifuncional e Pen Drive.",
              "Mouse óptico, Caixa de som e Microfone.",
              "Impressora a laser simples, Webcam e Leitor biométrico."
            ],
            correct: 1,
            explanation: "Tela sensível ao toque (exibe imagem e capta toque), multifuncional (imprime e digitaliza) e pen drive (grava e lê dados) são dispositivos de E/S.",
            dica: "Dispositivos de armazenamento (Pen Drive, HD externo, Cartão SD) são classificados pelas bancas como periféricos de Entrada e Saída."
          },
          {
            banca: "CEBRASPE",
            text: "Diferentemente dos discos rígidos tradicionais (HDD), as unidades de estado sólido (SSD) não possuem partes mecânicas móveis, o que lhes confere maior resistência a choques físicos e menor tempo de acesso.",
            options: [
              "Certo — a afirmação descreve corretamente a arquitetura baseada em memória Flash NAND dos SSDs.",
              "Errado — os SSDs utilizam agulhas magnéticas de leitura em alta rotação.",
              "Errado — os SSDs possuem maior tempo de latência que os HDs mecânicos.",
              "Errado — os SSDs perdem os dados armazenados quando desligados."
            ],
            correct: 0,
            explanation: "Perfeito. Por usarem chips de memória Flash NAND sem pratos giratórios nem braço mecânico, os SSDs têm acesso quase instantâneo e maior resistência física.",
            dica: "No Windows, não se deve executar desfragmentação tradicional em SSDs (usa-se o comando TRIM), pois não há cabeça mecânica buscando trilhas físicas."
          },
          {
            banca: "FCC",
            text: "Um leitor de código de barras utilizado no caixa de um supermercado e um plotter de impressão de plantas arquitetônicas são classificados, respectivamente, como periféricos de:",
            options: [
              "Saída e Entrada.",
              "Entrada e Saída.",
              "Entrada e Híbrido.",
              "Híbrido e Saída."
            ],
            correct: 1,
            explanation: "O leitor de código de barras captura dados para o sistema (Entrada), enquanto o plotter imprime gráficos em grande formato (Saída).",
            dica: "Pergunte-se: a informação está ENTRANDO no computador ou SAINDO do computador para o mundo externo?"
          }
        ]
      },
      {
        id: 3,
        title: "Atalhos e Sistemas Operacionais",
        subtitle: "Atalhos essenciais do Windows 10/11, Gerenciador de Tarefas e manipulação de arquivos.",
        difficulty: "Médio",
        lesson: {
          conceito: "O Sistema Operacional (Windows, Linux) atua como intermediário entre o hardware e os aplicativos, gerenciando processos, memória, arquivos e interface com o usuário.",
          desenvolvimento: [
            "Gerenciador de Tarefas: Pode ser aberto diretamente pelo atalho Ctrl + Shift + Esc (sem passar pela tela de bloqueio) ou via menu de opções em Ctrl + Alt + Del.",
            "Explorador de Arquivos e Área de Trabalho: Win + E abre o Explorador de Arquivos; Win + D mostra/oculta a Área de Trabalho; Win + L bloqueia a sessão do usuário imediatamente.",
            "Exclusão de Arquivos: Delete envia o arquivo para a Lixeira (se estiver no disco rígido local). Shift + Delete exclui permanentemente sem passar pela Lixeira. Arquivos apagados de Pen Drives ou unidades de rede também não vão para a Lixeira.",
            "Capturas e Multitarefa: Win + Shift + S abre a ferramenta de captura de tela; Alt + Tab alterna entre janelas abertas; Win + Tab abre a Visão de Tarefas (linhas do tempo e áreas de trabalho virtuais)."
          ],
          dica: "Cuidado com a diferença: Ctrl + Shift + Esc abre DIRETO o Gerenciador de Tarefas. Ctrl + Alt + Del abre a tela de segurança com opções (Bloquear, Trocar usuário, Sair, Gerenciador de Tarefas)."
        },
        questions: [
          {
            banca: "VUNESP",
            text: "No Microsoft Windows 10/11, qual combinação de teclas abre diretamente o Gerenciador de Tarefas sem exibir a tela intermediária de segurança?",
            options: [
              "Ctrl + Alt + Del",
              "Ctrl + Shift + Esc",
              "Win + R",
              "Alt + F4"
            ],
            correct: 1,
            explanation: "Ctrl + Shift + Esc invoca diretamente o Gerenciador de Tarefas (Task Manager).",
            dica: "Esc de 'Escapar' direto para o Gerenciador: Ctrl + Shift + Esc."
          },
          {
            banca: "CEBRASPE",
            text: "Ao selecionar um arquivo armazenado em um Pen Drive conectado à porta USB do Windows 11 e pressionar apenas a tecla Delete, o arquivo será movido para a Lixeira do sistema.",
            options: [
              "Certo — todo arquivo apagado com Delete vai para a Lixeira.",
              "Errado — arquivos excluídos de mídias removíveis (como Pen Drives) ou unidades de rede são removidos permanentemente, sem passar pela Lixeira.",
              "Errado — a tecla Delete não funciona em unidades USB.",
              "Certo — desde que o Pen Drive esteja formatado em FAT32."
            ],
            correct: 1,
            explanation: "A Lixeira do Windows gerencia apenas unidades locais fixas (HDs/SSDs internos). Em Pen Drives e pastas de rede, a exclusão é direta e permanente.",
            dica: "Não vão para a Lixeira: Shift + Delete no disco local, arquivos de Pen Drive/cartão SD, arquivos de rede e arquivos maiores que a capacidade configurada da Lixeira."
          },
          {
            banca: "FGV",
            text: "Um servidor público precisa se ausentar rapidamente de sua estação de trabalho com Windows 11 e deseja bloquear a tela imediatamente para proteger informações sigilosas. O atalho correto é:",
            options: [
              "Win + D",
              "Win + L",
              "Win + E",
              "Ctrl + W"
            ],
            correct: 1,
            explanation: "Win + L (de Lock) bloqueia instantaneamente a sessão do usuário no Windows.",
            dica: "L = Lock (Bloquear). E = Explorer (Explorador de Arquivos). D = Desktop (Área de Trabalho)."
          },
          {
            banca: "FCC",
            text: "No Explorador de Arquivos do Windows, ao arrastar um arquivo da pasta 'Documentos' (unidade C:) para a pasta 'Imagens' (também na unidade C:) mantendo pressionada a tecla CTRL, o sistema operacional irá:",
            options: [
              "Mover o arquivo, apagando-o da pasta de origem.",
              "Criar uma cópia do arquivo na pasta de destino, mantendo o original.",
              "Criar apenas um atalho (.lnk) na pasta de destino.",
              "Excluir o arquivo definitivamente."
            ],
            correct: 1,
            explanation: "Na mesma unidade lógica (C: para C:), arrastar simples MOVE o arquivo. Segurar CTRL força a CÓPIA; segurar ALT força a criação de ATALHO.",
            dica: "Arrastar na MESMA unidade: Simples = Move | + Ctrl = Copia | + Alt = Cria Atalho. Entre unidades DIFERENTES (C: para D:): Simples = Copia | + Shift = Move."
          }
        ]
      },
      {
        id: 4,
        title: "Redes, Internet, HTTP e HTTPS",
        subtitle: "Criptografia TLS/SSL, Intranet, Extranet, protocolos e endereçamento IP.",
        difficulty: "Difícil",
        lesson: {
          conceito: "As redes de computadores interconectam dispositivos por meio de protocolos padronizados (pilha TCP/IP), permitindo comunicação segura na Internet e em ambientes corporativos.",
          desenvolvimento: [
            "HTTP vs. HTTPS: O HTTP (porta padrão 80) trafega dados em texto claro, vulnerável à interceptação (sniffing). O HTTPS (porta padrão 443) combina HTTP com protocolos criptográficos TLS/SSL, garantindo confidencialidade, integridade e autenticidade do servidor via Certificado Digital.",
            "Internet, Intranet e Extranet: A Internet é a rede mundial pública. A Intranet é uma rede privada e restrita a colaboradores internos de uma organização, usando os mesmos protocolos da Internet (TCP/IP, HTTP). A Extranet é a extensão controlada da Intranet para usuários externos autorizados (fornecedores, parceiros, clientes).",
            "Protocolos Essenciais: DNS traduz nomes de domínio (ex: gov.br) em endereços IP. DHCP atribui endereços IP automaticamente aos dispositivos da rede. SMTP envia e-mails; POP3 baixa e-mails (por padrão removendo do servidor); IMAP sincroniza e-mails mantendo-os no servidor.",
            "IPv4 vs. IPv6: O IPv4 possui 32 bits (representado em 4 octetos decimais, ex: 192.168.0.1). O IPv6 possui 128 bits (representado em 8 grupos hexadecimais), criado para resolver o esgotamento de endereços IPv4."
          ],
          dica: "Macete clássico de portas e protocolos de e-mail: SMTP = Sua Mensagem Tá Partindo (envio). IMAP = Mantém no servidor (sincroniza vários dispositivos). POP3 = Puxa para o computador."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "A utilização do protocolo HTTPS em um portal governamental garante, por meio de certificados digitais e criptografia TLS, a confidencialidade e a integridade dos dados em trânsito entre o navegador e o servidor.",
            options: [
              "Certo — o HTTPS protege a comunicação em trânsito contra interceptação e adulteração.",
              "Errado — o HTTPS protege apenas o computador contra vírus baixados em anexos.",
              "Errado — o HTTPS utiliza a porta 21 por padrão e não usa criptografia.",
              "Errado — o HTTPS garante que o site nunca sofrerá ataques de negação de serviço (DDoS)."
            ],
            correct: 0,
            explanation: "O HTTPS (HTTP sobre TLS/SSL, porta 443) criptografa o canal de comunicação, assegurando confidencialidade, integridade e autenticidade do site.",
            dica: "HTTPS protege o TRÁFEGO (canal). Ele não impede que um site malicioso tenha cadeado nem imuniza o servidor contra DDoS."
          },
          {
            banca: "FGV",
            text: "Uma empresa disponibiliza um portal web interno acessível apenas dentro de suas dependências físicas para consulta de contracheques. Posteriormente, libera acesso via login e VPN para que fornecedores externos cadastrem notas fiscais nesse ambiente. Essa extensão para parceiros externos caracteriza uma:",
            options: [
              "Deep Web",
              "Extranet",
              "Rede PAN",
              "Topologia em Anel"
            ],
            correct: 1,
            explanation: "Quando uma Intranet abre acesso controlado e autenticado para agentes externos específicos (fornecedores, clientes, parceiros), configura-se uma Extranet.",
            dica: "Intranet = público interno. Extranet = extensão controlada para externos autorizados. Ambas usam a mesma tecnologia/protocolos da Internet."
          },
          {
            banca: "FCC",
            text: "Qual protocolo da arquitetura TCP/IP tem como função principal atribuir dinamicamente endereços IP, máscara de sub-rede e gateway padrão aos hosts de uma rede local?",
            options: [
              "DNS",
              "DHCP",
              "FTP",
              "SNMP"
            ],
            correct: 1,
            explanation: "O DHCP (Dynamic Host Configuration Protocol) automatiza a entrega de configurações de rede (IP, máscara, gateway, DNS) aos dispositivos.",
            dica: "DNS = traduz Nome em IP. DHCP = Distribui IP automaticamente."
          },
          {
            banca: "VUNESP",
            text: "Um usuário acessa sua caixa postal corporativa tanto pelo computador do escritório quanto pelo smartphone, desejando que as mensagens lidas, respondidas ou organizadas em pastas permaneçam sincronizadas no servidor. O protocolo indicado é:",
            options: [
              "SMTP",
              "IMAP",
              "POP3",
              "Telnet"
            ],
            correct: 1,
            explanation: "O IMAP permite gerenciar e sincronizar pastas e mensagens diretamente no servidor, ideal para acesso em múltiplos dispositivos.",
            dica: "IMAP sincroniza e mantém no servidor; POP3 baixa para o dispositivo local; SMTP envia."
          }
        ]
      },
      {
        id: 5,
        title: "Segurança da Informação e Malwares",
        subtitle: "Princípios CID, Phishing, Ransomware, Engenharia Social, Firewall e Autenticação.",
        difficulty: "Difícil",
        lesson: {
          conceito: "A Segurança da Informação visa proteger ativos informacionais contra acessos não autorizados, alterações indevidas ou indisponibilidade, apoiada nos pilares fundamentais e em controles técnicos.",
          desenvolvimento: [
            "Pilares da Segurança (CID + A): Confidencialidade (acesso apenas por pessoas autorizadas — garantida por criptografia e controle de acesso); Integridade (garantia de que o dado não foi alterado sem autorização — verificada por funções Hash e Assinatura Digital); Disponibilidade (informação acessível sempre que necessário — protegida por backups e redundância); Autenticidade (certeza da identidade do emissor).",
            "Principais Malwares: Ransomware sequestra e criptografa dados exigindo resgate; Trojan (Cavalo de Troia) disfarça-se de software legítimo para abrir portas ou executar ações maliciosas sem se autorreplicar; Worm (Verme) propaga-se automaticamente pela rede explorando vulnerabilidades, sem precisar de arquivo hospedeiro; Spyware/Keylogger monitora atividades e captura teclas digitadas.",
            "Engenharia Social e Phishing: Explora a psicologia humana (urgência, medo, curiosidade) para induzir o usuário a revelar senhas ou clicar em links falsos.",
            "Firewall vs. Antivírus: O Firewall filtra o tráfego de rede (portas, IPs, pacotes) com base em regras de segurança. O Antivírus (Antimalware) detecta, bloqueia e remove códigos maliciosos no sistema."
          ],
          dica: "Diferença fatal em prova: Vírus precisa de arquivo hospedeiro e ação humana para se espalhar; Worm se autorreplica sozinho pela rede; Trojan NÃO se autorreplica (entra disfarçado de programa útil)."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Um ataque cibernético bloqueou todos os arquivos de um tribunal por meio de criptografia forte e exibiu uma mensagem exigindo pagamento em criptomoedas para liberar a chave de descriptografia. Esse código malicioso é classificado como:",
            options: [
              "Adware",
              "Ransomware",
              "Rootkit",
              "Keylogger"
            ],
            correct: 1,
            explanation: "O Ransomware sequestra dados ou bloqueia o acesso ao sistema via criptografia e cobra resgate (ransom) pela liberação.",
            dica: "A melhor defesa preventiva contra Ransomware é manter backups periódicos desconectados da rede (regra 3-2-1)."
          },
          {
            banca: "FGV",
            text: "Qual princípio básico da Segurança da Informação assegura que uma mensagem ou documento eletrônico não foi modificado indevidamente durante sua transmissão ou armazenamento?",
            options: [
              "Disponibilidade",
              "Integridade",
              "Irretratabilidade",
              "Escalabilidade"
            ],
            correct: 1,
            explanation: "Integridade garante a exatidão e a completude da informação, assegurando que não houve alteração não autorizada.",
            dica: "Confidencialidade = Sigilo. Integridade = Não alteração. Disponibilidade = Acesso contínuo. Autenticidade = Identidade verdadeira."
          },
          {
            banca: "VUNESP",
            text: "Sobre as diferenças entre Vírus, Worm e Cavalo de Troia (Trojan), assinale a alternativa correta:",
            options: [
              "O Cavalo de Troia caracteriza-se pela alta capacidade de autorreplicação automática pela rede.",
              "O Worm depende obrigatoriamente de ser anexado a um arquivo executável hospedeiro para se propagar.",
              "O Worm propaga-se automaticamente através de redes explorando falhas de segurança, sem necessidade de arquivo hospedeiro.",
              "O Vírus atua exclusivamente como filtro de pacotes de rede."
            ],
            correct: 2,
            explanation: "O Worm é autônomo e se espalha automaticamente pelas redes explorando vulnerabilidades, consumindo largura de banda e recursos.",
            dica: "Trojan = Presente de grego (disfarçado, não se replica). Vírus = Precisa de hospedeiro. Worm = Autônomo na rede."
          },
          {
            banca: "FCC",
            text: "Um servidor recebeu um e-mail aparentemente enviado pelo setor de Recursos Humanos solicitando que clicasse em um link e confirmasse sua senha funcional sob pena de suspensão do pagamento. Essa técnica denomina-se:",
            options: [
              "Phishing (Engenharia Social)",
              "Força Bruta (Brute Force)",
              "Sniffing",
              "Spoofing de ARP"
            ],
            correct: 0,
            explanation: "Phishing utiliza páginas e mensagens fraudulentas que imitam instituições legítimas para enganar a vítima e roubar credenciais.",
            dica: "Phishing = 'Pescaria' digital usando iscas psicológicas (urgência, prêmio, ameaça)."
          }
        ]
      }
    ]
  }
];
