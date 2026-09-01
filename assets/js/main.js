const elementoSaudacao = document.querySelector("#saudacao");
const elementoHora = document.querySelector("#hora");
const elementoData = document.querySelector("#data");

const usuarioSalvo = localStorage.getItem("usuarioSmartControl");

let nomeVariavel = "Usuário";

if (usuarioSalvo) {
    const usuario = JSON.parse(usuarioSalvo);
    nomeVariavel = usuario.nome;
}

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

    if (elementoSaudacao) {
        elementoSaudacao.textContent = `Olá, ${nomeVariavel}!`;
    }

    if (elementoHora) {
        elementoHora.textContent = `${hora}:${minuto}:${segundo}`;
    }

    if (elementoData) {
        elementoData.textContent =
            `${diaSemana}, ${dia}/${mes}/${ano}`;
    }
}

atualizarRelogio();

setInterval(atualizarRelogio, 1000);


// BUSCA
const campoBusca = document.querySelector("#campoBusca");

if (campoBusca) {

    campoBusca.addEventListener("input", function () {

        const textoDigitado = campoBusca.value.toLowerCase();

        const linhas = document.querySelectorAll("tbody tr");

        linhas.forEach(function (linha) {

            const primeiraCelula = linha.querySelector("td");

            if (!primeiraCelula) {
                return;
            }

            const nome = primeiraCelula.textContent.toLowerCase();

            if (nome.includes(textoDigitado)) {
                linha.style.display = "";
            } else {
                linha.style.display = "none";
            }

        });

    });

}


// TEMA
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


// LINKS
const botaoLinks = document.querySelector("#botaoLinks");
const painelLinks = document.querySelector("#painelLinks");
const iconeLinks = document.querySelector("#iconeLinks");

if (botaoLinks && painelLinks) {

    botaoLinks.addEventListener("click", function () {

        painelLinks.classList.toggle("aberto");

        if (painelLinks.classList.contains("aberto")) {

            if (iconeLinks) {
                iconeLinks.textContent = "▲";
            }

        } else {

            if (iconeLinks) {
                iconeLinks.textContent = "▼";
            }

        }

    });

}


// cadastro 
const formCadastro = document.querySelector("#formCadastro");

if (formCadastro) {

    formCadastro.addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = document.querySelector("#nome").value;
        const email = document.querySelector("#email").value;
        const senha = document.querySelector("#senha").value;
        const confirmarSenha = document.querySelector("#confirmarSenha").value;
        const cpf = document.querySelector("#cpf").value;
        const telefone = document.querySelector("#telefone").value;

        // Validação do e-mail usando regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            alert("Digite um e-mail válido!");
            return;

        }

        // validação de senha
        if (senha !== confirmarSenha) {

            alert("As senhas não são iguais!");
            return;

        }

        // validação de CPF usando regex
        const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

        if (!cpfRegex.test(cpf)) {

            alert("Digite o CPF no formato 000.000.000-00!");
            return;

        }

        // validação de telefone usando regex
        const telefoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/;

        if (!telefoneRegex.test(telefone)) {

            alert("Digite o telefone no formato (00) 00000-0000!");
            return;

        }

        // Cria o objeto do usuário com os dados do formulário
        const usuario = {

            nome: nome,
            email: email,
            cpf: cpf,
            telefone: telefone,
            cargo: document.querySelector("#cargo").value,
            turno: document.querySelector("#turno").value

        };

        // SALVA NO NAVEGADOR
        localStorage.setItem(
            "usuarioSmartControl",
            JSON.stringify(usuario)
        );

        alert(`Cadastro realizado com sucesso, ${nome}!`);

        formCadastro.reset();

        window.location.href = "dashboard.html";

    });

}


// Máscaras de entrada para CPF e telefone usando jQuery Mask Plugin
if (typeof $ !== "undefined") {

    $(document).ready(function () {

        $("#cpf").mask("000.000.000-00");

        $("#telefone").mask("(00) 00000-0000");

    });

}

const usuarioSalvo = document.querySelector("#usuarioSalvo");

if (usuarioSalvo) {

    const usuario = JSON.parse(("usuarioSalvo"));

    const nomeUsuario = document.querySelector("#nomeUsuario");
    const cargoUsuario = document.querySelector("#cargoUsuario");
    const turnoUsuario = document.querySelector("#turnoUsuario");

    if (nomeUsuario) {
        nomeUsuario.textContent = usuario.nome;
    }

    if (cargoUsuario) {
        cargoUsuario.textContent = usuario.cargo;
    }

    if (turnoUsuario) {
        turnoUsuario.textContent = usuario.turno;
    }

}

