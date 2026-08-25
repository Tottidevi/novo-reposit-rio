const elementoSaudacao = document.querySelector("#saudacao");
const elementoHora = document.querySelector("#hora");
const elementoData = document.querySelector("#data");

const nomeVariavel = prompt("Digite seu nome aí:") || "Usuário";

const diasSemana = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado"
];

function atualizarRelogio() {

    const agora = new Date();

    const diaSemana = diasSemana[agora.getDay()];

    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const ano = agora.getFullYear();

    const hora = String(agora.getHours()).padStart(2, "0");
    const minuto = String(agora.getMinutes()).padStart(2, "0");
    const segundo = String(agora.getSeconds()).padStart(2, "0");

    elementoSaudacao.textContent = `Olá, ${nomeVariavel}!`;

    elementoHora.textContent =
        `${hora}:${minuto}:${segundo}`;

    elementoData.textContent =
        `${diaSemana}, ${dia}/${mes}/${ano}`;
}

atualizarRelogio();

setInterval(atualizarRelogio, 1000);

const campoBusca = document.querySelector("#campoBusca");

if (campoBusca) {

    campoBusca.addEventListener("input", function () {

        const textoDigitado = campoBusca.value.toLowerCase();

        const linhas = document.querySelectorAll("tbody tr");

        linhas.forEach(function (linha) {

            const nome = linha
                .querySelector("td")
                .textContent
                .toLowerCase();

            if (nome.includes(textoDigitado)) {
                linha.style.display = "";
            } else {
                linha.style.display = "none";
            }

        });

    });

}


const botaoTema = document.querySelector("#botaoTema");

if (botaoTema) {

    botaoTema.addEventListener("click", function () {

        document.body.classList.toggle("dark-theme");

        if (document.body.classList.contains("dark-theme")) {

            botaoTema.textContent = "☀️ Light Mode";

        } else {

            botaoTema.textContent = "🌙 Dark Mode";

        }

    });

}


const botaoLinks = document.querySelector("#botaoLinks");
const painelLinks = document.querySelector("#painelLinks");
const iconeLinks = document.querySelector("#iconeLinks");

if (botaoLinks && painelLinks) {

    botaoLinks.addEventListener("click", function () {

        painelLinks.classList.toggle("aberto");

        if (painelLinks.classList.contains("aberto")) {

            iconeLinks.textContent = "▲";

        } else {

            iconeLinks.textContent = "▼";

        }

    });

}