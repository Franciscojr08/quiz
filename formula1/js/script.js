function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

let shuffled = shuffle(questions).slice(0, 22);

let state = {
    phase: 'start',
    qIdx: 0,
    scores: [0, 0],
    turn: 0,
    answered: false,
    timer: 20,
    timerInterval: null,
    attempts: 0,
    powers: [
        { pass: 2, double: 2, sabotage: 2, shield: 2, block: 2, drs: 2 },
        { pass: 2, double: 2, sabotage: 2, shield: 2, block: 2, drs: 2 }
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
    pass: '⏩',
    double: '🔥',
    sabotage: '☢️',
    shield: '🛡️',
    block: '🚫',
    drs: '🏎️'
};

const powerDescriptions = {
    pass: { title: 'Passar', desc: 'Pula sua vez. Se o oponente acertar, ele ganha 2 pontos!' },
    double: { title: 'Dobro ou Nada', desc: 'Arrisque! Acerto = +2 pontos, Erro = -2 pontos.' },
    sabotage: { title: 'Sabotagem', desc: 'O oponente terá apenas 10s na rodada dele (na PRÓXIMA volta).' },
    shield: { title: 'Escudo', desc: 'Evita perder 1 ponto se o tempo acabar.' },
    block: { title: 'Bloqueio', desc: 'O oponente não poderá usar poderes na PRÓXIMA volta.' },
    drs: { title: 'DRS (Asa Móvel)', desc: 'Elimina duas alternativas incorretas da questão atual.' }
};

const teamImages = [
    'https://images.seeklogo.com/logo-png/5/1/ferrari-logo-png_seeklogo-53764.png',
    'https://static.vecteezy.com/ti/vetor-gratis/p1/20500645-mclaren-marca-logotipo-carro-simbolo-nome-laranja-e-preto-projeto-britanico-automovel-ilustracao-com-laranja-fundo-gratis-vetor.jpg'
];

function render() {
    const app = document.getElementById('app');
    if (state.phase === 'start') renderStart(app);
    else if (state.phase === 'intro') renderIntro(app);
    else if (state.phase === 'pre-race') renderPreRace(app);
    else if (state.phase === 'lights') renderLights(app);
    else if (state.phase === 'game') renderGame(app);
    else if (state.phase === 'end') renderEnd(app);
}

function renderStart(app) {
    app.innerHTML = `
        <div class="intro-screen">
            <h1 class="racing-title">GP - REVISÃO</h1>
            
            <div class="info-card">
                <h3>🏁 EQUIPES NA PISTA:</h3>
                <div class="team-comparison">
                    <div class="team-card ferrari-theme">
                        <img src="${teamImages[0]}" class="team-img" alt="Ferrari">
                        <div class="team-name">SCUDERIA FERRARI</div>
                    </div>
                    <div style="font-family: 'Orbitron'; font-weight: 900; font-size: 2rem; font-style: italic;">VS</div>
                    <div class="team-card mclaren-theme">
                        <img src="${teamImages[1]}" class="team-img" alt="McLaren">
                        <div class="team-name">MCLAREN RACING</div>
                    </div>
                </div>
            </div>

            <div class="info-card">
                <h3>🛠️ GUIA DE PODERES (PIT STOP):</h3>
                <div class="powers-grid">
                    ${Object.entries(powerDescriptions).map(([key, info]) => `
                        <div class="power-item" style="cursor: default;">
                            <div class="power-icon-lg">${powerIcons[key]}</div>
                            <div class="power-text">
                                <b>${info.title}</b>
                                <p>${info.desc}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <button class="start-btn" onclick="startIntro()">START GO</button>
        </div>
    `;
}

function renderIntro(app) {
    const q = introQuestion;
    app.innerHTML = `
        <div class="intro-screen">
            <h1 class="racing-title">VOLTA DE APRESENTAÇÃO</h1>
            
            <div class="question-card" style="margin-bottom: 20px;">
                <span class="cat-tag">${q.cat}</span>
                <p style="font-size: 1.1rem; font-weight: 900; margin-bottom: 15px; font-style: italic;">${q.q}</p>
                
                <div class="options-grid">
                    ${q.opts.map((o, i) => {
                        let className = 'option-btn';
                        if (state.introAnswered) {
                            if (i === q.ans) className += ' correct';
                            else if (i === state.introSelectedIdx) className += ' wrong';
                        }
                        return `
                            <button class="${className}" id="intro-opt-${i}" onclick="answerIntro(${i})" 
                                ${state.introAnswered ? 'disabled' : ''}>
                                ${o}
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>

            <div id="intro-feedback" style="text-align: center; min-height: 50px;">
                ${state.introAnswered ? `
                    <div style="color: ${state.introSelectedIdx === q.ans ? '#1b5e20' : '#ff0000'}; font-family: 'Orbitron'; font-weight: 900; font-size: 1.2rem; font-style: italic;">
                        ${state.introSelectedIdx === q.ans ? '✓ CORRETO!' : '✗ INCORRETO!'} ${q.exp}
                    </div>
                ` : ''}
            </div>

            ${state.introAnswered ? `
                <button class="start-btn" onclick="goToPreRace()" style="background: #28a745; color: #fff; margin-top: 20px;">IR PARA O GRID</button>
            ` : ''}
        </div>
    `;
}

function renderPreRace(app) {
    app.innerHTML = `
        <div class="intro-screen" style="text-align: center;">
            <h1 class="racing-title">GRID DE LARGADA</h1>
            <div class="info-card" style="text-align: center; border-left: none; border-right: 15px solid #e10600;">
                <p style="font-size: 1.5rem; font-weight: 900; font-family: 'Orbitron'; font-style: italic;">TUDO PRONTO PARA O INÍCIO!</p>
            </div>
            <button class="start-btn" onclick="startLights()" style="padding: 25px 60px; font-size: 2.5rem;">INICIAR CORRIDA</button>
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
    const q = shuffled[state.qIdx];
    const team = state.turn;
    
    app.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
            <div class="lap-counter">VOLTA ${state.qIdx + 1} / ${shuffled.length}</div>
        </div>

        <div class="team-comparison">
            <div class="team-card ferrari-theme ${team === 0 ? 'active' : ''}">
                <img src="${teamImages[0]}" class="team-img" style="width: 55px; height: 35px; margin-bottom: 5px;" alt="Ferrari">
                <div class="team-name" style="font-size: 0.75rem;">FERRARI</div>
                <div class="score-display">${state.scores[0]}</div>
            </div>
            <div class="team-card mclaren-theme ${team === 1 ? 'active' : ''}">
                <img src="${teamImages[1]}" class="team-img" style="width: 55px; height: 35px; margin-bottom: 5px;" alt="McLaren">
                <div class="team-name" style="font-size: 0.75rem;">MCLAREN</div>
                <div class="score-display">${state.scores[1]}</div>
            </div>
        </div>

        <div class="status-msg">
            ${state.activeEffects.doubleTeam === state.turn ? '>> BOOST: PONTOS DOBRADOS <<' : ''}
            ${state.activeEffects.sabotagedTeam === state.turn ? '>> AVISO: MOTOR SABOTADO (10s)! <<' : ''}
            ${state.activeEffects.shieldTeams[state.turn] ? '>> DEFESA: ESCUDO ATIVO <<' : ''}
            ${state.activeEffects.blockedTeam === state.turn ? '>> SISTEMA: PODERES BLOQUEADOS <<' : ''}
            ${state.activeEffects.pendingSabotagedTeam !== null ? '>> ALVO MARCADO PARA SABOTAGEM! <<' : ''}
            ${state.activeEffects.pendingBlockedTeam !== null ? '>> ALVO MARCADO PARA BLOQUEIO! <<' : ''}
            ${state.activeEffects.wasPassed ? '>> VOLTA RAPIDA: PONTOS EM DOBRO DISPONÍVEIS <<' : ''}
            ${!state.activeEffects.doubleTeam && !state.activeEffects.sabotagedTeam && !state.activeEffects.shieldTeams[0] && !state.activeEffects.shieldTeams[1] && !state.activeEffects.blockedTeam && state.activeEffects.pendingSabotagedTeam === null && state.activeEffects.pendingBlockedTeam === null && !state.activeEffects.wasPassed ? 'SISTEMAS OK - PISTA LIVRE' : ''}
        </div>

        <div class="timer-container">
            <div class="timer-bar" style="width: ${(state.timer / (state.activeEffects.sabotagedTeam === state.turn ? 10 : 25)) * 100}%"></div>
        </div>

        <div class="question-card ${state.answered && !state.correct ? 'shake' : ''}">
            <span class="cat-tag">${q.cat}</span>
            <p style="font-size: 1.1rem; font-weight: 900; margin-bottom: 15px; font-style: italic;">${q.q}</p>
            
            <div class="options-grid">
                ${q.opts.map((o, i) => {
                    const isHidden = state.activeEffects.hiddenOptions.includes(i);
                    return `
                        <button class="option-btn" id="opt-${i}" onclick="answerMC(${i})" 
                            ${state.answered || isHidden ? 'disabled' : ''} 
                            style="${isHidden ? 'visibility: hidden;' : ''}">
                            ${o}
                        </button>
                    `;
                }).join('')}
            </div>
        </div>

        ${!state.finishedQuestion ? `
            <div class="info-card" style="padding: 10px 20px; margin-bottom: 0; margin-top: 15px; border-left-width: 8px;">
                <h3 style="font-size: 0.9rem; margin-bottom: 10px; border-bottom-width: 2px;">🛠️ PIT STOP: PODERES</h3>
                <div class="powers-grid">
                    ${Object.keys(powerIcons).map(p => {
                        const isRestricted = state.attempts > 0 && (p === 'pass' || p === 'sabotage' || p === 'block');
                        const count = state.powers[state.turn][p];
                        return `
                            <button class="power-item" onclick="usePower('${p}')" 
                                ${canUsePower(p) ? '' : 'disabled'} 
                                style="${isRestricted ? 'display: none;' : ''}">
                                <div class="power-icon-lg" style="font-size: 1.2rem; min-width: 30px;">${powerIcons[p]}</div>
                                <div class="power-text">
                                    <b style="font-size: 0.7rem;">${powerDescriptions[p].title} (${count})</b>
                                </div>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        ` : ''}

        ${state.finishedQuestion ? `
            <div style="text-align: center;">
                <button class="next-btn" onclick="nextQuestion()" style="padding: 10px 30px; font-size: 1.2rem; margin-top: 15px;">PRÓXIMA VOLTA →</button>
            </div>
        ` : ''}

        <div id="feedback" style="margin-top: 15px; text-align: center;"></div>
    `;
}

function renderEnd(app) {
    const [s0, s1] = state.scores;
    const winner = s0 > s1 ? "FERRARI" : s1 > s0 ? "MCLAREN" : "EMPATE";
    app.innerHTML = `
        <div class="end-screen">
            <h1 class="racing-title">FIM DE PROVA!</h1>
            <h2 style="font-size: 2.5rem; color: #ffeb3b; margin-bottom: 30px;">${winner === 'EMPATE' ? "EMPATE TÉCNICO!" : winner + " VENCE O GP!"}</h2>
            <div class="team-comparison" style="justify-content: center;">
                <div class="team-card ferrari-theme">
                    <img src="${teamImages[0]}" class="team-img" alt="Ferrari">
                    <div class="team-name">FERRARI</div>
                    <div class="score-display">${s0}</div>
                </div>
                <div class="team-card mclaren-theme">
                    <img src="${teamImages[1]}" class="team-img" alt="McLaren">
                    <div class="team-name">MCLAREN</div>
                    <div class="score-display">${s1}</div>
                </div>
            </div>
            <button class="start-btn" onclick="restartRace()">NOVA CORRIDA</button>
        </div>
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
        const bar = document.querySelector('.timer-bar');
        if (bar) bar.style.width = (state.timer / (isSabotaged ? 10 : 20)) * 100 + '%';
    }, 100);
}

function timeOut() {
    const q = shuffled[state.qIdx];
    if (state.attempts === 0) {
        state.attempts = 1;
        state.turn = 1 - state.turn;
        startTimer();
        render();
        showFeedback(">> BOX BOX! VEZ DO OPONENTE <<", false);
    } else {
        state.answered = true;
        if (!state.activeEffects.shieldTeams[0]) state.scores[0]--;
        if (!state.activeEffects.shieldTeams[1]) state.scores[1]--;
        
        state.finishedQuestion = true;
        render();

        let msg = `✗ AMBOS PERDEM 1 PONTO! A correta era: ${q.opts[q.ans]}. ${q.exp}`;
        if (state.activeEffects.shieldTeams[0] || state.activeEffects.shieldTeams[1]) {
            msg = `>> ESCUDO ATIVADO! PONTOS SALVOS. A correta era: ${q.opts[q.ans]}. ${q.exp}`;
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
    const q = shuffled[state.qIdx];
    const isCorrect = idx === q.ans;
    state.correct = isCorrect;

    let basePoints = state.activeEffects.wasPassed ? 2 : 1;
    let points = (state.activeEffects.doubleTeam === state.turn) ? basePoints * 2 : basePoints;
    
    if (isCorrect) {
        state.scores[state.turn] += points;
        state.finishedQuestion = true;
        render();
        showFeedback(`✓ VITÓRIA! CORRETO (+${points} pts): ${q.exp}`, true);
    } else {
        if (state.activeEffects.doubleTeam === state.turn) state.scores[state.turn] -= 2;
        if (state.attempts === 0) {
            state.attempts = 1;
            state.turn = 1 - state.turn;
            state.answered = false;
            render();
            showFeedback(`✗ RODOU NA PISTA! Oponente assume...`, false);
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
            
            let msg = `✗ BATIDA FORTE! AMBOS PERDEM 1 PONTO. A correta era: ${q.opts[q.ans]}. ${q.exp}`;
            if (state.activeEffects.shieldTeams[0] || state.activeEffects.shieldTeams[1]) {
                msg = `>> ESCUDO ATIVADO! PONTOS SALVOS. A correta era: ${q.opts[q.ans]}. ${q.exp}`;
                showFeedback(msg, true);
            } else {
                showFeedback(msg, false);
            }
        }
    }
}

function nextQuestion() {
    // Os efeitos pendentes da rodada anterior tornam-se ativos agora
    const activeSabotage = state.activeEffects.pendingSabotagedTeam;
    const activeBlock = state.activeEffects.pendingBlockedTeam;

    state.qIdx++;
    state.turn = state.qIdx % 2;
    state.attempts = 0;
    state.answered = false;
    state.finishedQuestion = false;
    state.usedPowerThisLap = [false, false];
    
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

    if (state.qIdx >= shuffled.length) state.phase = 'end';
    else startTimer();
    render();
}

function usePower(power) {
    if (!canUsePower(power)) return;
    state.powers[state.turn][power]--;
    state.usedPowerThisLap[state.turn] = true;
    
    if (power === 'pass') {
        state.activeEffects.wasPassed = true;
        clearInterval(state.timerInterval);
        state.turn = 1 - state.turn;
        state.attempts = 1;
        startTimer();
    } else if (power === 'double') {
        state.activeEffects.doubleTeam = state.turn;
    } else if (power === 'sabotage') {
        state.activeEffects.pendingSabotagedTeam = 1 - state.turn;
        showFeedback(">> SABOTAGEM PREPARADA PARA A PRÓXIMA VOLTA! <<", true);
    } else if (power === 'shield') {
        state.activeEffects.shieldTeams[state.turn] = true;
    } else if (power === 'block') {
        state.activeEffects.pendingBlockedTeam = 1 - state.turn;
        showFeedback(">> BLOQUEIO PREPARADO PARA A PRÓXIMA VOLTA! <<", true);
    } else if (power === 'drs') {
        const q = shuffled[state.qIdx];
        const incorrectIndices = q.opts.map((_, i) => i).filter(i => i !== q.ans);
        state.activeEffects.hiddenOptions = shuffle(incorrectIndices).slice(0, 2);
        showFeedback(">> DRS ATIVADO! ASA MÓVEL ABERTA <<", true);
    }
    render();
}

function canUsePower(power) {
    if (state.phase !== 'game' || state.answered || state.finishedQuestion) return false;
    if (state.usedPowerThisLap[state.turn]) return false;
    if (state.activeEffects.blockedTeam === state.turn) return false;
    
    // Bloqueia Passar, Sabotagem e Bloqueio na segunda tentativa
    if (state.attempts > 0 && (power === 'pass' || power === 'sabotage' || power === 'block')) return false;
    
    return state.powers[state.turn][power] > 0;
}

function showFeedback(msg, isCorrect) {
    const fb = document.getElementById('feedback');
    if (fb) fb.innerHTML = `<div style="color: ${isCorrect ? '#28a745' : '#ff0000'}; font-family: 'Orbitron'; font-weight: 900; font-size: 1.2rem; font-style: italic;">${msg}</div>`;
    if (!isCorrect) document.querySelector('.question-card')?.classList.add('shake');
}

function restartRace() {
    shuffled = shuffle(questions).slice(0, 22);
    state = {
        phase: 'start', qIdx: 0, scores: [0, 0], turn: 0, answered: false,
        timer: 20, timerInterval: null, attempts: 0,
        powers: [
            { pass: 2, double: 2, sabotage: 2, shield: 2, block: 2, drs: 2 },
            { pass: 2, double: 2, sabotage: 2, shield: 2, block: 2, drs: 2 }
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