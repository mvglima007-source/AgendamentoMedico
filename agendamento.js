function coletarDados(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value
    const telefone = document.getElementById('telefone').value
    const idade = document.getElementById('idade').value
    const data = document.getElementById('data').value
    const horario = document.getElementById('horario').value
    const especialidade = document.getElementById('especialidade').value


    const convenio = document.querySelector("input[name='conveniado']:checked")?.value
    const servicos = document.querySelectorAll("input[name='servicos']:checked")


    const opcoes = Array.from(servicos).map(x => x.value)

    const usuario = {
        nome,
        email,
        telefone,
        idade,
        data,
        horario,
        especialidade,
        convenio,
        opcoes
    }

    localStorage.setItem("UsuárioCadastrado", JSON.stringify(usuario))
    alert("Cadastro agendado com sucesso! ")
    console.log(usuario)

}

