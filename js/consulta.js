function buscarPeca() {

    const busca = document.getElementById("busca").value.toLowerCase();
    const resultado = document.getElementById("resultado");

    let estoque = JSON.parse(localStorage.getItem("estoque")) || [];

    const peca = estoque.find(item =>
        item.codigo.toLowerCase() === busca ||
        item.nome.toLowerCase() === busca
    );

    if (peca) {

        resultado.innerHTML = `
            <p><strong>Nome:</strong> ${peca.nome}</p>
            <p><strong>Código:</strong> ${peca.codigo}</p>
            <p><strong>Quantidade:</strong> ${peca.quantidade}</p>
            <p><strong>Endereço:</strong> ${peca.endereco}</p>
        `;

    } else {
        resultado.innerHTML = "<p>Peça não encontrada.</p>";
    }
}
