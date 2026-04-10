# 🎮 Hub de Quizes Interativos: Redes & Segurança

Este projeto consiste em dois jogos de quiz competitivos e temáticos, desenvolvidos com tecnologias web puras (HTML, CSS e JS), focados na revisão de conteúdos técnicos de forma gamificada.

---

## 📁 Os Jogos

### 1. ⚽ Brasileirão (Fundamentos de Redes)
Um quiz ambientado no universo do futebol brasileiro, simulando uma transmissão de TV.
- **Localização:** `/brasileirao`
- **Temas:** Topologias de rede, endereçamento IP, MAC, DHCP, cabeamento e infraestrutura física.
- **Mecânicas:** Seleção de times, sistema de turnos e "Poderes do Banco de Reservas" (VAR, Cartão Vermelho, Fazer Cera, etc.).

### 2. 🏎️ Formula 1 (Segurança de Redes)
Um simulador de corrida competitiva focado na disputa entre Ferrari e McLaren.
- **Localização:** `/formula1`
- **Temas:** SSH, VPN, Firewall, Wireshark, Proxy, Snort, IDS/IPS e Defesa de Perímetro.
- **Mecânicas:** Disputa por voltas (laps), cronômetro regressivo e estratégias de "Pit Stop" (DRS, Sabotagem, Escudo, etc.).

---

## 📝 Como Adicionar Novas Questões

Para expandir o banco de dados de perguntas ou atualizar o conteúdo acadêmico, você deve editar o arquivo de questões específico de cada jogo. **É fundamental manter a estrutura do array `questions` para que o jogo funcione corretamente.**

### 📍 Localização dos Arquivos:
*   **Brasileirão:** `brasileirao/js/questoes.js`
*   **Formula 1:** `formula1/js/questoes.js`

### 🛠️ Formato da Questão:
Adicione novos itens ao array seguindo este padrão:

```javascript
{
    "cat": "NOME_DA_CATEGORIA",
    "type": "mc", // Tipo: Múltipla Escolha
    "q": "Texto da sua pergunta aqui?",
    "opts": [
        "Alternativa 0",
        "Alternativa 1",
        "Alternativa 2",
        "Alternativa 3"
    ],
    "ans": 0, // Índice da resposta correta (0, 1, 2 ou 3)
    "exp": "Explicação técnica que aparecerá após o jogador responder."
}
```

---

## 🛠️ Tecnologias Utilizadas
- **Frontend:** HTML5 e CSS3 (com uso intensivo de transformações `skew` para estética esportiva).
- **Lógica:** JavaScript Vanilla (ES6+) com gerenciamento de estado centralizado.
- **Tipografia:** Google Fonts (*Orbitron*, *Inter* e *Titillium Web*).

---

Desenvolvido por Francisco Santos para fins educacionais.