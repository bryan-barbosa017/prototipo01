const usuario = JSON.parse(
    localStorage.getItem("usuarioAtual")
);

document.getElementById("nomeProfessor")
.innerHTML = usuario.nome;

let salas = JSON.parse(
    localStorage.getItem("salas")
) || [];

function mostrarCriarSala(){

    document.getElementById("criarSala")
    .classList.toggle("hidden");

}

function mostrarEntrarSala(){

    document.getElementById("entrarSala")
    .classList.toggle("hidden");

}

function criarSala(){

    const nomeSala =
    document.getElementById("nomeSala").value;

    const materia =
    document.getElementById("materia").value;

    const maxAlunos =
    document.getElementById("maxAlunos").value;

    if(
        nomeSala === "" ||
        maxAlunos === ""
    ){

        alert(
            "Preencha todos os campos."
        );

        return;

    }

    let salas = JSON.parse(
        localStorage.getItem("salas")
    ) || [];

    const codigo = Math.floor(
        10000 + Math.random() * 90000
    ).toString();

    const sala = {

        codigo: codigo,

        nomeSala: nomeSala,

        materia: materia,

        maxAlunos: maxAlunos,

        professor: usuario.nome,

        alunos: [],

        solicitacoes: [],

        conteudos: []

    };

    salas.push(sala);

    localStorage.setItem(
        "salas",
        JSON.stringify(salas)
    );

    alert(
        "Sala criada com sucesso!\n\nCódigo: " +
        codigo
    );

    carregarSalas();

    document.getElementById("nomeSala").value = "";
    document.getElementById("maxAlunos").value = "";

}

function carregarSalas(){

    const lista =
    document.getElementById("listaSalas");

    lista.innerHTML = "";

    let salas = JSON.parse(
        localStorage.getItem("salas")
    ) || [];

    salas.forEach((sala)=>{

        if(sala.professor !== usuario.nome){
            return;
        }

        lista.innerHTML += `

        <div class="sala-card">

            <h3>${sala.nomeSala}</h3>

            <p>Código: ${sala.codigo}</p>

            <button onclick="abrirSala('${sala.codigo}')">
                Abrir
            </button>

        </div>

        `;

    });

}

function abrirSala(codigo){

    let salasAtualizadas = JSON.parse(
        localStorage.getItem("salas")
    ) || [];

    let sala = salasAtualizadas.find(
        s => String(s.codigo) === String(codigo)
    );

    if(!sala){

        alert("Sala não encontrada.");
        return;

    }

    localStorage.setItem(
        "salaAtual",
        JSON.stringify(sala)
    );

    window.location.href = "sala.html";

}

function entrarSalaProfessor(){

    const codigo =
    document.getElementById(
        "codigoSalaProfessor"
    ).value.trim();

    let salasAtualizadas = JSON.parse(
        localStorage.getItem("salas")
    ) || [];

    let sala = salasAtualizadas.find(
        s => String(s.codigo) === String(codigo)
    );

    if(!sala){

        alert("Sala não encontrada.");
        return;

    }

    localStorage.setItem(
        "salaAtual",
        JSON.stringify(sala)
    );

    window.location.href =
    "sala.html";

}

carregarSalas();