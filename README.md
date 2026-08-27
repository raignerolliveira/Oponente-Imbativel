# 🤖 O Oponente Imbatível — Jogo da Velha com IA Simbólica Minimax

> Aplicação web educacional e profissional que demonstra na prática o funcionamento de uma **Inteligência Artificial Simbólica Clássica** através do algoritmo determinístico **Minimax** com avaliação ponderada por profundidade, telemetria em tempo real, persistência local e zero dependências externas.

---

## 🌟 Destaques do Projeto

* 🛡️ **IA Matematicamente Invencível:** No modo padrão (*Imbatível*), a IA nunca pode ser derrotada pelo jogador humano. Os únicos resultados possíveis são vitória da IA ou empate.
* 🧠 **IA Simbólica Pura:** Minimax clássico com recursão, backtracking, avaliação dinâmica por profundidade e telemetria de nós analisados em tempo real.
* ⚡ **100% Local no Navegador:** Execução em frações de milissegundo no cliente sem necessidade de back-end, banco de dados ou APIs pagas.
* 🎨 **Interface SaaS Premium:** Dark mode elegante com design tokens modernos, tipografia refinada, microinterações fluidas e SVG dinâmico para os símbolos.
* 🔊 **Sintetizador Web Audio API:** Efeitos sonoros procedimentais gerados por osciladores matemáticos nativos (sem requisições externas).
* ⌨️ **Acessibilidade Completa (A11y):** Navegação por teclado (`Tab`, `Enter`, `Espaço`), atalhos numéricos de `1` a `9`, leitor de tela com `aria-live` e suporte a `prefers-reduced-motion`.
* 💾 **Placar Persistente:** Histórico recente e estatísticas salvas no `localStorage` com controle de versão de esquema e recuperação contra corrupção.

---

## 🏗️ Estrutura de Diretórios

```text
OPONENTE-IMBATIVEL-IA/
├── index.html                  # Estrutura semântica e acessível (HTML5)
├── favicon.svg                 # Ícone vetorial SVG customizado
├── README.md                   # Documentação mestre do projeto
├── .gitignore                  # Arquivos ignorados pelo Git
│
├── css/
│   ├── reset.css               # Reset de estilos e normalização
│   ├── variables.css           # Design tokens e variáveis de cores/sombras
│   ├── global.css              # Tipografia, fundos e utilitários
│   ├── layout.css              # Layout de 3 colunas e alinhamentos
│   ├── components.css          # Tabuleiro, HUD, botões, placar e modais
│   ├── animations.css          # Animações de traço SVG, glow e pop
│   └── responsive.css          # Breakpoints responsivos de 320px a 1920px+
│
├── js/
│   ├── app.js                  # Inicializador e manipulador de eventos
│   ├── state.js                # Gerenciador de estado centralizado
│   ├── game.js                 # Engine de regras, validação e vitórias
│   ├── minimax.js              # Algoritmo Minimax com profundidade e nós
│   ├── ai.js                   # Camada de IA e controle de dificuldades
│   ├── ui.js                   # Renderização do DOM e modais
│   ├── storage.js              # Gerenciador do localStorage
│   └── utils.js                # Web Audio API procedural e helpers
│
├── tests/
│   ├── test-runner.js          # Testes automatizados unitários e táticos
│   └── test-invincibility.js   # Prova computacional exaustiva de invencibilidade
│
└── docs/
    ├── ARCHITECTURE.md         # Documentação de arquitetura de software
    ├── MINIMAX.md              # Teoria formal e matemática do Minimax
    ├── JAVASCRIPT.md           # Padrões de código e módulos JS
    ├── HTML.md                 # Semântica e acessibilidade WAI-ARIA
    ├── CSS.md                  # Design System e microinterações CSS
    └── LEARNING.md             # IA Simbólica vs Generativa
```

---

## 🚀 Como Executar o Projeto

O projeto não requer instalação de dependências ou build complexo.

