
// Informações sobre as praias de Maceió

const praias = [
    {
        id: "ponta-verde",
        nome: "Ponta Verde",
        passeio: "Caminhada pela orla e contemplação da paisagem."
    },
    {
        id: "pajucara",
        nome: "Pajuçara",
        passeio: "Passeio de jangada às piscinas naturais."
    },
    {
        id: "jatiuca",
        nome: "Jatiúca",
        passeio: "Passeio pela orla e visita aos restaurantes."
    }
];

const formulario = document.querySelector("#form-viagem");
const resultado = document.querySelector("#resultado");

// Recomendações de acordo com o interesse do visitante

function recomendarPasseio(interesse) {
    if (interesse === "natureza") {
        return "Conheça as praias e piscinas naturais.";
    } else if (interesse === "cultura") {
        return "Visite a Feira de Artesanato de Pajuçara.";
    } else if (interesse === "gastronomia") {
        return "Experimente os pratos típicos de Alagoas.";
    } else {
        return "Aproveite as praias e relaxe à beira-mar.";
    }
}

// Exibir o roteiro personalizado

function mostrarRoteiro(viagem) {
    const praia = praias.find(item => item.id === viagem.praia);

    if (!praia) {
        return;
    }

    const recomendacao = recomendarPasseio(viagem.interesse);

    resultado.innerHTML = `
        <h3>Seu roteiro personalizado 🌴</h3>
        <p id="saudacao"></p>
        <p><strong>Destino:</strong> Maceió, Alagoas</p>
        <p><strong>Duração:</strong> ${Number(viagem.dias)} dia(s)</p>
        <p><strong>Praia escolhida:</strong> ${praia.nome}</p>
        <p><strong>Passeio sugerido:</strong> ${praia.passeio}</p>
        <p><strong>Recomendação:</strong> ${recomendacao}</p>
        <p>Boa viagem ao paraíso das águas!</p>
    `;

    document.querySelector("#saudacao").textContent =
        `Olá, ${viagem.nome}! Confira seu planejamento.`;
}

// Salvar o planejamento

function salvarRoteiro(evento) {
    evento.preventDefault();

    const viagem = {
        nome: document.querySelector("#nome").value.trim(),
        dias: document.querySelector("#dias").value,
        praia: document.querySelector("#praia").value,
        interesse: document.querySelector("#interesse").value
    };

    localStorage.setItem("roteiroMaceio", JSON.stringify(viagem));

    mostrarRoteiro(viagem);
}

// Recuperar o planejamento salvo

function carregarRoteiro() {
    const dadosSalvos = localStorage.getItem("roteiroMaceio");

    if (dadosSalvos) {
        const viagem = JSON.parse(dadosSalvos);

        document.querySelector("#nome").value = viagem.nome;
        document.querySelector("#dias").value = viagem.dias;
        document.querySelector("#praia").value = viagem.praia;
        document.querySelector("#interesse").value = viagem.interesse;

        mostrarRoteiro(viagem);
    }
}

// Evento de envio do formulário

formulario.addEventListener("submit", salvarRoteiro);

carregarRoteiro();
