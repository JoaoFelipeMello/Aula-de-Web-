// #######
// Objeto 

const produto = {
    nome: 'Mouser Gamer', 
    preco: 89.90,
    categoria: 'Informática',

};

console.log(produto);
console.log(produto.nome);

//#######
// Array - Listas 

const nomes = ['Ana', 'Pietra', 'Carlos'];

console.log(nomes);
console.log(nomes[1]);

//#######

const produtos = [
    {
        nome: 'Teclado Mecânico',
        preco:199.90,
        categoria: 'Informática',
    },
    {
        nome: 'Cadeira Gamer',
        preco:1220.90,
        categoria: 'Móveis',
    },
    {
        nome: 'Monitor 24',
        preco:790.90,
        categoria: 'Informática',
    },
];

produtos.forEach((produtos) =>{
console.log(produtos.nome)
});
produtos.forEach((produto) =>{
console.log(`${produto.nome} - R$ ${produto.preco} `)
});


const listaProdutos = document.getElementById('lista-produtos');

produtos.forEach((produto) => {
    listaProdutos.innerHTML += `
    <div class='card'>
        <h2>${produto.nome}</h2>
        <p><strong>Preço: R$ ${produto.preco}</strong></p>
        <p><strong>Categoria: ${produto.categoria}</strong></p>
        <hr>
    </div>
    
    `
}
)