// ========================================
// RELÓGIO
// ========================================
const elementoSaudacao = document.querySelector("#saudacao");
const elementoHora = document.querySelector("#hora");
const elementoData = document.querySelector("#data");

const usuarioSalvo = localStorage.getItem("usuarioSmartControl");
let nomeVariavel = "Usuário";

if (usuarioSalvo) {
    const usuario = JSON.parse(usuarioSalvo);

    if (usuario.nome) {
        nomeVariavel = usuario.nome;
    }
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

    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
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
            `${diasSemana[agora.getDay()]}, ${dia}/${mes}/${agora.getFullYear()}`;
    }
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);


// ========================================
// BUSCA
// ========================================
const campoBusca = document.querySelector("#campoBusca");

if (campoBusca) {
    campoBusca.addEventListener("input", function () {
        const texto = this.value.toLowerCase();

        document.querySelectorAll("tbody tr").forEach(function (linha) {
            const primeiraCelula = linha.querySelector("td");

            if (!primeiraCelula) {
                return;
            }

            linha.style.display =
                primeiraCelula.textContent.toLowerCase().includes(texto)
                    ? ""
                    : "none";
        });
    });
}


// ========================================
// TEMA
// ========================================
const botaoTema = document.querySelector("#botaoTema");

if (botaoTema) {
    botaoTema.addEventListener("click", function () {
        document.body.classList.toggle("dark-theme");

        botaoTema.textContent =
            document.body.classList.contains("dark-theme")
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";
    });
}


// ========================================
// LINKS
// ========================================
const botaoLinks = document.querySelector("#botaoLinks");
const painelLinks = document.querySelector("#painelLinks");
const iconeLinks = document.querySelector("#iconeLinks");

if (botaoLinks && painelLinks) {
    botaoLinks.addEventListener("click", function () {
        const aberto = painelLinks.classList.toggle("aberto");

        if (iconeLinks) {
            iconeLinks.textContent = aberto ? "▲" : "▼";
        }
    });
}


// ========================================
// CADASTRO DE USUÁRIO
// ========================================
const formCadastro = document.querySelector("#formCadastro");

if (formCadastro) {
    formCadastro.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim();
        const senha = document.querySelector("#senha").value;
        const confirmarSenha =
            document.querySelector("#confirmarSenha").value;
        const cpf = document.querySelector("#cpf").value;
        const telefone = document.querySelector("#telefone").value;
        const cargo = document.querySelector("#cargo").value;
        const turno = document.querySelector("#turno").value;

        // E-MAIL
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Digite um e-mail válido!");
            return;
        }

        // SENHA
        if (senha.length < 8) {
            alert("A senha deve possuir pelo menos 8 caracteres!");
            return;
        }

        if (senha !== confirmarSenha) {
            alert("As senhas não são iguais!");
            return;
        }

        // CPF
        if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)) {
            alert("Digite o CPF no formato 000.000.000-00!");
            return;
        }

        // TELEFONE
        if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(telefone)) {
            alert("Digite o telefone no formato (00) 00000-0000!");
            return;
        }

        if (!cargo) {
            alert("Selecione um cargo!");
            return;
        }

        if (!turno) {
            alert("Selecione um turno!");
            return;
        }

        const usuario = {
            nome,
            email,
            cpf,
            telefone,
            cargo,
            turno
        };

        localStorage.setItem(
            "usuarioSmartControl",
            JSON.stringify(usuario)
        );

        alert(`Cadastro realizado com sucesso, ${nome}!`);

        formCadastro.reset();

        window.location.href = "dashboard.html";
    });
}


// ========================================
// MÁSCARAS JQUERY
// ========================================
if (typeof $ !== "undefined") {
    $(document).ready(function () {
        $("#cpf").mask("000.000.000-00");
        $("#telefone").mask("(00) 00000-0000");
    });
}


// ========================================
// MOSTRAR USUÁRIO NO DASHBOARD
// ========================================
if (usuarioSalvo) {
    const usuario = JSON.parse(usuarioSalvo);

    const nomeUsuario = document.querySelector("#nomeUsuario");
    const cargoUsuario = document.querySelector("#cargoUsuario");
    const turnoUsuario = document.querySelector("#turnoUsuario");

    if (nomeUsuario) {
        nomeUsuario.textContent = `Nome: ${usuario.nome}`;
    }

    if (cargoUsuario) {
        cargoUsuario.textContent = `Cargo: ${usuario.cargo}`;
    }

    if (turnoUsuario) {
        turnoUsuario.textContent = `Turno: ${usuario.turno}`;
    }
}


