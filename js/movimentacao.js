const btnEntrada = document.getElementById("btnEntrada");
const btnSaida = document.getElementById("btnSaida");
const resultado = document.getElementById("resultado");

function buscarEstoque() {
    return JSON.parse(localStorage.getItem("estoque")) || [];
}

function salvarEstoque(estoque) {
    localStorage.setItem("estoque", JSON.stringify(estoque));
}

function buscarHistorico() {
    return JSON.parse(localStorage.getItem("historico")) || [];
}

function dataAtual() {
    return new Date().toLocaleString("pt-BR");
}

function validarCampos(codigo, qtd) {

    if (!codigo) {
        resultado.innerHTML = "Digite o código da peça.";
        return false;
    }

    if (!qtd || qtd <= 0) {
        resultado.innerHTML = "Digite uma quantidade válida.";
        return false;
    }

    return true;
}

// ===================
// 📥 ENTRADA
// ===================
btnEntrada.addEventListener("click", function () {

    const codigo = document.getElementById("codigoMov").value.trim();
    const qtd = Number(document.getElementById("quantidadeMov").value);

    if (!validarCampos(codigo, qtd)) return;

    let estoque = buscarEstoque();

    const peca = estoque.find(p => p.codigo === codigo);

    if (!peca) {
        resultado.innerHTML = "Peça não encontrada.";
        return;
    }

    peca.quantidade += qtd;

    salvarHistorico("Entrada", peca, qtd);
    salvarEstoque(estoque);

    resultado.innerHTML = `
        Entrada realizada com sucesso.<br>
        Nova quantidade: ${peca.quantidade}
    `;

    limparCampos();
});

// ===================
// 📤 SAÍDA
// ===================
btnSaida.addEventListener("click", function () {

    const codigo = document.getElementById("codigoMov").value.trim();
    const qtd = Number(document.getElementById("quantidadeMov").value);

    if (!validarCampos(codigo, qtd)) return;

    let estoque = buscarEstoque();

    const peca = estoque.find(p => p.codigo === codigo);

    if (!peca) {
        resultado.innerHTML = "Peça não encontrada.";
        return;
    }

    if (qtd > peca.quantidade) {
        resultado.innerHTML = "Quantidade insuficiente em estoque.";
        return;
    }

    peca.quantidade -= qtd;

    salvarHistorico("Saída", peca, qtd);
    salvarEstoque(estoque);

    resultado.innerHTML = `
        Saída realizada com sucesso.<br>
        Nova quantidade: ${peca.quantidade}
    `;

    limparCampos();
});

// ===================
// 🧾 HISTÓRICO
// ===================
function salvarHistorico(tipo, peca, quantidade) {

    let historico = buscarHistorico();

    historico.push({
        tipo: tipo,
        codigo: peca.codigo,
        nome: peca.nome,
        quantidade: quantidade,
        data: dataAtual()
    });

    localStorage.setItem("historico", JSON.stringify(historico));
}

// ===================
// 🧹 LIMPAR CAMPOS
// ===================
function limparCampos() {
    document.getElementById("codigoMov").value = "";
    document.getElementById("quantidadeMov").value = "";
}
