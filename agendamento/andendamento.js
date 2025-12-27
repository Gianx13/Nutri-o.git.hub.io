function save() {
    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);
    const data = document.getElementById("data").value;
    const Status = document.getElementById("prescricao").value;

    if (nome === "" || !idade || data === "") {
        alert("preencha todos os campos")
        return;

    }

    fetch("http://localhost:3000/agendamento", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: Date.now().toString(),
            nome: nome,
            idade: idade,
            data: data,
            Status: Status,
        })
    })
        .then(res => {
            if (!res.ok) throw new Error("Erro ao salvar agendamento");
            return res.json();
        })
        .then(data => {

            alert("Agendamento salvo com sucesso!");
        })
        .catch(err => {
            console.error(err);
            alert("Erro ao salvar agendamento. Veja o console.");
        });

}