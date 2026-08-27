/**
 * ============================================================================
 * APP.JS — Orquestrador Central da Aplicação
 * ============================================================================
 */

import { GameState } from './state.js';
import { StorageManager } from './storage.js';
import { UIController } from './ui.js';
import { AIController } from './ai.js';
import { evaluateGameState, isValidMove } from './game.js';
import { SoundSystem } from './utils.js';

class App {
  constructor() {
    this.isProcessingMove = false;
  }

  /**
   * Inicialização da aplicação
   */
  init() {
    // 1. Carrega dados persistidos
    const storedData = StorageManager.load();
    GameState.initFromStorage(storedData);
    SoundSystem.setEnabled(GameState.isSoundEnabled);

    // 2. Inicializa UI e inscreve para mudanças de estado
    UIController.init();
    GameState.subscribe(state => {
      UIController.render(state);
      this.syncStorage();
    });

    // 3. Registra listeners de eventos do DOM e teclado
    this.bindEvents();

    // 4. Inicia primeira partida
    GameState.resetBoard();

    // 5. Se a IA deve começar
    if (GameState.status === 'AI_THINKING') {
      this.executeAiTurn();
    }
  }

  /**
   * Sincroniza dados com o storage local
   */
  syncStorage() {
    StorageManager.save({
      stats: GameState.stats,
      settings: {
        difficulty: GameState.difficulty,
        humanSymbol: GameState.humanSymbol,
        firstPlayer: GameState.firstPlayer,
        isSoundEnabled: GameState.isSoundEnabled,
        isReasoningVisible: GameState.isReasoningVisible
      },
      history: GameState.history
    });
  }

