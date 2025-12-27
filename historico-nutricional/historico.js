function buscarPaciente() {
    const nomeDigitado = document.getElementById("buscarNome").value.toLowerCase();
    const resultado = document.getElementById("resultado");





    if (nomeDigitado === "") {
        resultado.innerHTML = "<p>Digite um nome.</p>";
        return;
    }

    fetch("http://localhost:3001/paciente")
        .then(res => res.json())
        .then(pacientes => {

            const paciente = pacientes
                .reverse()
                .find(p => p.nome.toLowerCase() === nomeDigitado);

            if (!paciente) {
                resultado.innerHTML = "<p>Paciente não encontrado.</p>";
                return;
            }

            resultado.innerHTML = `
                <div class="card-paciente">
                    <h2><strong>Data:</strong> ${paciente.data}</h2>
                    <h3>${paciente.nome}</h3>
                    <p><strong>Idade:</strong> ${paciente.idade}</p>
                    <p><strong>Altura:</strong> ${paciente.altura} cm</p>
                    <p><strong>Peso:</strong> ${paciente.peso} kg</p>
                    <p><strong>IMC:</strong> ${paciente.imc}</p>
                    <p><strong>Prescrição:</strong> ${paciente.prescricao}</p>
                    
                </div>
            `;
        })

        .catch(err => {
            resultado.innerHTML = "<p>Erro ao buscar paciente.</p>";
            console.error(err);
        });
}

