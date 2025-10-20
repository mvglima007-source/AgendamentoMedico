function validarLogin(event) {
    event.preventDefault();



    const usuariovalido = "admin";
    const senhavalida = "12345";


    const Usuarioinput = document.getElementById('usuario');
    const senhaInput = document.getElementById('password');
    const mensagemErro = document.getElementById('mensagem-erro');
    mensagemErro.textContent = "";

    const usuario = Usuarioinput.value;
    const senha = senhaInput.value;

    console.log(usuario, senha);

    if (usuariovalido === usuario && senhavalida === senha) {
        alert("Login realizado com sucesso! Redirecionando...");
        window.location.href = "agendamento.html";

    } else {
        mensagemErro.textContent = "Usuário ou senha incorretos.";
        Usuarioinput.focus();
        Usuarioinput.value = "";
        senhaInput.value = "";
    }
}