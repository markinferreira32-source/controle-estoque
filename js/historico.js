function carregarHistorico() {

    const tabela = document.getElementById("tabelaHistorico");

    let historico = JSON.parse(localStorage.getItem("historico")) || [];

    // Ordena do mais recente para o mais antigo
    historico.reverse();

    tabela.innerHTML = "";

    historico.forEach(item => {

        const linha = `
            <tr>
                <td>${item.tipo}</td>
                <td>${item.codigo}</td>
                <td>${item.nome}</td>
                <td>${item.quantidade}</td>
                <td>${item.data}</td>
            </tr>
        `;

        tabela.innerHTML += linha;
    });
}

carregarHistorico();
