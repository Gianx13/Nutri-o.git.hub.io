function Login() {
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const senhaRegex = /^(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>/?\\|]).{8,}$/;

    if (!emailRegex.test(email)) {
        alert("Digite um email válido");
        return;
    }

    if (!senhaRegex.test(senha)) {
        alert("A senha deve ter no mínimo 8 caracteres e 1 símbolo");
        return;
    }

    fetch(`http://localhost:3001/cadastro?email=${email}`)
        .then(res => res.json())
        .then(data => {

            if (data.length === 0) {
                alert("Email não cadastrado");
                return;
            }

            if (data[0].senha !== senha) {
                alert("Senha incorreta");
                return;
            }

            window.location.href = "../index.html";
        });
}
