let totalGeral = 0;
document.getElementById("lista-produtos").innerHTML = ""; //as duas linhas seguintes podem ser substituídas pela função limpar
document.getElementById("valor-total").textContent = "R$ 0";

function adicionar() {
  //recuperar nome do produto, quantidade e valor
  let produto = document.getElementById("produto").value;
  let quantidade = document.getElementById("quantidade").value;
  let nomeProduto = produto.split("-")[0]; //pega a informação antes do traço
  let valorUnitario = produto.split("R$")[1]; //pega a informação depois do R$

  //calcular o subtotal
  let valorTotal = quantidade * valorUnitario;

  //adicionar o produto ao carrinho
  let carrinho = document.getElementById("lista-produtos");
  carrinho.innerHTML =
    carrinho.innerHTML +
    `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${valorTotal}</span>
        </section>`;

  //calcular o total do carrinho
  totalGeral = totalGeral + valorTotal;
  let totalCarrinho = document.getElementById("valor-total");
  totalCarrinho.textContent = `R$${totalGeral}`;
  document.getElementById("quantidade").value = 0;
}

function limpar() {
  totalGeral = 0;
  document.getElementById("lista-produtos").innerHTML = "";
  document.getElementById("valor-total").textContent = "R$ 0";
}
