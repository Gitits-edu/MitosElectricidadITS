// Game State
const state = {
    scores: [0, 0, 0, 0],
    currentTurn: 0, // 0=G1, 1=G2, 2=G3, 3=G4
    questions: [], // Array of question objects
    boardMapping: [], // Indexes of questions assigned to buttons
    buttonsUsed: 0, // Track progress to end game
    currentQuestionIndex: null, // Currently active question
    currentPointValue: 0 // Points for current question
};

// DOM Elements
const elements = {
    scoreCards: [
        document.getElementById('score-g1'),
        document.getElementById('score-g2'),
        document.getElementById('score-g3'),
        document.getElementById('score-g4')
    ],
    scoreValues: [
        document.getElementById('score-val-0'),
        document.getElementById('score-val-1'),
        document.getElementById('score-val-2'),
        document.getElementById('score-val-3')
    ],
    turnIndicator: document.getElementById('current-turn-name'),
    boardGrid: document.getElementById('board-grid'),
    modal: document.getElementById('question-modal'),
    modalQuestion: document.getElementById('modal-question-text'),
    answerOptions: document.getElementById('answer-options'),
    feedbackSection: document.getElementById('feedback-section'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackMessage: document.getElementById('feedback-message'),
    btnContinue: document.getElementById('btn-continue'),
    newGameBtn: document.getElementById('new-game-btn'),
    endScreen: document.getElementById('end-screen'),
    chartContainer: document.getElementById('chart-container'),
    restartBtn: document.getElementById('restart-btn'),
    btnTrue: document.getElementById('btn-true'),
    btnFalse: document.getElementById('btn-false')
};

// CSV Parsing
async function loadQuestions() {
    try {
        const response = await fetch('Preguntas.csv');
        if (!response.ok) throw new Error('No se pudo cargar Preguntas.csv');
        const text = await response.text();
        parseCSV(text);
    } catch (error) {
        console.error('Error cargando CSV:', error);
        alert('Error: No se encontró el archivo Preguntas.csv. Asegúrate de que esté en la raíz.');
    }
}

function parseCSV(text) {
    // Split by newlines, filtering empty lines
    const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');

    // Parse CSV safely handling quotes
    const parsedData = lines.map(line => {
        const regex = /(?:^|,)(?:"([^"]*)"|([^",]*))/g;
        let match;
        const columns = [];
        while ((match = regex.exec(line)) !== null) {
            // Index 1 is quoted value, Index 2 is unquoted value
            let val = match[1] || match[2] || '';
            columns.push(val.trim());
        }
        return columns.filter((_, i) => i < 4); // Keep first 4 columns
    });

    // Header Detection: Check if first row looks like a header
    // Heuristic: Check if 2nd column is NOT a boolean-like value
    const firstRow = parsedData[0];
    const booleanKeywords = ['verdadero', 'falso', 'v', 'f', 'true', 'false'];
    const isHeader = !booleanKeywords.includes(firstRow[1].toLowerCase());

    const dataRows = isHeader ? parsedData.slice(1) : parsedData;

    // Validate we have 20 questions
    if (dataRows.length < 20) {
        alert(`Error: Se requieren 20 preguntas, pero solo se encontraron ${dataRows.length}.`);
        return;
    }

    // Map to objects
    state.questions = dataRows.slice(0, 20).map(row => ({
        text: row[0],
        correctAnswer: normalizeBoolean(row[1]),
        feedbackTrue: row[2],
        feedbackFalse: row[3]
    }));

    initGame();
}

function normalizeBoolean(val) {
    const v = val.toLowerCase();
    return ['verdadero', 'v', 'true'].includes(v);
}

// Game Logic
function initGame() {
    state.scores = [0, 0, 0, 0];
    state.currentTurn = 0;
    state.buttonsUsed = 0;

    // Shuffle questions indices [0..19]
    state.boardMapping = Array.from({ length: 20 }, (_, i) => i)
        .sort(() => Math.random() - 0.5);

    updateScoreBoard();
    renderBoard();

    elements.endScreen.classList.add('hidden');
    elements.modal.classList.add('hidden');

    // Reset feedback UI
    elements.answerOptions.classList.remove('hidden');
    elements.feedbackSection.classList.add('hidden');
}

