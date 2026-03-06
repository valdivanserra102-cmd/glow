let vendas = JSON.parse(localStorage.getItem("vendas")) || []

function salvar(){
localStorage.setItem("vendas", JSON.stringify(vendas))
}

function adicionarVenda(){

let nome = document.getElementById("nome").value
let quantidade = Number(document.getElementById("quantidade").value)
let custo = Number(document.getElementById("custo").value)
let venda = Number(document.getElementById("venda").value)

let total = quantidade * venda
let lucro = (venda - custo) * quantidade

let vendaObj = {nome,quantidade,custo,venda,total,lucro}

vendas.push(vendaObj)

salvar()

mostrar()

}

function excluirVenda(i){

vendas.splice(i,1)

salvar()

mostrar()

}

function mostrar(){

let tabela = document.getElementById("tabela")

tabela.innerHTML=""

let bruto=0
let liquido=0

vendas.forEach((v,i)=>{

bruto+=v.total
liquido+=v.lucro

tabela.innerHTML+=`

<tr>

<td>${v.nome}</td>
<td>${v.quantidade}</td>
<td>R$ ${v.custo}</td>
<td>R$ ${v.venda}</td>
<td>R$ ${v.total}</td>
<td>R$ ${v.lucro}</td>

<td>

<button class="excluir" onclick="excluirVenda(${i})">

Excluir

</button>

</td>

</tr>

`

})

document.getElementById("bruto").innerText = bruto.toFixed(2)

document.getElementById("liquido").innerText = liquido.toFixed(2)

document.getElementById("mensal").innerText = (bruto*30).toFixed(2)

grafico(bruto,liquido)

}

function grafico(bruto,liquido){

let ctx = document.getElementById("grafico")

new Chart(ctx,{

type:'bar',

data:{

labels:["Faturamento","Lucro"],

datasets:[{

label:"Resumo",

data:[bruto,liquido]

}]

}

})

}

mostrar()