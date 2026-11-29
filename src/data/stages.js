export const STAGES_DATA = [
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
      },
      {
        banca: "IBFC",
        text: "Considere as afirmativas: I. A memória RAM permite tanto leitura quanto escrita de dados. II. A memória principal tem acesso sequencial, exigindo leitura desde o primeiro endereço. Está correto o que se afirma em:",
        options: [
          "Apenas I.",
          "Apenas II.",
          "I e II.",
          "Nenhuma das afirmativas."
        ],
        correct: 0,
        explanation: "A afirmativa I é verdadeira. A II é falsa porque RAM significa Random Access Memory (Acesso Aleatório), permitindo acessar qualquer endereço diretamente sem percorrer os anteriores.",
        dica: "Acesso sequencial era característica de fitas magnéticas. RAM e SSD possuem acesso direto/aleatório."
      },
      {
        banca: "IDECAN",
        text: "Ao comparar memórias SRAM e DRAM, assinale a característica correta:",
        options: [
          "A DRAM é mais rápida e mais cara que a SRAM, sendo usada nos registradores.",
          "A SRAM dispensa ciclos constantes de atualização (refresh) enquanto energizada, sendo ideal para memória Cache.",
          "Ambas são memórias não voláteis de armazenamento em massa.",
          "A SRAM é utilizada nos módulos de memória principal devido ao seu baixíssimo custo por gigabyte."
        ],
        correct: 1,
        explanation: "SRAM (Static RAM) utiliza flip-flops, não precisa de refresh periódico e é extremamente rápida, razão pela qual é empregada na memória Cache.",
        dica: "S de Static = Cache (Sem refresh, Super rápida). D de Dynamic = RAM principal (Depende de refresh)."
      },
      {
        banca: "AOCP",
        text: "Assinale a alternativa que apresenta exclusivamente memórias voláteis:",
        options: [
          "RAM, Cache L2 e Registradores.",
          "SSD, RAM e Memória ROM.",
          "Cache L1, HD Magnético e Pen Drive.",
          "Registradores, Blu-ray e Cache L3."
        ],
        correct: 0,
        explanation: "RAM, Cache (L1/L2/L3) e Registradores perdem todo o conteúdo quando o fornecimento de energia é cessado.",
        dica: "Se apagou ao tirar da tomada, é volátil: Registradores, Cache e RAM."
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
      },
      {
        banca: "IBFC",
        text: "Sobre o sistema de arquivos padrão utilizado nativamente nas instalações modernas do Windows (Windows 10 e Windows 11) em SSDs e HDs internos, assinale a opção correta:",
        options: [
          "FAT16",
          "NTFS",
          "EXT4",
          "HFS+"
        ],
        correct: 1,
        explanation: "O NTFS (New Technology File System) é o sistema de arquivos padrão do Windows, suportando permissões de segurança, criptografia EFS e arquivos maiores que 4 GB.",
        dica: "FAT32 limita arquivos individuais a no máximo 4 GB. NTFS supera esse limite e é o padrão do Windows; EXT4 é o padrão do Linux."
      },
      {
        banca: "AOCP",
        text: "Qual tecnologia permite que o sistema operacional informe ao SSD quais blocos de dados não estão mais em uso e podem ser apagados internamente para manter a performance de escrita?",
        options: [
          "TRIM",
          "POST",
          "Overclock",
          "Spooling"
        ],
        correct: 0,
        explanation: "O comando TRIM otimiza a coleta de lixo (Garbage Collection) nos SSDs, mantendo a velocidade de gravação ao longo do tempo.",
        dica: "SSD = TRIM. Impressora = Spooling. Boot = POST."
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
      },
      {
        banca: "IBFC",
        text: "Qual atalho do Windows 10 e Windows 11 aciona a ferramenta de recorte para capturar uma área selecionada da tela para a área de transferência?",
        options: [
          "Win + Shift + S",
          "Ctrl + Shift + N",
          "Win + P",
          "Alt + Enter"
        ],
        correct: 0,
        explanation: "Win + Shift + S abre a Ferramenta de Captura (Snipping Tool) permitindo recorte retangular, livre, de janela ou tela cheia.",
        dica: "S de Screen/Snip: Win + Shift + S. Já Win + P configura modos de projeção (tela dupla/projetor)."
      },
      {
        banca: "AOCP",
        text: "No Explorador de Arquivos do Windows, o atalho utilizado para criar rapidamente uma nova pasta no diretório atual é:",
        options: [
          "Ctrl + Shift + N",
          "Ctrl + N",
          "Win + N",
          "Alt + N"
        ],
        correct: 0,
        explanation: "Ctrl + Shift + N cria uma nova pasta no Explorador de Arquivos (enquanto Ctrl + N abre uma nova janela do Explorador).",
        dica: "No navegador, Ctrl + Shift + N abre janela anônima (Chrome/Edge); no Explorador de Arquivos do Windows, cria Nova Pasta."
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
      },
      {
        banca: "IBFC",
        text: "Sobre o endereçamento IPv6, criado para substituir gradualmente o IPv4, assinale a afirmativa correta:",
        options: [
          "Possui tamanho de 64 bits e é escrito em notação octal.",
          "Possui tamanho de 128 bits e é escrito em notação hexadecimal separada por dois-pontos.",
          "Possui tamanho de 32 bits, idêntico ao IPv4, porém com compressão de dados.",
          "Não suporta criptografia IPSec nativamente."
        ],
        correct: 1,
        explanation: "O IPv6 utiliza endereços de 128 bits representados em 8 blocos hexadecimais de 16 bits separados por dois-pontos (:).",
        dica: "IPv4 = 32 bits (decimal, separado por pontos). IPv6 = 128 bits (hexadecimal, separado por dois-pontos)."
      },
      {
        banca: "AOCP",
        text: "Qual tecnologia cria um túnel criptografado seguro sobre uma rede pública (como a Internet), permitindo que um servidor público em teletrabalho acesse a Intranet do órgão como se estivesse localmente conectado?",
        options: [
          "VPN (Virtual Private Network)",
          "HTTP simples",
          "Proxy aberto",
          "Bluetooth"
        ],
        correct: 0,
        explanation: "A VPN estabelece um túnel criptografado ponto a ponto sobre a Internet pública para acesso remoto seguro a redes privadas.",
        dica: "Teletrabalho seguro acessando rede interna do órgão = VPN."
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
      },
      {
        banca: "IBFC",
        text: "A Assinatura Digital baseada em criptografia assimétrica garante diretamente quais propriedades de segurança a um documento eletrônico?",
        options: [
          "Apenas confidencialidade e compactação.",
          "Autenticidade, Integridade e Não Repúdio (Irretratabilidade).",
          "Exclusivamente disponibilidade e redundância.",
          "Anonimato absoluto do remetente."
        ],
        correct: 1,
        explanation: "A Assinatura Digital usa a chave privada do remetente e um resumo Hash, provando quem assinou (Autenticidade), impedindo negação futura (Não Repúdio) e garantindo que o texto não mudou (Integridade).",
        dica: "Assinatura Digital NÃO garante confidencialidade por si só (o texto continua legível; para sigilo, deve-se criptografar com a chave pública do destinatário)."
      },
      {
        banca: "AOCP",
        text: "Na criptografia assimétrica (de chaves públicas), para enviar uma mensagem confidencial (sigilosa) ao destinatário B, o remetente A deve cifrar a mensagem utilizando:",
        options: [
          "A chave privada de A.",
          "A chave pública de B.",
          "A chave pública de A.",
          "A chave privada de B."
        ],
        correct: 1,
        explanation: "Para garantir sigilo, cifra-se com a chave PÚBLICA do destinatário (B), pois somente a chave PRIVADA de B conseguirá decifrar.",
        dica: "Guarde este esquema: Cifrar com chave PÚBLICA do destinatário = Confidencialidade. Assinar com chave PRIVADA do remetente = Autenticidade."
      }
    ]
  }
];
