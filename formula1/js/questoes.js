const questions = [
    {
        cat: "SSH",
        type: "mc",
        q: "O que SSH significa e qual sua principal função?",
        opts: ["Secure Shell — acesso remoto seguro via linha de comando","Simple Security Host — acesso a arquivos", "System Shell Handler — gerenciar processos locais", "Safe Socket Hub — transferência de dados"],
        ans: 0,
        exp: "SSH (Secure Shell) é um protocolo que permite acesso remoto seguro a outro computador."
    },
    {
        cat: "VPN",
        type: "mc",
        q: "Qual comando Linux mostra o IP público da máquina?",
        opts: ["ip a", "ifconfig", "netstat -r", "curl ifconfig.me"],
        ans: 3,
        exp: "O comando 'curl ifconfig.me' consulta um serviço externo que retorna o IP público."
    },
    {
        cat: "Firewall",
        type: "mc",
        q: "Qual é a diferença principal entre IDS e IPS?",
        opts: ["IDS detecta e alerta, IPS detecta e bloqueia ativamente","IDS bloqueia ataques, IPS apenas detecta", "IDS é para redes, IPS é para hosts", "São a mesma coisa com nomes differentes"],
        ans: 0,
        exp: "IDS monitora e alerta. IPS bloqueia o tráfego malicioso ativamente."
    },
    {
        cat: "Wireshark",
        type: "mc",
        q: "Para que serve o filtro 'http' no Wireshark?",
        opts: ["Captura apenas pacotes de DNS", "Mostra apenas tráfego do protocolo HTTP", "Filtra por endereço IP", "Bloqueia pacotes criptografados"],
        ans: 1,
        exp: "O filtro 'http' exibe apenas os pacotes do protocolo HTTP."
    },
    {
        cat: "Proxy",
        type: "mc",
        q: "Qual a diferença entre proxy direto (forward) e proxy reverso?",
        opts: ["Não há diferença prática","Forward é mais lento; reverso é mais rápido", "Forward protege o cliente; reverso protege o servidor", "Forward é para HTTPS; reverso é para HTTP"],
        ans: 2,
        exp: "Forward protege o cliente; reverso protege o servidor."
    },
    {
        cat: "Snort",
        type: "mc",
        q: "Qual arquivo contém as regras locais do Snort no Ubuntu?",
        opts: ["/etc/snort/snort.conf", "/etc/snort/rules/local.rules", "/usr/share/snort/rules.conf", "/var/log/snort/alerts"],
        ans: 1,
        exp: "As regras personalizadas ficam em /etc/snort/rules/local.rules."
    },
    {
        cat: "IDS/IPS",
        type: "mc",
        q: "Qual comando ativa o Snort em modo IPS usando NFQUEUE?",
        opts: ["sudo snort -A console -i wlp2s0 -c /etc/snort/snort.conf", "sudo snort -Q --daq nfq -i wlp2s0 -c /etc/snort/snort.conf", "sudo snort --ips --block -c /etc/snort/snort.conf", "sudo iptables -I DOCKER-USER -j ACCEPT"],
        ans: 1,
        exp: "O modo IPS usa -Q com --daq nfq para interceptar pacotes."
    },
    {
        cat: "Wireshark",
        type: "mc",
        q: "Você captura tráfego e vê uma senha em texto claro. Qual protocolo provavelmente está sendo usado?",
        opts: ["HTTP", "HTTPS", "SSH", "TLS 1.3"],
        ans: 0,
        exp: "HTTP não criptografa dados."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Em uma arquitetura de segurança, qual elemento é responsável por filtrar o acesso dos usuários à internet?",
        opts: ["Firewall", "Proxy", "IDS", "Siem"],
        ans: 1,
        exp: "O proxy filtra o conteúdo na rede."
    },
    {
        cat: "SSH",
        type: "mc",
        q: "Qual comando para conectar via ssh?",
        opts: ["ssh ip@usuario", "ssh usuario@ip", "ssh usuario@senha", "ssh ip@senha"],
        ans: 1,
        exp: "O SCP usa a usuário e ip e depois pede a senha"
    },
    {
        cat: "VPN",
        type: "mc",
        q: "Ao conectar uma VPN, o que muda na comunicação do usuário com a internet?",
        opts: ["Apenas o DNS muda", "O IP público aparente passa a ser o do servidor VPN", "A velocidade sempre aumenta", "Os sites bloqueados ficam acessíveis sem criptografia"],
        ans: 1,
        exp: "Sites externos veem o IP do servidor VPN."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Qual alternativa está INCORRETA?",
        opts: ["Proxy filtra acesso à internet", "IDS bloqueia automaticamente todos os ataques", "Firewall protege borda da rede", "SIEM correlaciona eventos"],
        ans: 1,
        exp: "O IDS que bloqueia automaticamente as tentativas de ataques."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Qual elemento pode reduzir consumo de banda e melhorar desempenho além de segurança?",
        opts: ["Proxy", "Honeypot", "Firewall", "IPS"],
        ans: 0,
        exp: "O proxy filtra o conteúdo e pode reduzir a banda com balanceamento de carga."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Qual combinação está correta em relação às funções?",
        opts: ["Proxy → criptografia", "Honeypot → bloqueio de acesso", "VPN → filtragem de conteúdo", "Firewall → controle de tráfego"],
        ans: 3,
        exp: "O Firewall que controla o que entra e sai da rede"
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Qual tecnologia protege acessos remotos criando um túnel criptografado entre o usuário e a rede corporativa?",
        opts: ["Proxy", "Firewall", "VPN", "SSH"],
        ans: 2,
        exp: "A VPN que é responsável por criar o tunelamento."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Um Malware passou pelo firewall, pelo proxy e chegou ao endpoint. Qual linha de defesa é capaz de impedir sua execução?",
        opts: ["Antivírus", "DMZ", "Honeypot", "Honeynet"],
        ans: 0,
        exp: "A última barreira é o antivírus no dispositivo."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Uma empresa quer expor um servidor web sem comprometer a rede interna. Qual solução é mais adequada?",
        opts: ["VPN", "DMZ", "SIEM", "PROXY"],
        ans: 1,
        exp: "A zona desmilitarizada que isola os servidores públicos."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Qual tecnologia é responsável por monitorar o tráfego interno da rede e detectar atividades suspeitas?",
        opts: ["Firewall", "Proxy", "Owasp", "IDS/IPS"],
        ans: 3,
        exp: "O IDS e IPS que detectam as atividades suspeitas."
    },
    {
        cat: "SSH",
        type: "mc",
        q: "Qual alternativa descreve corretamente o SSH?",
        opts: ["Não utiliza autenticação", "Funciona apenas em redes locais", "Criptografa a comunicação entre cliente e servidor", "Substitui completamente o firewall"],
        ans: 2,
        exp: "SSH é responsável por criptografar a comunicação entre o cliente e o servidor para poder realizar o acesso."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Em um acesso remoto de dados confidenciais usando um Wi-Fi público, como garantir a confidencialidade dessa comunicação?",
        opts: ["Via VPN", "Com o Proxy Transparente", "Usando o Antivírus de Rede", "Monitorando via SIEM"],
        ans: 0,
        exp: "A VPN cria um tunelamento na conexão garantindo a segurança dos dados."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Qual tecnologia tem como objetivo enganar atacantes para estudar seu comportamento?",
        opts: ["IDS", "Honeynet", "Firewall", "Proxy"],
        ans: 1,
        exp: "Honeynet cria uma rede falsa para monitorar os atacantes e enganá-los."
    },
    {
        cat: "Redes",
        type: "mc",
        q: "Se um ataque passa pelo firewall, qual elemento ainda pode detectá-lo dentro da rede?",
        opts: ["IDS/IPS", "Honeynet", "DMZ", "Proxy"],
        ans: 1,
        exp: "O IDS/IPS consegue deletecar as anomalias e tudo que acontece na rede."
    },
];

const introQuestion = {
    cat: "TESTE",
    type: "mc",
    q: "Qual o principal objetivo da Volta de Apresentação?",
    opts: ["Ir o mais rápido possível", "Aquecer pneus e freios", "Ultrapassar os adversários", "Parar no pit stop"],
    ans: 1,
    exp: "A volta de apresentação serve para aquecer pneus e freios e posicionar os carros no grid."
};