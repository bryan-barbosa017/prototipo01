console.log("Sala Atual:");
console.log(localStorage.getItem("salaAtual"));

const sala = JSON.parse(
    localStorage.getItem("salaAtual")
);

if(!sala){

    alert("Nenhuma sala foi carregada.");

    window.location.href = "professor.html";

}
else{

    document.getElementById("codigoSala").innerHTML =
    "🔑 Código da Sala: " + sala.codigo;

}

// PROFESSOR

if(usuario.tipo === "professor"){

    document.getElementById("areaProfessor")
    .classList.remove("hidden");

    document.getElementById("uploadProfessor")
    .classList.remove("hidden");

}

function atualizarSala(){

    let indice = salas.findIndex(
        s => s.codigo == sala.codigo
    );

    salas[indice] = sala;

    localStorage.setItem(
        "salas",
        JSON.stringify(salas)
    );

    localStorage.setItem(
        "salaAtual",
        JSON.stringify(sala)
    );

}

// SOLICITAÇÕES

function carregarSolicitacoes(){

    const lista =
    document.getElementById(
        "listaSolicitacoes"
    );

    lista.innerHTML = "";

    if(!sala.solicitacoes) return;

    sala.solicitacoes.forEach(
    (solicitacao,index)=>{

        if(
            solicitacao.status ===
            "pendente"
        ){

            lista.innerHTML += `

            <div class="sala-card">

                <h3>
                ${solicitacao.nome}
                </h3>

                <button
                onclick="aceitarAluno(${index})">

                Aceitar

                </button>

                <button
                onclick="recusarAluno(${index})">

                Recusar

                </button>

            </div>

            `;

        }

    });

}

function aceitarAluno(index){

    let solicitacao =
    sala.solicitacoes[index];

    solicitacao.status = "aceito";

    if(!sala.alunos){

        sala.alunos = [];

    }

    sala.alunos.push({

        nome: solicitacao.nome,

        pontos: 0

    });

    atualizarSala();

    carregarSolicitacoes();

    carregarRanking();

}

function recusarAluno(index){

    sala.solicitacoes[index]
    .status = "recusado";

    atualizarSala();

    carregarSolicitacoes();

}

// CONTEÚDOS

function adicionarConteudo(){

    const titulo =
    document.getElementById(
        "tituloConteudo"
    ).value;

    const link =
    document.getElementById(
        "linkConteudo"
    ).value;

    if(titulo === "" || link === ""){

        alert(
        "Preencha todos os campos"
        );

        return;

    }

    sala.conteudos.push({

        titulo,
        link

    });

    atualizarSala();

    carregarConteudos();

}

function carregarConteudos(){

    const lista =
    document.getElementById(
        "listaConteudos"
    );

    lista.innerHTML = "";

    sala.conteudos.forEach(
    conteudo=>{

        lista.innerHTML += `

        <div class="sala-card">

            <h3>
            ${conteudo.titulo}
            </h3>

            <a
            href="${conteudo.link}"
            target="_blank">

            Abrir Conteúdo

            </a>

        </div>

        `;

    });

}

// RANKING

function carregarRanking(){

    const ranking =
    document.getElementById(
        "ranking"
    );

    ranking.innerHTML = "";

    if(!sala.alunos) return;

    let alunosOrdenados =
    [...sala.alunos];

    alunosOrdenados.sort(
        (a,b)=>
        b.pontos - a.pontos
    );

    alunosOrdenados.forEach(
    aluno=>{

        ranking.innerHTML += `

        <div class="sala-card">

            <h3>${aluno.nome}</h3>

            <p>
            ${aluno.pontos} pontos
            </p>

        </div>

        `;

    });

}

function abrirEstudo(){

    window.location.href =
    "estudo.html";

}

carregarSolicitacoes();
carregarConteudos();
carregarRanking();

