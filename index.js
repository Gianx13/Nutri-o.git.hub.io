


function Calculate() {
    let nome = document.getElementById("Nome").value
    let idade = document.getElementById("Idade").value;
    let peso = document.getElementById("Peso").value
    let Altura = (document.getElementById("Altura").value / 100);


    let imc = peso / (Altura * Altura);

    const prescricao = document.getElementById("prescricao").value;



    if (nome === "") {
        alert("Digite o nome do paciente")
        return;
    }


    if (idade < 16) {
        alert("O Paciente" + nome + "nao possui a idade Minima")
        return;
    }

    if (imc < 17) {
        alert("O paciente " + nome + " está com Magreza Severa");
    }
    else if (imc < 18.5) {
        alert("O paciente " + nome + " está com Magreza");
    }
    else if (imc < 25) {
        alert("O paciente " + nome + " está com Peso ideal");
    }
    else if (imc < 30) {
        alert("O paciente " + nome + " está com Sobrepeso");
    }
    else if (imc < 35) {
        alert("O paciente " + nome + " está com Obesidade Grau 1");
    }
    else if (imc < 40) {
        alert("O paciente " + nome + " está com Obesidade Grau 2 (Severa)");
    }
    else {
        alert("O paciente " + nome + " está com Obesidade Grau 3 (Mórbida)");
    }


    fetch("http://localhost:3001/pacientes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            data: new Date().toLocaleDateString("pt-BR"),
            nome: nome,
            idade: idade,
            peso: peso,
            altura: Altura * 100,
            imc: imc.toFixed(2),
            prescricao: prescricao,
            

        })
    })
        .then(res => res.json())
        .then(dados => {
            console.log("Paciente salvo:", dados);
        })
        .catch(err => {
            console.error("Erro ao salvar:", err);
        });







}




