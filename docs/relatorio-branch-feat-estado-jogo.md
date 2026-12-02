# Relatório — Branch `feat/estado-jogo`

**Responsável:** Zhouzhiheng  
**Branch alvo:** `feat/estado-jogo` (base: `dev`)  
**Objetivo:** cumprir as tasks de estado/placar/turno/fim/reinício do projeto Jiyi, sem implementar as tasks de baralho e interação de cartas dos demais integrantes.

## Tasks cobertas por esta branch

| ID | Task (CSV) | Escopo nesta branch | Status esperado |
|---:|---|---|---|
| T-06 | Destaque visual no placar do jogador ativo | `.card-placar.ativo` já existe em `style.css`; esta branch aplica/remove a classe dinamicamente conforme o turno. | Completar comportamento |
| T-12 | Estado global, placar, turnos | Criar `estado.js` com `jogadorAtual`, `pontos`, `paresEncontrados`, `totalPares`; atualizar `#pontos-j1`, `#pontos-j2`, `#jogador-ativo`; alternar `.ativo` em `#card-jogador1/#card-jogador2`. | Completa |
| T-13 | Fim de jogo ao encontrar 8 pares | Detectar `paresEncontrados === 8`; calcular vitória/empate; exibir `#modal-vitoria` com `#texto-vencedor` no formato da spec. | Completa |
| T-14 | Reinício sem reload | Zerar estado/placar, devolver vez ao Jogador 1, esconder modal, ligar `#btn-reiniciar` e `#btn-jogar-novamente`, sem `location.reload()`. Reembaralhar/resetar tabuleiro via hook do baralho. | Parcial por integração |

## Fora de escopo (não implementar nesta branch)

| ID | Responsável | Motivo |
|---:|---|---|
| T-04, T-05, T-07, T-08 | André | Grid/flip final, array de tecnologias, Fisher-Yates e renderização do tabuleiro em `baralho.js`. |
| T-09, T-10, T-11 | Rafael | Clique em carta, comparação, `setTimeout(1s)` de erro, flag `bloquearTabuleiro` em `jogo.js`. |
| T-15, T-16 | Todos | QA integrado e arguição final dependem da integração completa. |

## Contrato de integração

### IDs do DOM já definidos em `index.html`

- `#indicador-vez`, `#jogador-ativo`
- `#card-jogador1`, `#pontos-j1`
- `#card-jogador2`, `#pontos-j2`
- `#tabuleiro`
- `#modal-vitoria`, `#texto-vencedor`, `#btn-jogar-novamente`
- `#btn-reiniciar`

### API sugerida em `estado.js`

Expor um namespace global (scripts clássicos, sem ES modules):

```js
window.JogoEstado = {
  iniciarPartida(),
  obterJogadorAtual(),   // 1 | 2
  registrarAcerto(),     // +1 ponto do atual, +1 par, mantém vez, verifica vitória
  registrarErro(),       // alterna turno após erro (timer fica no Rafael)
  reiniciarPartida(),    // reset completo sem reload
};
```

### Hook para baralho (fronteira T-14/T-07/T-08)

- Ao iniciar/reiniciar, chamar hook **somente se existir**, por exemplo `window.iniciarBaralho?.()` ou `window.Baralho?.iniciar?.()`.
- **Nome do hook deve ser confirmado com André** antes da implementação final.
- `estado.js` não deve embaralhar, criar cartas ou manipular `.carta`.

## Modelo de estado (T-12)

```js
{
  jogadorAtual: 1,           // spec: começa no Jogador 1
  pontos: { 1: 0, 2: 0 },
  paresEncontrados: 0,
  totalPares: 8
}
```

Regras:
- **Acerto:** incrementa ponto do jogador atual, incrementa pares encontrados, atualiza UI, verifica fim; **não troca turno**.
- **Erro:** alterna jogador atual e atualiza UI; **não usa `setTimeout`** (responsabilidade T-11/Rafael).
- **Fim:** quando `paresEncontrados === totalPares`, exibir modal com mensagem:
  - `Jogador 1 venceu! (X × Y)`
  - `Jogador 2 venceu! (X × Y)`
  - `Empate! (X × Y)`

## Plano de implementação

1. **Preparar branch**
   - `git switch dev && git pull origin dev`
   - `git switch -c feat/estado-jogo`
   - Revisar mudanças locais antes de adicionar: `git status`, `git diff --stat`.

2. **T-12 — Estado e UI**
   - Criar `estado.js`.
   - Cachear elementos do DOM.
   - Implementar `atualizarUI()` como única escrita de placar/turno/ativo.
   - Implementar `registrarAcerto()` e `registrarErro()`.
   - Expor `window.JogoEstado`.

3. **T-13 — Vitória**
   - Implementar `verificarFimDeJogo()`.
   - Montar mensagem conforme spec e remover `.escondido` do modal.

4. **T-14 — Reinício sem reload**
   - Implementar `reiniciarPartida()`.
   - Ligar `#btn-reiniciar` e `#btn-jogar-novamente`.
   - Chamar hook do baralho se existir.
   - Garantir ausência de `location.reload()`.

5. **Verificação manual**
   - `node --check estado.js`.
   - No console: testar `JogoEstado.registrarAcerto/Erro`, alternância de turno, 8 acertos abrindo modal, reset sem reload.
   - Confirmar que não há shuffle/render/click de carta/timeout de flip em `estado.js`.

## Dependências e riscos

- **Integração com André (T-07/T-08):** T-14 só reseta tabuleiro/cartas quando o hook de baralho existir.
- **Integração com Rafael (T-09/T-10/T-11):** fluxo de jogo real depende de clique, comparação, trava e timeout de 1s chamando a API de estado.
- **Contrato de nomes:** divergência de nome de função/hook causa integração manual; alinhar antes de codar.
- **Teste isolado:** sem `baralho.js` e `jogo.js`, o jogo não fica jogável ponta a ponta; apenas a lógica de estado/UI pode ser validada via console.

## Critério de pronto da branch

- [ ] `estado.js` criado e carregado sem erro.
- [ ] Placar e indicador de vez atualizam corretamente.
- [ ] Classe `.ativo` alterna entre jogadores.
- [ ] 8 pares disparam modal com mensagem correta.
- [ ] Botões reiniciam estado/UI sem reload.
- [ ] Nenhuma task de André/Rafael foi implementada dentro de `estado.js`.
