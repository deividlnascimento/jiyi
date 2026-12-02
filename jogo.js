const tabuleiro = document.getElementById('tabuleiro');
console.log(tabuleiro);

tabuleiro.addEventListener('click', (evento) => {
    const carta = evento.target.closest('.carta');
    console.log(carta);
});

if (!carta) return;
if (JogoEstado.estado.bloqueado) return;
if (carta.classList.contains('virada')) return;
if (carta.classList.contains('encontrada')) return:
if (JogoEstado.estado.cartasSelecionadas.length === 2) return:

carta.classList.add('varada');
JogoEstado.adicionarSelecionada(carta);
