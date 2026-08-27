/**
 * ============================================================================
 * GAME.JS — Engine de Regras do Jogo da Velha
 * ============================================================================
 */

export const WINNING_COMBINATIONS = [
  [0, 1, 2], // Linha superior
  [3, 4, 5], // Linha central
  [6, 7, 8], // Linha inferior
  [0, 3, 6], // Coluna esquerda
  [1, 4, 7], // Coluna central
  [2, 5, 8], // Coluna direita
  [0, 4, 8], // Diagonal principal
  [2, 4, 6]  // Diagonal secundária
];

/**
 * Verifica se há um vencedor no tabuleiro fornecido.
 * @param {Array<string|null>} board 
 * @returns {{ winner: 'X'|'O', line: number[] } | null}
 */
export function checkWinner(board) {
  for (let i = 0; i < WINNING_COMBINATIONS.length; i++) {
    const [a, b, c] = WINNING_COMBINATIONS[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  return null;
}

/**
 * Retorna os índices das casas vazias disponíveis no tabuleiro.
 * @param {Array<string|null>} board 
 * @returns {number[]}
 */
export function getAvailableMoves(board) {
  const moves = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      moves.push(i);
    }
  }
  return moves;
}

/**
 * Verifica se o tabuleiro está completamente preenchido.
 * @param {Array<string|null>} board 
 * @returns {boolean}
 */
export function isBoardFull(board) {
  return board.every(cell => cell !== null);
}

/**
 * Avalia se o estado atual do jogo é terminal (vitória ou empate).
 * @param {Array<string|null>} board 
 * @returns {{ isTerminal: boolean, winner: string|null, isDraw: boolean, line: number[]|null }}
 */
export function evaluateGameState(board) {
  const winData = checkWinner(board);
  if (winData) {
    return {
      isTerminal: true,
      winner: winData.winner,
      isDraw: false,
      line: winData.line
    };
  }

  if (isBoardFull(board)) {
    return {
      isTerminal: true,
      winner: null,
      isDraw: true,
      line: null
    };
  }

  return {
    isTerminal: false,
    winner: null,
    isDraw: false,
    line: null
  };
}

/**
 * Valida se um movimento pode ser realizado em um índice específico.
 * @param {Array<string|null>} board 
 * @param {number} index 
 * @returns {boolean}
 */
export function isValidMove(board, index) {
  return typeof index === 'number' && index >= 0 && index < 9 && board[index] === null;
}
