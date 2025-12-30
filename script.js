function calcular() {
  const valor = parseFloat(document.getElementById("valor").value);

  if (isNaN(valor)) {
    alert("Digite um valor válido!");
    return;
  }

  document.getElementById("a").innerText = "R$ " + (valor * 0.5).toFixed(2);
  document.getElementById("b").innerText = "R$ " + (valor * 0.3).toFixed(2);
  document.getElementById("c").innerText = "R$ " + (valor * 0.2).toFixed(2);
}

function limpar() {
  document.getElementById("valor").value = "";
  document.getElementById("a").innerText = "-";
  document.getElementById("b").innerText = "-";
  document.getElementById("c").innerText = "-";
}
