/**
 * ============================================================================
 * TEST-RUNNER.JS — Suíte de Testes Automatizados da Engine e Minimax
 * ============================================================================
 * Executa testes de regras fundamentais e cenários táticos determinísticos.
 */

import { checkWinner, getAvailableMoves, isBoardFull, evaluateGameState } from '../js/game.js';
import { findBestMove } from '../js/minimax.js';

let passedCount = 0;
let failedCount = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  \x1b[32m✔ PASS:\x1b[0m ${message}`);
    passedCount++;
  } else {
    console.error(`  \x1b[31m✖ FAIL:\x1b[0m ${message}`);
    failedCount++;
  }
}

console.log('\n======================================================');
console.log('🧪 INICIANDO TESTES AUTOMATIZADOS DA ENGINE E MINIMAX');
console.log('======================================================\n');

// --------------------------------------------------------------------------
// 1. Testes de Detecção de Vencedor
// --------------------------------------------------------------------------
console.log('📦 1. Testes da Engine de Regras:');

const boardWinRow = ['X', 'X', 'X', 'O', null, 'O', null, null, null];
const winRowResult = checkWinner(boardWinRow);
assert(winRowResult !== null && winRowResult.winner === 'X', 'Detecta vitória horizontal');

const boardWinCol = ['O', 'X', null, 'O', 'X', null, 'O', null, 'X'];
const winColResult = checkWinner(boardWinCol);
assert(winColResult !== null && winColResult.winner === 'O', 'Detecta vitória vertical');

const boardWinDiag = ['X', 'O', null, null, 'X', 'O', null, null, 'X'];
const winDiagResult = checkWinner(boardWinDiag);
assert(winDiagResult !== null && winDiagResult.winner === 'X', 'Detecta vitória diagonal principal');

const boardNoWin = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', null];
assert(checkWinner(boardNoWin) === null, 'Retorna null quando não há vencedor');

// --------------------------------------------------------------------------
// 2. Testes de Movimentos Disponíveis e Tabuleiro Cheio
// --------------------------------------------------------------------------
console.log('\n📦 2. Testes de Movimentos e Empate:');

const boardPartial = ['X', null, 'O', null, 'X', null, null, null, 'O'];
const available = getAvailableMoves(boardPartial);
assert(available.length === 5 && available.includes(1) && available.includes(3), 'Calcula movimentos disponíveis corretamente');

const boardFullDraw = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'];
assert(isBoardFull(boardFullDraw) === true, 'Detecta tabuleiro cheio');
const drawEval = evaluateGameState(boardFullDraw);
assert(drawEval.isTerminal && drawEval.isDraw, 'Detecta estado terminal de empate');

// --------------------------------------------------------------------------
// 3. Testes Táticos do Minimax
// --------------------------------------------------------------------------
console.log('\n🧠 3. Testes Táticos da IA Simbólica Minimax:');

// Cenário A: IA deve priorizar vitória imediata
// [ 'O', 'O', null,
//   'X', 'X', null,
//   null, null, null ]
// IA ('O') deve escolher posição 2 para ganhar o jogo
const boardAiWin = ['O', 'O', null, 'X', 'X', null, null, null, null];
const aiWinDecision = findBestMove(boardAiWin, 'O', 'X');
assert(aiWinDecision.bestMove === 2, `IA escolhe vitória imediata na posição 2 (Escolheu: ${aiWinDecision.bestMove})`);

// Cenário B: IA deve bloquear vitória iminente do jogador humano
// [ 'X', 'X', null,
//   'O', null, null,
//   null, null, null ]
// IA ('O') deve escolher posição 2 para bloquear 'X'
const boardBlock = ['X', 'X', null, 'O', null, null, null, null, null];
const blockDecision = findBestMove(boardBlock, 'O', 'X');
assert(blockDecision.bestMove === 2, `IA bloqueia vitória iminente do adversário na posição 2 (Escolheu: ${blockDecision.bestMove})`);

// Cenário C: IA previne fork na diagonal
// [ 'X', null, null,
//   null, 'O', null,
//   null, null, 'X' ]
// IA deve jogar em uma das laterais (1, 3, 5, 7) para forçar o humano a defender
const boardDiagFork = ['X', null, null, null, 'O', null, null, null, 'X'];
const forkDecision = findBestMove(boardDiagFork, 'O', 'X');
assert([1, 3, 5, 7].includes(forkDecision.bestMove), `IA responde estrategicamente contra ameaça de fork diagonal (Escolheu: ${forkDecision.bestMove})`);

// --------------------------------------------------------------------------
// Resumo dos Testes
// --------------------------------------------------------------------------
console.log('\n======================================================');
console.log(`📊 RESULTADOS: ${passedCount} Passaram | ${failedCount} Falharam`);
console.log('======================================================\n');

if (failedCount > 0) {
  process.exit(1);
}