### Opção 1: Execução Direta
Basta dar um duplo clique no arquivo [`index.html`](file:///c:/Users/Aluno%20Manha/Downloads/Raigner/OPONENTE-IMBATIVEL-IA/index.html) ou abri-lo em qualquer navegador moderno (Chrome, Firefox, Edge, Safari).

### Opção 2: Servidor HTTP Local (Recomendado para ES Modules)
Se preferir rodar via servidor local:

```bash
# Com Python 3
python -m http.server 3000

# Ou com Node.js (npx)
npx serve .
```
Acesse em: `http://localhost:3000`

---

## 🎮 Como Jogar

1. **Faça sua jogada:** Clique em qualquer célula vazia do tabuleiro ou pressione os números **`1` a `9`** no seu teclado.
2. **Observe o raciocínio da IA:** No painel lateral direito, veja em tempo real quantos estados a IA calculou e a nota que ela atribuiu para cada jogada.
3. **Personalize a partida:**
   * Alterne entre as dificuldades: **Fácil**, **Médio** ou **Imbatível**.
   * Escolha jogar com o símbolo **X** ou **O**.
   * Escolha quem começa a partida: **Você**, **IA** ou **Aleatório**.
4. **Áudio:** Ative ou silencie os efeitos sonoros no cabeçalho.

---

## 🛡️ Por que a IA é Imbatível?

O Jogo da Velha é um jogo de **soma zero com informação perfeita** e espaço de busca finito:
* Possui apenas **255.168 partidas possíveis**.
* Apenas **5.478 estados válidos únicos** de tabuleiro.

O algoritmo **Minimax** simula exaustivamente todas as jogadas futuras possíveis até o fim da partida:
* Quando a IA joga (**MAX**), ela escolhe o caminho com a maior pontuação ($+10 - \text{depth}$).
* Quando simula a resposta humana (**MIN**), ela assume que o adversário escolherá o melhor contra-ataque ($\text{depth} - 10$).

Como o Minimax avalia 100% das ramificações, **não existe nenhuma sequência de jogadas no Jogo da Velha capaz de derrotar uma busca Minimax completa**.

---

## 🧪 Testes Automatizados e Prova de Invencibilidade

Para executar os testes automatizados da engine e a prova de invencibilidade no terminal:

```bash
# 1. Executar testes de regras e táticas da IA
node tests/test-runner.js

# 2. Executar exploração exaustiva de todas as ramificações de jogo
node tests/test-invincibility.js
```

### Resultados dos Testes:
* ✅ **10/10 Testes Unitários e Táticos Aprovados.**
* ✅ **642 Partidas Exaustivas Testadas:**
  * Humano iniciando: 569 caminhos (386 vitórias da IA, 183 empates, **0 vitórias humanas**).
  * IA iniciando: 73 caminhos (71 vitórias da IA, 2 empates, **0 vitórias humanas**).

---

## ✅ Checklist de Validação Manual

- [x] Humano começa como X.
- [x] Humano começa como O.
- [x] IA começa como X ou O.
- [x] IA escolhe vitória imediata quando tem 2 em linha.
- [x] IA bloqueia vitória do jogador quando ele tem 2 em linha.
- [x] IA previne ameaças de garfo (*fork*).
- [x] IA nunca perde no modo Imbatível.
- [x] Detecção de empate funcional.
- [x] Placar e histórico persistidos via `localStorage`.
- [x] Botão de zerar placar com confirmação por modal.
- [x] Modo Educacional exibe número real de nós e scores de cada casa.
- [x] Navegação por teclado (`Tab`, `Enter` e teclas `1-9`).
- [x] Sintetizador Web Audio API funcional com botão de mudo.
- [x] Layout 100% responsivo (Mobile 320px até Desktop 1920px+).
- [x] 0 erros no console do navegador.

---

## 📚 Documentação Técnica Complementar

Para aprofundar nos detalhes de implementação, consulte os documentos na pasta [`docs/`](file:///c:/Users/Aluno%20Manha/Downloads/Raigner/OPONENTE-IMBATIVEL-IA/docs/):

* [**ARCHITECTURE.md**](file:///c:/Users/Aluno%20Manha/Downloads/Raigner/OPONENTE-IMBATIVEL-IA/docs/ARCHITECTURE.md) — Separação de responsabilidades e fluxo de dados.
* [**MINIMAX.md**](file:///c:/Users/Aluno%20Manha/Downloads/Raigner/OPONENTE-IMBATIVEL-IA/docs/MINIMAX.md) — Teoria formal, pseudocódigo, árvore de busca e complexidade.
* [**JAVASCRIPT.md**](file:///c:/Users/Aluno%20Manha/Downloads/Raigner/OPONENTE-IMBATIVEL-IA/docs/JAVASCRIPT.md) — Padrões ES6+, estruturas de dados e Web Audio API.
* [**HTML.md**](file:///c:/Users/Aluno%20Manha/Downloads/Raigner/OPONENTE-IMBATIVEL-IA/docs/HTML.md) — Semântica, acessibilidade e WAI-ARIA.
* [**CSS.md**](file:///c:/Users/Aluno%20Manha/Downloads/Raigner/OPONENTE-IMBATIVEL-IA/docs/CSS.md) — Design System, tokens de cor, animações e responsividade.
* [**LEARNING.md**](file:///c:/Users/Aluno%20Manha/Downloads/Raigner/OPONENTE-IMBATIVEL-IA/docs/LEARNING.md) — Guia didático: IA Simbólica vs IA Generativa.

---

## 📦 Bibliotecas Externas Utilizadas

**Nenhuma.** O projeto foi construído 100% com tecnologias nativas da web (HTML5, CSS3, JavaScript Vanilla e Web Audio API).
