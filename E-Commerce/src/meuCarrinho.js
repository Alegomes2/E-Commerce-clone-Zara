import { catalogo, salvarLocalStorage, lerLocalStorage } from './utilidades'

const idsProdutoCarrinhoQuantidade = lerLocalStorage("carrinho") ?? {};

function abrirCarrinho() {
    document.getElementById("carrinho").classList.add("right-[0px]")
    document.getElementById("carrinho").classList.remove("right-[-360px]")
}

function fecharCarrinho() {
    document.getElementById("carrinho").classList.remove("right-[0px]")
    document.getElementById("carrinho").classList.add("right-[-360px]")
}

function irParaCheckout() {
    if (Object.keys(idsProdutoCarrinhoQuantidade).length === 0) {
        return;
    }
    window.location.href = window.location.origin + "/checkout.html";
}

export function inicializarCarrinho() {
    const botaoFecharCarrinho = document.getElementById("fechar-carrinho")
    const botaoAbrirCarrinho = document.getElementById("abrir-carrinho")
    const botaoIrParaCheckout = document.getElementById("finalizar-compra")

    botaoFecharCarrinho.addEventListener("click", fecharCarrinho); 
    botaoAbrirCarrinho.addEventListener("click", abrirCarrinho);
    botaoIrParaCheckout.addEventListener("click", irParaCheckout)
}

function removerDoCarrinho(idProduto) {
    delete idsProdutoCarrinhoQuantidade[idProduto];
    salvarLocalStorage("carrinho", idsProdutoCarrinhoQuantidade);
    atualizarPrecoCarrinho();
    renderizarProdutosCarrinho();
}

function incrementarQuantidadeProduto(idProduto) {
    idsProdutoCarrinhoQuantidade[idProduto]++;
    salvarLocalStorage("carrinho", idsProdutoCarrinhoQuantidade);
    atualizarInformacaoQuantidade(idProduto);
    atualizarPrecoCarrinho();
}

function decrementarQuantidadeProduto(idProduto) {
    if(idsProdutoCarrinhoQuantidade[idProduto] === 1) {
        removerDoCarrinho(idProduto);
        return;
    }
    idsProdutoCarrinhoQuantidade[idProduto]--;
    salvarLocalStorage("carrinho", idsProdutoCarrinhoQuantidade);
    atualizarPrecoCarrinho();
    atualizarInformacaoQuantidade(idProduto);
    
}

function atualizarInformacaoQuantidade(idProduto) {
    document.getElementById(`quantidade-${idProduto}`).innerText = idsProdutoCarrinhoQuantidade[idProduto];
}

function desenharProdutoCarrinho(idProduto) {
    const produto = catalogo.find((p) => p.id === idProduto);
    const containerProdutosCarrinho = document.getElementById("produtos-carrinho");

    const elementoArticle = document.createElement("article");
    const articleClasses = ["flex", "bg-slate-100", "rounded-lg", "p-1", "relative",];

    for ( const articleClass of articleClasses ) {
        elementoArticle.classList.add(articleClass);
    }

   const cartaoProdutoCarrinho = `<button id="remover-item-${produto.id}" class="absolute top-0 right-2"><i class="fa-regular fa-circle-xmark text-slate-500 hover:text-slate-800 "></i></button>
   <img src="./assets/img/${produto.imagem}" alt="${produto.nome}" class="h-24">

   <div class="p-2 flex flex-col justify-between">
     <p class="text-slate-900 text-sm">${produto.nome}</p>
     <p class="text-slate-400 text-xs">Tamanho: M</p>
     <p class="text-green-700 text-lg">$${produto.preco}</p>
   </div>

    <div class=" flex text-slate-950 items-end absolute bottom-0 right-2 text-lg">
        <button id='decrementar-produto-${produto.id}' class="">-</button>
        <p id='quantidade-${produto.id}' class='ml-2'>${idsProdutoCarrinhoQuantidade[produto.id]}</p>
        <button id='incrementar-produto-${produto.id}' class='ml-2'>+</button>
    </div>`;

    elementoArticle.innerHTML = cartaoProdutoCarrinho;

containerProdutosCarrinho.appendChild(elementoArticle);

document.getElementById(`decrementar-produto-${produto.id}`).addEventListener('click', () => decrementarQuantidadeProduto(produto.id));

document.getElementById(`incrementar-produto-${produto.id}`).addEventListener('click', () => incrementarQuantidadeProduto(produto.id));

document.getElementById(`remover-item-${produto.id}`).addEventListener('click', () => removerDoCarrinho(produto.id));
}

export function renderizarProdutosCarrinho() {
    const containerProdutosCarrinho = document.getElementById("produtos-carrinho");
    containerProdutosCarrinho.innerHTML = '';

    for ( const idProduto in idsProdutoCarrinhoQuantidade) {
        desenharProdutoCarrinho(idProduto);
    }
}

export function adicionarAoCarrinho(idProduto) {
    if(idProduto in idsProdutoCarrinhoQuantidade) {
        incrementarQuantidadeProduto(idProduto);
        return;
    }
    idsProdutoCarrinhoQuantidade[idProduto] = 1;
    salvarLocalStorage("carrinho", idsProdutoCarrinhoQuantidade);
    desenharProdutoCarrinho(idProduto);
}

export function atualizarPrecoCarrinho() {
    const precoCarrinho = document.getElementById('preco-total');
    let precoTotalCarrinho = 0;
    for ( const idProdutoCarrinho in idsProdutoCarrinhoQuantidade) {
        precoTotalCarrinho += catalogo.find((p) => p.id === idProdutoCarrinho).preco * idsProdutoCarrinhoQuantidade[idProdutoCarrinho];
    }
    precoCarrinho.innerText = `Total: $${precoTotalCarrinho}`;
}