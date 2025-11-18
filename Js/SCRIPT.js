let carrinho = [];
let carrinhoFinal = [];

function adicionarAoCarrinho(nome, preco) {
    let itemExistente = carrinho.find(item => item.nome === nome);
    
    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({ nome, preco, quantidade: 1 });
    }

    atualizarCarrinho();
}

function atualizarCarrinho() {
    const itensCarrinho = document.getElementById('itensCarrinho');
    const totalCarrinho = document.getElementById('totalCarrinho');
    
    itensCarrinho.innerHTML = '';

    let total = 0;
    carrinho.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `${item.nome} - R$ ${item.preco.toFixed(2)} x ${item.quantidade}
                        <button onclick="adicionarQuantidade('${item.nome}')">+</button>
                        <button onclick="removerQuantidade('${item.nome}')">-</button>`;
        itensCarrinho.appendChild(li);
        total += item.preco * item.quantidade;
    });

    totalCarrinho.textContent = total.toFixed(2);
}

function adicionarQuantidade(nome) {
    const item = carrinho.find(item => item.nome === nome);
    if (item) {
        item.quantidade++;
        atualizarCarrinho();
    }
}

function removerQuantidade(nome) {
    const item = carrinho.find(item => item.nome === nome);
    if (item && item.quantidade > 1) {
        item.quantidade--;
        atualizarCarrinho();
    }
}

function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    // Preparar resumo do pedido
    carrinhoFinal = [...carrinho];
    carrinho = [];
    atualizarCarrinho();

    // Exibir resumo do pedido na tela de finalizar pedido
    const itensResumo = document.getElementById('itensResumo');
    const totalResumo = document.getElementById('totalResumo');
    
    itensResumo.innerHTML = '';
    let total = 0;

    carrinhoFinal.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)} x ${item.quantidade}`;
        itensResumo.appendChild(li);
        total += item.preco * item.quantidade;
    });

    totalResumo.textContent = total.toFixed(2);
    document.getElementById('finalizarPedido').style.display = 'block';
}

function adicionarMais() {
    window.scrollTo(0, document.getElementById('cardapio').offsetTop);
}

function processarPagamento(tipo) {
    alert(`Pagamento realizado via ${tipo}!`);
    carrinhoFinal = [];
    document.getElementById('finalizarPedido').style.display = 'none';
}

// Função para rolar os cards horizontalmente com as setas
function scrollCarousel(direction) {
    const container = document.querySelector('.cardapio-container');
    const scrollAmount = 220; // Quantidade de pixels que será rolada por clique

    if (direction === 'left') {
        container.scrollBy({
            left: -scrollAmount,  // Rola para a esquerda
            behavior: 'smooth'
        });
    } else if (direction === 'right') {
        container.scrollBy({
            left: scrollAmount,  // Rola para a direita
            behavior: 'smooth'
        });
    }
}
