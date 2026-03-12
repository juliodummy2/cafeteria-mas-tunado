const lista = document.querySelector(".lista-produtos")


const cafe = [

{
nome: "Espresso",
descricao: "Café concentrado y aromático",
preco: "$3.50",
img: "assets/produtos/produto01.png"
},

{
nome: "Cappuccino",
descricao: "Espresso con leche vaporizada y espuma",
preco: "$4.50",
img: "assets/produtos/produto02.png"
},

{
nome: "Café Heladl",
descricao:"Refrescante café frio con hielo",
preco:"$5.00",
img: "assets/produtos/produto03.png"
},
]

const reposteria = [

{
nome: "Pastel de Chocolate",
descricao:"Delicioso pastel de chocolate casero", 
preco:"$4.00", 
img: "assets/produtos/produto04.png" 
}, 
 
{ 
nome: "Croissant", 
descricao:"Croissant francés recién horneado", 
preco:"$3.00", 
img: "assets/produtos/produto05.png" 
}, 
 
{ 
nome: "Muffin de Arándanos", 
descricao:"Esponjoso muffin con arándanos frescos", 
preco:"$3.50", 
img: "assets/produtos/produto06.png" 
}, 
] 
 
const comida = [ 
 
{ 
nome: "Sándwich de Pavo", 
descricao:"Sándwich fresco con pavo y vegetales", 
preco:"$6.50", 
img: "assets/produtos/produto07.png" 
}, 
 
 
{
nome: "Feijoada",
descricao:"Guiso de frijoles negros con varios cortes de carne de cerdo y res",
preco:"$10.50",
img: "assets/produtos/produto08.png"
},


{
nome: "Baião",
descricao:"Una mezcla de arroz, frijoles, requesón, crema y especias.",
preco:"$9.50",
img: "assets/produtos/produto09.png"
},
]

function mostrarProdutos(produtos){
    lista.innerHTML = ""

    produtos.forEach(produto => {
    lista.innerHTML += `
        <div class="produto">
    <img class="imagem-produto" src="${produto.img}" alt="*">
    <div class="informacao-produto">
    <p class="titulo-produto">${produto.nome}</p>
    <p class="subtitulo-produto">${produto.descricao}</p>
    </div>
    <div class="preco-e-btn">
    <p class="preco-produto">${produto.preco}</p>
    <button class="btn-produto">
    <i class="bi bi-cart"></i>
    <p class="texto-btn-produto">Agregar</p>
    </button>
    </div>
    </div>
`
    })
}

document.querySelector(".btn01-produtos").addEventListener("click", () => {
    mostrarProdutos(comida)
})

document.querySelector("btn02-produtos").addEventListener("click", () => {
    mostrarProdutos(reposteria)
})

document.querySelector("btn02-produtos").addEventListener("click", () => {
    mostrarProdutos(cafe)
})

mostrarProdutos(cafe)