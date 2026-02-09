let carrinho = [];

function addCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function removerItem(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("lista-carrinho");
    const totalEl = document.getElementById("total");

    lista.innerHTML = "";
    let total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;

        const div = document.createElement("div");
        div.className = "item-carrinho";

        div.innerHTML = `
            <span>${item.nome}</span>
            <span>R$ ${item.preco.toFixed(2)}</span>
            <button class="btn-remover" onclick="removerItem(${index})">×</button>
        `;

        lista.appendChild(div);
    });

    totalEl.textContent = total.toFixed(2);
}

function finalizarWhats() {
    if (carrinho.length === 0) {
        alert("Sua cestinha está vazia 😉");
        return;
    }

    let mensagem = "Olá! Gostaria de comprar:%0A%0A";
    let total = 0;

    carrinho.forEach(item => {
        mensagem += `• ${item.nome} - R$ ${item.preco.toFixed(2)}%0A`;
        total += item.preco;
    });

    mensagem += `%0A*Total: R$ ${total.toFixed(2)}*`;

    const url = `https://wa.me/5541988218716?text=${mensagem}`;
    window.open(url, "_blank");
}
