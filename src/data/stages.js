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
    shortDesc: "Interpretação, crase,...",
    icon: "doc",
    stages: [
      {
        id: 1,
        title: "Interpretação, Compreensão e Tipologia Textual",
        subtitle: "Assunto mais cobrado: inferência vs. compreensão, coesão, coerência e intencionalidade.",
        difficulty: "Médio",
        lesson: {
          conceito: "A interpretação textual em concursos exige distinguir estritamente o que o autor afirma explicitamente do que pode ser deduzido com segurança a partir das ideias do texto.",
          desenvolvimento: [
            "Compreensão vs. Inferência: Compreensão limita-se ao conteúdo explícito. Inferência (ou dedução) extrai conclusões logicamente apoiadas no texto, sem acrescentar opiniões externas.",
            "Coesão e Coerência: Coesão envolve os conectivos e referentes que ligam as partes do texto; coerência envolve a unidade lógica, semântica e pragmática do sentido global.",
            "Tipologia e Gêneros: Tipologia diz respeito à estrutura predominante (narração, descrição, dissertação, exposição, injunção); gêneros são as realizações sociais concretas (ofício, notícia, editorial, parecer)."
          ],
          dica: "Desconfie de alternativas com palavras absolutas ('sempre', 'nunca', 'exclusivamente') em questões de inferência, salvo quando o texto autorizar expressamente."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Em questões de interpretação de texto, quando a banca solicita o que se pode 'inferir' a partir do texto, o candidato deve buscar:",
            options: [
              "Apenas uma frase copiada literalmente do primeiro parágrafo.",
              "Uma conclusão deduzida logicamente com base no texto, sem contrariá-lo nem extrapolar arbitrariamente.",
              "Um conhecimento externo de atualidades mesmo que oposto ao texto.",
              "Apenas a classificação gramatical dos pronomes."
            ],
            correct: 1,
            explanation: "Inferir é deduzir ou concluir a partir de indícios e relações apresentadas no texto, mantendo fidelidade ao seu sentido.",
            dica: "Compreensão = explícito no texto. Inferência = conclusão lógica amparada no texto."
          },
          {
            banca: "FGV",
            text: "A coesão textual difere da coerência porque a coesão está diretamente associada:",
            options: [
              "Ao encadeamento formal entre palavras, orações e períodos por meio de conectivos, pronomes e elipses.",
              "Ao número exato de linhas de cada parágrafo.",
              "À ausência de figuras de linguagem em textos literários.",
              "Ao uso obrigatório de linguagem informal."
            ],
            correct: 0,
            explanation: "Coesão é a ligação formal e gramatical na estrutura do texto; coerência é a harmonia lógica de sentido.",
            dica: "Coesão = costura formal. Coerência = sentido lógico."
          },
          {
            banca: "VUNESP",
            text: "Em um texto dissertativo-argumentativo, o conectivo 'todavia' introduz ideia de:",
            options: [
              "Conclusão ou consequência.",
              "Explicação ou justificativa.",
              "Ressalva, oposição ou adversidade.",
              "Adição ou acréscimo."
            ],
            correct: 2,
            explanation: "'Todavia' é conjunção coordenativa adversativa, equivalente a 'mas', 'porém', 'contudo' e 'entretanto'.",
            dica: "Adversativas: mas, porém, todavia, contudo, entretanto, no entanto."
          },
          {
            banca: "FCC",
            text: "Quando um texto busca orientar ações, estabelecer regras ou instruir o leitor sobre como proceder, predomina a sequência:",
            options: [
              "Narrativa.",
              "Injuntiva.",
              "Descritiva.",
              "Poética."
            ],
            correct: 1,
            explanation: "A sequência injuntiva (ou instrucional) orienta e prescreve comportamentos, regras ou passos a seguir.",
            dica: "Injuntiva = instrução, ordem, manual, edital, receita."
          }
        ]
      },
      {
        id: 2,
        title: "Sintaxe da Oração e Pontuação",
        subtitle: "Assunto mais cobrado: ordem direta, vírgula proibida e vírgula obrigatória.",
        difficulty: "Médio / Difícil",
        lesson: {
          conceito: "A pontuação na norma culta acompanha a estrutura sintática da oração e do período, sendo a vírgula um dos tópicos mais cobrados em provas.",
          desenvolvimento: [
            "Regra de Ouro da Vírgula: Não se separa por vírgula simples o sujeito do verbo, o verbo de seus complementos diretos/indiretos, nem o nome de seu complemento nominal ou adjunto adnominal.",
            "Uso Facultativo vs. Obrigatório: Vírgula é obrigatória para isolar aposto explicativo, vocativo, adjunto adverbial deslocado de longa extensão e orações subordinadas adjetivas explicativas.",
            "Orações Coordenadas e Subordinadas: Conjunções coordenativas assindéticas ou sindéticas (exceto 'e' em regra geral, salvo sujeitos diferentes, polissíndeto ou valor adversativo) seguem padrões próprios."
          ],
          dica: "Antes de marcar vírgula entre sujeito e verbo, pergunte: 'Quem pratica ou sofre a ação?' — não separe o sujeito do predicado com uma vírgula só."
        },
        questions: [
          {
            banca: "FGV",
            text: "Assinale a frase em que o emprego da vírgula está de acordo com a norma culta:",
            options: [
              "Os candidatos aprovados no concurso, compareceram à cerimônia.",
              "O relatório técnico, elaborado pela equipe, foi entregue no prazo.",
              "A comissão examinadora publicou, o edital complementar ontem.",
              "Todos os servidores, receberam o comunicado oficial."
            ],
            correct: 1,
            explanation: "A expressão 'elaborada pela equipe' é um adjunto adnominal/oração reduzida intercalada e pode ser isolada por vírgulas sem quebrar a ligação principal.",
            dica: "Evite vírgula isolada separando sujeito de verbo ('Os candidatos ... compareceram')."
          },
          {
            banca: "CEBRASPE",
            text: "Em 'Brasília, capital do Brasil, sedia importantes órgãos da administração pública federal.', as vírgulas isolam um aposto explicativo.",
            options: [
              "Certo — 'capital do Brasil' explica e especifica 'Brasília', sendo aposto explicativo.",
              "Errado — trata-se de um vocativo.",
              "Errado — a vírgula é proibida antes de 'capital'.",
              "Errado — trata-se de adjunto adverbial de lugar."
            ],
            correct: 0,
            explanation: "'Capital do Brasil' esclarece o termo anterior ('Brasília') e funciona como aposto explicativo.",
            dica: "Aposto explicativo costuma vir entre vírgulas, travessões ou parênteses."
          },
          {
            banca: "VUNESP",
            text: "Em qual alternativa a vírgula foi empregada corretamente para isolar um vocativo?",
            options: [
              "Senhor diretor, a planilha já foi conferida.",
              "O diretor, enviou a circular aos setores.",
              "A circular, foi enviada pelo diretor.",
              "Enviamos, o documento ao diretor."
            ],
            correct: 0,
            explanation: "'Senhor diretor' é um chamamento direto ao interlocutor (vocativo), devendo ser separado por vírgula.",
            dica: "Vocativo = chamamento de quem se fala."
          },
          {
            banca: "FCC",
            text: "Na oração 'Durante a madrugada, os sistemas passaram por manutenção preventiva.', a vírgula justifica-se por:",
            options: [
              "Separar o objeto direto do verbo transitivo direto.",
              "Isolar adjunto adverbial deslocado no início da oração.",
              "Separar o sujeito composto do predicado.",
              "Indicar omissão de verbo."
            ],
            correct: 1,
            explanation: "'Durante a madrugada' é adjunto adverbial de tempo deslocado para o início do período.",
            dica: "Adjunto adverbial deslocado no início da frase costuma levar vírgula."
          }
        ]
      },
      {
        id: 3,
        title: "Crase, Concordância e Regência",
        subtitle: "Assunto mais cobrado: fusão 'a + a', concordância verbal/nominal e regência de verbos.",
        difficulty: "Difícil",
        lesson: {
          conceito: "Crase é a fusão da preposição 'a' com o artigo definido 'a' (ou pronome demonstrativo 'a/aquela'). Concordância e regência exigem atenção às relações sintáticas.",
          desenvolvimento: [
            "Casos Proibidos de Crase: Não ocorre crase antes de palavras masculinas, antes de verbos no infinitivo, antes de artigo indefinido ('uma'), nem antes de pronomes pessoais retos/de tratamento (salvo exceções consagradas como 'à senhora', 'àquela').",
            "Casos Especiais de Crase: Ocorre crase em locuções adverbiais, prepositivas e conjuntivas femininas ('à tarde', 'às vezes', 'à medida que', 'à beira de').",
            "Regência e Concordância: 'Assistir' no sentido de ver/presenciar exige preposição 'a' ('assistir ao filme'); no sentido de ajudar/prestar assistência é transitivo direto ('assistir o paciente'). Verbos impessoais como 'haver' (existir) e 'fazer' (tempo) ficam no singular."
          ],
          dica: "Teste rápido para crase antes de palavra feminina: troque a palavra feminina por uma masculina equivalente. Se virar 'AO', há crase ('À')."
        },
        questions: [
          {
            banca: "VUNESP",
            text: "Assinale a alternativa em que o acento grave indicativo de crase está empregado corretamente:",
            options: [
              "O servidor dirigiu-se à sala de reuniões.",
              "O processo foi entregue à ele.",
              "Eles começaram à trabalhar cedo.",
              "A reunião ocorrerá à partir das 14h."
            ],
            correct: 0,
            explanation: "'Dirigir-se' pede preposição 'a' e 'a sala de reuniões' admite artigo 'a': a + a = à. Não há crase antes de 'ele', de verbo ('trabalhar') nem em 'a partir de'.",
            dica: "Nunca há crase na expressão 'a partir de' nem antes de verbo no infinitivo."
          },
          {
            banca: "FCC",
            text: "Sobre a concordância verbal na norma culta, assinale a frase correta:",
            options: [
              "Houveram muitos candidatos na última seleção.",
              "Fazem dois anos que o edital foi publicado.",
              "Devem existir falhas graves nesse procedimento.",
              "Faltam apenas três dias para a prova."
            ],
            correct: 3,
            explanation: "'Faltam' concorda com o sujeito plural 'três dias'. 'Haver' (existir) e 'fazer' (tempo decorrido) são impessoais e ficam no singular ('Houve', 'Faz').",
            dica: "Verbos 'haver' (sentido de existir) e 'fazer' (tempo) não vão para o plural sozinhos."
          },
          {
            banca: "CEBRASPE",
            text: "No trecho 'O analista assistiu ao treinamento técnico ontem.', o verbo 'assistir' foi empregado no sentido de presenciar/acompanhar, exigindo preposição 'a'.",
            options: [
              "Certo — 'assistir' com sentido de presenciar/participar rege preposição 'a'.",
              "Errado — 'assistir' nesse sentido é sempre transitivo direto.",
              "Errado — o verbo deveria ir para o plural.",
              "Errado — 'ontem' exige crase."
            ],
            correct: 0,
            explanation: "Correto: 'assistir a' no sentido de ver, presenciar ou acompanhar exige a preposição 'a'.",
            dica: "Assistir (ver/acompanhar) pede 'a'; Assistir (ajudar/socorrer) é transitivo direto."
          },
          {
            banca: "FGV",
            text: "Em qual alternativa ocorre crase obrigatória?",
            options: [
              "Entregamos o parecer à diretoria geral.",
              "O documento foi enviado à todos os setores.",
              "Ele viajou à cavalo pelo interior.",
              "A equipe retornou à pé."
            ],
            correct: 0,
            explanation: "'Entregar algo a alguém' + 'a diretoria geral' = 'à diretoria geral'. Antes de 'todos' (pronome indefinido plural) e em 'a cavalo' / 'a pé' não há crase.",
            dica: "Locuções como 'a pé', 'a cavalo' e 'a distância' (sem especificação) não levam crase."
          }
        ]
      }
    ]
  },
  {
    id: "matematica",
    name: "Matemática",
    shortDesc: "Porcentagem, razão,...",
    icon: "sigma",
    stages: [
      {
        id: 1,
        title: "Porcentagem, Aumentos e Descontos",
        subtitle: "Assunto mais cobrado: fator multiplicador, variações percentuais e lucro.",
        difficulty: "Médio",
        lesson: {
          conceito: "Porcentagem representa uma razão de denominador 100. Em provas, o domínio do fator multiplicador acelera cálculos de acréscimos, descontos e variações sucessivas.",
          desenvolvimento: [
            "Fator Multiplicador: Um aumento de i% equivale a multiplicar o valor por (1 + i/100). Um desconto de i% equivale a multiplicar por (1 - i/100).",
            "Variações Sucessivas: Aplica-se um fator após o outro sobre o valor atualizado — nunca se somam diretamente percentuais de bases diferentes.",
            "Variação Percentual: Para saber o percentual de mudança de um valor inicial Vi para um valor final Vf, calcula-se ((Vf - Vi) / Vi) x 100%."
          ],
          dica: "Aumento de 20% seguido de desconto de 20% resulta em 1,20 x 0,80 = 0,96 (prejuízo de 4%, nunca zero)."
        },
        questions: [
          {
            banca: "FGV",
            text: "Um item custa R$ 400,00. Sofre um aumento de 25% e, em seguida, um desconto de 20% sobre o novo preço. Qual é o valor final?",
            options: [
              "R$ 400,00",
              "R$ 410,00",
              "R$ 420,00",
              "R$ 380,00"
            ],
            correct: 0,
            explanation: "400 x 1,25 = 500; depois 500 x 0,80 = 400,00.",
            dica: "Multiplique os fatores: 1,25 x 0,80 = 1,00 (retorna ao valor inicial neste caso específico)."
          },
          {
            banca: "CEBRASPE",
            text: "Um valor que passa de R$ 80,00 para R$ 100,00 teve aumento percentual de 25%.",
            options: [
              "Certo — (100 - 80) / 80 = 20 / 80 = 0,25 = 25%.",
              "Errado — o aumento foi de 20%.",
              "Errado — o aumento foi de 80%.",
              "Errado — não houve variação percentual."
            ],
            correct: 0,
            explanation: "A variação percentual é sempre calculada sobre o valor inicial (80): 20 / 80 = 25%.",
            dica: "Sempre divida a diferença pelo valor INICIAL."
          },
          {
            banca: "VUNESP",
            text: "Em uma compra de R$ 250,00 com 12% de desconto à vista, o valor pago será:",
            options: [
              "R$ 220,00",
              "R$ 230,00",
              "R$ 218,00",
              "R$ 240,00"
            ],
            correct: 0,
            explanation: "12% de 250 = 30. 250 - 30 = R$ 220,00 (ou 250 x 0,88 = 220).",
            dica: "10% de 250 é 25 e 2% é 5; total de desconto = 30."
          },
          {
            banca: "FCC",
            text: "Se o preço de um serviço aumenta 50%, para voltar ao preço anterior o desconto percentual sobre o novo valor deverá ser de:",
            options: [
              "50%",
              "33,33...",
              "25%",
              "40%"
            ],
            correct: 1,
            explanation: "De 100 vai para 150. Para voltar de 150 para 100, cai 50 sobre 150: 50 / 150 = 1/3 ≈ 33,33%.",
            dica: "O desconto percentual para voltar é maior que o percentual do aumento inicial."
          }
        ]
      },
      {
        id: 2,
        title: "Razão, Proporção e Regra de Três",
        subtitle: "Assunto mais cobrado: grandezas diretas e inversas e divisão proporcional.",
        difficulty: "Médio",
        lesson: {
          conceito: "Razão é a comparação entre duas grandezas por divisão; proporção é a igualdade entre duas razões. A regra de três resolve problemas envolvendo grandezas proporcionais.",
          desenvolvimento: [
            "Grandezas Diretamente Proporcionais: Quando uma grandeza aumenta, a outra aumenta na mesma proporção (ou ambas diminuem na mesma proporção).",
            "Grandezas Inversamente Proporcionais: Quando uma grandeza aumenta, a outra diminui na proporção inversa (o produto entre elas se mantém constante).",
            "Regra de Três Composta: Isole a coluna da variável desconhecida e compare cada outra grandeza com ela."
          ],
          dica: "Mais trabalhadores fazendo a mesma tarefa em menos dias = grandezas inversamente proporcionais."
        },
        questions: [
          {
            banca: "VUNESP",
            text: "Se 5 máquinas produzem 1.500 peças em 6 horas, quantas peças 8 máquinas iguais produzirão em 6 horas?",
            options: [
              "2.000 peças",
              "2.400 peças",
              "2.500 peças",
              "3.000 peças"
            ],
            correct: 1,
            explanation: "Cada máquina produz 1.500 / 5 = 300 peças em 6 horas. 8 máquinas produzem 8 x 300 = 2.400 peças.",
            dica: "Tempo fixo: mais máquinas = mais peças (diretamente proporcionais)."
          },
          {
            banca: "FCC",
            text: "Uma equipe de 6 analistas conclui um lote de processos em 10 dias. Mantendo a mesma produtividade, 15 analistas concluirão o mesmo lote em:",
            options: [
              "4 dias",
              "5 dias",
              "6 dias",
              "25 dias"
            ],
            correct: 0,
            explanation: "Trabalho total = 6 x 10 = 60 analistas-dia. Com 15 analistas: 60 / 15 = 4 dias.",
            dica: "Aumentou o número de analistas de 6 para 15 (2,5x); o tempo cai por 2,5 (10 / 2,5 = 4)."
          },
          {
            banca: "CEBRASPE",
            text: "Em um mapa na escala 1 : 500.000, cada 1 cm no mapa corresponde a 5 km na distância real.",
            options: [
              "Certo — 500.000 cm = 5.000 m = 5 km.",
              "Errado — corresponde a 50 km.",
              "Errado — corresponde a 500 m.",
              "Errado — corresponde a 0,5 km."
            ],
            correct: 0,
            explanation: "500.000 cm / 100 = 5.000 metros = 5 quilômetros.",
            dica: "Corte dois zeros para passar de cm para m, e mais três zeros para passar de m para km."
          },
          {
            banca: "FGV",
            text: "Dois sócios dividem um lucro de R$ 18.000,00 em partes diretamente proporcionais a 2 e 4. Quanto recebe o sócio de maior parte?",
            options: [
              "R$ 6.000,00",
              "R$ 9.000,00",
              "R$ 12.000,00",
              "R$ 14.000,00"
            ],
            correct: 2,
            explanation: "Soma das partes: 2 + 4 = 6. Cada parte vale 18.000 / 6 = 3.000. Maior parte: 4 x 3.000 = R$ 12.000,00.",
            dica: "Some os índices da proporção antes de dividir o total."
          }
        ]
      },
      {
        id: 3,
        title: "Probabilidade, Análise Combinatória e Estatística",
        subtitle: "Assunto mais cobrado: princípio multiplicativo, arranjo/combinação e média/mediana.",
        difficulty: "Difícil",
        lesson: {
          conceito: "Contagem, probabilidade e estatística descritiva exigem interpretação cuidadosa do enunciado para escolher a fórmula ou definição correta.",
          desenvolvimento: [
            "Princípio Fundamental da Contagem: Se uma decisão tem n1 opções e outra tem n2 opções independentes, há n1 x n2 possibilidades.",
            "Combinação vs. Permutação/Arranjo: Na Combinação, a ordem dos elementos NÃO importa (ex.: escolher uma comissão). Quando a ordem importa, trata-se de arranjo ou permutação.",
            "Média Aritmética e Mediana: Média é a soma dos valores dividida pela quantidade. Mediana é o valor central após ordenar os dados em ordem crescente."
          ],
          dica: "Em estatística, a mediana é menos sensível a valores extremos (outliers) do que a média."
        },
        questions: [
          {
            banca: "FGV",
            text: "De quantas maneiras distintas podemos formar uma comissão de 2 servidores a partir de um grupo de 5 servidores?",
            options: [
              "10",
              "20",
              "25",
              "5"
            ],
            correct: 0,
            explanation: "A ordem dos dois membros na comissão não altera o grupo: C(5,2) = (5 x 4) / 2 = 10.",
            dica: "Comissão sem cargos distintos = Combinação (a ordem não importa)."
          },
          {
            banca: "CEBRASPE",
            text: "Ao lançar um dado honesto de 6 faces, a probabilidade de sair um número par é igual a 1/2 (50%).",
            options: [
              "Certo — há 3 resultados pares (2, 4, 6) em 6 possíveis: 3/6 = 1/2.",
              "Errado — a probabilidade é 1/3.",
              "Errado — a probabilidade é 2/3.",
              "Errado — a probabilidade é 1/6."
            ],
            correct: 0,
            explanation: "Eventos favoráveis = {2, 4, 6} (3 casos); espaço amostral = 6 casos. P = 3/6 = 0,5.",
            dica: "Probabilidade = casos favoráveis / casos possíveis (quando equiprováveis)."
          },
          {
            banca: "VUNESP",
            text: "Dado o conjunto ordenado de notas: 4, 6, 7, 9, 14. A média aritmética e a mediana são, respectivamente:",
            options: [
              "8 e 7",
              "7 e 8",
              "8 e 9",
              "6 e 7"
            ],
            correct: 0,
            explanation: "Média = (4 + 6 + 7 + 9 + 14) / 5 = 40 / 5 = 8. Mediana (termo central de 5 elementos) = 7.",
            dica: "Sempre ordene os números antes de achar a mediana."
          },
          {
            banca: "FCC",
            text: "Uma senha de 3 dígitos formados pelos algarismos de 0 a 9, sem repetição, pode ser criada de quantas maneiras?",
            options: [
              "720",
              "1.000",
              "900",
              "504"
            ],
            correct: 0,
            explanation: "1ª posição: 10 opções; 2ª posição: 9 opções; 3ª posição: 8 opções. Total = 10 x 9 x 8 = 720.",
            dica: "'Sem repetição' reduz em 1 o número de opções a cada etapa."
          }
        ]
      }
    ]
  },
  {
    id: "raciocinio-logico",
    name: "Raciocínio Lógico",
    shortDesc: "Proposições, negação,...",
    icon: "calc",
    stages: [
      {
        id: 1,
        title: "Proposições, Conectivos e Tabela-Verdade",
        subtitle: "Assunto mais cobrado: condicional (se... então), conjunção e disjunção.",
        difficulty: "Médio",
        lesson: {
          conceito: "Proposição lógica é toda sentença declarativa com valor lógico definido: verdadeiro (V) ou falso (F), não podendo ser ambos nem interrogativa/exclamativa/imperativa.",
          desenvolvimento: [
            "Conjunção (e): Só é V quando ambas as proposições simples forem V.",
            "Disjunção Inclusiva (ou): Só é F quando ambas as proposições forem F; é V se pelo menos uma for V.",
            "Condicional (Se p, então q): Só é F quando p é V e q é F (regra 'Vera Fischer'). Nos demais casos, é V."
          ],
          dica: "Sentenças com verbo no imperativo ('Estude agora!') ou interrogações ('Você passou?') não são proposições lógicas."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Na lógica proposicional, a condicional 'Se p, então q' assume valor lógico FALSO apenas quando:",
            options: [
              "p é falsa e q é verdadeira.",
              "p é verdadeira e q é falsa.",
              "p é falsa e q é falsa.",
              "p é verdadeira e q é verdadeira."
            ],
            correct: 1,
            explanation: "A condicional 'p -> q' só é falsa quando o antecedente é verdadeiro (V) e o consequente é falso (F).",
            dica: "V -> F = F. Qualquer outra combinação na condicional resulta em V."
          },
          {
            banca: "FGV",
            text: "Qual das expressões a seguir NÃO é uma proposição lógica?",
            options: [
              "Brasília é a capital do Brasil.",
              "O número 9 é primo.",
              "Qual é o gabarito da questão?",
              "Todo número par maior que 2 é composto."
            ],
            correct: 2,
            explanation: "Perguntas não têm valor lógico de verdadeiro ou falso, portanto não são proposições.",
            dica: "Interrogação, exclamação e ordem/imperativo não são proposições."
          },
          {
            banca: "VUNESP",
            text: "Se p é VERDADEIRA e q é FALSA, qual o valor lógico da disjunção 'p ou q'?",
            options: [
              "Falsa.",
              "Verdadeira.",
              "Indeterminada.",
              "Contraditória."
            ],
            correct: 1,
            explanation: "Na disjunção inclusiva ('ou'), basta que uma das partes seja verdadeira para o todo ser verdadeiro.",
            dica: "'OU' só é falso quando TUDO é falso."
          },
          {
            banca: "FCC",
            text: "Se p é FALSA e q é FALSA, o valor lógico da conjunção 'p e q' é:",
            options: [
              "Verdadeiro.",
              "Falso.",
              "Equivalente a V.",
              "Tautológico."
            ],
            correct: 1,
            explanation: "A conjunção ('e') exige que ambas sejam verdadeiras para ser verdadeira; sendo ambas falsas, é falsa.",
            dica: "'E' só é verdadeiro quando TUDO é verdadeiro."
          }
        ]
      },
      {
        id: 2,
        title: "Negação de Proposições e Equivalências",
        subtitle: "Assunto mais cobrado: leis de De Morgan, contrapositiva e quantificadores.",
        difficulty: "Médio / Difícil",
        lesson: {
          conceito: "Negar uma proposição é inverter seu valor lógico; equivalências lógicas são proposições que possuem exatamente a mesma tabela-verdade.",
          desenvolvimento: [
            "Leis de De Morgan: Negar 'p e q' gera '~p ou ~q'. Negar 'p ou q' gera '~p e ~q'.",
            "Equivalência da Condicional: 'Se p, então q' equivale a 'Se ~q, então ~p' (contrapositiva) e também a '~p ou q'.",
            "Quantificadores: Para negar 'Todo A é B', usa-se 'Pelo menos um A não é B' (ou 'Algum A não é B'). Para negar 'Nenhum A é B', usa-se 'Algum A é B'."
          ],
          dica: "A negação de 'Todo' NÃO é 'Nenhum' — é 'Algum ... não' (ou 'Pelo menos um ... não')."
        },
        questions: [
          {
            banca: "FGV",
            text: "A negação lógica de 'Estudo hoje ou viajo amanhã' é:",
            options: [
              "Não estudo hoje ou não viajo amanhã.",
              "Não estudo hoje e não viajo amanhã.",
              "Se não estudo hoje, não viajo amanhã.",
              "Estudo hoje e não viajo amanhã."
            ],
            correct: 1,
            explanation: "Pela Lei de De Morgan, nega-se cada proposição e troca-se 'ou' por 'e'.",
            dica: "Negou o 'OU' -> vira 'E' (e nega as duas partes)."
          },
          {
            banca: "CEBRASPE",
            text: "A proposição 'Se o edital saiu, então a inscrição está aberta' é logicamente equivalente a 'Se a inscrição não está aberta, então o edital não saiu'.",
            options: [
              "Certo — trata-se da contrapositiva ('Se ~q, então ~p'), sempre equivalente à condicional.",
              "Errado — a contrapositiva não é equivalente.",
              "Errado — a equivalência exige trocar 'se... então' por 'e'.",
              "Errado — falta negar a primeira proposição."
            ],
            correct: 0,
            explanation: "Inverter a ordem e negar ambos os termos ('Se ~q, então ~p') produz uma proposição logicamente equivalente.",
            dica: "Contrapositiva = inverte e nega."
          },
          {
            banca: "FCC",
            text: "Qual é a negação da afirmação 'Todos os aprovados foram nomeados'?",
            options: [
              "Nenhum aprovado foi nomeado.",
              "Algum aprovado não foi nomeado.",
              "Todos os não aprovados foram nomeados.",
              "Nenhum não aprovado foi nomeado."
            ],
            correct: 1,
            explanation: "A negação de 'Todo A é B' é 'Algum A não é B' (ou 'Existe ao menos um A que não é B').",
            dica: "Negar 'Todo' = 'Algum ... não'."
          },
          {
            banca: "VUNESP",
            text: "Uma equivalência lógica válida para 'Se chove, então fico em casa' é:",
            options: [
              "Se não chove, então não fico em casa.",
              "Não chove ou fico em casa.",
              "Chove e não fico em casa.",
              "Se fico em casa, então chove."
            ],
            correct: 1,
            explanation: "'Se p, então q' é logicamente equivalente a '~p ou q' ('Não chove ou fico em casa').",
            dica: "Regra do ~p ou q: nega a primeira, troca 'se... então' por 'ou' e mantém a segunda."
          }
        ]
      }
    ]
  },
  {
    id: "direito-constitucional",
    name: "Direito Constitucional",
    shortDesc: "Art. 5º, organização,...",
    icon: "scale",
    stages: [
      {
        id: 1,
        title: "Direitos e Garantias Fundamentais (Art. 5º)",
        subtitle: "Assunto mais cobrado: inviolabilidade domiciliar, liberdade e remédios.",
        difficulty: "Médio",
        lesson: {
          conceito: "O art. 5º da CF/88 reúne direitos e garantias individuais e coletivos, aplicáveis a brasileiros e estrangeiros residentes no país.",
          desenvolvimento: [
            "Inviolabilidade do Domicílio: A casa é asilo inviolável; ninguém pode entrar sem consentimento do morador, salvo em flagrante delito, desastre, prestação de socorro ou, durante o dia, por determinação judicial.",
            "Liberdade de Expressão: É livre a manifestação do pensamento, sendo vedado o anonimato.",
            "Remédios Constitucionais: Habeas Corpus (locomoção), Mandado de Segurança (direito líquido e certo não amparado por HC/HD), Habeas Data (dados pessoais) e Ação Popular (ato lesivo ao patrimônio público, moralidade, meio ambiente etc.)."
          ],
          dica: "Ordem judicial para entrar na casa sem consentimento só vale DURANTE O DIA."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Segundo o art. 5º da Constituição Federal, a entrada na casa de alguém sem o consentimento do morador, por ordem judicial, só pode ocorrer:",
            options: [
              "Durante o dia.",
              "A qualquer hora do dia ou da noite.",
              "Somente após as 22h.",
              "Mediante aviso prévio de 48 horas."
            ],
            correct: 0,
            explanation: "Por determinação judicial, o ingresso forçado sem consentimento só é permitido durante o dia (art. 5º, XI).",
            dica: "Flagrante, desastre e socorro = dia ou noite. Ordem judicial = só de DIA."
          },
          {
            banca: "FGV",
            text: "Qual ação constitucional é cabível para proteger direito líquido e certo não amparado por habeas corpus ou habeas data?",
            options: [
              "Mandado de Segurança",
              "Habeas Corpus",
              "Ação Popular",
              "Habeas Data"
            ],
            correct: 0,
            explanation: "O Mandado de Segurança é o remédio residual para direito líquido e certo quando não cabem HC ou HD.",
            dica: "Direito líquido e certo residual = Mandado de Segurança."
          },
          {
            banca: "VUNESP",
            text: "De acordo com a Constituição Federal de 1988, a manifestação do pensamento:",
            options: [
              "É livre, sendo vedado o anonimato.",
              "Exige autorização prévia da autoridade policial.",
              "Pode ser anônima em qualquer veículo.",
              "É proibida em período eleitoral."
            ],
            correct: 0,
            explanation: "O art. 5º, IV, assegura a livre manifestação do pensamento e veda o anonimato.",
            dica: "Liberdade de expressão com vedação ao anonimato."
          },
          {
            banca: "FCC",
            text: "Para conhecer ou retificar informações pessoais constantes de registros ou bancos de dados de entidades governamentais, o instrumento adequado é:",
            options: [
              "Habeas Data",
              "Habeas Corpus",
              "Mandado de Injunção",
              "Ação Civil Pública"
            ],
            correct: 0,
            explanation: "O Habeas Data tutela o acesso e a retificação de dados relativos à pessoa do impetrante.",
            dica: "Dados pessoais = Habeas Data."
          }
        ]
      },
      {
        id: 2,
        title: "Organização do Estado e Administração Pública",
        subtitle: "Assunto mais cobrado: competências federativas e art. 37 da CF/88.",
        difficulty: "Médio / Difícil",
        lesson: {
          conceito: "A organização político-administrativa da República Federativa do Brasil compreende a União, os Estados, o Distrito Federal e os Municípios, todos autônomos.",
          desenvolvimento: [
            "Competências da União: Legislar privativamente sobre direito civil, penal, comercial, eleitoral, do trabalho, desapropriação e diretrizes da educação nacional (art. 22).",
            "Competência Concorrente: União, Estados e DF legislam concorrentemente sobre direito tributário, financeiro, penitenciário, econômico e urbanístico (art. 24).",
            "Administração Pública (Art. 37): Regida por legalidade, impessoalidade, moralidade, publicidade e eficiência, além da regra do concurso público e do teto remuneratório."
          ],
          dica: "Municípios não constam no rol do art. 24 de competência legislativa concorrente, mas possuem competência para legislar sobre assuntos de interesse local e suplementar a legislação federal/estadual no que couber."
        },
        questions: [
          {
            banca: "FCC",
            text: "São princípios expressos da Administração Pública previstos no caput do art. 37 da Constituição Federal:",
            options: [
              "Legalidade, impessoalidade, moralidade, publicidade e eficiência.",
              "Legalidade, razoabilidade, autotutela, indisponibilidade e eficiência.",
              "Moralidade, proporcionalidade, continuidade, publicidade e economicidade.",
              "Impessoalidade, especialidade, motivação, legalidade e finalidade."
            ],
            correct: 0,
            explanation: "O art. 37, caput, da CF/88 traz expressamente o LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.",
            dica: "LIMPE = os 5 princípios expressos do art. 37."
          },
          {
            banca: "CEBRASPE",
            text: "A investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.",
            options: [
              "Certo — reproduz a regra do art. 37, II, da Constituição Federal.",
              "Errado — cargos em comissão exigem concurso público de títulos.",
              "Errado — empregos públicos dispensam concurso.",
              "Errado — a exceção aplica-se a qualquer cargo efetivo."
            ],
            correct: 0,
            explanation: "A regra é o concurso público; cargos em comissão são de livre nomeação e exoneração na forma da lei.",
            dica: "Cargo em comissão = livre nomeação e exoneração (sem estabilidade)."
          },
          {
            banca: "FGV",
            text: "Compete privativamente à União legislar sobre:",
            options: [
              "Direito civil, comercial, penal e eleitoral.",
              "Apenas leis orgânicas municipais.",
              "Policiamento ostensivo local exclusivamente.",
              "Imposto sobre propriedade predial urbana (IPTU)."
            ],
            correct: 0,
            explanation: "Direito civil, comercial, penal e eleitoral integram a competência legislativa privativa da União (art. 22, I, CF/88).",
            dica: "Ramos clássicos do Direito (Civil, Penal, Eleitoral, Trabalho) = competência privativa da União."
          },
          {
            banca: "VUNESP",
            text: "A República Federativa do Brasil é formada pela união indissolúvel:",
            options: [
              "Dos Estados e Municípios e do Distrito Federal.",
              "Apenas dos Estados e da União.",
              "Dos Estados, do Distrito Federal e dos Territórios.",
              "Dos Estados e do Distrito Federal, sem os Municípios."
            ],
            correct: 0,
            explanation: "Nos termos do art. 1º da CF/88, compõem a federação a União, os Estados, o Distrito Federal e os Municípios.",
            dica: "União, Estados, DF e Municípios são entes autônomos."
          }
        ]
      }
    ]
  },
  {
    id: "direito-administrativo",
    name: "Direito Administrativo",
    shortDesc: "Atos, poderes,...",
    icon: "shield",
    stages: [
      {
        id: 1,
        title: "Atos Administrativos e Autotutela",
        subtitle: "Assunto mais cobrado: requisitos, anulação vs. revogação e atributos.",
        difficulty: "Médio",
        lesson: {
          conceito: "Ato administrativo é a declaração do Estado ou de quem lhe faça as vezes, no exercício de prerrogativas públicas, sujeita ao regime jurídico de direito público.",
          desenvolvimento: [
            "Requisitos/Elementos (CO-FI-FO-MO-OB): Competência, Finalidade, Forma, Motivo e Objeto.",
            "Anulação vs. Revogação: A anulação ocorre por ilegalidade (efeitos retroativos / ex tunc); a revogação ocorre por conveniência ou oportunidade sobre ato válido (efeitos não retroativos / ex nunc).",
            "Atributos: Presunção de legitimidade/veracidade, imperatividade, autoexecutoriedade e tipicidade."
          ],
          dica: "Atos vinculados não podem ser revogados por conveniência/oportunidade; atos discricionários admitem revogação pelo mérito administrativo."
        },
        questions: [
          {
            banca: "FCC",
            text: "A Administração Pública deve anular seus próprios atos quando eivados de vícios que os tornam ilegais e pode revogá-los por motivo de conveniência ou oportunidade. Esse poder-dever denomina-se:",
            options: [
              "Autotutela.",
              "Tipicidade.",
              "Prescrição.",
              "Delegação."
            ],
            correct: 0,
            explanation: "A autotutela permite à Administração controlar a legalidade e o mérito de seus próprios atos.",
            dica: "Anular = ilegalidade. Revogar = conveniência e oportunidade."
          },
          {
            banca: "CEBRASPE",
            text: "A revogação de um ato administrativo válido por razões de oportunidade e conveniência produz, em regra, efeitos ex nunc (não retroativos).",
            options: [
              "Certo — a revogação não retroage para desconstituir efeitos já produzidos licitamente.",
              "Errado — a revogação sempre retroage desde a origem do ato.",
              "Errado — apenas o Poder Judiciário pode revogar ato administrativo.",
              "Errado — ato ilegal é que é revogado."
            ],
            correct: 0,
            explanation: "A revogação opera ex nunc (daí em diante), respeitando os efeitos já ocorridos.",
            dica: "Ex tunc = retroage (anulação). Ex nunc = não retroage (revogação)."
          },
          {
            banca: "VUNESP",
            text: "Qual dos elementos abaixo é um requisito do ato administrativo?",
            options: [
              "Competência.",
              "Imperatividade.",
              "Autoexecutoriedade.",
              "Presunção de veracidade."
            ],
            correct: 0,
            explanation: "Competência é requisito/elemento do ato; imperatividade, autoexecutoriedade e presunção de legitimidade são atributos.",
            dica: "Requisitos = CO-FI-FO-MO-OB. Atributos = presunção, imperatividade, autoexecutoriedade, tipicidade."
          },
          {
            banca: "FGV",
            text: "A atuação do agente público visando a um fim diverso daquele previsto em lei para o ato caracteriza vício de:",
            options: [
              "Finalidade (desvio de finalidade).",
              "Objeto.",
              "Forma.",
              "Motivo."
            ],
            correct: 0,
            explanation: "Quando o agente pratica o ato com objetivo distinto do interesse público ou da finalidade legal, há desvio de finalidade.",
            dica: "Desvio de finalidade torna o ato ilegal, cabendo anulação."
          }
        ]
      },
      {
        id: 2,
        title: "Poderes Administrativos, Agentes e Licitações",
        subtitle: "Assunto mais cobrado: poder de polícia, improbidade e Lei 14.133/2021.",
        difficulty: "Difícil",
        lesson: {
          conceito: "Os poderes administrativos são instrumentos conferidos à Administração para cumprir suas finalidades públicas, sempre limitados pela lei e pelo interesse coletivo.",
          desenvolvimento: [
            "Poder de Polícia: Faculdade de condicionar e restringir o uso e o gozo de bens, atividades e direitos individuais em benefício da coletividade.",
            "Poder Disciplinar vs. Hierárquico: O poder hierárquico estrutura os órgãos e permite fiscalizar/delegar/avocar; o poder disciplinar apura infrações e aplica sanções aos agentes e particulares com vínculo específico.",
            "Licitações e Contratos (Lei 14.133/2021): Regra geral de licitar antes de contratar, com modalidades como pregão, concorrência, concurso, leilão e diálogo competitivo."
          ],
          dica: "Poder disciplinar não se confunde com poder de polícia: o disciplinar recai sobre quem tem vínculo específico com a Administração (ex.: servidor, contratado); o de polícia é mais amplo."
        },
        questions: [
          {
            banca: "FGV",
            text: "A prerrogativa da Administração de restringir atividades privadas em prol da segurança, saúde ou ordem pública denomina-se:",
            options: [
              "Poder de Polícia.",
              "Poder Normativo.",
              "Poder Vinculado.",
              "Poder de Tutela."
            ],
            correct: 0,
            explanation: "O poder de polícia limita direitos individuais em favor do interesse coletivo.",
            dica: "Restrição em favor da coletividade (fiscalização, vigilância sanitária, trânsito) = Poder de Polícia."
          },
          {
            banca: "CEBRASPE",
            text: "O poder hierárquico permite à Administração distribuir e escalonar funções, ordenar e rever a atuação de seus órgãos e agentes, bem como delegar e avocar atribuições nos limites legais.",
            options: [
              "Certo — delegação, avocação e fiscalização são expressões típicas da hierarquia.",
              "Errado — a hierarquia existe entre entes federativos independentes (União e Município).",
              "Errado — a avocação é proibida em qualquer hipótese.",
              "Errado — poder hierárquico aplica-se apenas a empresas privadas."
            ],
            correct: 0,
            explanation: "A hierarquia pressupõe subordinação dentro da mesma estrutura administrativa, permitindo delegar e avocar.",
            dica: "Não há hierarquia entre União, Estados e Municípios (são entes autônomos), mas sim dentro de órgãos/entidades."
          },
          {
            banca: "FCC",
            text: "A aplicação de penalidade a um servidor público após regular processo administrativo disciplinar decorre precipuamente do poder:",
            options: [
              "Disciplinar.",
              "Regulamentar.",
              "De polícia.",
              "Normativo."
            ],
            correct: 0,
            explanation: "O poder disciplinar é o instrumento de apuração de infrações funcionais e imposição de sanções disciplinares.",
            dica: "Infração funcional / penalidade a servidor = Poder Disciplinar."
          },
          {
            banca: "VUNESP",
            text: "Nos termos da Lei nº 14.133/2021 (Nova Lei de Licitações e Contratos Administrativos), é uma modalidade de licitação:",
            options: [
              "Pregão.",
              "Tomada de preços.",
              "Convite.",
              "Concorrência simplificada."
            ],
            correct: 0,
            explanation: "Pregão, concorrência, concurso, leilão e diálogo competitivo são as modalidades da Lei 14.133/2021 (tomada de preços e convite eram da antiga Lei 8.666).",
            dica: "Lembre-se: na Lei 14.133/2021 não existem mais 'convite' nem 'tomada de preços'."
          }
        ]
      }
    ]
  },
  {
    id: "informatica",
    name: "Informática",
    shortDesc: "Hardware, sistemas,...",
    icon: "desktop",
    stages: [
      {
        id: 1,
        title: "Hardware, Memórias e Dispositivos de E/S",
        subtitle: "Assunto mais cobrado: RAM vs. SSD, hierarquia de memórias e periféricos.",
        difficulty: "Médio",
        lesson: {
          conceito: "A hierarquia de memória equilibra velocidade, capacidade e custo: quanto mais próxima da CPU, maior a velocidade e o custo por byte, e menor a capacidade.",
          desenvolvimento: [
            "Hierarquia de Memórias: Registradores (dentro da CPU, altíssima velocidade) > Cache (L1, L2, L3, SRAM) > Memória Principal RAM (DRAM, volátil) > Armazenamento Secundário (SSD, NVMe, HD, não volátil).",
            "RAM vs. SSD/HD: A RAM é volátil e armazena temporariamente dados e programas em execução; o SSD/HD é não volátil e mantém os dados armazenados mesmo sem energia.",
            "Periféricos: Entrada (teclado, mouse, scanner), Saída (monitor comum, impressora simples, caixa de som) e Híbridos / E/S (touchscreen, multifuncional, pen drive)."
          ],
          dica: "Monitor comum = Saída. Monitor Touchscreen = Entrada e Saída (híbrido)."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Os registradores localizam-se no interior da CPU, oferecem altíssima velocidade de acesso e são memórias voláteis.",
            options: [
              "Certo — registradores são o nível mais rápido da hierarquia e perdem o conteúdo sem energia.",
              "Errado — registradores são memórias secundárias não voláteis.",
              "Errado — registradores ficam no disco SSD.",
              "Errado — registradores são mais lentos que a memória RAM."
            ],
            correct: 0,
            explanation: "Registradores estão dentro do processador, têm acesso imediato e são voláteis.",
            dica: "Registradores > Cache > RAM > SSD/HD em velocidade."
          },
          {
            banca: "FGV",
            text: "Quando a memória RAM fica sobrecarregada por muitos programas abertos, o sistema operacional pode recorrer ao disco como extensão temporária, fenômeno conhecido como:",
            options: [
              "Memória virtual (paginação/swap).",
              "Memória ROM.",
              "Barramento USB.",
              "Overclock de BIOS."
            ],
            correct: 0,
            explanation: "A memória virtual utiliza espaço do armazenamento secundário (SSD/HD) quando a RAM física atinge o limite.",
            dica: "Memória virtual compensa falta de RAM, mas é mais lenta que a RAM física."
          },
          {
            banca: "VUNESP",
            text: "São exemplos de periféricos híbridos (entrada e saída de dados):",
            options: [
              "Tela touchscreen, impressora multifuncional e pen drive.",
              "Teclado, mouse e scanner.",
              "Monitor comum, projetor e caixa de som.",
              "Microfone, webcam e leitor de código de barras."
            ],
            correct: 0,
            explanation: "Touchscreen, multifuncional e pen drive realizam tanto entrada quanto saída de informações.",
            dica: "Pen drive e HD externo atuam como dispositivos de E/S."
          },
          {
            banca: "FCC",
            text: "Um SSD NVMe conectado via barramento PCIe costuma apresentar taxa de transferência superior a um SSD conectado via interface SATA III tradicional.",
            options: [
              "Certo — o protocolo NVMe sobre PCIe oferece maior largura de banda e menor latência que o SATA III.",
              "Errado — o SATA III é sempre mais rápido que o NVMe.",
              "Errado — o NVMe é uma memória volátil.",
              "Errado — o NVMe não pode armazenar arquivos."
            ],
            correct: 0,
            explanation: "NVMe utiliza pistas PCI Express, superando o limite do SATA III.",
            dica: "NVMe (PCIe) > SATA III em velocidade de transferência."
          }
        ]
      },
      {
        id: 2,
        title: "Sistemas Operacionais, Redes e Segurança",
        subtitle: "Assunto mais cobrado: atalhos Windows, HTTPS/DNS e malwares/phishing.",
        difficulty: "Difícil",
        lesson: {
          conceito: "Sistemas operacionais, protocolos de rede e conceitos de segurança da informação são temas recorrentes em bancas de todo o país.",
          desenvolvimento: [
            "Windows e Arquivos: Ctrl + Shift + Esc abre o Gerenciador de Tarefas; Win + L bloqueia a tela; Shift + Delete exclui permanentemente sem ir para a Lixeira.",
            "Redes e Internet: HTTPS (porta 443) usa criptografia TLS/SSL; DNS traduz nomes de domínio em endereços IP; DHCP distribui IPs automaticamente.",
            "Segurança da Informação: Ransomware criptografa dados e exige resgate; Worm se propaga sozinho pela rede; Trojan entra disfarçado de programa legítimo; Phishing usa engenharia social para roubar dados."
          ],
          dica: "Worm se espalha sozinho pela rede; Trojan se disfarça de programa útil e não se autorreplica."
        },
        questions: [
          {
            banca: "CEBRASPE",
            text: "Um malware que criptografa arquivos de um sistema e exige pagamento de resgate é caracterizado como ransomware.",
            options: [
              "Certo — ransomware realiza o sequestro de dados mediante criptografia e cobrança de resgate.",
              "Errado — isso define um navegador web.",
              "Errado — isso define o protocolo DNS.",
              "Errado — isso define um firewall de hardware."
            ],
            correct: 0,
            explanation: "Ransomware bloqueia ou criptografa arquivos e exige resgate (ransom).",
            dica: "Ransomware = sequestro de dados; backup offline é a principal defesa."
          },
          {
            banca: "FGV",
            text: "O serviço de rede responsável por traduzir um nome de domínio (como exemplo.gov.br) no endereço IP correspondente é o:",
            options: [
              "DNS.",
              "HTTP.",
              "POP3.",
              "FTP."
            ],
            correct: 0,
            explanation: "O DNS (Domain Name System) resolve nomes em endereços IP.",
            dica: "DNS = tradução de nome para IP."
          },
          {
            banca: "VUNESP",
            text: "No Windows, qual atalho abre diretamente o Gerenciador de Tarefas?",
            options: [
              "Ctrl + Shift + Esc.",
              "Alt + F4.",
              "Win + R.",
              "Ctrl + Z."
            ],
            correct: 0,
            explanation: "Ctrl + Shift + Esc abre diretamente o Gerenciador de Tarefas.",
            dica: "Win + L bloqueia a tela; Ctrl + Shift + Esc abre o Gerenciador de Tarefas."
          },
          {
            banca: "FCC",
            text: "Enviar e-mails falsos imitando instituições conhecidas para induzir o usuário a informar senha em página falsa caracteriza:",
            options: [
              "Phishing (engenharia social).",
              "Desfragmentação de disco.",
              "Compactação ZIP.",
              "Formatação lógica."
            ],
            correct: 0,
            explanation: "Phishing é uma técnica de engenharia social que usa iscas e imitação para capturar credenciais.",
            dica: "Phishing = fraude por engenharia social/isca digital."
          }
        ]
      }
    ]
  }
];
