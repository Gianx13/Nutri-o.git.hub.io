function Registre() {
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

    fetch("http://localhost:3001/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, senha })
    })
        .then(res => {
            if (!res.ok) throw new Error("Erro ao cadastrar");
            alert("Cadastro realizado com sucesso!");
            window.location.href = "../login/login.html";
        })
        .catch(() => {
            alert("Erro ao cadastrar usuário");
        });
}