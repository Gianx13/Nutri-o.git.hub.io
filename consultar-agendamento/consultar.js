function show() {
    const dataSelecionada = document.getElementById("date").value;
    const lista = document.getElementById("lista-agendamentos");

    lista.innerHTML = "";

    if (!dataSelecionada) {
        alert("Selecione uma data");
        return;
    }

    fetch("http://localhost:3001/agendamento")
        .then(res => res.json())
        .then(agendamentos => {

            const filtrados = agendamentos.filter(a => a.data === dataSelecionada);

            if (filtrados.length === 0) {
                lista.innerHTML = `<li class="list-group-item">
                    Nenhum agendamento para essa data
                </li>`;
                return;
            }

            filtrados.forEach(a => {
                const li = document.createElement("li");
                li.className = "list-group-item";
                li.innerHTML = `
                    <strong>Nome:</strong> ${a.nome}<br>
                    <strong>Idade:</strong> ${a.idade}<br>
                    <strong>Data:</strong> ${a.data}<br>
                    <strong>Status:</strong> ${a.Status || "—"}
                `;
                lista.appendChild(li);
            });
        })

        .catch(err => {
            console.error(err);
            lista.innerHTML = `<li class="list-group-item text-danger">
                Erro ao carregar agendamentos
            </li>`;
        });


}