const btnLogin = document.getElementById("btnLogin");

btnLogin.addEventListener("click", () => {

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    let usuarios = JSON.parse(
        localStorage.getItem("usuarios")
    ) || [];

    let usuario = usuarios.find(
        u =>
        u.nome === nome &&
        u.email === email &&
        u.senha === senha
    );

    if(!usuario){

        alert("Dados incorretos.");
        return;

    }

    localStorage.setItem(
        "usuarioAtual",
        JSON.stringify(usuario)
    );

    if(usuario.tipo === "professor"){

        window.location.href = "professor.html";

    }else{

        window.location.href = "aluno.html";

    }

});