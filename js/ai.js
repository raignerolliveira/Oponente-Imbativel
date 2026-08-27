/**
 * ============================================================================
 * AI.JS — Controlador da Inteligência Artificial e Dificuldades
 * ============================================================================
 */

import { findBestMove } from './minimax.js';
import { getAvailableMoves, checkWinner } from './game.js';
import { delay } from './utils.js';

export const AIController = {
  /**
   * Executa a tomada de decisão da IA com base no nível de dificuldade configurado.
   * 
   * @param {Array<string|null>} board Tabuleiro atual
   * @param {string} aiSymbol Símbolo da IA ('X' ou 'O')
   * @param {string} humanSymbol Símbolo do Humano ('X' ou 'O')
   * @param {'easy'|'medium'|'unbeatable'} difficulty Nível de dificuldade
   * @param {boolean} addDelay Se deve aplicar delay cosmético para UX
   * @returns {Promise<{
   *   chosenMove: number,
   *   telemetry: Object
   * }>}
   */
  async computeMove(board, aiSymbol, humanSymbol, difficulty = 'unbeatable', addDelay = true) {
    const available = getAvailableMoves(board);
    if (available.length === 0) {
      return { chosenMove: -1, telemetry: {} };
    }

    // Calcula Minimax completo para gerar telemetria e análise
    const minimaxResult = findBestMove(board, aiSymbol, humanSymbol);

    let chosenMove = minimaxResult.bestMove;

    // Aplicação das diferentes dificuldades
    if (difficulty === 'easy') {
      // Fácil: 75% de chance de jogada puramente aleatória
      if (Math.random() < 0.75) {
        const randomIndex = Math.floor(Math.random() * available.length);
        chosenMove = available[randomIndex];
      } else {
        chosenMove = minimaxResult.bestMove;
      }
    } else if (difficulty === 'medium') {
      // Médio: Heurística híbrida (Prioriza vitória imediata e bloqueio, mas com 35% de dispersão)
      const tacticalMove = this.getTacticalMove(board, aiSymbol, humanSymbol, available);
      if (tacticalMove !== null && Math.random() < 0.85) {
        chosenMove = tacticalMove;
      } else if (Math.random() < 0.35) {
        const randomIndex = Math.floor(Math.random() * available.length);
        chosenMove = available[randomIndex];
      } else {
        chosenMove = minimaxResult.bestMove;
      }
    } else {
      // Imbatível: Minimax 100% rigoroso e determinístico
      chosenMove = minimaxResult.bestMove;
    }

    // Delay cosmético natural para percepção visual do usuário
    if (addDelay) {
      const waitTime = Math.floor(Math.random() * 150) + 250; // 250ms a 400ms
      await delay(waitTime);
    }

    return {
      chosenMove,
      telemetry: {
        nodesEvaluated: minimaxResult.nodesEvaluated,
        maxDepth: minimaxResult.maxDepth,
        executionTimeMs: minimaxResult.executionTimeMs,
        bestMove: minimaxResult.bestMove,
        candidateMoves: minimaxResult.candidateMoves
      }
    };
  },

  /**
   * Identifica jogadas táticas imediatas:
   * 1. Ganhar o jogo se houver 2 em linha
   * 2. Bloquear o oponente se ele estiver prestes a ganhar
   */
  getTacticalMove(board, aiSymbol, humanSymbol, availableMoves) {
    // 1. Tenta vencer imediatamente
    for (const move of availableMoves) {
      board[move] = aiSymbol;
      const win = checkWinner(board);
      board[move] = null;
      if (win && win.winner === aiSymbol) {
        return move;
      }
    }

    // 2. Tenta bloquear a vitória imediata do humano
    for (const move of availableMoves) {
      board[move] = humanSymbol;
      const win = checkWinner(board);
      board[move] = null;
      if (win && win.winner === humanSymbol) {
        return move;
      }
    }

    return null;
  }
};
