// VARIÁVEIS DE CONTROLE
let perguntaAtual = 0;

// BANCO DE DADOS DAS PERGUNTAS
const perguntas = [
    {
        pergunta: "Aonde foi que a gente se viu pela primeira vez?",
        alternativas: ["Na Padaria", "Em casa", "Na quadra", "Na escola"],
        correta: 0 // Índice da alternativa correta (A)
    },
    {
        pergunta: "Quem disse eu te amo primeiro?",
        alternativas: ["Ana", "Davi das casinhas 123"],
        correta: 1 // (B)
    },
    {
        pergunta: "Quem tem o sorriso mais lindo desse universo?",
        alternativas: ["Aninha", "Davizin"],
        correta: 0 // (A)
    },
    {
        pergunta: "Ambos são apaixonados, porém... Quem ama mais?",
        alternativas: ["Ana", "Davi"],
        correta: "pegadinha" // Lógica especial para clicar na palavra "Ambos"
    },
    {
        pergunta: "Qual foi o sabor da pizza que comemos no primeiro encontro?",
        alternativas: ["Calabresa", "Frango", "Quatro queijos", "Portuguesa"],
        correta: 2 // (C)
    },
    {
        pergunta: "Qual é a data do nosso aniversário?",
        alternativas: ["14/04/2026", "10/04/2026", "12/04/2026", "13/04/2026"],
        correta: 2 // (C)
    },
    {
        pergunta: "Qual é a NOSSA música?",
        alternativas: ["Cleiton Rasta", "Que sorte a Nossa", "Te assumi pro Brasil", "Te encontrei"],
        correta: 2 // (C)
    },
    {
        pergunta: "Qual era a roupa que a princesa estava usando no primeiro encontro?",
        alternativas: ["Branca com rosa", "Branco com Azul", "Short e blusa de onça", "Preto com Azul"],
        correta: 1 // (B)
    },
    {
        pergunta: "Qual era a BLUSA que o principe tava usando?",
        alternativas: ["Preta", "Branca", "Azul", "Camisa de futebol"],
        correta: 1 // (B)
    },
    {
        pergunta: "Quem conheceu os pais do outro primeiro?",
        alternativas: ["Davi", "Ana"],
        correta: 1 // (B)
    },
    {
        pergunta: "Quais são os nomes dos nossos filhos?",
        alternativas: ["Melissa / Theo", "Aurora / Theo", "Luara / Lucas", "Agatha / Pedro"],
        correta: 0 // (A)
    },
    {
        pergunta: "Qual foi o primeiro presente que Ana ganhou de Davi?",
        alternativas: ["Flor", "Carta", "Aliança", "Chocolate"],
        correta: 3 // (D)
    },
    {
        pergunta: "Quem é mais ciumento?",
        alternativas: ["Davi", "Ana"],
        correta: 0 // (A)
    },
    {
        pergunta: "Qual é a coisa preferida de Davi em Ana?",
        alternativas: ["Cabelo", "Corpo", "Sorriso", "Olhos"],
        correta: 2 // (C)
    },
    {
        pergunta: "O que mais importa para o Davi?",
        alternativas: ["Fidelidade / Sinceridade", "Dinheiro", "Sexo", "Bens Materiais"],
        correta: 0 // (A)
    },
    {
        pergunta: "O que é imperdoavel?",
        alternativas: ["Mentira / Traição", "Bater", "Ignorar", "Não dar comida"],
        correta: 0 // (A)
    }
];

// FUNÇÕES DE NAVEGAÇÃO
function mostrarTela(id) {
    document.querySelectorAll('.tela').forEach(tela => tela.style.display = 'none');
    document.getElementById(id).style.display = 'flex';
}

function iniciarJogo() {
    perguntaAtual = 0;
    carregarPergunta();
    mostrarTela('tela-jogo');
}

function voltarMenu() {
    mostrarTela('tela-inicial');
}

function mostrarInstrucoes() {
    mostrarTela('tela-instrucoes');
}

function mostrarCreditos() {
    mostrarTela('tela-creditos');
}

function reiniciarJogo() {
    iniciarJogo();
}

// LÓGICA DO JOGO
function carregarPergunta() {
    const dados = perguntas[perguntaAtual];
    const containerAlternativas = document.getElementById('alternativas');
    const textoPergunta = document.getElementById('texto-pergunta');
    const numeroFase = document.getElementById('numero-pergunta');

    numeroFase.innerText = perguntaAtual + 1;
    containerAlternativas.innerHTML = '';

    // Lógica para a Pergunta 4 (Pegadinha do "Ambos")
    if (dados.correta === "pegadinha") {
        textoPergunta.innerHTML = '<span class="clicavel" onclick="proximaPergunta()">Ambos</span> são apaixonados, porém... Quem ama mais?';
    } else {
        textoPergunta.innerText = dados.pergunta;
    }

    // Criar botões de alternativas
    dados.alternativas.forEach((texto, index) => {
        const btn = document.createElement('button');
        btn.classList.add('btn-alternativa');
        btn.innerText = texto;
        
        btn.onclick = () => {
            if (dados.correta !== "pegadinha" && index === dados.correta) {
                proximaPergunta();
            } else {
                gameOver();
            }
        };
        
        containerAlternativas.appendChild(btn);
    });
}

function proximaPergunta() {
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        carregarPergunta();
    } else {
        mostrarTela('tela-final');
    }
}

function gameOver() {
    mostrarTela('tela-erro');
}

// Inicializa no menu ao carregar a página
window.onload = () => {
    mostrarTela('tela-inicial');
};