  /**
   * Registra todos os manipuladores de eventos
   */
  bindEvents() {
    // Cliques no tabuleiro
    UIController.elements.boardCells.forEach(cell => {
      cell.addEventListener('click', (e) => {
        const index = parseInt(cell.dataset.index, 10);
        this.handlePlayerMove(index);
      });
    });

    // Botão Nova Partida
    UIController.elements.btnNewGame.addEventListener('click', () => {
      SoundSystem.playClick();
      this.startNewGame();
    });

    // Botão e Modal de Reiniciar Placar
    UIController.elements.btnResetScore.addEventListener('click', () => {
      SoundSystem.playClick();
      UIController.openModal(UIController.elements.modalResetConfirm);
    });

    const confirmResetBtn = document.getElementById('btn-confirm-reset');
    if (confirmResetBtn) {
      confirmResetBtn.addEventListener('click', () => {
        SoundSystem.playClick();
        StorageManager.resetScoreAndHistory();
        GameState.stats = { playerWins: 0, aiWins: 0, draws: 0, games: 0 };
        GameState.history = [];
        UIController.closeModals();
        GameState.resetBoard();
      });
    }

    // Modal "Como Funciona?"
    UIController.elements.btnHowItWorks.addEventListener('click', () => {
      SoundSystem.playClick();
      UIController.openModal(UIController.elements.modalHowItWorks);
    });

    // Botões de fechar modal
    UIController.elements.modalCloseBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        SoundSystem.playClick();
        UIController.closeModals();
      });
    });

    // Fechar modal clicando no backdrop
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          UIController.closeModals();
        }
      });
    });

    // Botão de Áudio
    if (UIController.elements.btnSoundToggle) {
      UIController.elements.btnSoundToggle.addEventListener('click', () => {
        GameState.isSoundEnabled = !GameState.isSoundEnabled;
        SoundSystem.setEnabled(GameState.isSoundEnabled);
        SoundSystem.playClick();
        GameState.notify();
      });
    }

    // Seletores de Dificuldade
    UIController.elements.difficultyBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        SoundSystem.playClick();
        GameState.difficulty = btn.dataset.difficulty;
        this.startNewGame();
      });
    });

    // Seletores de Símbolo (X / O)
    UIController.elements.symbolBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        SoundSystem.playClick();
        const symbol = btn.dataset.symbol;
        if (symbol !== GameState.humanSymbol) {
          GameState.humanSymbol = symbol;
          GameState.aiSymbol = symbol === 'X' ? 'O' : 'X';
          this.startNewGame();
        }
      });
    });

    // Seletores de Primeiro a Jogar
    UIController.elements.firstPlayerBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        SoundSystem.playClick();
        GameState.firstPlayer = btn.dataset.first;
        this.startNewGame();
      });
    });

    // Navegação e atalhos por teclado (1 a 9 no teclado normal ou numpad)
    window.addEventListener('keydown', (e) => {
      // Se algum modal estiver aberto, 'Escape' fecha o modal
      if (e.key === 'Escape') {
        UIController.closeModals();
        return;
      }

      // Atalhos numéricos 1 a 9 para as posições do tabuleiro
      if (/^[1-9]$/.test(e.key)) {
        const index = parseInt(e.key, 10) - 1;
        if (GameState.status === 'PLAYER_TURN' && !this.isProcessingMove) {
          this.handlePlayerMove(index);
        }
      }
    });
  }

  /**
   * Inicia uma nova partida
   */
  startNewGame() {
    this.isProcessingMove = false;
    GameState.resetBoard();
    if (GameState.status === 'AI_THINKING') {
      this.executeAiTurn();
    }
  }

  /**
   * Processa a jogada do jogador humano
   * @param {number} index Índice da célula (0 a 8)
   */
  async handlePlayerMove(index) {
    if (this.isProcessingMove) return;
    if (GameState.status !== 'PLAYER_TURN') return;
    if (!isValidMove(GameState.board, index)) return;

    this.isProcessingMove = true;

    // 1. Aplica o movimento do jogador
    GameState.board[index] = GameState.humanSymbol;
    SoundSystem.playPlayerMove();

    // 2. Avalia o estado do jogo após a jogada
    const evaluation = evaluateGameState(GameState.board);

    if (evaluation.isTerminal) {
      this.handleGameOver(evaluation);
      this.isProcessingMove = false;
      return;
    }

    // 3. Passa o turno para a IA
    GameState.currentTurn = GameState.aiSymbol;
    GameState.status = 'AI_THINKING';
    GameState.notify();

    // 4. Dispara a jogada da IA
    await this.executeAiTurn();
    this.isProcessingMove = false;
  }

  /**
   * Processa o turno e a tomada de decisão da IA
   */
  async executeAiTurn() {
    // Executa o cálculo da IA (com simulação de raciocínio)
    const { chosenMove, telemetry } = await AIController.computeMove(
      GameState.board,
      GameState.aiSymbol,
      GameState.humanSymbol,
      GameState.difficulty,
      true
    );

    // Atualiza telemetria de raciocínio no estado
    if (telemetry) {
      GameState.reasoning = { ...telemetry };
    }

    if (chosenMove !== -1 && isValidMove(GameState.board, chosenMove)) {
      GameState.board[chosenMove] = GameState.aiSymbol;
      SoundSystem.playAiMove();
    }

    // Avalia o desfecho do jogo
    const evaluation = evaluateGameState(GameState.board);

    if (evaluation.isTerminal) {
      this.handleGameOver(evaluation);
    } else {
      GameState.currentTurn = GameState.humanSymbol;
      GameState.status = 'PLAYER_TURN';
      GameState.notify();
    }
  }

  /**
   * Trata o fim de jogo (vitória, derrota ou empate)
   */
  handleGameOver(evaluation) {
    GameState.status = 'GAME_OVER';
    GameState.winningLine = evaluation.line;
    GameState.stats.games++;

    let outcome = 'DRAW';

    if (evaluation.winner === GameState.aiSymbol) {
      GameState.winner = 'AI';
      GameState.stats.aiWins++;
      outcome = 'AI';
      SoundSystem.playVictory();
    } else if (evaluation.winner === GameState.humanSymbol) {
      GameState.winner = 'HUMAN';
      GameState.stats.playerWins++;
      outcome = 'HUMAN';
      SoundSystem.playVictory();
    } else {
      GameState.winner = 'DRAW';
      GameState.stats.draws++;
      outcome = 'DRAW';
      SoundSystem.playDraw();
    }

    // Adiciona ao histórico recente
    GameState.history.unshift({
      id: Date.now(),
      outcome,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    });
    GameState.history = GameState.history.slice(0, 10);

    GameState.notify();
  }
}

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
