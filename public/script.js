const fraseElemento = document.getElementById("frase");
const botoesElemento = document.getElementById("botoes");

let frase = [];

const categorias = {
  necessidades: [
    { texto: "Eu quero água", imagem: "img/agua.png" },
    { texto: "Eu quero comer", imagem: "img/comida.png" },
    { texto: "Quero ir ao banheiro", imagem: "img/banheiro.png" },
    { texto: "Estou cansado", imagem: "img/cansado.png" },
    { texto: "Preciso de ajuda", imagem: "img/ajuda.png" },
    { texto: "Quero descansar", imagem: "img/descansar.png" }
  ],

  sentimentos: [
    { texto: "Estou feliz", imagem: "img/feliz.png" },
    { texto: "Estou triste", imagem: "img/triste.png" },
    { texto: "Estou com medo", imagem: "img/medo.png" },
    { texto: "Estou bravo", imagem: "img/bravo.png" }
  ],

  escola: [
    { texto: "Não entendi", imagem: "img/duvida.png" },
    { texto: "Pode repetir?", imagem: "img/repetir.png" },
    { texto: "Quero responder", imagem: "img/responder.png" },
    { texto: "Terminei a atividade", imagem: "img/check.png" }
  ]
};

function mostrarCategoria(nomeCategoria) {
  botoesElemento.innerHTML = "";

  categorias[nomeCategoria].forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${item.imagem}" class="imagem-card">
      <div class="texto">${item.texto}</div>
    `;

    card.addEventListener("click", () => {
      adicionarFrase(item.texto);
    });

    botoesElemento.appendChild(card);
  });
}

function adicionarFrase(texto) {
  frase.push(texto);
  atualizarFrase();
}

function atualizarFrase() {
  fraseElemento.textContent = frase.join(" ");
}

function limparFrase() {
  frase = [];
  atualizarFrase();
}

function apagarUltima() {
  frase.pop();
  atualizarFrase();
}

function falarFrase() {
  if (frase.length === 0) {
    alert("Escolha uma frase primeiro.");
    return;
  }

  const texto = frase.join(" ");
  const fala = new SpeechSynthesisUtterance(texto);

  fala.lang = "pt-BR";
  fala.rate = 0.9;

  speechSynthesis.speak(fala);
}

mostrarCategoria("necessidades");