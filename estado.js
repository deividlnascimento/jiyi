const estado = {
  jogadorAtual: 1,
  pontos: { 1: 0, 2: 0 },
  paresEncontrados: 0,
  totalPares: 8,
  cartasSelecionadas: [],
  bloqueado: false,
  partidaIniciada: false,
};

const el = {
  jogadorAtivo: document.getElementById("jogador-ativo"),
  pontosJ1: document.getElementById("pontos-j1"),
  pontosJ2: document.getElementById("pontos-j2"),
  cardJ1: document.getElementById("card-jogador1"),
  cardJ2: document.getElementById("card-jogador2"),
  modal: document.getElementById("modal-vitoria"),
  textoVencedor: document.getElementById("texto-vencedor"),
  btnReiniciar: document.getElementById("btn-reiniciar"),
  btnJogarNovamente: document.getElementById("btn-jogar-novamente"),
};

function atualizarUI() {
  el.jogadorAtivo.textContent = "Jogador " + estado.jogadorAtual;
  el.pontosJ1.textContent = estado.pontos[1];
  el.pontosJ2.textContent = estado.pontos[2];
  el.cardJ1.classList.toggle("ativo", estado.jogadorAtual === 1);
  el.cardJ2.classList.toggle("ativo", estado.jogadorAtual === 2);
}

function esconderModal() {
  el.modal.classList.add("escondido");
  el.textoVencedor.textContent = "";
}

function verificarFimDeJogo() {
  if (estado.paresEncontrados !== estado.totalPares) return;

  const p1 = estado.pontos[1];
  const p2 = estado.pontos[2];
  let mensagem;

  if (p1 > p2) {
    mensagem = "Jogador 1 venceu! (" + p1 + " × " + p2 + ")";
  } else if (p2 > p1) {
    mensagem = "Jogador 2 venceu! (" + p1 + " × " + p2 + ")";
  } else {
    mensagem = "Empate! (" + p1 + " × " + p2 + ")";
  }

  el.textoVencedor.textContent = mensagem;
  el.modal.classList.remove("escondido");
}

function registrarAcerto() {
  estado.pontos[estado.jogadorAtual] += 1;
  estado.paresEncontrados += 1;
  atualizarUI();
  verificarFimDeJogo();
}

function registrarErro() {
  estado.jogadorAtual = estado.jogadorAtual === 1 ? 2 : 1;
  atualizarUI();
}

function zerarEstado() {
  estado.jogadorAtual = 1;
  estado.pontos[1] = 0;
  estado.pontos[2] = 0;
  estado.paresEncontrados = 0;
  estado.cartasSelecionadas = [];
  estado.bloqueado = false;
}

function iniciarPartida() {
  zerarEstado();
  estado.partidaIniciada = true;
  esconderModal();
  atualizarUI();
  el.btnReiniciar.textContent = "Reiniciar Partida";
  window.Baralho?.iniciar?.();
}

function reiniciarPartida() {
  window.Jogo?.cancelarTimer?.();
  zerarEstado();
  estado.partidaIniciada = true;
  esconderModal();
  atualizarUI();
  el.btnReiniciar.textContent = "Reiniciar Partida";
  window.Baralho?.iniciar?.();
}

function obterJogadorAtual() {
  return estado.jogadorAtual;
}

function adicionarSelecionada(carta) {
  estado.cartasSelecionadas.push(carta);
}

function limparSelecionadas() {
  estado.cartasSelecionadas = [];
}

function bloquear() {
  estado.bloqueado = true;
}

function desbloquear() {
  estado.bloqueado = false;
}

window.JogoEstado = {
  estado,
  iniciarPartida,
  obterJogadorAtual,
  registrarAcerto,
  registrarErro,
  reiniciarPartida,
  atualizarUI,
  verificarFimDeJogo,
  adicionarSelecionada,
  limparSelecionadas,
  bloquear,
  desbloquear,
};

el.btnReiniciar.addEventListener("click", () => {
  if (!estado.partidaIniciada) {
    iniciarPartida();
  } else {
    reiniciarPartida();
  }
});
el.btnJogarNovamente.addEventListener("click", reiniciarPartida);

atualizarUI();
