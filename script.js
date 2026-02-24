const botao = document.getElementById("btn");

botao.addEventListener("click", () => {
  console.log("Botão clicado!");
});


const pessoas = [
    {nome: 'João', idade:75},
    {nome: 'Luis', idade:22},
    {nome: 'Pedro', idade:15},
    {nome: 'Lucas', idade:38},
    {nome: 'Kaio', idade:10}
];
 
botao.addEventListener('click', () => {
    const maiores = pessoas.filter(p => p.idade >=18);
    console.log(maiores);
})