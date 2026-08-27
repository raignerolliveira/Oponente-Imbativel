/**
 * ============================================================================
 * UTILS.JS — Utilitários, Sintetizador de Áudio e Helpers
 * ============================================================================
 */

export const SoundSystem = (() => {
  let audioCtx = null;
  let isEnabled = true;

  const initAudio = () => {
    if (!audioCtx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  };

  const playTone = (frequency, type = 'sine', duration = 0.1, gainValue = 0.08) => {
    if (!isEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

      gainNode.gain.setValueAtTime(gainValue, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Audio context might be restricted before user gesture
    }
  };

  return {
    setEnabled(val) {
      isEnabled = Boolean(val);
    },
    getEnabled() {
      return isEnabled;
    },
    playPlayerMove() {
      playTone(520, 'sine', 0.12, 0.07);
    },
    playAiMove() {
      playTone(380, 'triangle', 0.15, 0.08);
    },
    playVictory() {
      if (!isEnabled) return;
      setTimeout(() => playTone(440, 'sine', 0.15, 0.08), 0);
      setTimeout(() => playTone(554.37, 'sine', 0.15, 0.08), 120);
      setTimeout(() => playTone(659.25, 'sine', 0.3, 0.09), 240);
    },
    playDraw() {
      if (!isEnabled) return;
      setTimeout(() => playTone(350, 'sawtooth', 0.15, 0.04), 0);
      setTimeout(() => playTone(300, 'sawtooth', 0.25, 0.04), 150);
    },
    playClick() {
      playTone(800, 'sine', 0.05, 0.03);
    }
  };
})();

/**
 * Utilitário de delay assíncrono para simular tempo de resposta natural da IA
 * @param {number} ms 
 * @returns {Promise<void>}
 */
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Sanitização simples de strings para evitar injeção em renderização
 * @param {string} str 
 * @returns {string}
 */
export const escapeHtml = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

/**
 * Formata números com separador de milhar
 * @param {number} num 
 * @returns {string}
 */
export const formatNumber = (num) => {
  return new Intl.NumberFormat('pt-BR').format(num);
};
