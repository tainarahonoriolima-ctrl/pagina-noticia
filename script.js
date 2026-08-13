// Mostra automaticamente a data de publicação

const data = new Date();

const opcoes = {
    day: "2-digit",
    month: "long",
    year: "numeric"
};

const dataFormatada = data.toLocaleDateString("pt-BR", opcoes);

document.getElementById("data").textContent = dataFormatada;