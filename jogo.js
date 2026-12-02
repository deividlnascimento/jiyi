const tabuleiro = document.getElementById('tabuleiro');
console.log(tabuleiro);

tabuleiro.addEventListener('click', (evento) => {
  const carta = evento.target.closest('.carta');

  if (!carta) return;
  if (JogoEstado.estado.bloqueado) return;
  if (carta.classList.contains('virada')) return;
  if (carta.classList.contains('encontrada')) return;
  if (JogoEstado.estado.cartasSelecionadas.length === 2) return;

  carta.classList.add('virada');
  JogoEstado.adicionarSelecionada(carta);
  if (JogoEstado.estado.cartasSelecionadas.length === 2){
    compararCartas();
  }
});
let timer = null;

function compararCartas() {
  const [carta1, carta2] = JogoEstado.estado.cartasSelecionadas;

  if (carta1.dataset.tecnologia === carta2.dataset.tecnologia) {
    carta1.classList.add('encontrada');
    carta2.classList.add('encontrada');
    JogoEstado.limparSelecionadas();
    JogoEstado.registrarAcerto();
  } else {
    JogoEstado.bloquear();
    timer = setTimeout(() => {
      carta1.classList.remove('virada');
      carta2.classList.remove('virada');
      JogoEstado.limparSelecionadas();
      JogoEstado.registrarErro();
      JogoEstado.desbloquear();
      timer = null;
    }, 1000);
  }
}