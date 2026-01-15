export const catalogo = [{
    id: '1',
    nome: 'JAQUETA BOMBER DE TECIDO',
    marca: 'Zara',
    preco: 699.00,
    imagem: 'product-1.png',
    masculino: true
}, {
    id: '2',
    nome: 'JAQUETA BOMBER ACOLCHOADA',
    marca: 'Zara',
    preco: 699.00,
    imagem: 'product-2.png',
    masculino: true
}, {
    id: '3',
    nome: 'JAQUETA BOMBER COM LYOCELL',
    marca: 'Zara',
    preco: 479.00,
    imagem: 'product-3.png',
    masculino: true
}, {
    id: '4',
    nome: 'COLETE EM COURO ACOLCHOADO LIMITE',
    marca: 'Zara',
    preco: 1199.00,
    imagem: 'product-4.png',
    masculino: true
}, {
    id: '5',
    nome: 'JAQUETA DE POLIURETANO',
    marca: 'Zara',
    preco: 599.00,
    imagem: 'product-5.png',
    masculino: true
}, {
    id: '6',
    nome: 'JAQUETA COM EFEITO CAMURÇA',
    marca: 'Zara',
    preco: 479.00,
    imagem: 'product-6.png',
    masculino: true
}, {
    id: '7',
    nome: 'JAQUETA COM DUPLO TECIDO DE LÃ',
    marca: 'Zara',
    preco: 999.00,
    imagem: 'product-7.png',
    masculino: true
}, {
    id: '8',
    nome: 'BOMBER OVERSIZE',
    marca: 'Zara',
    preco: 269.00,
    imagem: 'product-8.png',
    masculino: true
}];

export function salvarLocalStorage(chave, informacao) {
    localStorage.setItem(chave, JSON.stringify(informacao));
}

export function lerLocalStorage(chave) {
    return JSON.parse(localStorage.getItem(chave));
} 

export function apagarDoLocalStorage(chave) {
    localStorage.removeItem(chave)
}

export function desenharProdutoCarrinhoSimples(idProduto, idContainerHtml, quantidadeProduto) {
    const produto = catalogo.find((p) => p.id === idProduto);
    const containerProdutosCarrinho = document.getElementById(idContainerHtml);

    const elementoArticle = document.createElement("article");
    const articleClasses = ["flex", "bg-stone-200", "rounded-lg", "p-1", "relative", "mb-2", "w-96",];

    for ( const articleClass of articleClasses ) {
        elementoArticle.classList.add(articleClass);
    }

   const cartaoProdutoCarrinho = `
   <img src="./assets/img/${produto.imagem}" alt="${produto.nome}" class="h-24">

   <div class="p-2 flex flex-col justify-between">
     <p class="text-slate-900 text-sm">${produto.nome}</p>
     <p class="text-slate-400 text-xs">Tamanho: M</p>
     <p class="text-green-700 text-lg">$${produto.preco}</p>
   </div>

    <div class=" flex text-slate-950 items-end absolute bottom-0 right-2 text-lg">
        <p id='quantidade-${produto.id}' class='ml-2'>${quantidadeProduto}</p>
    </div>`;

    elementoArticle.innerHTML = cartaoProdutoCarrinho;

containerProdutosCarrinho.appendChild(elementoArticle);

}
