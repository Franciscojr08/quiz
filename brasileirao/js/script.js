const availableTeams = [
    { id: 'athletico_pr', name: 'Athletico-PR', img: 'img/athletico_pr.svg' },
    { id: 'atletico_mg', name: 'Atlético-MG', img: 'img/atletico_mg.svg' },
    { id: 'bahia', name: 'Bahia', img: 'img/bahia.svg' },
    { id: 'botafogo', name: 'Botafogo', img: 'img/botafogo.svg' },
    { id: 'bragantino', name: 'Bragantino', img: 'img/bragantino.svg' },
    { id: 'chapecoense', name: 'Chapecoense', img: 'img/chapecoense.svg' },
    { id: 'corinthians', name: 'Corinthians', img: 'img/corinthians.svg' },
    { id: 'coritiba', name: 'Coritiba', img: 'img/coritiba.svg' },
    { id: 'cruzeiro', name: 'Cruzeiro', img: 'img/cruzeiro.svg' },
    { id: 'flamengo', name: 'Flamengo', img: 'img/flamengo.svg' },
    { id: 'fluminense', name: 'Fluminense', img: 'img/fluminense.svg' },
    { id: 'gremio', name: 'Grêmio', img: 'img/gremio.svg' },
    { id: 'internacional', name: 'Internacional', img: 'img/internacional.svg' },
    { id: 'mirassol', name: 'Mirassol', img: 'img/mirassol.svg' },
    { id: 'palmeiras', name: 'Palmeiras', img: 'img/palmeiras.svg' },
    { id: 'remo', name: 'Remo', img: 'img/remo.svg' },
    { id: 'santos', name: 'Santos', img: 'img/santos.svg' },
    { id: 'sao_paulo', name: 'São Paulo', img: 'img/sao_paulo.svg' },
    { id: 'vasco', name: 'Vasco', img: 'img/vasco.svg' },
    { id: 'vitoria', name: 'Vitória', img: 'img/vitoria.svg' }
];

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

let deck = shuffle(questions);

let state = {
    phase: 'start',
    selectingFor: 0, 
    selectedTeams: [null, null],
    qIdx: 0, // Agora representará a rodada atual (1 a 22)
    currentQuestion: null,
    scores: [0, 0],
    turn: 0,
    answered: false,
    timer: 20,
    timerInterval: null,
    attempts: 0,
    powers: [
        { alteracao: 3, double: 3, sabotage: 3, shield: 3, block: 3, drs: 3 },
        { alteracao: 3, double: 3, sabotage: 3, shield: 3, block: 3, drs: 3 }
    ],
    usedPowerThisLap: [false, false],
    activeEffects: { 
        doubleTeam: null, 
        shieldTeams: [false, false], 
        sabotagedTeam: null,
        blockedTeam: null,
        pendingSabotagedTeam: null,
        pendingBlockedTeam: null,
        wasPassed: false,
        hiddenOptions: []
    },
    lights: [0, 0, 0, 0, 0],
    finishedQuestion: false,
    introAnswered: false,
    introSelectedIdx: null
};

const powerIcons = {
    alteracao: '🔄',
    double: '🔥',
    sabotage: '⏳',
    shield: '🧤',
    block: '🟥',
    drs: '🖥️'
};

const powerDescriptions = {
    alteracao: { title: 'Alteração', desc: 'Descarta a questão atual e saca uma nova do deck.' },
    double: { title: 'Tudo ou Nada', desc: 'Arrisque! Gol = +2 pontos, Gol Contra = -2 pontos.' },
    sabotage: { title: 'Fazer Cera', desc: 'O oponente terá apenas 10s na rodada dele (na PRÓXIMA rodada).' },
    shield: { title: 'Goleirão', desc: 'Evita sofrer gol contra se o tempo acabar.' },
    block: { title: 'Cartão Vermelho', desc: 'O oponente não poderá usar poderes na PRÓXIMA rodada.' },
    drs: { title: 'VAR', desc: 'O juiz analisa e elimina duas alternativas incorretas.' }
};

