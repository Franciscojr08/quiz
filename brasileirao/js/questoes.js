const questions = [
    {
        "cat": "Redes",
        "type": "mc",
        "q": "Qual é o principal objetivo de uma rede de computadores em um ambiente corporativo?",
        "opts": [
            "Permitir comunicação e compartilhamento de recursos entre dispositivos",
            "Aumentar apenas a velocidade do processador",
            "Substituir sistemas operacionais",
            "Eliminar a necessidade de armazenamento"
        ],
        "ans": 0,
        "exp": "<br>Redes de computadores conectam dispositivos para compartilhar dados, impressoras, internet e outros recursos."
    },
    {
        "cat": "Topologia",
        "type": "mc",
        "q": "O que é topologia de rede?",
        "opts": [
            "O tipo de cabo utilizado na rede",
            "A velocidade de transferência de dados",
            "O software utilizado para gerenciar a rede",
            "A disposição física e lógica dos computadores e dispositivos em uma rede",
        ],
        "ans": 3,
        "exp": "<br>Topologia de rede refere-se à forma como os computadores e dispositivos estão organizados e conectados uns aos outros."
    },
    {
        "cat": "MAC",
        "type": "mc",
        "q": "O que é um endereço MAC?",
        "opts": [
            "Um endereço de 32 bits para roteamento na internet",
            "Um identificador físico único de 48 bits para um dispositivo em uma rede local",
            "Um protocolo de segurança para transmissão de dados",
            "Um identificador físico compartilhado de 48 bits para um dispositivo em uma rede local"
        ],
        "ans": 1,
        "exp": "<br>O endereço MAC (Media Access Control) é um identificador único de 48 bits (6 octetos em hexadecimal) atribuído a cada interface de rede."
    },
    {
        "cat": "IP",
        "type": "mc",
        "q": "Ao configurar uma rede local, qual a função do endereço IP?",
        "opts": [
            "Definir fabricante do equipamento",
            "Conectar cabos fisicamente",
            "Identificar logicamente um dispositivo na rede",
            "Controlar energia elétrica"
        ],
        "ans": 2,
        "exp": "<br>O IP identifica logicamente dispositivos para comunicação em rede."
    },
    {
        "cat": "Endereçamento IP",
        "type": "mc",
        "q": "O que é endereçamento IP?",
        "opts": [
            "É o método de aumentar a velocidade da internet em uma rede local",
            "É o sistema usado para criptografar dados enviados entre computadores",
            "É o protocolo responsável por bloquear acessos não autorizados",
            "É o processo de atribuir endereços únicos aos dispositivos em uma rede para identificá-los e permitir a comunicação"
        ],
        "ans": 3,
        "exp": "<br>O endereçamento IP é o processo de atribuir endereços únicos aos dispositivos conectados a uma rede."
    },
    {
        "cat": "DCHP",
        "type": "mc",
        "q": "Ao instalar um servidor DHCP, qual tarefa ele automatiza?",
        "opts": [
            "Crimpagem de cabos",
            "Distribuição automática de endereços IP",
            "Bloqueio físico da rede",
            "Montagem de rack"
        ],
        "ans": 1,
        "exp": "<br>DHCP atribui IP, gateway e DNS automaticamente aos dispositivos."
    },
    {
        "cat": "Sub-rede",
        "type": "mc",
        "q": "O que é uma sub-rede (subnet) e para que serve?",
        "opts": [
            "Tipo especializado de cabo de rede que passa por baixo da terra",
            "Divisão lógica de uma rede IP que segmenta o endereço de rede em partes menores",
            "Protocolo específico de criptografia de dados para segurança de rede",
            "Dispositivo eletrônico que amplifica sinais de rede para maior alcance"
        ],
        "ans": 1,
        "exp": "<br>Uma sub-rede é uma divisão lógica de uma rede IP. Ela é definida por uma máscara de sub-rede e permite dividir uma rede em segmentos menores."
    },
    {
        "cat": "Planejamento",
        "type": "mc",
        "q": "O que é planejamento de rede?",
        "opts": [
            "Instalação física e conexão de todos os cabos de rede no ambiente",
            "Processo periódico de backup e recuperação de dados da rede",
            "Processo de definir estrutura, topologia, equipamentos e políticas necessárias da rede",
            "Teste contínuo de velocidade e qualidade da conexão de internet"
        ],
        "ans": 2,
        "exp": "<br>Planejamento de rede é o processo estratégico de definir requisitos, arquitetura, topologia, equipamentos, endereçamento, segurança e políticas para uma rede."
    },
    {
        "cat": "Levantamento de Requisitos",
        "type": "mc",
        "q": "O que é levantamento de requisitos em um projeto de rede?",
        "opts": [
            "Compra e inventário de equipamentos de rede disponíveis no mercado",
            "Instalação de software de antivírus em todos os computadores da empresa",
            "Programa de treinamento de usuários em conceitos básicos de informática",
            "Identificação e documentação de necessidades, objetivos e especificações técnicas"
        ],
        "ans": 3,
        "exp": "<br>O levantamento de requisitos é a fase inicial de um projeto de rede onde se identifica e documenta as informações."
    },
    {
        "cat": "Análise do Ambiente Físico",
        "type": "mc",
        "q": "O que é análise do ambiente físico em um projeto de rede?",
        "opts": [
            "Avaliação do espaço disponível, infraestrutura predial, interferências e condições",
            "Verificação do desempenho e capacidade de processamento dos computadores",
            "Teste de conectividade e velocidade da conexão de internet disponível",
            "Limpeza e manutenção geral das instalações físicas do prédio"
        ],
        "ans": 0,
        "exp": "<br>A análise do ambiente físico envolve: inspeção do espaço disponível, identificação de locais para rack e patch panels, etc."
    },
    {
        "cat": "Seleção de Equipamentos",
        "type": "mc",
        "q": "O que deve ser considerado na seleção de equipamentos de rede?",
        "opts": [
            "Apenas o preço mais baixo disponível no mercado atualmente",
            "Capacidade, velocidade, compatibilidade, escalabilidade, custo-benefício",
            "Apenas a marca mais conhecida e popular entre os concorrentes",
            "Apenas a aparência estética e design moderno do equipamento"
        ],
        "ans": 1,
        "exp": "<br>Na seleção de equipamentos deve-se considerar: capacidade de portas, velocidade de transmissão, compatibilidade com infraestrutura existente, etc."
    },
    {
        "cat": "Rack de Rede",
        "type": "mc",
        "q": "O que é um rack de rede e qual sua importância?",
        "opts": [
            "Tipo especial de cabo de rede com características diferentes de outros cabos",
            "Programa de software para gerenciar e monitorar a rede remotamente",
            "Gabinete padronizado que organiza e armazena equipamentos de rede de forma segura",
            "Protocolo de comunicação padronizado para dispositivos eletrônicos em rede"
        ],
        "ans": 2,
        "exp": "<br>Um rack de rede é um gabinete metálico padronizado (em unidades de 19 polegadas ou 23 polegadas) que centraliza e organiza equipamentos de rede."
    },
    {
        "cat": "Patch Panels",
        "type": "mc",
        "q": "O que é um patch panel e qual sua função em uma rede?",
        "opts": [
            "Tipo de antena sem fio especializada para conexões de longa distância",
            "Dispositivo eletrônico para amplificar sinais de internet em áreas remotas",
            "Software especializado para monitorar e gerenciar toda a rede corporativa",
            "Painel de distribuição que centraliza e organiza as conexões de cabos de rede"
        ],
        "ans": 3,
        "exp": "<br>Um patch panel (painel de distribuição) é um dispositivo que concentra e organiza as conexões de cabos de rede."
    },
    {
        "cat": "Switch",
        "type": "mc",
        "q": "O que é um switch de rede e qual sua principal função?",
        "opts": [
            "Dispositivo que conecta múltiplas redes diferentes através da internet",
            "Dispositivo que interconecta computadores em rede local, encaminhando frames por MAC",
            "Tipo especializado de modem para conexão de internet de alta velocidade",
            "Roteador especializado que distribui sinais wireless para toda a área"
        ],
        "ans": 1,
        "exp": "<br>Um switch (comutador) é um dispositivo de Camada 2 que conecta múltiplos computadores em uma rede local (LAN), encaminhando frames baseado em endereços MAC."
    },
    {
        "cat": "Roteador",
        "type": "mc",
        "q": "O que é um roteador e qual sua principal função?",
        "opts": [
            "Dispositivo eletrônico que amplifica e distribui sinais de rede",
            "Tipo especializado de firewall para proteger a rede interna",
            "Dispositivo que interconecta redes diferentes, encaminhando pacotes por endereço IP",
            "Servidor de armazenamento centralizado para todos os arquivos da empresa"
        ],
        "ans": 2,
        "exp": "<br>Um roteador é um dispositivo de Camada 3 que interconecta redes diferentes (LAN com WAN), encaminhando pacotes IP entre elas."
    },
    {
        "cat": "Modem",
        "type": "mc",
        "q": "O que é um modem e qual sua função?",
        "opts": [
            "Tipo de roteador especializado para conexões sem fio em toda a casa",
            "Dispositivo de armazenamento temporário de dados e cache de internet",
            "Protetor eletrônico contra descargas de energia e picos de voltagem",
            "Dispositivo que converte sinais digitais em analógicos para transmissão de internet"
        ],
        "ans": 3,
        "exp": "<br>Um modem (modulador-demodulador) converte sinais digitais dos computadores em sinais analógicos para transmissão via linhas telefônicas (modem dial-up) ou cabos coaxiais (modem a cabo), e vice-versa."
    },
    {
        "cat": "Access Point",
        "type": "mc",
        "q": "O que é um Access Point (AP) wireless e qual sua função?",
        "opts": [
            "Dispositivo que permite conexão sem fio (WiFi) para computadores e dispositivos",
            "Tipo de roteador que obriga conexão por cabo de rede exclusivamente",
            "Dispositivo eletrônico para amplificar sinais de telefone e comunicação",
            "Servidor especializado apenas em armazenamento de dados e arquivos"
        ],
        "ans": 0,
        "exp": "<br>Um Access Point (Ponto de Acesso) é um dispositivo que oferece conectividade wireless (WiFi) em uma rede."
    },
    {
        "cat": "Servidores",
        "type": "mc",
        "q": "O que é um servidor de rede e qual sua importância?",
        "opts": [
            "Computador dedicado que fornece serviços e recursos para outros computadores",
            "Tipo de computador pessoal com processador mais potente que os demais",
            "Dispositivo especializado apenas para conectar computadores à internet",
            "Programa antivírus corporativo para proteger toda a rede de vírus"
        ],
        "ans": 0,
        "exp": "<br>Um servidor de rede é um computador potente e dedicado que fornece serviços aos clientes. Pode ser: servidor de arquivos, servidor web, servidor de email, servidor DNS, etc."
    },
    {
        "cat": "Firewall",
        "type": "mc",
        "q": "O que é um firewall e qual sua função principal?",
        "opts": [
            "Tipo especializado de antivírus apenas para proteger computadores pessoais",
            "Dispositivo eletrônico para amplificar sinais de rede em toda a empresa",
            "Sistema de segurança que monitora e controla o tráfego de rede baseado em regras",
            "Servidor dedicado apenas em fazer backup e recuperação de dados"
        ],
        "ans": 2,
        "exp": "<br>Um firewall é um sistema de segurança (hardware ou software) que atua como barreira entre a rede interna e externa (internet)."
    },
    {
        "cat": "Sinais de redes",
        "type": "mc",
        "q": "O que são tipos de sinais em redes?",
        "opts": [
            "Apenas os sinais de frequência utilizada exclusivamente na internet banda larga",
            "Somente sinais transmitidos por cabos coaxiais usados em redes antigas",
            "Meios de transmissão como sinais elétricos, luminosos/ópticos e ondas de rádio para transportar dados",
            "Tipos de conexão sem fio como Wi-Fi e Bluetooth considerados isoladamente"
        ],
        "ans": 2,
        "exp": "<br>Os tipos de sinais em redes representam as formas físicas usadas para transmitir dados entre dispositivos, como sinais elétricos em cabos metálicos, sinais luminosos/ópticos em fibras ópticas e ondas eletromagnéticas em conexões sem fio."
    },
    {
        "cat": "Modos de Transmissão",
        "type": "mc",
        "q": "O que é transmissão simplex?",
        "opts": [
            "Transmissão bidirecional entre dois dispositivos de forma simultânea",
            "Tipo especial de cabo de rede com características únicas de transmissão",
            "Transmissão de dados em uma única direção, um dispositivo envia e outro recebe",
            "Protocolo criptográfico para proteger dados durante a transmissão"
        ],
        "ans": 2,
        "exp": "<br>Transmissão simplex é aquela em que a comunicação ocorre em uma única direção: um dispositivo envia os dados e o outro apenas recebe, sem possibilidade de retorno."
    },
    {
        "cat": "Modos de Transmissão",
        "type": "mc",
        "q": "O que é transmissão half-duplex?",
        "opts": [
            "Transmissão de dados em apenas uma direção entre dois computadores",
            "Transmissão bidirecional alternada, não ocorre simultaneamente entre os dispositivos",
            "Transmissão bidirecional contínua e simultânea entre os dispositivos",
            "Tipo de criptografia de dados para proteger comunicações em rede"
        ],
        "ans": 1,
        "exp": "<br>Transmissão half-duplex permite comunicação bidirecional, mas os dispositivos devem alternar: enquanto um envia, o outro recebe. Não há transmissão simultânea."
    },
    {
        "cat": "Modos de Transmissão",
        "type": "mc",
        "q": "O que é transmissão full-duplex?",
        "opts": [
            "Transmissão de dados em apenas uma direção unidireccional entre dois pontos",
            "Transmissão alternada entre dois dispositivos sem sobreposição de dados",
            "Tipo de compressão de dados para reduzir o tamanho da transmissão",
            "Transmissão bidirecional simultânea, ambos os dispositivos enviam e recebem"
        ],
        "ans": 3,
        "exp": "<br>Transmissão full-duplex permite que dois dispositivos enviem e recebam dados simultaneamente. A comunicação é bidirecional e contínua."
    },
    {
        "cat": "Cabos de Redes",
        "type": "mc",
        "q": "O que são cabos de rede?",
        "opts": [
            "Apenas cabos metálicos de cobre para conexão de dispositivos em rede",
            "Meios físicos para transmissão: coaxial, par trançado e fibra óptica",
            "Somente cabos sem blindagem ou proteção contra interferências eletromagnéticas",
            "Cabos utilizados exclusivamente para transmissão de sinais de telefone"
        ],
        "ans": 1,
        "exp": "<br>Tipos de cabos de rede incluem: cabo coaxial (transmissão de TV), par trançado (UTP, FTP, STP, SFTP — redes de computadores), e fibra óptica (longas distâncias e altas velocidades)."
    },
    {
        "cat": "Cabos de Redes",
        "type": "mc",
        "q": "O que é cabo coaxial e para que é utilizado?",
        "opts": [
            "Tipo de cabo com dois fios de cobre completamente desprotegidos",
            "Cabo de fibra óptica especializado para internet de altíssima velocidade",
            "Cabo com dois condutores e isolante, utilizado em TV e internet a cabo",
            "Cabo de conexão padrão para impressoras e periféricos de computador"
        ],
        "ans": 2,
        "exp": "<br>Cabo coaxial possui um condutor central de cobre envolto em isolante, uma malha de blindagem e um revestimento externo. Oferece boa blindagem contra interferências."
    },
    {
        "cat": "Cabos de Redes",
        "type": "mc",
        "q": "O que são cabos de par trançado e qual sua importância em redes?",
        "opts": [
            "Cabos com pares de fios entrelaçados para reduzir interferências eletromagnéticas",
            "Cabos completamente sem nenhuma proteção ou blindagem contra interferências",
            "Cabos utilizados exclusivamente para transmissão de sinais de televisão",
            "Cabos de fibra óptica para internet de altíssima velocidade em corporações"
        ],
        "ans": 0,
        "exp": "<br>Cabos de par trançado consistem em pares de fios de cobre entrelaçados. O entrelaçamento reduz interferências eletromagnéticas."
    },
    {
        "cat": "Cabos de Redes",
        "type": "mc",
        "q": "O que é cabo de fibra óptica e quais são suas vantagens?",
        "opts": [
            "Tipo de cabo coaxial melhorado com melhor blindagem contra interferências",
            "Cabo de par trançado com blindagem tripla para máxima proteção",
            "Cabo especializado apenas para redes locais de pequenas e médias empresas",
            "Cabo que utiliza luz para transmitir, com altíssima velocidade e grande alcance"
        ],
        "ans": 3,
        "exp": "<br>Fibra óptica utiliza pulsos de luz para transmitir dados através de fios de vidro ou plástico."
    },
    {
        "cat": "Cabos de Redes",
        "type": "mc",
        "q": "Qual é a diferença entre UTP, FTP, STP e SFTP em cabos de par trançado?",
        "opts": [
            "Todos possuem exatamente a mesma estrutura interna e proteção",
            "STP é utilizado apenas em cabos coaxiais especializados antigos",
            "Diferentes níveis de blindagem: UTP sem blindagem, FTP de alumínio, STP trançada",
            "Apenas UTP é recomendado e utilizado em todas as redes modernas"
        ],
        "ans": 2,
        "exp": "<br>UTP: sem blindagem, baixo custo, uso geral. FTP: blindagem de alumínio envolvendo os pares. STP: blindagem individual em cada par. SFTP: blindagem dupla (foil + trança)."
    },
    {
        "cat": "Conector Rj-45",
        "type": "mc",
        "q": "O que é um conector RJ-45 e qual sua função?",
        "opts": [
            "Tipo de conector especializado apenas para cabos coaxiais antigos",
            "Conector padronizado com 8 pinos para cabos de par trançado em Ethernet",
            "Conector óptico de alta precisão para fibra óptica de longa distância",
            "Conector modular para conexão de telefones analógicos tradicionais"
        ],
        "ans": 1,
        "exp": "<br>RJ-45 é um conector modular padronizado com 8 pinos para cabos de par trançado."
    },
    {
        "cat": "Crimpagem",
        "type": "mc",
        "q": "O que são padrões de crimpagem T568A e T568B?",
        "opts": [
            "Dois tipos diferentes de conectores RJ-45 com características distintas",
            "Marcas registradas de diferentes fabricantes especializados em cabos de rede",
            "Padrões EIA/TIA-568 que definem a ordem dos fios no conector RJ-45",
            "Versões antigas e obsoletas de protocolos de rede e comunicação"
        ],
        "ans": 2,
        "exp": "<br>T568A e T568B são padrões EIA/TIA-568 que definem a ordem dos fios de cores no conector RJ-45."
    }
];

const introQuestion = {
    cat: "AQUECIMENTO",
    type: "mc",
    q: "Qual o principal objetivo do aquecimento antes de uma partida oficial?",
    opts: ["Cansar os jogadores logo cedo", "Aquecer os músculos e prevenir lesões", "Driblar o juiz antes do apito", "Pular o intervalo"],
    ans: 1,
    exp: "<br>O aquecimento serve para preparar a musculatura e o sistema cardiovascular para a intensidade do jogo."
};