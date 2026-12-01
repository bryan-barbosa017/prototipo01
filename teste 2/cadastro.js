const btnCadastrar = document.getElementById("btnCadastrar");

btnCadastrar.addEventListener("click", () => {

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const tipo = document.getElementById("tipo").value;

    if(nome === "" || email === "" || senha === "" || tipo === ""){

        alert("Preencha todos os campos.");
        return;

    }

    let usuarios = JSON.parse(
        localStorage.getItem("usuarios")
    ) || [];

    let existe = usuarios.find(
        usuario => usuario.email === email
    );

    if(existe){

        alert("Já existe uma conta com esse email.");
        return;

    }

    usuarios.push({

        nome,
        email,
        senha,
        tipo

    });

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    alert("Conta criada com sucesso!");

    window.location.href = "login.html";

});