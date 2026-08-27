# Arquitetura de Software — O Oponente Imbatível

Este documento detalha a arquitetura limpa, os padrões de projeto, a separação de responsabilidades e o fluxo de dados unidirecional da aplicação **O Oponente Imbatível**.

---

## 1. Visão Geral da Arquitetura

O projeto foi construído seguindo o padrão de **Separação Rígida de Responsabilidades (Separation of Concerns)** e fluxo de dados unidirecional. 

> **Regra de Ouro:** O DOM renderiza o estado. O DOM nunca é o estado da aplicação.

```
       [ Usuário / Teclado ]
                 │
                 ▼
       [ Event Listeners (app.js) ]
                 │
                 ▼
       [ Game Engine (game.js) ] ── (Valida jogada / Terminais)
                 │
                 ▼
       [ AI Controller (ai.js) ] ── (Calcula jogada ótima)
                 │
                 ▼
       [ Minimax Algorithm (minimax.js) ]
                 │
                 ▼
       [ Game State (state.js) ] ── (Atualiza dados imutáveis)
           │            │
           ▼            ▼
     [ Storage ]   [ UI Controller (ui.js) ]
  (localStorage)        │
                        ▼
                [ DOM Rendering ]
```

---

## 2. Descrição dos Módulos

### 2.1. `state.js` (Gerenciamento de Estado Centralizado)
* **Responsabilidade:** Única fonte da verdade (Single Source of Truth) para o tabuleiro (`Array(9)`), símbolos atuais (`X` / `O`), status (`READY`, `PLAYER_TURN`, `AI_THINKING`, `GAME_OVER`), vencedor, placar e métricas de telemetria da IA.
* **Padrão Utilizado:** Observer / Pub-Sub simplificado via `subscribe()` e `notify()`.

### 2.2. `game.js` (Engine de Regras do Jogo)
* **Responsabilidade:** Regras puras e imutáveis do Jogo da Velha.
* **Funções Centrais:**
  * `checkWinner(board)`: Avalia as 8 combinações de vitória (3 linhas, 3 colunas, 2 diagonais).
  * `getAvailableMoves(board)`: Retorna os índices das casas vazias disponíveis.
  * `isBoardFull(board)`: Verifica se o tabuleiro está completamente ocupado.
  * `evaluateGameState(board)`: Retorna o status terminal consolidado.

### 2.3. `minimax.js` (Núcleo de Inteligência Artificial Simbólica)
* **Responsabilidade:** Implementação pura do algoritmo Minimax recursivo com avaliação ponderada por profundidade (`10 - depth`), backtracking de estados, telemetria de nós analisados e memoization opcional.
* **Isolamento:** Não possui nenhuma referência a elementos do DOM ou APIs externas.

### 2.4. `ai.js` (Controlador de Tomada de Decisão e Dificuldades)
* **Responsabilidade:** Orquestra a estratégia da IA com base no nível configurado (`unbeatable`, `medium`, `easy`), adiciona delay humanizado (250ms–400ms) para melhorar a experiência do usuário e aciona a heurística de modo médio quando cabível.

### 2.5. `ui.js` (Renderização e Manipulação do DOM)
* **Responsabilidade:** Renderiza os SVGs vetoriais dos símbolos, atualiza os cards do HUD, destaca a sequência vencedora com animações, gerencia modais e atualiza a tabela de telemetria educacional.

### 2.6. `storage.js` (Persistência e Tolerância a Falhas)
* **Responsabilidade:** Persistência de estatísticas e preferências no `localStorage` com validação de esquema de dados (`version: 1`) e fallback automático para estados padrão em caso de corrupção.

### 2.7. `utils.js` (Utilitários e Efeitos Sonoros)
* **Responsabilidade:** Sintetizador de áudio procedural construído 100% com a **Web Audio API** nativa (sem arquivos de áudio externos), delay assíncrono e sanitização.

### 2.8. `app.js` (Orquestrador da Aplicação)
* **Responsabilidade:** Ponto de entrada (Bootstrap), vinculação de eventos de clique, navegação por teclado (teclas numéricas `1` a `9` e `Tab`/`Enter`), controle de fluxo do loop de jogo e sincronização.

---

## 3. Benefícios desta Arquitetura

1. **Testabilidade Total:** Toda a engine de regras (`game.js`) e a IA (`minimax.js`) podem ser executadas tanto no navegador quanto no Node.js sem necessidade de emuladores de DOM como JSDOM.
2. **Baixo Acoplamento:** Mudar a camada visual ou a tecnologia de renderização não exige nenhuma alteração na lógica do Minimax.
3. **Determinismo:** O Minimax opera sobre estruturas de dados puras, garantindo reproduzibilidade matemática e invencibilidade.
