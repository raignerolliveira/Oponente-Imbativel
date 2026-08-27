/**
 * ============================================================================
 * TEST-INVINCIBILITY.JS — Prova Computacional Exaustiva de Invencibilidade
 * ============================================================================
 * Explora exaustivamente TODOS os caminhos possíveis que o jogador humano
 * pode escolher contra o Minimax no modo Imbatível, comprovando que a IA
 * NUNCA perde sob nenhuma combinação de jogadas válidas.
 */

import { evaluateGameState, getAvailableMoves } from '../js/game.js';
import { findBestMove } from '../js/minimax.js';

let totalGamesExplored = 0;
let aiWins = 0;
let draws = 0;
let humanWins = 0;

/**
 * Simulação recursiva em árvore de todas as respostas do jogador humano
 * contra a tomada de decisão da IA Minimax.
 * 
 * @param {Array<string|null>} board Estado do tabuleiro
 * @param {boolean} isHumanTurn True se for a vez do humano, False se for IA
 * @param {string} humanSymbol 'X' ou 'O'
 * @param {string} aiSymbol 'O' ou 'X'
 */
function exploreGameTree(board, isHumanTurn, humanSymbol, aiSymbol) {
  const evalState = evaluateGameState(board);

  // Se o jogo chegou a um estado terminal (vitória ou empate)
  if (evalState.isTerminal) {
    totalGamesExplored++;
    if (evalState.winner === aiSymbol) {
      aiWins++;
    } else if (evalState.winner === humanSymbol) {
      humanWins++;
      console.error('\x1b[31m[FALHA GRAVE] Humano venceu na sequência:\x1b[0m', board);
    } else {
      draws++;
    }
    return;
  }

  const availableMoves = getAvailableMoves(board);

  if (isHumanTurn) {
    // O humano pode tentar QUALQUER uma das casas disponíveis
    for (let i = 0; i < availableMoves.length; i++) {
      const move = availableMoves[i];
      board[move] = humanSymbol;
      exploreGameTree(board, false, humanSymbol, aiSymbol);
      board[move] = null; // Backtrack
    }
  } else {
    // A IA executa sua melhor jogada calculada pelo Minimax
    const decision = findBestMove(board, aiSymbol, humanSymbol);
    const chosenMove = decision.bestMove;

    board[chosenMove] = aiSymbol;
    exploreGameTree(board, true, humanSymbol, aiSymbol);
    board[chosenMove] = null; // Backtrack
  }
}

console.log('\n================================================================');
console.log('🛡️  PROVA EXAUSTIVA DE INVENCIBILIDADE DA IA SIMBÓLICA MINIMAX');
console.log('================================================================\n');

// --------------------------------------------------------------------------
// Cenário 1: Humano começa jogando como 'X', IA responde como 'O'
// --------------------------------------------------------------------------
console.log('⏳ 1. Simulando todos os caminhos com o Humano começando (Humano: X, IA: O)...');
const startBoard1 = Array(9).fill(null);
const t0 = performance.now();
exploreGameTree(startBoard1, true, 'X', 'O');
const t1 = performance.now();

console.log(`   ⏱️  Tempo de exploração: ${Math.round(t1 - t0)}ms`);
console.log(`   📊 Partidas completas exploradas: ${totalGamesExplored.toLocaleString('pt-BR')}`);
console.log(`   🤖 Vitórias da IA: ${aiWins.toLocaleString('pt-BR')}`);
console.log(`   🤝 Empates: ${draws.toLocaleString('pt-BR')}`);
console.log(`   👤 Vitórias do Humano: ${humanWins}`);

if (humanWins > 0) {
  console.error('\n❌ ERRO: A IA foi derrotada em pelo menos um caminho de jogo!');
  process.exit(1);
} else {
  console.log('   \x1b[32m✔ SUCESSO: A IA não pode ser derrotada quando o humano inicia!\x1b[0m\n');
}

// --------------------------------------------------------------------------
// Cenário 2: IA começa jogando como 'X', Humano responde como 'O'
// --------------------------------------------------------------------------
console.log('⏳ 2. Simulando todos os caminhos com a IA começando (IA: X, Humano: O)...');
const previousGames = totalGamesExplored;
const previousAiWins = aiWins;
const previousDraws = draws;
const previousHumanWins = humanWins;

const startBoard2 = Array(9).fill(null);
const t2 = performance.now();
exploreGameTree(startBoard2, false, 'O', 'X');
const t3 = performance.now();

const scenario2Games = totalGamesExplored - previousGames;
const scenario2AiWins = aiWins - previousAiWins;
const scenario2Draws = draws - previousDraws;
const scenario2HumanWins = humanWins - previousHumanWins;

console.log(`   ⏱️  Tempo de exploração: ${Math.round(t3 - t2)}ms`);
console.log(`   📊 Partidas completas exploradas: ${scenario2Games.toLocaleString('pt-BR')}`);
console.log(`   🤖 Vitórias da IA: ${scenario2AiWins.toLocaleString('pt-BR')}`);
console.log(`   🤝 Empates: ${scenario2Draws.toLocaleString('pt-BR')}`);
console.log(`   👤 Vitórias do Humano: ${scenario2HumanWins}`);

if (scenario2HumanWins > 0) {
  console.error('\n❌ ERRO: A IA foi derrotada quando começou jogando!');
  process.exit(1);
} else {
  console.log('   \x1b[32m✔ SUCESSO: A IA não pode ser derrotada quando ela inicia!\x1b[0m\n');
}

console.log('================================================================');
console.log(`🏆 PROVA CONCLUÍDA COM 100% DE SUCESSO!`);
console.log(`   Total Geral de Partidas Testadas: ${totalGamesExplored.toLocaleString('pt-BR')}`);
console.log(`   Vitórias do Humano: 0 (ZERO)`);
console.log('================================================================\n');
