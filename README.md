# 🎴 Jiyi (记忆) — Jogo da Memória Tech

> **Jiyi** (do mandarim *记忆 - jìyì*, que significa *"memória"*) é um jogo da memória web desenvolvido em **HTML, CSS e JavaScript puros**, voltado para disputas locais entre dois jogadores. O projeto une o foco em tecnologias e linguagens de programação com uma experiência interativa leve, responsiva e fluida.

---

## 📌 Sobre o Projeto

Este projeto foi desenvolvido como requisito da **2ª Avaliação Parcial (APV2)** para a disciplina de **Desenvolvimento Web Front-End** do **Centro Universitário Paraíso (UniFAP)** (Prof. Caetano Segundo).

O objetivo principal é construir uma aplicação interativa funcional sem o uso de frameworks ou bibliotecas externas, praticando a manipulação direta do DOM, gestão de eventos, estilização com CSS Grid/Flexbox e controle de estado do jogo.

---

## 🎮 Regras e Funcionalidades

- **Modo 2 Jogadores (Local):** A partida é disputada por dois jogadores que se revezam no mesmo computador.
- **Tabuleiro 4x4:** Composto por **16 cartas (8 pares)** organizadas em uma grade regular de 4 linhas por 4 colunas.
- **Símbolos de Tecnologia:** Cartas representadas por linguagens de programação e frameworks (como JavaScript, Python, React, HTML5, CSS3, Node.js, SQL e Java).
- **Controle de Turnos e Placar Dinâmico:**
  - A partida sempre inicia pelo **Jogador 1**.
  - O placar exibe a pontuação atualizada e destaca visualmente qual jogador está na vez de jogar.
- **Mecânica de Jogada:**
  - **Acerto:** Se o jogador encontrar um par idêntico, ganha **1 ponto** e **joga novamente**.
  - **Erro:** Se as cartas forem diferentes, elas permanecem visíveis por cerca de **1 segundo**, desviram automaticamente e a vez passa para o outro jogador.
- **Fim de Jogo e Reinício:**
  - Ao encontrar os 8 pares, o sistema identifica e exibe o vencedor ou o empate.
  - O botão **"Jogar novamente"** zera os pontos, reembaralha o baralho e reinicia a partida sem a necessidade de recarregar a página (sem F5 / refresh).

---

## 🛠️ Tecnologias Utilizadas

A aplicação foi desenvolvida estritamente com tecnologias web nativas:

- **HTML5:** Estrutura semântica e acessível da página.
- **CSS3:** Layout com CSS Grid (grade 4x4), Flexbox para o placar e efeitos de transição 3D (*card flip*).
- **JavaScript (ES6+):** Lógica do jogo, algoritmo de embaralhamento (*Fisher-Yates*), manipulação do DOM e controle de eventos.

---

## 📁 Estrutura de Arquivos

```text
jiyi-memory-game/
├── index.html          # Estrutura semântica da interface
├── style.css           # Estilização, grid responsivo e animações 3D
├── estado.js           # Estado da partida, placar, vez, vitória e reinício
├── baralho.js          # Baralho de 8 tecnologias, Fisher-Yates e renderização
├── jogo.js             # Eventos de clique, comparação e temporizador de erro
└── README.md           # Documentação do projeto
```

---

## 🚀 Como Executar o Projeto

1. Faça o clone ou o download deste repositório.
2. Abra o arquivo `index.html` em qualquer navegador web moderno (Google Chrome, Firefox, Edge, etc.).
3. Não é necessária a instalação de dependências ou servidores locais.

---

## 👥 Equipe e Avaliação

Projeto desenvolvido por equipe de 3 integrantes para a disciplina de **Desenvolvimento Web Front-End** (UniFAP).

- **Entrega Técnica do Projeto (50%):** Avaliação da qualidade técnica, código limpo e cumprimento dos requisitos.
- **Arguição e Discussão Verbal (50%):** Apresentação presencial e respostas às perguntas sobre manipulação do DOM, eventos e lógica do JS.
