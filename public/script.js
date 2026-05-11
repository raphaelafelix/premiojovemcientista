async function gerarPlano() {

  const tarefa = document.getElementById("tarefa").value;

  const resultado = document.getElementById("resultado");

  resultado.innerHTML = "Organizando tarefa...";

  const resposta = await fetch("/gerar-plano", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ tarefa })
  });

  const dados = await resposta.json();

  resultado.innerHTML = dados.resultado;
}