const perguntas = [
    {
        pergunta: "HTML: Qual tag é usada para o título principal da página?",
        respostas: [
            { text: "<p>", correct: false },
            { text: "<h1>", correct: true },
            { text: "<head>", correct: false },
            { text: "<title>", correct: false }
        ]
    },
    {
        pergunta: "CSS: Qual propriedade muda a cor de fundo de um elemento?",
        respostas: [
            { text: "color", correct: false },
            { text: "background-color", correct: true },
            { text: "bgcolor", correct: false },
            { text: "border", correct: false }
        ]
    },
    {
        pergunta: "JS: Qual comando exibe uma mensagem de alerta na tela?",
        respostas: [
            { text: "console.log()", correct: false },
            { text: "print()", correct: false },
            { text: "alert()", correct: true },
            { text: "msg()", correct: false }
        ]
    },
    {
        pergunta: "CSS: Qual símbolo usamos para selecionar um ID?",
        respostas: [
            { text: ".", correct: false },
            { text: "@", correct: false },
            { text: "$", correct: false },
            { text: "#", correct: true }
        ]
    },
    {
        pergunta: "HTML/JS: Qual tag usamos para incluir JavaScript no HTML?",
        respostas: [
            { text: "<script>", correct: true },
            { text: "<js>", correct: false },
            { text: "<javascript>", correct: false },
            { text: "<link>", correct: false }
        ]
    }
];

// --- LÓGICA DO JOGO ---
let indexAtual = 0;
let pontuacao = 0;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const scoreSpan = document.getElementById('score');
const totalSpan = document.getElementById('total');

function iniciarQuiz() {
    startScreen.classList.add('hide');
    quizScreen.classList.remove('hide');
    mostrarPergunta();
}

function mostrarPergunta() {
    resetarEstado();
    let perguntaAtual = perguntas[indexAtual];
    questionText.innerText = perguntaAtual.pergunta;

    perguntaAtual.respostas.forEach(resposta => {
        const button = document.createElement('button');
        button.innerText = resposta.text;
        button.classList.add('btn');
        button.addEventListener('click', () => selecionarResposta(resposta));
        answerButtons.appendChild(button);
    });
}

function resetarEstado() {
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selecionarResposta(resposta) {
    if (resposta.correct) {
        pontuacao++;
    }
    indexAtual++;
    if (indexAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');
    scoreSpan.innerText = pontuacao;
    totalSpan.innerText = perguntas.length;

    // Bônus: Mensagem personalizada baseada na nota
    const msg = document.getElementById('mensagem-final');
    if (pontuacao === 5) {
        msg.innerText = "Parabéns! Você é um mestre Fullstack!";
        msg.style.color = "green";
    } else if (pontuacao >= 3) {
        msg.innerText = "Muito bem! Continue estudando.";
        msg.style.color = "orange";
    } else {
        msg.innerText = "Precisa revisar um pouco mais!";
        msg.style.color = "red";
    }
}