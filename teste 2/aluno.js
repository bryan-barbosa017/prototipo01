const usuario = JSON.parse(
    localStorage.getItem("usuarioAtual")
);

document.getElementById("nomeAluno")
.innerHTML = usuario.nome;

let salas = JSON.parse(
    localStorage.getItem("salas")
) || [];

function entrarSalaAluno(){

    const codigo = document
    .getElementById("codigoSalaAluno")
    .value
    .trim();

    let salas = JSON.parse(
        localStorage.getItem("salas")
    ) || [];

    let sala = salas.find(
        s => String(s.codigo) === String(codigo)
    );

    if(!sala){

        alert("Código de sala inválido.");
        return;

    }

    let jaSolicitou = sala.solicitacoes.find(
        s => s.nome === usuario.nome
    );

    if(jaSolicitou){

        alert(
            "Você já enviou uma solicitação para esta sala."
        );

        return;

    }

    sala.solicitacoes.push({

        nome: usuario.nome,
        status: "pendente"

    });

    localStorage.setItem(
        "salas",
        JSON.stringify(salas)
    );

    alert(
        "Solicitação enviada ao professor!"
    );

}

function carregarSalasAluno(){

    const lista =
    document.getElementById(
        "listaSalasAluno"
    );

    lista.innerHTML = "";

    salas.forEach((sala)=>{

        let participa =
        sala.alunos.find(
            aluno =>
            aluno.nome === usuario.nome
        );

        if(participa){

            lista.innerHTML += `

            <div class="sala-card">

                <h3>${sala.nomeSala}</h3>

                <p>${sala.materia}</p>

                <button
                onclick="abrirSala('${sala.codigo}')">

                Abrir

                </button>

            </div>

            `;

        }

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

    window.location.href =
    "sala.html";

}

carregarSalasAluno();