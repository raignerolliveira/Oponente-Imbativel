/**
 * ============================================================================
 * STATE.JS — Gerenciador de Estado Reativo e Centralizado
 * ============================================================================
 * Princípio Fundamental: O DOM renderiza o estado. O DOM nunca é o estado.
 */

export const GameState = {
  // Tabuleiro: Array com 9 posições ('X', 'O' ou null)
  board: Array(9).fill(null),

  // Símbolos
  humanSymbol: 'X',
  aiSymbol: 'O',

  // Controle de turno e status
  // Status possíveis: 'READY' | 'PLAYER_TURN' | 'AI_THINKING' | 'GAME_OVER'
  status: 'READY',
  currentTurn: 'X', // 'X' ou 'O'

  // Vencedor e desfecho
  winner: null,        // 'HUMAN' | 'AI' | 'DRAW' | null
  winningLine: null,   // [indexA, indexB, indexC] ou null

  // Configurações
  difficulty: 'unbeatable', // 'easy' | 'medium' | 'unbeatable'
  firstPlayer: 'human',     // 'human' | 'ai' | 'random'

  // Estatísticas
  stats: {
    playerWins: 0,
    aiWins: 0,
    draws: 0,
    games: 0
  },

  // Histórico recente (máx 10)
  history: [],

  // Telemetria do algoritmo de IA (para o Modo Educacional)
  reasoning: {
    nodesEvaluated: 0,
    maxDepth: 0,
    executionTimeMs: 0,
    bestMove: null,
    candidateMoves: [] // [{ position: number, score: number }]
  },

  // Flags visuais
  isReasoningVisible: true,
  isSoundEnabled: true,
  debugMode: false,

  // Listeners de mudança de estado
  listeners: [],

  /**
   * Registra um listener para notificações de mudança de estado
   * @param {Function} fn 
   */
  subscribe(fn) {
    if (typeof fn === 'function') {
      this.listeners.push(fn);
    }
  },

  /**
   * Notifica todos os listeners registrados
   */
  notify() {
    this.listeners.forEach(fn => fn(this));
  },

  /**
   * Reseta o tabuleiro para uma nova partida mantendo as pontuações e configurações
   */
  resetBoard() {
    this.board = Array(9).fill(null);
    this.winner = null;
    this.winningLine = null;
    this.reasoning = {
      nodesEvaluated: 0,
      maxDepth: 0,
      executionTimeMs: 0,
      bestMove: null,
      candidateMoves: []
    };

    // Determina quem começa a partida
    let startingPlayer = this.firstPlayer;
    if (startingPlayer === 'random') {
      startingPlayer = Math.random() < 0.5 ? 'human' : 'ai';
    }

    if (startingPlayer === 'human') {
      this.currentTurn = this.humanSymbol;
      this.status = 'PLAYER_TURN';
    } else {
      this.currentTurn = this.aiSymbol;
      this.status = 'AI_THINKING';
    }

    if (this.debugMode) {
      console.log(`[GameState] Nova partida iniciada. Primeiro a jogar: ${startingPlayer}`);
    }

    this.notify();
  },

  /**
   * Sincroniza dados com o storage carregado
   */
  initFromStorage(storageData) {
    if (storageData.stats) this.stats = { ...storageData.stats };
    if (storageData.settings) {
      this.difficulty = storageData.settings.difficulty || 'unbeatable';
      this.humanSymbol = storageData.settings.humanSymbol || 'X';
      this.aiSymbol = this.humanSymbol === 'X' ? 'O' : 'X';
      this.firstPlayer = storageData.settings.firstPlayer || 'human';
      this.isSoundEnabled = storageData.settings.isSoundEnabled ?? true;
      this.isReasoningVisible = storageData.settings.isReasoningVisible ?? true;
    }
    if (Array.isArray(storageData.history)) {
      this.history = [...storageData.history];
    }
    this.notify();
  }
};
