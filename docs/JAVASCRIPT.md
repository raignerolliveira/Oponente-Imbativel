# Arquitetura e Padrões em JavaScript Vanilla

Este documento apresenta a especificação técnica e decisões de implementação em **JavaScript Vanilla (ES6+)** utilizadas no projeto.

---

## 1. Módulos ES6 e Estrutura de Arquivos

O projeto utiliza **ES Modules nativos** (`import` / `export`), permitindo isolamento de escopo sem a necessidade de ferramentas de empacotamento pesadas como Webpack ou Rollup.

| Arquivo | Função Principal |
|---|---|
| `js/state.js` | Estado reativo e centralizado com padrão Observer |
| `js/game.js` | Funções puras de regras de negócio e validação |
| `js/minimax.js` | Algoritmo de busca em profundidade com backtracking |
| `js/ai.js` | Camada intermediária de decisão e níveis de dificuldade |
| `js/ui.js` | Manipulação do DOM, transições, acessibilidade e SVGs |
| `js/storage.js` | Gerenciamento de `localStorage` com tratamento defensivo |
| `js/utils.js` | Sintetizador de áudio Web Audio API e formatação |
| `js/app.js` | Controlador de ciclo de vida e orquestração de eventos |

---

## 2. Padrões de Código e Boas Práticas

### 2.1. Funções Puras e Imutabilidade
Na engine do jogo (`game.js`) e no Minimax (`minimax.js`), as funções recebem o estado como argumento e realizam backtracking cuidadoso:

```javascript
// Exemplo de Backtracking limpo sem clone pesado
board[move] = aiSymbol;
const score = minimax(board, depth + 1, false, aiSymbol, humanSymbol, telemetry);
board[move] = null; // Restauração garantida do estado anterior
```

### 2.2. Web Audio API Procedural
Em vez de carregar arquivos `.mp3` ou `.wav` externos que poderiam falhar por rede ou CORS, todos os efeitos sonoros são sintetizados matematicamente via osciladores senoidais e ondas dente-de-serra nativas do navegador:

```javascript
const osc = audioCtx.createOscillator();
const gainNode = audioCtx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(520, audioCtx.currentTime);
```

### 2.3. Resiliência do Storage
O `StorageManager` implementa carregamento defensivo: se o usuário tiver dados inválidos ou de versão incompatível no navegador, ele recupera o estado padrão automaticamente sem quebrar a execução.

---

## 3. Gerenciamento de Eventos e Teclado

* **Atalhos Numéricos:** Teclas `1` a `9` mapeiam instantaneamente para as células `0` a `8` do tabuleiro quando for o turno do jogador.
* **Prevenção de Cliques Múltiplos:** A flag `isProcessingMove` bloqueia cliques concorrentes enquanto a IA executa suas animações ou cálculos.
