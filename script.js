//1

const array = [5, 3, 8, 2, 6];

let soma = 0;


for (let i = 0; i < array.length; i++) {
    soma += array[i]

}
console.log("Valor total:" + soma)


let contador = 0;
for (let i = 0; i < array.length; i++) {
    contador++
}
console.log("Total de produtos vendidos:" + contador)

//2 

function desconto(valor,porcentagem) {
  return (valor*porcentagem) /100;

}
console.log(desconto(100,10))


//3

const obj = {
    nome: "Maria",
    idade: 15,
    cidade: "Caxias do Sul",
}

console.log("cliente " + obj.nome + "mora em " + obj.cidade)


//4 
const turma = [["Ana","Bruno","Carlos",
    "Daniel","Eva"]]

console.log("Primero aluno: " + turma[0])


//5
const botao = document.getElementById("botao")
const exibir = document.getElementById("exibir")

botao.addEventListener("click", MostrarTela)

function MostrarTela() {
    exibir.innerHTML += "Sistema iniciado com sucesso"
}

//6 


const pedidos = [100, 250, 80, 320, 50, 600];
const armazenar = [];


for (let i=0; i<pedidos.length; i++){
    if(pedidos[i]>100){
       armazenar.push(pedidos[i])
    }
}
console.log(armazenar)


//7 

const array= [200,150,300,50]
let total=0;
function vendas(array){
for (let i=0; i<array.length; i++){
    total+=array[i]
}
return total;
}


console.log(vendas(array));


//8
const alunos = [{
    nome: "Sanches", nota: 8
},{nome:"Bruno", nota:10},
{nome:"Joana",nota:5},
]

for (let i=0; i<alunos.length; i++){
    if(alunos[i].nota>7){
        console.log(alunos[i])
    }
}

//9
const botao2=document.getElementById("botao2")
const input=document.getElementById("input")

botao2.addEventListener("click", mostrarAlerta)

function mostrarAlerta(){
    valorInput=input.value;
    return alert(valorInput)
}

//10

const array3=[10,20,30,40]
const armazenar2=[]

for (let i=0; i<array3.length; i++){
    armazenar2.push(array3[i]*2)
}
console.log("Valores dobrados:" + armazenar2)