function renderBoard() {
    elements.boardGrid.innerHTML = '';
    const pointValues = [100, 200, 300, 400, 500];

    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 4; col++) {
            const btn = document.createElement('button');
            const questionIndex = state.boardMapping[row * 4 + col];
            const points = pointValues[row];

            btn.className = 'game-btn';
            btn.textContent = points;
            btn.dataset.idx = questionIndex;
            btn.dataset.points = points;

            btn.onclick = (e) => handleQuestionSelect(e.target, questionIndex, points);

            elements.boardGrid.appendChild(btn);
        }
    }
}

function handleQuestionSelect(btnElement, questionIndex, points) {
    // Disable button immediately so it can't be clicked again
    btnElement.disabled = true;

    state.currentQuestionIndex = questionIndex;
    state.currentPointValue = points;

    const question = state.questions[questionIndex];
    elements.modalQuestion.textContent = question.text;

    // Reset Modal State
    elements.answerOptions.classList.remove('hidden');
    elements.feedbackSection.classList.add('hidden');
    elements.modal.classList.remove('hidden');
}

function handleAnswer(userChoice) {
    const question = state.questions[state.currentQuestionIndex];
    const isCorrect = userChoice === question.correctAnswer;

    // Update Score
    if (isCorrect) {
        state.scores[state.currentTurn] += state.currentPointValue;
        elements.feedbackTitle.textContent = "¡Correcto! 🎉";
        elements.feedbackTitle.style.color = "var(--success-color)";
        elements.feedbackMessage.textContent = userChoice ? question.feedbackTrue : question.feedbackFalse;
    } else {
        state.scores[state.currentTurn] -= state.currentPointValue;
        elements.feedbackTitle.textContent = "Incorrecto ❌";
        elements.feedbackTitle.style.color = "var(--danger-color)";
        elements.feedbackMessage.textContent = userChoice ? question.feedbackTrue : question.feedbackFalse;
    }

    // Show Feedback
    elements.answerOptions.classList.add('hidden');
    elements.feedbackSection.classList.remove('hidden');
    updateScoreBoard();
}

function advanceTurn() {
    elements.modal.classList.add('hidden');
    state.currentTurn = (state.currentTurn + 1) % 4;
    state.buttonsUsed++;

    updateScoreBoard();

    if (state.buttonsUsed >= 20) {
        showEndScreen();
    }
}

function updateScoreBoard() {
    state.scores.forEach((score, i) => {
        elements.scoreValues[i].textContent = score;
        if (i === state.currentTurn) {
            elements.scoreCards[i].classList.add('active-turn');
        } else {
            elements.scoreCards[i].classList.remove('active-turn');
        }
    });

    elements.turnIndicator.textContent = `Grupo ${state.currentTurn + 1}`;
}

function showEndScreen() {
    elements.endScreen.classList.remove('hidden');
    elements.chartContainer.innerHTML = '';

    // Determine max score for scaling (min 100 to avoid div by zero)
    const maxScore = Math.max(100, ...state.scores);

    // Find winners
    const winningScore = Math.max(...state.scores);

    state.scores.forEach((score, i) => {
        const barContainer = document.createElement('div');
        barContainer.className = 'bar-container';

        const heightPercent = Math.max(5, (score / maxScore) * 100);

        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${heightPercent}%`;

        // Highlight winner
        if (score === winningScore) {
            bar.style.backgroundColor = '#f1c40f'; // Gold
            bar.style.boxShadow = '0 0 15px #f1c40f';
        }

        const label = document.createElement('div');
        label.className = 'bar-label';
        label.innerHTML = `G${i + 1}<br>${score}`;

        barContainer.appendChild(bar);
        barContainer.appendChild(label);
        elements.chartContainer.appendChild(barContainer);
    });
}

// Event Listeners
elements.newGameBtn.addEventListener('click', loadQuestions);
elements.restartBtn.addEventListener('click', () => {
    // Reload logic essentially same as new game but maybe re-fetch or just re-init
    // Re-fetching is safer in case file changed
    loadQuestions();
});

elements.btnTrue.addEventListener('click', () => handleAnswer(true));
elements.btnFalse.addEventListener('click', () => handleAnswer(false));
elements.btnContinue.addEventListener('click', advanceTurn);

// Initial Load
document.addEventListener('DOMContentLoaded', loadQuestions);
