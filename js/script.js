const form = document.getElementById("formCadastro");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const codigo = document.getElementById("codigo").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const endereco = document.getElementById("endereco").value.trim();

    // 🔒 VALIDA CAMPOS VAZIOS
    if (!nome || !codigo || !endereco) {
        alert("Preencha todos os campos.");
        return;
    }

    // 🔒 VALIDA QUANTIDADE
    if (!quantidade || quantidade <= 0) {
        alert("Quantidade deve ser maior que zero.");
        return;
    }

    const novaPeca = {
        nome: nome,
        codigo: codigo,
        quantidade: quantidade,
        endereco: endereco
    };

    let estoque = JSON.parse(localStorage.getItem("estoque")) || [];

    // 🔒 VERIFICA CÓDIGO DUPLICADO
    const codigoExiste = estoque.some(
        (peca) => peca.codigo === codigo
    );

    if (codigoExiste) {
        alert("Erro: já existe uma peça com esse código.");
        return;
    }

    estoque.push(novaPeca);

    localStorage.setItem("estoque", JSON.stringify(estoque));

    alert("Peça cadastrada com sucesso!");

    form.reset();
});
