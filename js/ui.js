/**
 * ============================================================================
 * UI.JS — Manipulação de Interface, Renderização do DOM e Acessibilidade
 * ============================================================================
 * Princípio: A UI apenas lê o GameState e renderiza as mudanças no DOM.
 */

import { formatNumber } from './utils.js';

// SVGs reutilizáveis para os símbolos
const SVG_X = `
  <svg class="symbol-svg symbol-x symbol-pop" viewBox="0 0 64 64" fill="none">
    <path d="M16 16L48 48M48 16L16 48" />
  </svg>
`;

const SVG_O = `
  <svg class="symbol-svg symbol-o symbol-pop" viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="18" />
  </svg>
`;

export const UIController = {
  elements: {},

  /**
   * Mapeia os elementos do DOM na inicialização
   */
  init() {
    this.elements = {
      // Board & Cells
      boardContainer: document.getElementById('board-container'),
      boardCells: document.querySelectorAll('.board-cell'),
      
      // HUD & Status
      turnBanner: document.getElementById('turn-banner'),
      humanPlayerBox: document.getElementById('human-player-box'),
      aiPlayerBox: document.getElementById('ai-player-box'),
      humanSymbolTag: document.getElementById('human-symbol-tag'),
      aiSymbolTag: document.getElementById('ai-symbol-tag'),
      liveAnnouncer: document.getElementById('live-announcer'),

      // Scoreboard & Stats
      scorePlayer: document.getElementById('score-player'),
      scoreDraw: document.getElementById('score-draw'),
      scoreAi: document.getElementById('score-ai'),
      statMatches: document.getElementById('stat-matches'),
      statPlayerWins: document.getElementById('stat-player-wins'),
      statDraws: document.getElementById('stat-draws'),
      statAiWins: document.getElementById('stat-ai-wins'),
      historyList: document.getElementById('history-list'),

      // Reasoning Panel
      reasoningPanel: document.getElementById('reasoning-panel'),
      nodesEvaluated: document.getElementById('nodes-evaluated'),
      maxDepth: document.getElementById('max-depth'),
      executionTime: document.getElementById('execution-time'),
      bestMovePos: document.getElementById('best-move-pos'),
      candidateMovesBody: document.getElementById('candidate-moves-body'),

      // Controls
      btnNewGame: document.getElementById('btn-new-game'),
      btnResetScore: document.getElementById('btn-reset-score'),
      btnHowItWorks: document.getElementById('btn-how-it-works'),
      btnSoundToggle: document.getElementById('btn-sound-toggle'),
      btnToggleReasoning: document.getElementById('btn-toggle-reasoning'),

      // Settings Segmented Controls
      difficultyBtns: document.querySelectorAll('[data-difficulty]'),
      symbolBtns: document.querySelectorAll('[data-symbol]'),
      firstPlayerBtns: document.querySelectorAll('[data-first]'),

      // Modals
      modalHowItWorks: document.getElementById('modal-how-it-works'),
      modalResetConfirm: document.getElementById('modal-reset-confirm'),
      modalCloseBtns: document.querySelectorAll('[data-close-modal]')
    };
  },

  /**
   * Renderiza o estado completo do jogo na interface
   * @param {Object} state Estado do GameState
   */
  render(state) {
    this.renderBoard(state);
    this.renderHUD(state);
    this.renderScoreboard(state);
    this.renderHistory(state);
    this.renderReasoning(state);
    this.renderSettings(state);
  },

  /**
   * Renderiza as 9 células do tabuleiro
   */
  renderBoard(state) {
    const isAiThinking = state.status === 'AI_THINKING';
    const isGameOver = state.status === 'GAME_OVER';

    state.board.forEach((cellValue, idx) => {
      const cellEl = this.elements.boardCells[idx];
      if (!cellEl) return;

      // Limpa classes de vitória anteriores
      cellEl.classList.remove('winner-cell', 'winner-cell-player', 'cell-filled');

      // Estado de preenchimento
      if (cellValue !== null) {
        cellEl.classList.add('cell-filled');
        cellEl.disabled = true;

        // Renderiza o SVG se ainda não estiver desenhado
        if (!cellEl.querySelector('svg')) {
          if (cellValue === 'X') {
            cellEl.innerHTML = `<span class="cell-keyboard-hint">${idx + 1}</span>${SVG_X}`;
            const svgEl = cellEl.querySelector('.symbol-x');
            if (state.aiSymbol === 'X') svgEl.classList.add('ai-symbol');
          } else {
            cellEl.innerHTML = `<span class="cell-keyboard-hint">${idx + 1}</span>${SVG_O}`;
            const svgEl = cellEl.querySelector('.symbol-o');
            if (state.humanSymbol === 'O') svgEl.classList.add('human-symbol');
          }
        }
      } else {
        cellEl.innerHTML = `<span class="cell-keyboard-hint">${idx + 1}</span>`;
        cellEl.disabled = isAiThinking || isGameOver;
      }

      // Destaca a combinação vencedora
      if (state.winningLine && state.winningLine.includes(idx)) {
        if (state.winner === 'AI') {
          cellEl.classList.add('winner-cell');
        } else {
          cellEl.classList.add('winner-cell-player');
        }
      }
    });
  },

  /**
   * Renderiza os indicadores de turno, versus e banners de status
   */
  renderHUD(state) {
    if (this.elements.humanSymbolTag) this.elements.humanSymbolTag.textContent = state.humanSymbol;
    if (this.elements.aiSymbolTag) this.elements.aiSymbolTag.textContent = state.aiSymbol;

    // Reset de classes
    this.elements.humanPlayerBox.classList.remove('active');
    this.elements.aiPlayerBox.classList.remove('active');
    this.elements.turnBanner.className = 'turn-banner';

    let bannerText = '';
    let announcement = '';

    switch (state.status) {
      case 'PLAYER_TURN':
        this.elements.humanPlayerBox.classList.add('active');
        this.elements.turnBanner.classList.add('player-turn');
        bannerText = `🟢 Sua vez (${state.humanSymbol})`;
        announcement = 'Sua vez de jogar';
        break;

      case 'AI_THINKING':
        this.elements.aiPlayerBox.classList.add('active');
        this.elements.turnBanner.classList.add('thinking', 'thinking-pulse');
        bannerText = `⚡ IA analisando possibilidades...`;
        announcement = 'A Inteligência Artificial está calculando o movimento';
        break;

      case 'GAME_OVER':
        if (state.winner === 'AI') {
          this.elements.aiPlayerBox.classList.add('active');
          this.elements.turnBanner.classList.add('game-over-win-ai');
          bannerText = `🏆 A IA venceu a partida!`;
          announcement = 'Fim de jogo. A Inteligência Artificial venceu.';
        } else if (state.winner === 'HUMAN') {
          this.elements.humanPlayerBox.classList.add('active');
          this.elements.turnBanner.classList.add('player-turn');
          bannerText = `🎉 Você venceu a partida!`;
          announcement = 'Fim de jogo. Parabéns, você venceu!';
        } else {
          this.elements.turnBanner.classList.add('game-over-draw');
          bannerText = `🤝 Empate! Jogo perfeito.`;
          announcement = 'Fim de jogo. Partida empatada.';
        }
        break;

      default:
        bannerText = `Pronto para começar`;
    }

    this.elements.turnBanner.textContent = bannerText;
    if (this.elements.liveAnnouncer && announcement) {
      this.elements.liveAnnouncer.textContent = announcement;
    }
  },

  /**
   * Renderiza o placar e as estatísticas gerais
   */
  renderScoreboard(state) {
    if (this.elements.scorePlayer) this.elements.scorePlayer.textContent = state.stats.playerWins;
    if (this.elements.scoreDraw) this.elements.scoreDraw.textContent = state.stats.draws;
    if (this.elements.scoreAi) this.elements.scoreAi.textContent = state.stats.aiWins;

    if (this.elements.statMatches) this.elements.statMatches.textContent = state.stats.games;
    if (this.elements.statPlayerWins) this.elements.statPlayerWins.textContent = state.stats.playerWins;
    if (this.elements.statDraws) this.elements.statDraws.textContent = state.stats.draws;
    if (this.elements.statAiWins) this.elements.statAiWins.textContent = state.stats.aiWins;
  },

  /**
   * Renderiza o histórico de partidas recentes
   */
  renderHistory(state) {
    if (!this.elements.historyList) return;

    if (!state.history || state.history.length === 0) {
      this.elements.historyList.innerHTML = `<div class="empty-history">Nenhuma partida registrada ainda.</div>`;
      return;
    }

    this.elements.historyList.innerHTML = state.history.map((item, index) => {
      let tagClass = 'tag-draw';
      let tagLabel = 'Empate';

      if (item.outcome === 'AI') {
        tagClass = 'tag-ai';
        tagLabel = 'IA venceu';
      } else if (item.outcome === 'HUMAN') {
        tagClass = 'tag-player';
        tagLabel = 'Você venceu';
      }

      return `
        <div class="history-item">
          <span class="history-round">#${state.stats.games - index}</span>
          <span class="history-tag ${tagClass}">${tagLabel}</span>
        </div>
      `;
    }).join('');
  },

  /**
   * Renderiza o painel de telemetria educacional com os nós e scores calculados
   */
  renderReasoning(state) {
    if (!this.elements.reasoningPanel) return;

    const r = state.reasoning;
    if (this.elements.nodesEvaluated) this.elements.nodesEvaluated.textContent = formatNumber(r.nodesEvaluated || 0);
    if (this.elements.maxDepth) this.elements.maxDepth.textContent = r.maxDepth || 0;
    if (this.elements.executionTime) this.elements.executionTime.textContent = `${r.executionTimeMs || 0} ms`;
    if (this.elements.bestMovePos) {
      this.elements.bestMovePos.textContent = r.bestMove !== null && r.bestMove !== -1 
        ? `Posição ${r.bestMove + 1}` 
        : '—';
    }

    if (this.elements.candidateMovesBody) {
      if (!r.candidateMoves || r.candidateMoves.length === 0) {
        this.elements.candidateMovesBody.innerHTML = `
          <tr>
            <td colspan="3" style="text-align:center; color: var(--text-dim);">Aguardando jogada da IA...</td>
          </tr>
        `;
      } else {
        this.elements.candidateMovesBody.innerHTML = r.candidateMoves.map(candidate => {
          const isSelected = candidate.position === r.bestMove;
          const scoreText = candidate.score > 0 ? `+${candidate.score}` : `${candidate.score}`;
          return `
            <tr class="${isSelected ? 'selected-move' : ''}">
              <td>Posição ${candidate.position + 1}</td>
              <td style="font-family: var(--font-family-mono);">${scoreText}</td>
              <td>${isSelected ? '★ Escolhida' : 'Analisada'}</td>
            </tr>
          `;
        }).join('');
      }
    }
  },

  /**
   * Atualiza o estado visual dos controles de configurações
   */
  renderSettings(state) {
    // Dificuldades
    this.elements.difficultyBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.difficulty === state.difficulty);
    });

    // Símbolos
    this.elements.symbolBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.symbol === state.humanSymbol);
    });

    // Primeiro jogador
    this.elements.firstPlayerBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.first === state.firstPlayer);
    });

    // Botão de Áudio
    if (this.elements.btnSoundToggle) {
      this.elements.btnSoundToggle.setAttribute('aria-pressed', state.isSoundEnabled);
      this.elements.btnSoundToggle.textContent = state.isSoundEnabled ? '🔊 Som Ativo' : '🔇 Mudo';
    }
  },

  /**
   * Abre um modal específico
   */
  openModal(modalElement) {
    if (modalElement) {
      modalElement.classList.add('active');
      modalElement.setAttribute('aria-hidden', 'false');
    }
  },

  /**
   * Fecha todos os modais abertos
   */
  closeModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    });
  }
};
