const usuario = JSON.parse(
    localStorage.getItem("usuarioAtual")
);

let sala = JSON.parse(
    localStorage.getItem("salaAtual")
);

let salas = JSON.parse(
    localStorage.getItem("salas")
) || [];

let segundos = 0;

let cronometroAtivo = true;

let perguntaAtual = null;

let tempoResposta = null;

// =======================
// PERGUNTAS POR MATÉRIA
// =======================

const perguntas = {

    "Matemática":[
        {
            pergunta:"Quanto é 5 + 5?",
            resposta:"10"
        },
        {
            pergunta:"Quanto é 8 x 7?",
            resposta:"56"
        },
        {
            pergunta:"Quanto é 100 dividido por 10?",
            resposta:"10"
        }
    ],

    "Português":[
        {
            pergunta:"Qual é o plural de pão?",
            resposta:"pães"
        },
        {
            pergunta:"Qual é o antônimo de alto?",
            resposta:"baixo"
        }
    ],

    "História":[
        {
            pergunta:"Quem descobriu o Brasil?",
            resposta:"pedro álvares cabral"
        }
    ],

    "Geografia":[
        {
            pergunta:"Qual é a capital do Brasil?",
            resposta:"brasília"
        }
    ],

    "Ciências":[
        {
            pergunta:"Qual planeta é conhecido como planeta vermelho?",
            resposta:"marte"
        }
    ]

};

// =======================
// CONTROLE DE ATENÇÃO
// =======================

let cronometroAtivo = true;

let perguntaRespondida = true;

let materia = sala.materia;

// =======================
// CRONÔMETRO
// =======================

setInterval(()=>{

    if(cronometroAtivo){

        segundos++;

        let horas =
        Math.floor(segundos / 3600);

        let minutos =
        Math.floor((segundos % 3600) / 60);

        let seg =
        segundos % 60;

        document.getElementById(
            "cronometro"
        ).innerHTML =

        String(horas).padStart(2,"0")
        + ":" +
        String(minutos).padStart(2,"0")
        + ":" +
        String(seg).padStart(2,"0");

    }

},1000);

// =======================
// PERGUNTA A CADA 20 MIN
// =======================

setInterval(()=>{

    mostrarPergunta();

},1200000);

// =======================
// FUNÇÃO DA PERGUNTA
// =======================

function mostrarPergunta(){

    if(!perguntas[materia]){
        return;
    }

    let lista = perguntas[materia];

    perguntaAtual =
    lista[
        Math.floor(
            Math.random() * lista.length
        )
    ];

    document
    .getElementById("verificacao")
    .classList.remove("hidden");

    document
    .getElementById("textoPergunta")
    .innerHTML =
    perguntaAtual.pergunta;

    let tempo = 60;

    document
    .getElementById("tempoPergunta")
    .innerHTML =
    "Tempo restante: 60s";

    tempoResposta = setInterval(()=>{

        tempo--;

        document
        .getElementById("tempoPergunta")
        .innerHTML =
        "Tempo restante: " + tempo + "s";

        if(tempo <= 0){

            clearInterval(
                tempoResposta
            );

            cronometroAtivo = false;

            document
            .getElementById(
                "statusCronometro"
            )
            .innerHTML =
            "⛔ Cronômetro pausado";

            alert(
                "Tempo esgotado. O cronômetro foi pausado."
            );

        }

    },1000);

}

    setTimeout(()=>{

        if(!perguntaRespondida){

            cronometroAtivo = false;

            let status =
            document.getElementById(
                "statusCronometro"
            );

            if(status){

                status.innerHTML =
                "⛔ Cronômetro pausado";

            }

            alert(

                "Você não respondeu corretamente a verificação de atenção.\n\nO cronômetro foi pausado."

            );

        }

    },60000);

function responderPergunta(){

    let resposta =
    document
    .getElementById(
        "respostaPergunta"
    )
    .value
    .toLowerCase()
    .trim();

    if(
        resposta ===
        perguntaAtual.resposta.toLowerCase()
    ){

        clearInterval(
            tempoResposta
        );

        document
        .getElementById("verificacao")
        .classList.add("hidden");

        document
        .getElementById(
            "respostaPergunta"
        )
        .value = "";

        cronometroAtivo = true;

        document
        .getElementById(
            "statusCronometro"
        )
        .innerHTML =
        "✅ Cronômetro ativo";

        alert(
            "Resposta correta!"
        );

    }
    else{

        alert(
            "Resposta incorreta."
        );

    }

}

// =======================
// REATIVAR CRONÔMETRO
// =======================

function reativarCronometro(){

    mostrarPergunta();

}

// =======================
// VOLTAR PARA SALA
// =======================

function voltarSala(){

    let minutos =
    Math.floor(segundos / 60);

    let pontosGanhos =
    Math.floor(
        minutos / 30
    ) * 5;

    let salaAtual =
    salas.find(
        s => s.codigo == sala.codigo
    );

    if(
        usuario.tipo === "aluno" &&
        salaAtual
    ){

        let aluno =
        salaAtual.alunos.find(
            a =>
            a.nome === usuario.nome
        );

        if(aluno){

            aluno.pontos += pontosGanhos;

        }

        localStorage.setItem(
            "salas",
            JSON.stringify(salas)
        );

        localStorage.setItem(
            "salaAtual",
            JSON.stringify(salaAtual)
        );

    }

    alert(

        `Você estudou ${minutos} minuto(s) e ganhou ${pontosGanhos} ponto(s)!`

    );

    window.location.href =
    "sala.html";

}