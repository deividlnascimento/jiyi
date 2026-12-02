const TECNOLOGIAS = [
  { id: "javascript", simbolo: "🟨" },
  { id: "python", simbolo: "🐍" },
  { id: "react", simbolo: "⚛️" },
  { id: "html5", simbolo: "🌐" },
  { id: "css3", simbolo: "🎨" },
  { id: "nodejs", simbolo: "🟢" },
  { id: "sql", simbolo: "🗄️" },
  { id: "java", simbolo: "☕" },
];

function criarCartas() {
  const cartas = [];
  for (const tecnologia of TECNOLOGIAS) {
    cartas.push({ ...tecnologia });
    cartas.push({ ...tecnologia });
  }
  return cartas;
}

function embaralhar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function criarCarta(tecnologia) {
  const carta = document.createElement("button");
  carta.type = "button";
  carta.className = "carta";
  carta.dataset.tecnologia = tecnologia.id;
  carta.setAttribute("aria-label", "Carta virada para baixo");

  const inner = document.createElement("span");
  inner.className = "carta-inner";

  const verso = document.createElement("span");
  verso.className = "face verso";
  verso.textContent = "?";

  const frente = document.createElement("span");
  frente.className = "face frente";
  frente.textContent = tecnologia.simbolo;

  inner.append(verso, frente);
  carta.append(inner);

  return carta;
}

function renderizar(cartas) {
  const tabuleiro = document.getElementById("tabuleiro");
  const fragmento = document.createDocumentFragment();

  for (const tecnologia of cartas) {
    fragmento.append(criarCarta(tecnologia));
  }

  tabuleiro.replaceChildren(fragmento);
}

function iniciar() {
  const cartas = criarCartas();
  embaralhar(cartas);
  renderizar(cartas);

  const tabuleiro = document.getElementById("tabuleiro");
  const todas = tabuleiro.querySelectorAll(".carta");
  todas.forEach((carta) => carta.classList.add("virada"));

  window.JogoEstado?.bloquear?.();
  window.Jogo?.agendarPreview?.(() => {
    todas.forEach((carta) => carta.classList.remove("virada"));
    window.JogoEstado?.desbloquear?.();
  }, 500);
}

window.Baralho = { iniciar, embaralhar };
