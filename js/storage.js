/**
 * ============================================================================
 * STORAGE.JS — Persistência Segura com Schema Versioning
 * ============================================================================
 */

const STORAGE_KEY = 'oponente_imbativel_data_v1';

const DEFAULT_STORAGE = {
  version: 1,
  stats: {
    playerWins: 0,
    aiWins: 0,
    draws: 0,
    games: 0
  },
  settings: {
    difficulty: 'unbeatable', // 'easy' | 'medium' | 'unbeatable'
    humanSymbol: 'X',         // 'X' | 'O'
    firstPlayer: 'human',     // 'human' | 'ai' | 'random'
    isSoundEnabled: true,
    isReasoningVisible: true
  },
  history: [] // Array das últimas partidas [{ id, outcome, movesCount, timestamp }]
};

export const StorageManager = {
  /**
   * Carrega os dados salvos ou restaura os padrões se não existirem ou estiverem corrompidos
   */
  load() {
    try {
      const serialized = localStorage.getItem(STORAGE_KEY);
      if (!serialized) {
        return this.saveDefault();
      }

      const parsed = JSON.parse(serialized);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
        console.warn('[StorageManager] Dados antigos ou inválidos detectados. Restaurando padrões.');
        return this.saveDefault();
      }

      // Validação defensiva de propriedades
      return {
        version: 1,
        stats: {
          playerWins: Number(parsed.stats?.playerWins) || 0,
          aiWins: Number(parsed.stats?.aiWins) || 0,
          draws: Number(parsed.stats?.draws) || 0,
          games: Number(parsed.stats?.games) || 0
        },
        settings: {
          difficulty: ['easy', 'medium', 'unbeatable'].includes(parsed.settings?.difficulty)
            ? parsed.settings.difficulty
            : 'unbeatable',
          humanSymbol: ['X', 'O'].includes(parsed.settings?.humanSymbol)
            ? parsed.settings.humanSymbol
            : 'X',
          firstPlayer: ['human', 'ai', 'random'].includes(parsed.settings?.firstPlayer)
            ? parsed.settings.firstPlayer
            : 'human',
          isSoundEnabled: typeof parsed.settings?.isSoundEnabled === 'boolean'
            ? parsed.settings.isSoundEnabled
            : true,
          isReasoningVisible: typeof parsed.settings?.isReasoningVisible === 'boolean'
            ? parsed.settings.isReasoningVisible
            : true
        },
        history: Array.isArray(parsed.history) ? parsed.history.slice(0, 10) : []
      };
    } catch (err) {
      console.error('[StorageManager] Falha ao ler localStorage. Restaurando padrões.', err);
      return this.saveDefault();
    }
  },

  /**
   * Salva o estado completo no localStorage de forma segura
   */
  save(data) {
    try {
      const payload = {
        version: 1,
        stats: data.stats || DEFAULT_STORAGE.stats,
        settings: data.settings || DEFAULT_STORAGE.settings,
        history: Array.isArray(data.history) ? data.history.slice(0, 10) : []
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.error('[StorageManager] Erro ao salvar dados no localStorage:', err);
    }
  },

  /**
   * Restaura e persiste os valores padrão
   */
  saveDefault() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STORAGE));
    } catch (e) {
      // Ignora restrições do storage
    }
    return JSON.parse(JSON.stringify(DEFAULT_STORAGE));
  },

  /**
   * Limpa o placar e histórico mantendo as configurações de preferência
   */
  resetScoreAndHistory() {
    const current = this.load();
    current.stats = { playerWins: 0, aiWins: 0, draws: 0, games: 0 };
    current.history = [];
    this.save(current);
    return current;
  }
};
