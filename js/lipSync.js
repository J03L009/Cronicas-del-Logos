/**
 * Crónicas del Logos — Controlador de Presencia Viva y Lip-Sync Ligero
 * Coordina:
 *  - Animación natural de boca (closed | half | open | wide) sincronizada con:
 *    (a) la máquina de escribir (vocales, consonantes y pausas reales en puntuación), y
 *    (b) el estado activo de la voz (Web Speech API), deteniéndose de inmediato en pausas,
 *        al terminar la línea o cuando habla el Narrador / {nombre}.
 *  - Parpadeo irregular natural (con ocasional doble parpadeo orgánico, nunca robótico).
 *  - Dinámica de turno conversacional: speaking (enfoque + boca + énfasis),
 *    listening (boca cerrada + postura atenta + atenuación sutil) y reacción física.
 */

const OPEN_STRONG_VOWELS = /[aáAÁoóOÓ]/;
const MID_STRONG_VOWELS = /[eéEÉ]/;
const CLOSED_VOWELS = /[iíuúüIÍUÚÜ]/;
const BILABIAL_CONSONANTS = /[mbpMBP]/;
const SOFT_CONSONANTS = /[sznlrfvcjdyhSZNLRFVCJDYH]/;
const LONG_PAUSE_PUNCT = /[.!?…—]/;
const SHORT_PAUSE_PUNCT = /[,;:()«»"']/;
const WORD_CHAR = /[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ0-9]/;

export class CharacterPresenceController {
  constructor() {
    this.containerEl = null;
    this.activeTurn = 'listening'; // 'speaking' | 'listening'
    this.mouthState = 'closed';

    this.typewriterActive = false;
    this.voiceActive = false;
    this.lastMouthChangeAt = 0;
    this.pauseUntil = 0;
    this.syllableFlip = false;

    this.mouthCloseTimer = null;
    this.voiceLoopTimer = null;
    this.blinkTimer = null;
    this.blinkEndTimer = null;
    this.reactTimer = null;
    this.destroyed = false;
  }

  attach(containerEl) {
    this.stopAllSpeech();
    this.containerEl = containerEl;
    this.destroyed = false;
    this._scheduleNextBlink();
    this._applyDomState();
  }

  _getCard() {
    if (!this.containerEl) return null;
    return this.containerEl.querySelector('.portrait-stage-card');
  }

  _applyDomState() {
    const card = this._getCard();
    if (!card) return;
    card.setAttribute('data-turn', this.activeTurn);
    card.setAttribute('data-mouth', this.mouthState);
    const svg = card.querySelector('svg[data-character]');
    if (svg) {
      svg.setAttribute('data-turn', this.activeTurn);
      svg.setAttribute('data-mouth', this.mouthState);
    }
  }

  _setMouth(nextState) {
    const allowed = this.activeTurn === 'speaking' ? nextState : 'closed';
    if (this.mouthState === allowed) return;
    this.mouthState = allowed;
    this.lastMouthChangeAt = performance.now();
    this._applyDomState();
  }

  setTurn(turn = 'listening') {
    const normalized = turn === 'speaking' ? 'speaking' : 'listening';
    this.activeTurn = normalized;

    if (normalized === 'listening') {
      this.typewriterActive = false;
      this.voiceActive = false;
      this._stopVoiceLoop();
      this._clearMouthCloseTimer();
      this.mouthState = 'closed';
    }
    this._applyDomState();
  }

  beginTypewriterSpeech() {
    if (this.activeTurn !== 'speaking') return;
    this.typewriterActive = true;
    this.pauseUntil = 0;
    this._clearMouthCloseTimer();
  }

  onTypedChar(ch) {
    if (this.activeTurn !== 'speaking' || !this.typewriterActive || !ch) return;

    const now = performance.now();

    if (LONG_PAUSE_PUNCT.test(ch)) {
      this.pauseUntil = now + 310;
      this._setMouth('closed');
      return;
    }

    if (SHORT_PAUSE_PUNCT.test(ch)) {
      this.pauseUntil = now + 185;
      this._setMouth('closed');
      return;
    }

    if (ch === ' ') {
      // Cierre breve natural entre palabras
      if (now - this.lastMouthChangeAt >= 55) {
        this._setMouth('closed');
      }
      return;
    }

    if (now < this.pauseUntil) return;
    if (now - this.lastMouthChangeAt < 68) return;

    if (OPEN_STRONG_VOWELS.test(ch)) {
      this.syllableFlip = !this.syllableFlip;
      this._setMouth(this.syllableFlip ? 'wide' : 'open');
    } else if (MID_STRONG_VOWELS.test(ch)) {
      this.syllableFlip = !this.syllableFlip;
      this._setMouth(this.syllableFlip ? 'open' : 'half');
    } else if (CLOSED_VOWELS.test(ch)) {
      this._setMouth('half');
    } else if (BILABIAL_CONSONANTS.test(ch)) {
      // Contacto labial breve en m / b / p
      this._setMouth('closed');
    } else if (SOFT_CONSONANTS.test(ch)) {
      this._setMouth(this.mouthState === 'closed' ? 'half' : 'open');
    } else if (WORD_CHAR.test(ch)) {
      this._setMouth(this.mouthState === 'closed' ? 'half' : 'closed');
    }

    this._scheduleMouthRest(165);
  }

  endTypewriterSpeech() {
    this.typewriterActive = false;
    if (this.voiceActive && this.activeTurn === 'speaking') {
      this._startVoiceLoop();
    } else {
      this._clearMouthCloseTimer();
      this._setMouth('closed');
    }
  }

  setVoiceSpeaking(isSpeaking) {
    const next = Boolean(isSpeaking) && this.activeTurn === 'speaking';
    this.voiceActive = next;

    if (next) {
      if (!this.typewriterActive) {
        this._startVoiceLoop();
      }
    } else {
      this._stopVoiceLoop();
      if (!this.typewriterActive) {
        this._clearMouthCloseTimer();
        this._setMouth('closed');
      }
    }
  }

  _startVoiceLoop() {
    if (this.voiceLoopTimer || this.activeTurn !== 'speaking') return;

    // Cadencia orgánica en grupos silábicos con micropausas respiratorias (nunca metrónomo)
    const phrases = [
      ['half', 'open', 'wide', 'half', 'closed'],
      ['half', 'open', 'half', 'open', 'closed', 'closed'],
      ['open', 'wide', 'half', 'closed'],
      ['half', 'wide', 'open', 'half', 'open', 'closed']
    ];
    let phraseIdx = Math.floor(Math.random() * phrases.length);
    let stepIdx = 0;

    const tick = () => {
      if (this.destroyed || this.activeTurn !== 'speaking' || !this.voiceActive || this.typewriterActive) {
        this._stopVoiceLoop();
        if (!this.typewriterActive) this._setMouth('closed');
        return;
      }
      const seq = phrases[phraseIdx];
      const nextShape = seq[stepIdx];
      stepIdx += 1;
      if (stepIdx >= seq.length) {
        stepIdx = 0;
        phraseIdx = (phraseIdx + 1 + Math.floor(Math.random() * 2)) % phrases.length;
      }
      this._setMouth(nextShape);

      let delayMs = 92 + Math.random() * 58;
      if (nextShape === 'closed') {
        delayMs = stepIdx === 0 ? 185 + Math.random() * 135 : 105 + Math.random() * 70;
      } else if (nextShape === 'wide') {
        delayMs = 110 + Math.random() * 55;
      }
      this.voiceLoopTimer = window.setTimeout(tick, Math.round(delayMs));
    };

    tick();
  }

  _stopVoiceLoop() {
    if (this.voiceLoopTimer) {
      window.clearTimeout(this.voiceLoopTimer);
      this.voiceLoopTimer = null;
    }
  }

  _clearMouthCloseTimer() {
    if (this.mouthCloseTimer) {
      window.clearTimeout(this.mouthCloseTimer);
      this.mouthCloseTimer = null;
    }
  }

  _scheduleMouthRest(ms = 175) {
    this._clearMouthCloseTimer();
    this.mouthCloseTimer = window.setTimeout(() => {
      if (!this.voiceActive) {
        this._setMouth('closed');
      }
    }, ms);
  }

  triggerReaction(kind = 'neutral') {
    const card = this._getCard();
    if (!card) return;
    if (this.reactTimer) window.clearTimeout(this.reactTimer);

    const reactTone = (kind === 'precisa' || kind === 'parcial' || kind === 'positive')
      ? 'positive'
      : (kind === 'imprecisa' || kind === 'desviada' || kind === 'negative')
        ? 'negative'
        : 'neutral';

    card.removeAttribute('data-react');
    card.classList.remove('is-reacting');
    void card.offsetWidth;
    card.setAttribute('data-react', reactTone);
    card.classList.add('is-reacting');

    this.reactTimer = window.setTimeout(() => {
      const c = this._getCard();
      if (c) {
        c.classList.remove('is-reacting');
        c.removeAttribute('data-react');
      }
      this.reactTimer = null;
    }, 560);
  }

  _scheduleNextBlink() {
    if (this.blinkTimer) window.clearTimeout(this.blinkTimer);
    if (this.destroyed) return;

    const delay = 2300 + Math.round(Math.random() * 3400);
    this.blinkTimer = window.setTimeout(() => {
      this._doBlink(Math.random() < 0.17);
    }, delay);
  }

  _doBlink(doubleBlink = false) {
    if (this.destroyed) return;
    const card = this._getCard();
    if (card) {
      card.classList.add('is-blinking');
    }
    if (this.blinkEndTimer) window.clearTimeout(this.blinkEndTimer);
    this.blinkEndTimer = window.setTimeout(() => {
      const c = this._getCard();
      if (c) c.classList.remove('is-blinking');

      if (doubleBlink && !this.destroyed) {
        this.blinkTimer = window.setTimeout(() => this._doBlink(false), 150);
      } else {
        this._scheduleNextBlink();
      }
    }, 135);
  }

  stopAllSpeech() {
    this.typewriterActive = false;
    this.voiceActive = false;
    this._stopVoiceLoop();
    this._clearMouthCloseTimer();
    this._setMouth('closed');
  }

  destroy() {
    this.destroyed = true;
    this.stopAllSpeech();
    if (this.blinkTimer) window.clearTimeout(this.blinkTimer);
    if (this.blinkEndTimer) window.clearTimeout(this.blinkEndTimer);
    if (this.reactTimer) window.clearTimeout(this.reactTimer);
    this.blinkTimer = null;
    this.blinkEndTimer = null;
    this.reactTimer = null;
  }
}