function render() {
    const app = document.getElementById('app');
    if (state.phase === 'start') renderStart(app);
    else if (state.phase === 'selection') renderSelection(app);
    else if (state.phase === 'intro') renderIntro(app);
    else if (state.phase === 'pre-race') renderPreRace(app);
    else if (state.phase === 'lights') renderLights(app);
    else if (state.phase === 'game') renderGame(app);
    else if (state.phase === 'end') renderEnd(app);
}

function renderStart(app) {
    app.innerHTML = `
        <div class="start-screen-container">
            <div class="main-banner">
                <div class="pre-title">TEMPORADA 2026</div>
                <h1 class="main-title">CAMPEONATO DE REVISÃO</h1>
                <div class="post-title">REDES & SEGURANÇA</div>
            </div>
            
            <div class="rules-card">
                <h3>📋 MANUAL DO TREINADOR (PODERES & ESTRATÉGIAS)</h3>
                <div class="powers-guide-list">
                    ${Object.entries(powerDescriptions).map(([key, info]) => `
                        <div class="guide-item">
                            <span class="guide-icon">${powerIcons[key]}</span>
                            <div class="guide-info">
                                <b>${info.title}</b>
                                <p>${info.desc}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <button class="kickoff-btn" onclick="goToSelection()">
                <span>ESCOLHER TIMES</span>
                <small>KICK-OFF</small>
            </button>
        </div>
    `;
}

function goToSelection() {
    state.phase = 'selection';
    render();
}

function selectTeam(teamIdx) {
    const team = availableTeams[teamIdx];
    if (state.selectedTeams.includes(team)) return;

    state.selectedTeams[state.selectingFor] = team;
    
    if (state.selectingFor === 0) {
        state.selectingFor = 1;
    } else {
        state.phase = 'intro';
    }
    render();
}
function renderSelection(app) {
    const groupName = state.selectingFor === 0 ? "GRUPO 1" : "GRUPO 2";
    app.innerHTML = `
        <div class="intro-screen" style="max-height: 90vh; overflow-y: auto;">
            <div class="main-banner">
                <div class="pre-title">${groupName}</div>
                <h1 class="main-title">ESCOLHA SEU TIME</h1>
                <div class="post-title">CONVOCANDO O ELENCO</div>
            </div>

            <div class="teams-grid">
                ${availableTeams.map((team, idx) => {
                    const isSelected = state.selectedTeams.includes(team);
                    return `
                        <div class="team-select-card ${isSelected ? 'disabled' : ''}" 
                             onclick="${isSelected ? '' : `selectTeam(${idx})`}">
                            <img src="${team.img}" class="team-img-select" alt="${team.name}">
                            <div class="team-name-select">${team.name}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderIntro(app) {
    const q = introQuestion;
    app.innerHTML = `
        <div class="intro-screen">
            <h1 class="racing-title">AQUECIMENTO</h1>
            
            <div class="question-card" style="margin-bottom: 20px;">
                <span class="cat-tag">${q.cat}</span>
                <p style="font-size: 1.1rem; font-weight: 900; margin-bottom: 15px;">${q.q}</p>
                
                <div class="options-grid">
                    ${q.opts.map((o, i) => {
                        const letter = String.fromCharCode(65 + i);
                        let className = 'option-btn';
                        if (state.introAnswered) {
                            if (i === q.ans) className += ' correct';
                            else if (i === state.introSelectedIdx) className += ' wrong';
                        }
                        return `
                            <button class="${className}" id="intro-opt-${i}" onclick="answerIntro(${i})" 
                                ${state.introAnswered ? 'disabled' : ''}>
                                <strong>${letter})</strong> ${o}
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>

            <div id="intro-feedback" style="text-align: center; min-height: 50px;">
                ${state.introAnswered ? `
                    <div style="color: ${state.introSelectedIdx === q.ans ? '#2e7d32' : '#c62828'}; font-family: 'Orbitron'; font-weight: 900; font-size: 1.2rem;">
                        ${state.introSelectedIdx === q.ans ? '⚽ GOL! CORRETO!' : '❌ FORA! INCORRETO!'} ${q.exp}
                    </div>
                ` : ''}
            </div>

            ${state.introAnswered ? `
                <button class="start-btn" onclick="goToPreRace()" style="background: #2e7d32; color: #fff; margin-top: 20px;">ENTRAR EM CAMPO</button>
            ` : ''}
        </div>
    `;
}

function renderPreRace(app) {
    app.innerHTML = `
        <div class="intro-screen" style="text-align: center;">
            <h1 class="racing-title">VESTIÁRIO</h1>
            <div class="info-card" style="text-align: center; border-top: none; border-bottom: 5px solid #ffd600;">
                <p style="font-size: 1.5rem; font-weight: 900; font-family: 'Orbitron';">SÓ VITÓRIA INTERESSA! PREPARE O TIME!</p>
            </div>
            <button class="start-btn" onclick="startLights()" style="padding: 25px 60px; font-size: 2.5rem;">BOLA PRO JOGO</button>
        </div>
    `;
}

function renderLights(app) {
    app.innerHTML = `
        <div class="intro-screen">
            <h2 class="racing-title" style="font-size: 2.5rem; text-shadow: none;">PREPARAR...</h2>
            <div class="lights-container">
                ${state.lights.map(l => `<div class="light ${l ? 'red' : ''}"></div>`).join('')}
            </div>
        </div>
    `;
}

function renderGame(app) {
    if (!state.currentQuestion) state.currentQuestion = deck.pop();
    const q = state.currentQuestion;
    const team = state.turn;
    const t0 = state.selectedTeams[0];
    const t1 = state.selectedTeams[1];
    
    const activeMessages = [];
    if (state.activeEffects.doubleTeam === state.turn) activeMessages.push('<span class="status-alert">🔥 PRESSÃO: GOL VALE DOBRO!</span>');
    if (state.activeEffects.sabotagedTeam === state.turn) activeMessages.push('<span class="status-alert">⏳ CERA: TIME LENTO!</span>');
    if (state.activeEffects.shieldTeams[state.turn]) activeMessages.push('<span class="status-alert">🧤 DEFESA: PAREDÃO ATIVO</span>');
    if (state.activeEffects.blockedTeam === state.turn) activeMessages.push('<span class="status-alert">🟥 EXPULSO: SEM PODERES</span>');
    if (state.activeEffects.pendingSabotagedTeam !== null) activeMessages.push('<span class="status-info">📋 ESTRATÉGIA: CERA PREPARADA!</span>');
    if (state.activeEffects.pendingBlockedTeam !== null) activeMessages.push('<span class="status-info">⚖️ ÁRBITRO: CARTÃO MARCADO!</span>');
    if (state.activeEffects.wasPassed) activeMessages.push('<span class="status-alert">⚽ CONTRA-ATAQUE: DOBRO!</span>');

    const hasPower = activeMessages.length > 0;
    const statusContent = hasPower ? activeMessages.join(' • ') : '<span class="status-neutral">BOLA ROLANDO - JOGO LIMPO</span>';

    app.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
            <div class="lap-counter">RODADA ${state.qIdx + 1} / ${questions.length}</div>
        </div>

        <div class="team-comparison">
            <div class="team-card rubro-side ${team === 0 ? 'active' : ''}">
                <div class="team-name">${t0.name}</div>
                <img src="${t0.img}" class="team-img" alt="${t0.name}">
            </div>
            
            <div class="score-display">
                ${state.scores[0]} <span class="scoreboard-vs">X</span> ${state.scores[1]}
            </div>

            <div class="team-card alvi-side ${team === 1 ? 'active' : ''}">
                <img src="${t1.img}" class="team-img" alt="${t1.name}">
                <div class="team-name">${t1.name}</div>
            </div>
        </div>
        
        <div class="timer-container">
            <div class="match-clock">00:${Math.ceil(state.timer).toString().padStart(2, '0')}</div>
        </div>

        <div class="status-msg-container ${hasPower ? 'active-power' : ''}">
            <div class="status-msg">
                ${statusContent}
            </div>
        </div>

        <div class="question-card ${state.answered && !state.correct ? 'shake' : ''}">
            <span class="cat-tag">${q.cat}</span>
            <p style="font-size: 1.1rem; font-weight: 900; margin-bottom: 10px;">${q.q}</p>
            
            <div class="options-grid">
                ${q.opts.map((o, i) => {
                    const letter = String.fromCharCode(65 + i);
                    const isHidden = state.activeEffects.hiddenOptions.includes(i);
                    return `
                        <button class="option-btn" id="opt-${i}" onclick="answerMC(${i})" 
                            ${state.answered || isHidden ? 'disabled' : ''} 
                            style="${isHidden ? 'visibility: hidden;' : ''}">
                            <strong>${letter})</strong> ${o}
                        </button>
                    `;
                }).join('')}
            </div>
        </div>

        ${!state.finishedQuestion ? `
            <div class="info-card">
                <h3>📋 BANCO DE RESERVAS (ESTRATÉGIAS):</h3>
                <div class="powers-grid">
                    ${Object.keys(powerIcons).map(p => {
                        const isRestricted = state.attempts > 0 && (p === 'alteracao' || p === 'sabotage' || p === 'block');
                        const count = state.powers[state.turn][p];
                        return `
                            <button class="power-item" onclick="usePower('${p}')" 
                                ${canUsePower(p) ? '' : 'disabled'} 
                                style="${isRestricted ? 'display: none;' : ''}">
                                <div class="power-icon-lg">${powerIcons[p]}</div>
                                <div class="power-text">
                                    <b>${powerDescriptions[p].title} (${count})</b>
                                </div>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        ` : ''}

        ${state.finishedQuestion ? `
            <div style="text-align: center;">
                <button class="next-btn" onclick="nextQuestion()" style="padding: 10px 30px; font-size: 1.2rem; margin-top: 15px;">PRÓXIMA RODADA →</button>
            </div>
        ` : ''}

        <div id="feedback" style="margin-top: 10px; text-align: center; min-height: 25px;"></div>
    `;
}

function renderEnd(app) {
    const [s0, s1] = state.scores;
    const t0 = state.selectedTeams[0];
    const t1 = state.selectedTeams[1];
    const isDraw = s0 === s1;
    const winnerTeam = s0 > s1 ? t0 : (s1 > s0 ? t1 : null);
    const bgImg = isDraw ? 'img/empate.png' : 'img/campeao.png';
    
    app.innerHTML = `
        <div class="end-screen" style="
            background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('${bgImg}') center/cover;
            padding: 40px;
            border-radius: 10px;
            text-align: center;
            min-height: 850px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            border: 5px solid #ffd600;
            position: relative;
            overflow: hidden;
            animation: fadeIn 1s ease-out;
        ">
            <!-- Texto de Fundo Estilizado -->
            <div style="position: absolute; top: 20px; width: 100%; font-family: 'Orbitron'; color: rgba(255,255,255,0.05); font-size: 10rem; font-weight: 900; z-index: 0; white-space: nowrap; pointer-events: none;">
                FINAL SCORE FINAL SCORE
            </div>

            <div style="z-index: 1; width: 100%;">
                ${isDraw ? `
                    <h1 class="racing-title" style="color: #fff; text-shadow: 3px 3px 0px #003893; border-bottom: 4px solid #ffd600; width: auto; padding: 0 50px 10px; margin-bottom: 40px; display: inline-block; font-family: 'Orbitron';">
                        ${isDraw ? 'RESULTADO FINAL' : 'RESULTADO FINAL'}
                    </h1>
                ` : `
                    <div style="font-family: 'Orbitron'; color: #ffd600; font-size: 2rem; letter-spacing: 8px; margin-bottom: 45px; font-weight: 900; text-shadow: 3px 3px 0px #003893;">🏆 VENCEDOR 🏆</div>
                `}
                
                ${winnerTeam ? `
                    <div class="winner-podium" style="margin-bottom: 40px;">
                        <img src="${winnerTeam.img}" style="width: 280px; height: 280px; object-fit: contain; filter: drop-shadow(0 0 40px #ffd600); animation: float 3s infinite ease-in-out;" alt="${winnerTeam.name}">
                        <h2 style="font-size: 4.5rem; color: #fff; font-family: 'Orbitron'; text-transform: uppercase; text-shadow: 4px 4px 0px #003893; margin-top: 20px;">
                            ${winnerTeam.name}
                        </h2>
                    </div>
                ` : `
                    <div style="margin-bottom: 50px;">
                        <h2 style="font-size: 7rem; color: #fff; font-family: 'Orbitron'; text-shadow: 6px 6px 0px #c62828;">EMPATE</h2>
                        <div style="display: flex; justify-content: center; gap: 80px; margin-top: 30px;">
                            <img src="${t0.img}" style="width: 150px; height: 150px; filter: drop-shadow(0 0 15px rgba(255,255,255,0.3));" alt="">
                            <img src="${t1.img}" style="width: 150px; height: 150px; filter: drop-shadow(0 0 15px rgba(255,255,255,0.3));" alt="">
                        </div>
                    </div>
                `}

                <!-- Placar Estilo 'Score Strip' de TV -->
                <div class="score-strip" style="
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    margin: 0 auto;
                    background: rgba(0, 29, 70, 0.95);
                    border: 3px solid #ffd600;
                    border-radius: 10px;
                    width: fit-content;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.9);
                    transform: skew(-10deg);
                ">
                    <div style="padding: 20px 50px; text-align: right; transform: skew(10deg);">
                        <div style="color: #fff; font-family: 'Orbitron'; font-size: 1.2rem; font-weight: 900;">${t0.name}</div>
                        <div style="font-size: 6rem; font-weight: 900; color: ${winnerTeam === t0 ? '#ffd600' : '#fff'}; font-family: 'Orbitron'; line-height: 1;">${s0}</div>
                    </div>
                    
                    <div style="width: 4px; height: 120px; background: #ffd600; margin: 0 10px;"></div>
                    
                    <div style="padding: 20px 50px; text-align: left; transform: skew(10deg);">
                        <div style="color: #fff; font-family: 'Orbitron'; font-size: 1.2rem; font-weight: 900;">${t1.name}</div>
                        <div style="font-size: 6rem; font-weight: 900; color: ${winnerTeam === t1 ? '#ffd600' : '#fff'}; font-family: 'Orbitron'; line-height: 1;">${s1}</div>
                    </div>
                </div>

                <button class="start-btn" onclick="restartRace()" style="
                    margin-top: 60px; 
                    padding: 20px 80px; 
                    font-size: 2rem; 
                    background: #ffd600;
                    color: #001d46;
                    border: none;
                    border-radius: 5px;
                    font-family: 'Orbitron';
                    font-weight: 900;
                    cursor: pointer;
                    box-shadow: 6px 6px 0px #003893;
                    transition: all 0.1s;
                    text-transform: uppercase;
                ">NOVA PARTIDA</button>
            </div>
        </div>
        
        <style>
            @keyframes float {
                0%, 100% { transform: translateY(0) scale(1); }
                50% { transform: translateY(-30px) scale(1.05); }
            }
        </style>
    `;
}

function startIntro() {
    state.phase = 'intro';
    render();
}

function answerIntro(idx) {
    if (state.introAnswered) return;
    state.introSelectedIdx = idx;
    state.introAnswered = true;
    render();
}

function goToPreRace() {
    state.phase = 'pre-race';
    render();
}

function startLights() {
    state.phase = 'lights';
    render();
    let light = 0;
    const itv = setInterval(() => {
        if (light < 5) {
            state.lights[light] = 1;
            render();
            light++;
        } else {
            clearInterval(itv);
            setTimeout(() => {
                state.lights = [0, 0, 0, 0, 0];
                state.phase = 'game';
                startTimer();
                render();
            }, 1000);
        }
    }, 800);
}

function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    const isSabotaged = state.activeEffects.sabotagedTeam === state.turn;
    state.timer = isSabotaged ? 10 : 20;
    state.timerInterval = setInterval(() => {
        state.timer -= 0.1;
        if (state.timer <= 0) {
            state.timer = 0;
            clearInterval(state.timerInterval);
            timeOut();
        }
        const clock = document.querySelector('.match-clock');
        if (clock) clock.textContent = `00:${Math.ceil(state.timer).toString().padStart(2, '0')}`;
    }, 100);
}

function timeOut() {
    const q = state.currentQuestion;
    if (state.attempts === 0) {
        state.attempts = 1;
        state.turn = 1 - state.turn;
        startTimer();
        render();
        showFeedback(">> SUBSTITUIÇÃO! VEZ DO OPONENTE <<", false);
    } else {
        state.answered = true;
        if (!state.activeEffects.shieldTeams[0]) state.scores[0]--;
        if (!state.activeEffects.shieldTeams[1]) state.scores[1]--;
        
        state.finishedQuestion = true;
        render();

        let msg = `❌ GOL CONTRA! AMBOS PERDEM 1 PONTO! A correta: ${q.opts[q.ans]}. ${q.exp}`;
        if (state.activeEffects.shieldTeams[0] || state.activeEffects.shieldTeams[1]) {
            msg = `>> DEFESAÇA! PONTOS SALVOS PELO GOLEIRO. A correta: ${q.opts[q.ans]}. ${q.exp}`;
            showFeedback(msg, true);
        } else {
            showFeedback(msg, false);
        }
    }
}

function answerMC(idx) {
    if (state.answered) return;
    clearInterval(state.timerInterval);
    state.answered = true;
    const q = state.currentQuestion;
    const isCorrect = idx === q.ans;
    state.correct = isCorrect;

    let basePoints = state.activeEffects.wasPassed ? 2 : 1;
    let points = (state.activeEffects.doubleTeam === state.turn) ? basePoints * 2 : basePoints;
    
    if (isCorrect) {
        state.scores[state.turn] += points;
        state.finishedQuestion = true;
        render();
        showFeedback(`⚽ GOOOOL!!! (+${points} pts): ${q.exp}`, true);
    } else {
        if (state.activeEffects.doubleTeam === state.turn) state.scores[state.turn] -= 2;
        if (state.attempts === 0) {
            state.attempts = 1;
            state.turn = 1 - state.turn;
            state.answered = false;
            render();
            showFeedback(`❌ CHUTOU PRA FORA! Contra-ataque...`, false);
            setTimeout(() => {
                const fb = document.getElementById('feedback');
                if(fb) fb.innerHTML = '';
                startTimer();
            }, 1500);
        } else {
            if (!state.activeEffects.shieldTeams[0]) state.scores[0]--;
            if (!state.activeEffects.shieldTeams[1]) state.scores[1]--;
            state.finishedQuestion = true;
            render();
            
            let msg = `❌ GOL CONTRA! <br> AMBOS PERDEM 1 PONTO. <br> A correta: ${q.opts[q.ans]}`;
            if (state.activeEffects.shieldTeams[0] || state.activeEffects.shieldTeams[1]) {
                msg = `>> DEFESAÇA! GOLEIRO SALVOU O PONTO. <br> A correta: ${q.opts[q.ans]}`;
                showFeedback(msg, true);
            } else {
                showFeedback(msg, false);
            }
        }
    }
}

function nextQuestion() {
    const activeSabotage = state.activeEffects.pendingSabotagedTeam;
    const activeBlock = state.activeEffects.pendingBlockedTeam;

    state.qIdx++;
    state.turn = state.qIdx % 2;
    state.attempts = 0;
    state.answered = false;
    state.finishedQuestion = false;
    state.usedPowerThisLap = [false, false];
    
    state.currentQuestion = deck.pop();

    state.activeEffects = { 
        doubleTeam: null, 
        shieldTeams: [false, false], 
        sabotagedTeam: activeSabotage,
        blockedTeam: activeBlock,
        pendingSabotagedTeam: null,
        pendingBlockedTeam: null,
        wasPassed: false,
        hiddenOptions: []
    };

    if (state.qIdx >= questions.length || !state.currentQuestion) state.phase = 'end';
    else startTimer();
    render();
}

function usePower(power) {
    if (!canUsePower(power)) return;
    state.powers[state.turn][power]--;
    state.usedPowerThisLap[state.turn] = true;
    
    if (power === 'alteracao') {
        if (deck.length > 0) {
            const oldQ = state.currentQuestion;
            state.currentQuestion = deck.pop();
            deck.unshift(oldQ); // Devolve a questão antiga para o fundo do deck
            showFeedback(">> SUBSTITUIÇÃO! NOVA PERGUNTA EM CAMPO <<", true);
            startTimer();
        } else {
            showFeedback(">> SEM MAIS PERGUNTAS DISPONÍVEIS PARA TROCA! <<", false);
            state.powers[state.turn][power]++; 
        }
    } else if (power === 'double') {
        state.activeEffects.doubleTeam = state.turn;
    } else if (power === 'sabotage') {
        state.activeEffects.pendingSabotagedTeam = 1 - state.turn;
        showFeedback(">> ESTRATÉGIA: CERA PREPARADA! <<", true);
    } else if (power === 'shield') {
        state.activeEffects.shieldTeams[state.turn] = true;
    } else if (power === 'block') {
        state.activeEffects.pendingBlockedTeam = 1 - state.turn;
        showFeedback(">> ÁRBITRO: CARTÃO VERMELHO PREPARADO! <<", true);
    } else if (power === 'drs') {
        const q = state.currentQuestion;
        const incorrectIndices = q.opts.map((_, i) => i).filter(i => i !== q.ans);
        state.activeEffects.hiddenOptions = shuffle(incorrectIndices).slice(0, 2);
        showFeedback(">> VAR: ANALISANDO LANCE... OPÇÕES REMOVIDAS! <<", true);
    }
    render();
}

function canUsePower(power) {
    if (state.phase !== 'game' || state.answered || state.finishedQuestion) return false;
    if (state.usedPowerThisLap[state.turn]) return false;
    if (state.activeEffects.blockedTeam === state.turn) return false;
    
    if (state.attempts > 0 && (power === 'alteracao' || power === 'sabotage' || power === 'block')) return false;
    
    return state.powers[state.turn][power] > 0;
}

function showFeedback(msg, isCorrect) {
    const fb = document.getElementById('feedback');
    if (fb) fb.innerHTML = `<div style="color: ${isCorrect ? '#2e7d32' : '#c62828'}; font-family: 'Orbitron'; font-weight: 900; font-size: 1.2rem;">${msg}</div>`;
    if (!isCorrect) document.querySelector('.question-card')?.classList.add('shake');
}

function restartRace() {
    deck = shuffle(questions);
    state = {
        phase: 'start', 
        selectingFor: 0,
        selectedTeams: [null, null],
        qIdx: 0, 
        currentQuestion: null,
        scores: [0, 0], 
        turn: 0, 
        answered: false,
        timer: 20, 
        timerInterval: null, 
        attempts: 0,
        powers: [
            { alteracao: 3, double: 3, sabotage: 3, shield: 3, block: 3, drs: 3 },
            { alteracao: 3, double: 3, sabotage: 3, shield: 3, block: 3, drs: 3 }
        ],
        usedPowerThisLap: [false, false],
        activeEffects: { 
            doubleTeam: null, 
            shieldTeams: [false, false], 
            sabotagedTeam: null,
            blockedTeam: null,
            pendingSabotagedTeam: null,
            pendingBlockedTeam: null,
            wasPassed: false,
            hiddenOptions: []
        },
        lights: [0, 0, 0, 0, 0],
        finishedQuestion: false,
        introAnswered: false,
        introSelectedIdx: null
    };
    render();
}

render();