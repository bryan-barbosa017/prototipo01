let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

let salas = JSON.parse(localStorage.getItem("salas")) || [];

let usuarioAtual = null;

function mostrarLogin(){

    document.getElementById("cadastro")
    .classList.add("hidden");

    document.getElementById("login")
    .classList.remove("hidden");

}

function mostrarCadastro(){

    document.getElementById("login")
    .classList.add("hidden");

    document.getElementById("cadastro")
    .classList.remove("hidden");

}

function cadastrar(){

    let nome = document.getElementById("cadNome").value;

    let email = document.getElementById("cadEmail").value;

    let senha = document.getElementById("cadSenha").value;

    let tipo = document.getElementById("tipoConta").value;

    if(nome == "" || email == "" || senha == "" || tipo == ""){

        alert("Preencha todos os campos");
        return;

    }

    let usuario = {

        nome,
        email,
        senha,
        tipo

    };

    usuarios.push(usuario);

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    alert("Conta criada com sucesso!");

    mostrarLogin();

}

function login(){

    let nome = document.getElementById("loginNome").value;

    let email = document.getElementById("loginEmail").value;

    let senha = document.getElementById("loginSenha").value;

    let usuario = usuarios.find(u =>
        u.nome == nome &&
        u.email == email &&
        u.senha == senha
    );

    if(usuario){

        usuarioAtual = usuario;

        localStorage.setItem(
            "usuarioAtual",
            JSON.stringify(usuarioAtual)
        );

        document.getElementById("login")
        .classList.add("hidden");

        document.getElementById("home")
        .classList.remove("hidden");

        if(usuario.tipo == "educador"){

            document.getElementById("educadorArea")
            .classList.remove("hidden");

        }else{

            document.getElementById("alunoArea")
            .classList.remove("hidden");

        }

    }else{

        alert("Conta não encontrada");

    }

}

function mostrarCriarSala(){

    document.getElementById("criarSalaArea")
    .classList.toggle("hidden");

}

function criarCodigo(){

    return Math.floor(10000 + Math.random() * 90000);

}

function criarSala(){

    let nome = document.getElementById("nomeSala").value;

    let materia = document.getElementById("materia").value;

    let max = document.getElementById("maxPessoas").value;

    let codigo = criarCodigo();

    let sala = {

        nome,
        materia,
        max,
        codigo,
        professor: usuarioAtual.nome,
        ranking: []

    };

    salas.push(sala);

    localStorage.setItem(
        "salas",
        JSON.stringify(salas)
    );

    localStorage.setItem(
        "salaAtual",
        JSON.stringify(sala)
    );

    alert("Sala criada!\nCódigo: " + codigo);

    window.location.href = "sala.html";

}

function entrarSala(){

    let codigo = document.getElementById("codigoEntrar").value;

    let salasSalvas = JSON.parse(
        localStorage.getItem("salas")
    ) || [];

    let salaEncontrada = salasSalvas.find(
        sala => sala.codigo == codigo
    );

    if(!salaEncontrada){

        alert("Código da sala inválido!");
        return;

    }

    let usuarioAtual = JSON.parse(
        localStorage.getItem("usuarioAtual")
    );

    // mensagem para o professor aceitar ou recusar

    let respostaProfessor = confirm(

        "Solicitação de acesso\n\n" +

        "Aluno: " + usuarioAtual.nome + "\n" +

        "Deseja aceitar esse aluno na sala?"

    );

    if(respostaProfessor){

        // verifica se aluno já está no ranking

        let alunoExiste = salaEncontrada.ranking.find(
            aluno => aluno.nome == usuarioAtual.nome
        );

        // se não existir, adiciona com 0 pontos

        if(!alunoExiste){

            salaEncontrada.ranking.push({

                nome: usuarioAtual.nome,
                pontos: 0

            });

        }

        // salva atualização

        localStorage.setItem(
            "salas",
            JSON.stringify(salasSalvas)
        );

        localStorage.setItem(
            "salaAtual",
            JSON.stringify(salaEncontrada)
        );

        alert("Professor aceitou sua entrada!");

        window.location.href = "sala.html";

    }else{

        alert("Professor recusou sua entrada.");

    }

}