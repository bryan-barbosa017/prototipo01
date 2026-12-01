let usuarioAtual = JSON.parse(
    localStorage.getItem("usuarioAtual")
);

let sala = JSON.parse(
    localStorage.getItem("salaAtual")
);

let conteudos = [];

document.getElementById("nomeMateria")
.innerHTML = sala.materia;

document.getElementById("nomeProfessor")
.innerHTML = "Professor: " + sala.professor;

document.querySelector(".codigoSala")
.innerHTML = "Sala " + sala.codigo;

if(usuarioAtual.tipo == "educador"){

    document.getElementById("areaProfessor")
    .classList.remove("hidden");

}else{

    document.getElementById("areaAluno")
    .classList.remove("hidden");

}

let ranking = document.getElementById("ranking");

ranking.innerHTML = "";

sala.ranking.forEach(aluno => {

    ranking.innerHTML += `

    <div class="aluno">

        <span>${aluno.nome}</span>

        <span>${aluno.pontos} pts</span>

    </div>

    `;

});

function adicionarConteudo(){

    let titulo = document.getElementById("tituloConteudo").value;

    let link = document.getElementById("linkConteudo").value;

    if(titulo == "" || link == ""){

        alert("Preencha todos os campos");
        return;

    }

    conteudos.push({

        titulo,
        link

    });

    atualizarConteudos();

    document.getElementById("tituloConteudo").value = "";
    document.getElementById("linkConteudo").value = "";

}

function atualizarConteudos(){

    let lista = document.getElementById("listaConteudos");

    lista.innerHTML = "";

    conteudos.forEach(conteudo => {

        lista.innerHTML += `

        <div class="conteudo">

            <h3>${conteudo.titulo}</h3>

            <a href="${conteudo.link}" target="_blank">
                Abrir Conteúdo
            </a>

        </div>

        `;

    });

}

function mostrarConteudos(){

    alert("Role a página para ver os conteúdos disponíveis.");

}