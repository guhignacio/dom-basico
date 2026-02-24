const botao = document.getElementById('btn');
const botao2 = document.getElementById('btn2');
const lista = document.getElementById('lista');

const pessoas = [
    { nome: 'João', idade: 25 },
    { nome: 'Maria', idade: 17 },
    { nome: 'Pedro', idade: 30 },
    { nome: 'Ana', idade: 15 },
    { nome: 'Lucas', idade: 22 },
    { nome: 'Carla', idade: 19 },
    { nome: 'Rafael', idade: 16 },
    { nome: 'Fernanda', idade: 28 },
    { nome: 'Gustavo', idade: 18 },
    { nome: 'Camila', idade: 20 }
]

function getMaiores(pessoas) {
    return pessoas.filter(pessoa => pessoa.idade >= 18);
}
botao2.addEventListener('click', () => {
    lista.innerHTML = '';
    const maiores = getMaiores(pessoas);
    
    if (maiores.lenght ===0) {
        const item = document.createElement('li');
        item.textContent = 'Nenhuma pessoa maior de idade.';
        lista.appendChild(item);
        return;
    }

    maiores.forEach(p => {
        const item = document.createElement('li');
        item.textContent = `${p.nome} - ${p.idade} anos`;
        lista.appendChild(item);
    })
})

botao.addEventListener('click', () => {
    lista.innerHTML = '';
})