// ========================================
// IP
// ========================================
const campoIP = document.querySelector("#ipDispositivo");

if (campoIP) {
    campoIP.addEventListener("input", function () {
        this.value = this.value.replace(/[^0-9.]/g, "");
    });
}


// ========================================
// CADASTRO DE DISPOSITIVOS
// ========================================
const formDispositivo = document.querySelector("#formDispositivo");
const listaDispositivos = document.querySelector("#listaDispositivos");

if (formDispositivo) {
    formDispositivo.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome =
            document.querySelector("#nomeDispositivo").value.trim();

        const tipo =
            document.querySelector("#tipoDispositivo").value;

        const ip =
            document.querySelector("#ipDispositivo").value.trim();

        const status =
            document.querySelector("#statusDispositivo").value;

        const ipRegex =
            /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

        if (!ipRegex.test(ip)) {
            alert("Digite um endereço IP válido!");
            return;
        }

        const dispositivo = {
            nome,
            tipo,
            ip,
            status
        };

        const dispositivos = JSON.parse(
            localStorage.getItem("smartControlDispositivos")
        ) || [];

        dispositivos.push(dispositivo);

        localStorage.setItem(
            "smartControlDispositivos",
            JSON.stringify(dispositivos)
        );

        alert("Dispositivo cadastrado com sucesso!");

        formDispositivo.reset();

        mostrarDispositivos();
    });
}


// ========================================
// MOSTRAR DISPOSITIVOS
// ========================================
function mostrarDispositivos() {
    if (!listaDispositivos) {
        return;
    }

    const dados =
        localStorage.getItem("smartControlDispositivos");

    const dispositivos =
        dados ? JSON.parse(dados) : [];

    if (dispositivos.length === 0) {
        listaDispositivos.innerHTML =
            "<p>Nenhum dispositivo cadastrado.</p>";

        return;
    }

    listaDispositivos.innerHTML = "";

    dispositivos.forEach(function (dispositivo) {
        const card = document.createElement("div");

        card.classList.add("card-dispositivo");

        card.innerHTML = `
            <h3>${dispositivo.nome}</h3>

            <p>
                <strong>Tipo:</strong>
                ${dispositivo.tipo}
            </p>

            <p>
                <strong>IP:</strong>
                ${dispositivo.ip}
            </p>

            <p>
                <strong>Status:</strong>
                ${dispositivo.status}
            </p>

            <div class="telemetria">
                <hr>

                <p>
                    🌡️ Temperatura:
                    <strong class="temperatura">-- °C</strong>
                </p>

                <p>
                    💧 Umidade:
                    <strong class="umidade">-- %</strong>
                </p>

                <p>
                    ⚡ Consumo:
                    <strong class="energia">-- W</strong>
                </p>
            </div>
        `;

        listaDispositivos.appendChild(card);
    });
}

mostrarDispositivos();


// ========================================
// TELEMETRIA + ALERTAS
// ========================================
function atualizarTelemetria() {
    document.querySelectorAll(".card-dispositivo").forEach(function (card) {
        const temperatura =
            Number((20 + Math.random() * 50).toFixed(1));

        const umidade =
            Number((30 + Math.random() * 50).toFixed(1));

        const energia =
            Number((100 + Math.random() * 400).toFixed(0));

        const temperaturaElemento =
            card.querySelector(".temperatura");

        const umidadeElemento =
            card.querySelector(".umidade");

        const energiaElemento =
            card.querySelector(".energia");

        if (temperaturaElemento) {
            temperaturaElemento.textContent =
                `${temperatura} °C`;
        }

        if (umidadeElemento) {
            umidadeElemento.textContent =
                `${umidade} %`;
        }

        if (energiaElemento) {
            energiaElemento.textContent =
                `${energia} W`;
        }

        let alerta = "";

        if (temperatura >= 50) {
            alerta = "Temperatura muito alta!";
        } else if (umidade >= 80) {
            alerta = "Umidade muito alta!";
        } else if (energia >= 450) {
            alerta = "Consumo de energia muito alto!";
        }

        let alertaElemento =
            card.querySelector(".alerta-telemetria");

        if (!alertaElemento) {
            alertaElemento = document.createElement("p");
            alertaElemento.classList.add("alerta-telemetria");
            card.appendChild(alertaElemento);
        }

        alertaElemento.textContent =
            alerta
                ? `⚠️ ${alerta}`
                : "✅ Funcionamento normal";
    });
}

setInterval(atualizarTelemetria, 2000);
atualizarTelemetria();