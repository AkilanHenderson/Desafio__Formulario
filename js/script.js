
/* ==========================================
            ELEMENTOS DO HTML
========================================== */

const formulario = document.querySelector("#cadastroForm");

const nome = document.querySelector("#idnome");
const data = document.querySelector("#iddata");
const cpf = document.querySelector("#idcpf");
const email = document.querySelector("#idemail");
const telefone = document.querySelector("#idnumero");
const checkbox = document.querySelector("#idcheckbox");

// Mensagens de erro
const erroData = document.querySelector("#erroData");
const erroCpf = document.querySelector("#erroCpf");
const erroEmail = document.querySelector("#erroEmail");
const erroTelefone = document.querySelector("#erroTelefone");


/* =====================================
    FUNÇÃO VALIDAR A DATA
========================================*/

function validarData(valor) {

    // Verifica se a data foi preenchida
    if (!valor) {
        return false;
    }

    // O input data ano-mês-dia
    const partes = valor.split("-");

    if (partes.length !== 3) {
        return false;
    }

    const ano = Number(partes[0]);
    const mes = Number(partes[1]);
    const dia = Number(partes[2]);

    // Verifica se a data realmente existe
    const dataInformada = new Date(ano, mes - 1, dia);

    if (
        dataInformada.getFullYear() !== ano ||
        dataInformada.getMonth() !== mes - 1 ||
        dataInformada.getDate() !== dia
    ) {
        return false;
    }

    // Impede datas futuras
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    return dataInformada <= hoje;
}


/* ==========================================
   FUNÇÃO VALIDAR O CPF
========================================== */

function validarCPF(valor) {

    // Remove pontos e traços
    const numeroCPF = valor.replace(/\D/g, "");

    // Verifica se possui 11 dígitos
    if (!/^\d{11}$/.test(numeroCPF)) {
        return false;
    }

    // Impede CPFs com números repetidos
    if (/^(\d)\1{10}$/.test(numeroCPF)) {
        return false;
    }

    // Calcula o primeiro dígito verificador
    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numeroCPF[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(numeroCPF[9])) {
        return false;
    }

    // Calcula o segundo dígito verificador
    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numeroCPF[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    return resto === Number(numeroCPF[10]);
}


/* ==========================================
    FUNÇÃO VALIDAR O E-MAIL
========================================== */

function validarEmail(valor) {

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return formatoEmail.test(valor);
}


/* ==========================================
     FUNÇÃO VALIDAR O TELEFONE
========================================== */

function validarTelefone(valor) {

    // Permite números e caracteres de formatação
    if (!/^[0-9()\s+-]+$/.test(valor)) {
        return false;
    }

    // Remove caracteres que não sejam números
    const numeros = valor.replace(/\D/g, "");

    // Verifica se possui DDD e telefone
    return numeros.length === 10 || numeros.length === 11;
}


/* ==========================================
      FUNÇÃO PARA EXIBIR OS ERROS
========================================== */

function mostrarErro(campo, mensagem, elementoErro) {

    elementoErro.textContent = mensagem;

    campo.classList.add("campo-invalido");
    campo.setAttribute("aria-invalid", "true");
}


/* ==========================================
      FUNÇÃO PARA LIMPAR OS ERROS
========================================== */

function limparErro(campo, elementoErro) {

    elementoErro.textContent = "";

    campo.classList.remove("campo-invalido");
    campo.removeAttribute("aria-invalid");
}




/* ==========================================
     ENVIO DO FORMULÁRIO
========================================== */

formulario.addEventListener("submit", function(event) {

    // Impede o envio automático
    event.preventDefault();

    let formularioValido = true;

    // Limpa as mensagens anteriores
    limparErro(data, erroData);
    limparErro(cpf, erroCpf);
    limparErro(email, erroEmail);
    limparErro(telefone, erroTelefone);


    // VALIDAÇÃO DA DATA
    if (!validarData(data.value)) {

        mostrarErro(
            data,
            "Insira uma data de nascimento válida.",
            erroData
        );

        formularioValido = false;
    }


    // VALIDAÇÃO DO CPF
    if (!validarCPF(cpf.value)) {

        mostrarErro(
            cpf,
            "Insira um CPF válido.",
            erroCpf
        );

        formularioValido = false;
    }


    // VALIDAÇÃO DO E-MAIL
    if (!validarEmail(email.value)) {

        mostrarErro(
            email,
            "Insira um e-mail válido.",
            erroEmail
        );

        formularioValido = false;
    }


    // VALIDAÇÃO DO TELEFONE
    if (!validarTelefone(telefone.value)) {

        mostrarErro(
            telefone,
            "Insira um número de telefone válido.",
            erroTelefone
        );

        formularioValido = false;
    }


    // VERIFICAÇÃO DO NOME
    if (nome.value.trim() === "") {

        alert("Preencha o nome do participante.");

        formularioValido = false;
    }


    // VERIFICAÇÃO DOS TERMOS
    if (!checkbox.checked) {

        alert("É necessário concordar com os termos e condições.");

        formularioValido = false;
    }


    // RESULTADO FINAL
    if (formularioValido) {

        alert("Formulário preenchido corretamente!");

    }

});


/* ==========================================
    LIMPAR ERROS AO CORRIGIR OS CAMPOS
========================================== */

data.addEventListener("input", function() {
    limparErro(data, erroData);
});

cpf.addEventListener("input", function() {
    limparErro(cpf, erroCpf);
});

email.addEventListener("input", function() {
    limparErro(email, erroEmail);
});

telefone.addEventListener("input", function() {
    limparErro(telefone, erroTelefone);
});
