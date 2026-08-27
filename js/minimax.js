/**
 * ============================================================================
 * MINIMAX.JS — Algoritmo Minimax com Avaliação por Profundidade e Telemetria
 * ============================================================================
 * 
 * Regras Matemáticas da IA Simbólica:
 * - Vitória da IA:       +(10 - depth)  -> Premia vitórias mais rápidas
 * - Vitória do Jogador:  -(10 - depth) = depth - 10 -> Adia derrotas
 * - Empate:              0
 * 
 * Árvore de Decisão:
 * - MAX (Turno da IA):    Busca o MAIOR score possível
 * - MIN (Turno Humano):   Busca o MENOR score possível (adversário ótimo)
 */

import { checkWinner, getAvailableMoves, isBoardFull } from './game.js';

// Cache para Memoization (opcional e didático)
const memoCache = new Map();

/**
 * Gera uma chave única baseada na representação do tabuleiro e jogador atual
 * @param {Array<string|null>} board 
 * @param {string} currentTurn 
 * @returns {string}
 */
function getBoardKey(board, currentTurn) {
  return board.map(cell => cell || '.').join('') + '_' + currentTurn;
}

/**
 * Função recursiva central do Minimax.
 * 
 * @param {Array<string|null>} board Tabuleiro atual simulado
 * @param {number} depth Profundidade atual na árvore de busca recursiva
 * @param {boolean} isMaximizing True se for a vez da IA (MAX), False se for humano (MIN)
 * @param {string} aiSymbol Símbolo que a IA está utilizando ('X' ou 'O')
 * @param {string} humanSymbol Símbolo do jogador humano ('X' ou 'O')
 * @param {Object} telemetry Objeto para contagem de nós e profundidade máxima
 * @param {boolean} useMemoization Habilita/desabilita cache de transposição
 * @returns {number} Melhor pontuação da subárvore
 */
export function minimax(
  board,
  depth,
  isMaximizing,
  aiSymbol,
  humanSymbol,
  telemetry = { nodesEvaluated: 0, maxDepth: 0 },
  useMemoization = true
) {
  telemetry.nodesEvaluated++;
  if (depth > telemetry.maxDepth) {
    telemetry.maxDepth = depth;
  }

  // 1. Verificação de estados terminais
  const winCheck = checkWinner(board);
  if (winCheck) {
    if (winCheck.winner === aiSymbol) {
      return 10 - depth; // Vitória da IA
    } else if (winCheck.winner === humanSymbol) {
      return depth - 10; // Vitória do Humano
    }
  }

  if (isBoardFull(board)) {
    return 0; // Empate
  }

  // 2. Consulta ao Cache (Memoization)
  const currentSymbol = isMaximizing ? aiSymbol : humanSymbol;
  const boardKey = getBoardKey(board, currentSymbol);

  if (useMemoization && memoCache.has(boardKey)) {
    return memoCache.get(boardKey);
  }

  const availableMoves = getAvailableMoves(board);

  // 3. Ramificação e Avaliação Recursiva
  if (isMaximizing) {
    // MAX: IA busca maximizar sua pontuação
    let maxEval = -Infinity;

    for (let i = 0; i < availableMoves.length; i++) {
      const move = availableMoves[i];
      board[move] = aiSymbol; // Aplica movimento simulado

      const score = minimax(
        board,
        depth + 1,
        false,
        aiSymbol,
        humanSymbol,
        telemetry,
        useMemoization
      );

      board[move] = null; // Backtracking: restaura o estado anterior

      maxEval = Math.max(maxEval, score);
    }

    if (useMemoization) {
      memoCache.set(boardKey, maxEval);
    }
    return maxEval;
  } else {
    // MIN: IA assume que o jogador humano jogará de forma ótima para minimizar a pontuação da IA
    let minEval = Infinity;

    for (let i = 0; i < availableMoves.length; i++) {
      const move = availableMoves[i];
      board[move] = humanSymbol; // Aplica movimento simulado do oponente

      const score = minimax(
        board,
        depth + 1,
        true,
        aiSymbol,
        humanSymbol,
        telemetry,
        useMemoization
      );

      board[move] = null; // Backtracking: restaura o estado anterior

      minEval = Math.min(minEval, score);
    }

    if (useMemoization) {
      memoCache.set(boardKey, minEval);
    }
    return minEval;
  }
}

/**
 * Analisa todos os movimentos disponíveis no tabuleiro e retorna a melhor jogada,
 * juntamente com a telemetria detalhada de cada casa candidata para uso educacional.
 * 
 * @param {Array<string|null>} board Tabuleiro real
 * @param {string} aiSymbol Símbolo da IA ('X' ou 'O')
 * @param {string} humanSymbol Símbolo do Humano ('X' ou 'O')
 * @param {boolean} useMemoization Se deve utilizar memoization
 * @returns {{
 *   bestMove: number,
 *   bestScore: number,
 *   candidateMoves: Array<{ position: number, score: number }>,
 *   nodesEvaluated: number,
 *   maxDepth: number,
 *   executionTimeMs: number
 * }}
 */
export function findBestMove(board, aiSymbol, humanSymbol, useMemoization = false) {
  const startTime = performance.now();
  const availableMoves = getAvailableMoves(board);

  // Se não houver movimentos possíveis
  if (availableMoves.length === 0) {
    return {
      bestMove: -1,
      bestScore: 0,
      candidateMoves: [],
      nodesEvaluated: 0,
      maxDepth: 0,
      executionTimeMs: 0
    };
  }

  // Otimização de primeira jogada (caso tabuleiro esteja totalmente vazio)
  // Para evitar cálculo inicial desnecessário mantendo imparcialidade matemática,
  // ou explorar completamente sem cache para exibir métricas didáticas fiéis.
  const telemetry = {
    nodesEvaluated: 0,
    maxDepth: 0
  };

  let bestScore = -Infinity;
  let bestMove = availableMoves[0];
  const candidateMoves = [];

  // Avalia cada ramificação principal (nível 0 de decisão)
  for (let i = 0; i < availableMoves.length; i++) {
    const move = availableMoves[i];
    
    // Simula a jogada da IA
    board[move] = aiSymbol;

    // Avalia o resultado a partir da resposta do jogador (MIN)
    const moveScore = minimax(
      board,
      0,
      false, // Próximo turno é do oponente humano (minimizar)
      aiSymbol,
      humanSymbol,
      telemetry,
      useMemoization
    );

    // Restaura o tabuleiro
    board[move] = null;

    candidateMoves.push({
      position: move,
      score: moveScore
    });

    if (moveScore > bestScore) {
      bestScore = moveScore;
      bestMove = move;
    }
  }

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;

  return {
    bestMove,
    bestScore,
    candidateMoves,
    nodesEvaluated: telemetry.nodesEvaluated,
    maxDepth: telemetry.maxDepth,
    executionTimeMs
  };
}

/**
 * Limpa o cache de memoization
 */
export function clearMemoCache() {
  memoCache.clear();
}
