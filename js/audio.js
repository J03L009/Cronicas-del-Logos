/**
 * Crónicas del Logos — Motor de Audio DSP de Producción y Sistema de Voces Dual
 *
 * Cadena DSP Masterizada (Web Audio API):
 *   [musicBus | ambienceBus | sfxBus | voiceIndieBus]
 *     -> Master Warm Filter (11.5 kHz)
 *     -> DynamicsCompressorNode (limitador suave anti-saturación)
 *     -> Master Gain (respetando silencio rápido global)
 *     -> AudioDestination
 *
 * Espacio Acústico Estéreo:
 *   Delay estéreo cruzado (185ms / 270ms) filtrado a 1.8 kHz para calidez orgánica en audífonos.
 *
 * Regla Inquebrantable:
 *   Protagonista estrictamente silencioso: rol === 'jugador' ({nombre}) NUNCA reproduce
 *   Web Speech API ni blips vocales indie.
 */

const AMBIENT_PROFILES = {
  menu: {
    volume: 0.22,
    cutoff: 720,
    drone: [130.81, 196.0, 293.66, 329.63],
    motif: [392.0, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0],
    intervalMs: 2450,
    pluckGain: 0.088,
    pluckDecay: 2.8,
    pluckWave: 'sine',
    reverbSend: 0.42,
    pulseBass: false,
    ambienceType: 'breeze'
  },
  calma: {
    volume: 0.2,
    cutoff: 580,
    drone: [73.42, 110.0, 174.61],
    motif: [293.66, 349.23, 440.0, 329.63, 392.0, 440.0, 523.25, 440.0],
    intervalMs: 2800,
    pluckGain: 0.085,
    pluckDecay: 2.5,
    pluckWave: 'triangle',
    reverbSend: 0.38,
    pulseBass: false,
    ambienceType: 'chapter'
  },
  debate: {
    volume: 0.19,
    cutoff: 440,
    drone: [65.41, 98.0, 138.59],
    motif: [261.63, 277.18, 246.94, 220.0, 277.18, 261.63, 196.0, 246.94],
    intervalMs: 1480,
    pluckGain: 0.07,
    pluckDecay: 1.5,
    pluckWave: 'triangle',
    reverbSend: 0.28,
    pulseBass: true,
    pulseFreq: 65.41,
    ambienceType: 'chapter'
  },
  tension: {
    volume: 0.19,
    cutoff: 400,
    drone: [65.41, 98.0, 138.59],
    motif: [261.63, 277.18, 246.94, 196.0, 277.18, 261.63],
    intervalMs: 1620,
    pluckGain: 0.072,
    pluckDecay: 1.55,
    pluckWave: 'triangle',
    reverbSend: 0.3,
    pulseBass: true,
    pulseFreq: 65.41,
    ambienceType: 'chapter'
  },
  solemne: {
    volume: 0.23,
    cutoff: 660,
    drone: [73.42, 110.0, 146.83, 220.0],
    motif: [293.66, 440.0, 587.33, 523.25, 440.0, 329.63],
    intervalMs: 3350,
    pluckGain: 0.095,
    pluckDecay: 3.4,
    pluckWave: 'sine',
    reverbSend: 0.5,
    harmonicBell: true,
    ambienceType: 'temple'
  },
  examen: {
    volume: 0.2,
    cutoff: 720,
    drone: [82.41, 123.47, 164.81],
    motif: [329.63, 392.0, 493.88, 392.0, 329.63, 440.0, 493.88, 369.99],
    intervalMs: 1150,
    pluckGain: 0.074,
    pluckDecay: 1.25,
    pluckWave: 'triangle',
    reverbSend: 0.26,
    pulseBass: true,
    pulseFreq: 82.41,
    ambienceType: 'temple'
  },
  final_malo: {
    volume: 0.18,
    cutoff: 350,
    drone: [55.0, 82.41, 130.81],
    motif: [329.63, 293.66, 261.63, 246.94, 220.0, 196.0],
    intervalMs: 3150,
    pluckGain: 0.072,
    pluckDecay: 3.0,
    pluckWave: 'sine',
    reverbSend: 0.45,
    pulseBass: false,
    ambienceType: 'breeze'
  },
  final_neutral: {
    volume: 0.2,
    cutoff: 560,
    drone: [98.0, 146.83, 220.0],
    motif: [392.0, 440.0, 493.88, 440.0, 392.0, 329.63],
    intervalMs: 2650,
    pluckGain: 0.082,
    pluckDecay: 2.6,
    pluckWave: 'triangle',
    reverbSend: 0.4,
    pulseBass: false,
    ambienceType: 'sea'
  },
  final_real: {
    volume: 0.24,
    cutoff: 820,
    drone: [73.42, 110.0, 185.0, 220.0],
    motif: [293.66, 369.99, 440.0, 587.33, 659.25, 587.33, 554.37, 440.0],
    intervalMs: 2050,
    pluckGain: 0.095,
    pluckDecay: 3.3,
    pluckWave: 'sine',
    reverbSend: 0.52,
    harmonicBell: true,
    ambienceType: 'sea'
  }
};

const CHAPTER_SOUND_TINTS = {
  filosofia_cap01_tales: { semitones: 0, cutoffMult: 1.0, waveOverride: 'sine', envBed: 'sea' },
  fil_02_heraclito: { semitones: 2, cutoffMult: 1.08, waveOverride: 'triangle', envBed: 'hearth' },
  fil_03_parmenides: { semitones: -2, cutoffMult: 0.96, waveOverride: 'sine', envBed: 'temple' },
  fil_04_anaximandro: { semitones: 3, cutoffMult: 1.04, waveOverride: 'sine', envBed: 'breeze' },
  fil_05_anaximenes: { semitones: 5, cutoffMult: 1.12, waveOverride: 'sine', envBed: 'breeze' },
  fil_06_pitagoras: { semitones: -3, cutoffMult: 1.06, waveOverride: 'triangle', envBed: 'sea' },
  fil_07_empedocles: { semitones: -4, cutoffMult: 1.02, waveOverride: 'triangle', envBed: 'hearth' },
  fil_08_anaxagoras: { semitones: -1, cutoffMult: 1.08, waveOverride: 'triangle', envBed: 'breeze' },
  fil_09_democrito: { semitones: 2, cutoffMult: 1.1, waveOverride: 'sine', envBed: 'sea' },
  fil_10_protagoras: { semitones: 0, cutoffMult: 1.05, waveOverride: 'triangle', envBed: 'breeze' },
  fil_11_socrates: { semitones: -2, cutoffMult: 1.04, waveOverride: 'triangle', envBed: 'breeze' },
  fil_12_platon: { semitones: -1, cutoffMult: 1.06, waveOverride: 'sine', envBed: 'temple' },
  fil_13_aristoteles: { semitones: 1, cutoffMult: 1.08, waveOverride: 'triangle', envBed: 'breeze' },
  fil_14_epicuro: { semitones: 3, cutoffMult: 1.12, waveOverride: 'sine', envBed: 'breeze' },
  fil_15_zenon: { semitones: -3, cutoffMult: 1.0, waveOverride: 'triangle', envBed: 'temple' }
};

const INDIE_VOICE_SIGNATURES = {
  tales: { baseHz: 182, variance: 24, wave: 'triangle', dur: 0.082, vol: 0.16, filterHz: 960, minGapMs: 68 },
  heraclito: { baseHz: 198, variance: 34, wave: 'triangle', dur: 0.072, vol: 0.155, filterHz: 1180, minGapMs: 58 },
  parmenides: { baseHz: 146, variance: 16, wave: 'triangle', dur: 0.088, vol: 0.17, filterHz: 820, minGapMs: 76 },
  anaximandro: { baseHz: 164, variance: 20, wave: 'triangle', dur: 0.08, vol: 0.155, filterHz: 900, minGapMs: 70 },
  anaximenes: { baseHz: 232, variance: 28, wave: 'sine', dur: 0.072, vol: 0.16, filterHz: 1320, minGapMs: 62 },
  pitagoras: { baseHz: 210, variance: 26, wave: 'triangle', dur: 0.076, vol: 0.155, filterHz: 1100, minGapMs: 64 },
  empedocles: { baseHz: 190, variance: 30, wave: 'triangle', dur: 0.08, vol: 0.16, filterHz: 1140, minGapMs: 62 },
  anaxagoras: { baseHz: 176, variance: 22, wave: 'triangle', dur: 0.08, vol: 0.16, filterHz: 1050, minGapMs: 64 },
  democrito: { baseHz: 204, variance: 30, wave: 'sine', dur: 0.075, vol: 0.16, filterHz: 1220, minGapMs: 60 },
  protagoras: { baseHz: 188, variance: 26, wave: 'triangle', dur: 0.078, vol: 0.16, filterHz: 1120, minGapMs: 62 },
  socrates: { baseHz: 170, variance: 24, wave: 'triangle', dur: 0.084, vol: 0.165, filterHz: 1010, minGapMs: 64 },
  platon: { baseHz: 166, variance: 22, wave: 'triangle', dur: 0.084, vol: 0.16, filterHz: 1020, minGapMs: 66 },
  aristoteles: { baseHz: 186, variance: 24, wave: 'triangle', dur: 0.078, vol: 0.16, filterHz: 1140, minGapMs: 62 },
  epicuro: { baseHz: 202, variance: 24, wave: 'sine', dur: 0.076, vol: 0.155, filterHz: 1190, minGapMs: 64 },
  zenon: { baseHz: 156, variance: 18, wave: 'triangle', dur: 0.086, vol: 0.165, filterHz: 940, minGapMs: 68 },
  narrador: { baseHz: 252, variance: 18, wave: 'sine', dur: 0.062, vol: 0.115, filterHz: 940, minGapMs: 74 }
};

function normalizeSpeakerRole(role) {
  const raw = String(role || '').trim();
  if (!raw) return 'narrador';
  const clean = raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (clean === 'jugador' || clean === 'player' || clean === '{nombre}') return 'jugador';
  if (clean === 'narrador' || clean === 'narrator') return 'narrador';
  if (clean.includes('tales')) return 'tales';
  if (clean.includes('heraclito')) return 'heraclito';
  if (clean.includes('parmenides')) return 'parmenides';
  if (clean.includes('anaximandro')) return 'anaximandro';
  if (clean.includes('anaximenes')) return 'anaximenes';
  if (clean.includes('pitagoras')) return 'pitagoras';
  if (clean.includes('empedocles')) return 'empedocles';
  if (clean.includes('anaxagoras')) return 'anaxagoras';
  if (clean.includes('democrito')) return 'democrito';
  if (clean.includes('protagoras')) return 'protagoras';
  if (clean.includes('socrates')) return 'socrates';
  if (clean.includes('platon')) return 'platon';
  if (clean.includes('aristoteles')) return 'aristoteles';
  if (clean.includes('epicuro')) return 'epicuro';
  if (clean.includes('zenon')) return 'zenon';
  return clean;
}

function isPlayerSpeakerRole(role, playerName = '') {
  const raw = String(role || '').trim().toLowerCase();
  if (!raw) return false;
  if (raw === 'jugador' || raw === 'player' || raw === '{nombre}') return true;
  const pName = String(playerName || '').trim().toLowerCase();
  if (pName && raw === pName) {
    // Nunca silenciar si el jugador se puso el nombre de un filósofo o "narrador" y es el rol del personaje
    const knownPhilosophers = new Set([
      'narrador', 'tales', 'heraclito', 'parmenides',
      'anaximandro', 'anaximenes', 'pitagoras', 'empedocles', 'anaxagoras',
      'democrito', 'protagoras', 'socrates',
      'platon', 'aristoteles', 'epicuro', 'zenon'
    ]);
    if (!knownPhilosophers.has(normalizeSpeakerRole(raw))) return true;
  }
  return false;
}

const INDIE_NARRATOR_TIMBRES = {
  pergamino_grave: {
    id: 'pergamino_grave',
    label: 'Pergamino Grave · Profundo y sereno',
    baseHz: 152,
    variance: 15,
    wave: 'triangle',
    overtoneMult: 1.5,
    overtoneGain: 0.16,
    dur: 0.084,
    vol: 0.145,
    filterHz: 680,
    minGapMs: 78
  },
  lira_calida: {
    id: 'lira_calida',
    label: 'Lira Cálida · Armónica y resonante',
    baseHz: 248,
    variance: 26,
    wave: 'triangle',
    overtoneMult: 2.0,
    overtoneGain: 0.28,
    dur: 0.074,
    vol: 0.135,
    filterHz: 1460,
    minGapMs: 68
  },
  madera_suave: {
    id: 'madera_suave',
    label: 'Madera Suave · Íntima y pausada',
    baseHz: 204,
    variance: 18,
    wave: 'sine',
    overtoneMult: 3.0,
    overtoneGain: 0.14,
    dur: 0.068,
    vol: 0.14,
    filterHz: 940,
    minGapMs: 72
  },
  viento_claro: {
    id: 'viento_claro',
    label: 'Viento Claro · Ligero y cristalino',
    baseHz: 326,
    variance: 28,
    wave: 'sine',
    overtoneMult: 2.0,
    overtoneGain: 0.22,
    dur: 0.064,
    vol: 0.12,
    filterHz: 1980,
    minGapMs: 64
  },
  bronce_sutil: {
    id: 'bronce_sutil',
    label: 'Bronce Sutil · Ceremonial y firme',
    baseHz: 182,
    variance: 20,
    wave: 'triangle',
    overtoneMult: 2.5,
    overtoneGain: 0.26,
    dur: 0.088,
    vol: 0.14,
    filterHz: 1220,
    minGapMs: 76
  }
};

const NARRATOR_VOICE_PRESETS = [
  { id: 'cronista_clasico', label: 'Cronista Clásico · Grave, pausado y solemne', pitch: 0.80, rate: 0.86, preferGender: 'male', slot: 0, sample: 'Desde los muelles de Jonia, las preguntas más antiguas siguen buscando una respuesta clara.' },
  { id: 'relator_sereno', label: 'Relator Sereno · Tono medio cálido y equilibrado', pitch: 0.96, rate: 0.94, preferGender: 'female', slot: 0, sample: 'La tarde cae con calma sobre el mar mientras el diálogo abre un nuevo horizonte.' },
  { id: 'voz_agil', label: 'Voz Ágil · Dinámica y clara para lectura fluida', pitch: 1.07, rate: 1.09, preferGender: 'any', slot: 1, sample: 'Cada argumento abre un camino distinto: observa con atención antes de elegir.' },
  { id: 'sabio_archivo', label: 'Sabio del Archivo · Muy profundo, firme y ceremonial', pitch: 0.72, rate: 0.81, preferGender: 'male', slot: 1, sample: 'Quien custodia la memoria del logos examina cada principio con rigor y templanza.' },
  { id: 'eco_poetico', label: 'Eco Poético · Suave, ligero y contemplativo', pitch: 1.16, rate: 0.90, preferGender: 'female', slot: 1, sample: 'Entre el murmullo del agua y la luz del crepúsculo se esconde la medida del mundo.' },
  { id: 'voz_nitida', label: 'Voz Nítida · Registro claro, articulado y directo', pitch: 1.02, rate: 1.02, preferGender: 'any', slot: 2, sample: 'Escucha con precisión la idea central y pon a prueba su fundamento.' }
];

const LEGACY_NARRATOR_PRESET_MAP = {
  sobria: 'cronista_clasico',
  calida: 'relator_sereno',
  clara: 'voz_agil',
  femenina: 'eco_poetico',
  masculina: 'sabio_archivo'
};

const CHARACTER_VOICE_PROFILES = {
  tales: { pitch: 0.86, rate: 0.9, preferGender: 'male', slot: 0 },
  heraclito: { pitch: 0.72, rate: 0.87, preferGender: 'male', slot: 1 },
  parmenides: { pitch: 0.66, rate: 0.84, preferGender: 'male', slot: 2 },
  anaximandro: { pitch: 0.78, rate: 0.88, preferGender: 'male', slot: 3 },
  anaximenes: { pitch: 0.91, rate: 0.96, preferGender: 'male', slot: 4 },
  pitagoras: { pitch: 0.82, rate: 0.92, preferGender: 'male', slot: 5 },
  empedocles: { pitch: 0.95, rate: 1.01, preferGender: 'male', slot: 6 },
  anaxagoras: { pitch: 0.85, rate: 0.93, preferGender: 'male', slot: 7 },
  democrito: { pitch: 0.93, rate: 0.97, preferGender: 'male', slot: 8 },
  protagoras: { pitch: 0.88, rate: 0.96, preferGender: 'male', slot: 9 },
  socrates: { pitch: 0.8, rate: 0.91, preferGender: 'male', slot: 10 },
  platon: { pitch: 0.83, rate: 0.92, preferGender: 'male', slot: 11 },
  aristoteles: { pitch: 0.89, rate: 0.95, preferGender: 'male', slot: 12 },
  epicuro: { pitch: 0.92, rate: 0.94, preferGender: 'male', slot: 13 },
  zenon: { pitch: 0.79, rate: 0.9, preferGender: 'male', slot: 14 },
  anciano: { pitch: 0.82, rate: 0.91, preferGender: 'male', slot: 0 },
  hombre: { pitch: 0.9, rate: 0.97, preferGender: 'male', slot: 1 },
  mujer: { pitch: 1.07, rate: 0.98, preferGender: 'female', slot: 2 },
  joven: { pitch: 1.1, rate: 1.03, preferGender: 'any', slot: 3 }
};

const FEMALE_VOICE_HINTS = /(sabina|elena|lucia|laura|paulina|dalia|paloma|monica|sofia|helena|maria|carmen|jimena|camila|valeria|female|mujer)/i;
const MALE_VOICE_HINTS = /(jorge|pablo|raul|diego|andres|alonso|alvaro|tomas|enrique|carlos|juan|gerardo|miguel|dario|male|hombre)/i;

class LogosAudio {
  constructor() {
    this.voiceMode = 'speech'; // 'speech' (Web Speech API) | 'indie' (Web Audio API)
    this.voiceEnabled = true;
    this.voiceAutoRead = true;
    this.voiceAutoAdvance = false;
    this.narratorVoiceEnabled = true;
    this.characterVoiceEnabled = true;
    this.narratorVoicePreset = 'cronista_clasico';
    this.narratorIndieTimbre = 'pergamino_grave';
    this.musicEnabled = true;
    this.sfxEnabled = true;

    this.musicVolume = 0.62;
    this.sfxVolume = 0.76;
    this.voiceVolume = 0.95;
    this.mutedAll = false;
    this.playerName = '';

    this.speechSupported = typeof window !== 'undefined'
      && 'speechSynthesis' in window
      && typeof window.SpeechSynthesisUtterance !== 'undefined';
    this.voices = [];
    this.maleVoices = [];
    this.femaleVoices = [];
    this.speechToken = 0;
    this.speechState = 'idle'; // 'idle' | 'speaking' | 'paused'
    this._currentUtterance = null;
    this.currentUtterance = null;
    this._speechSpeakTimer = null;
    this._speechStartWatchdog = null;
    this._speechKeepAliveTimer = null;
    this.lastSpeechPayload = null;
    this.lastPlaybackMethod = 'none'; // 'speech' | 'indie_fallback' | 'indie' | 'none'
    this.speechStateListeners = new Set();
    this.voicesChangedListeners = new Set();

    // Nodos DSP de masterización
    this.ctx = null;
    this.masterFilter = null;
    this.compressor = null;
    this.masterGain = null;
    this.musicBus = null;
    this.ambienceBus = null;
    this.sfxBus = null;
    this.voiceIndieBus = null;
    this.spaceSend = null;
    this.noiseBuffer = null;

    this.activeMood = null;
    this.desiredMood = 'menu';
    this.chapterContext = null;
    this.activeLayer = null;
    this.activeAmbience = null;
    this.fadingLayers = new Set();

    this.isDucked = false;
    this.duckReleaseTimer = null;
    this.lastBlipAt = 0;
    this.indieReplayTimer = null;
    this.indieBlipCount = 0;

    this._initVoices();
    this._bindMobileUnlock();
  }

  _bindMobileUnlock() {
    if (typeof window === 'undefined') return;
    const unlock = () => {
      const ctx = this._ensureContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('click', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  /**
   * Asegura que el AudioContext exista y esté activo ('running') en cualquier gesto del usuario.
   */
  ensureUnlocked() {
    const ctx = this._ensureContext();
    if (!ctx) return null;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    this._applyBusVolumes();
    return ctx;
  }

  /**
   * Desbloquea el AudioContext limpiamente en respuesta al botón de la pantalla de audífonos.
   */
  unlockAudio() {
    const ctx = this.ensureUnlocked();
    if (!ctx) return false;
    if (this.musicEnabled && !this.mutedAll && this.desiredMood && this.desiredMood !== 'silencio' && !this.activeLayer) {
      this._crossfadeToMood(this.desiredMood);
    }
    return true;
  }

  setPlayerName(name) {
    this.playerName = String(name || '').trim();
  }

  configure(opts = {}) {
    if (opts.voiceMode === 'indie' || opts.voiceMode === 'speech') this.voiceMode = opts.voiceMode;
    if (typeof opts.voiceEnabled === 'boolean') this.voiceEnabled = opts.voiceEnabled;
    if (typeof opts.voiceAutoRead === 'boolean') this.voiceAutoRead = opts.voiceAutoRead;
    if (typeof opts.voiceAutoAdvance === 'boolean') this.voiceAutoAdvance = opts.voiceAutoAdvance;
    if (typeof opts.narratorVoiceEnabled === 'boolean') this.narratorVoiceEnabled = opts.narratorVoiceEnabled;
    if (typeof opts.characterVoiceEnabled === 'boolean') this.characterVoiceEnabled = opts.characterVoiceEnabled;
    if (typeof opts.narratorVoicePreset === 'string' && opts.narratorVoicePreset) {
      this.narratorVoicePreset = this.normalizeNarratorPresetId(opts.narratorVoicePreset);
    }
    if (typeof opts.narratorIndieTimbre === 'string' && INDIE_NARRATOR_TIMBRES[opts.narratorIndieTimbre]) {
      this.narratorIndieTimbre = opts.narratorIndieTimbre;
    }
    if (typeof opts.musicEnabled === 'boolean') this.musicEnabled = opts.musicEnabled;
    if (typeof opts.sfxEnabled === 'boolean') this.sfxEnabled = opts.sfxEnabled;
    if (typeof opts.musicVolume === 'number') this.musicVolume = Math.max(0, Math.min(1, opts.musicVolume));
    if (typeof opts.sfxVolume === 'number') this.sfxVolume = Math.max(0, Math.min(1, opts.sfxVolume));
    if (typeof opts.voiceVolume === 'number') this.voiceVolume = Math.max(0, Math.min(1, opts.voiceVolume));
    if (typeof opts.mutedAll === 'boolean') this.mutedAll = opts.mutedAll;
    if (typeof opts.playerName === 'string') this.playerName = opts.playerName.trim();

    this._applyBusVolumes();
  }

  setVolume(channel, value) {
    const v = Math.max(0, Math.min(1, Number(value) || 0));
    if (channel === 'music') this.musicVolume = v;
    if (channel === 'sfx') this.sfxVolume = v;
    if (channel === 'voice') this.voiceVolume = v;
    this._applyBusVolumes();
  }

  setMutedAll(muted) {
    this.mutedAll = Boolean(muted);
    if (this.mutedAll) {
      this.stopSpeech();
    }
    this._applyBusVolumes();
    return this.mutedAll;
  }

  toggleMuteAll() {
    return this.setMutedAll(!this.mutedAll);
  }

  _applyBusVolumes() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const masterTarget = this.mutedAll ? 0.0001 : 0.92;
    const duckFactor = this.isDucked ? 0.56 : 1.0;

    const ramp = (gainParam, target, sec = 0.12) => {
      try {
        gainParam.cancelScheduledValues(now);
        gainParam.setValueAtTime(Math.max(0.0001, gainParam.value), now);
        gainParam.linearRampToValueAtTime(Math.max(0.0001, target), now + sec);
      } catch {
        // Silencio seguro
      }
    };

    ramp(this.masterGain.gain, masterTarget, 0.1);
    if (this.musicBus) ramp(this.musicBus.gain, this.musicVolume * duckFactor, 0.18);
    if (this.ambienceBus) ramp(this.ambienceBus.gain, this.musicVolume * 0.45 * duckFactor, 0.22);
    if (this.sfxBus) ramp(this.sfxBus.gain, this.sfxVolume * 0.85, 0.08);
    if (this.voiceIndieBus) ramp(this.voiceIndieBus.gain, this.voiceVolume * 0.92, 0.08);
  }

  onSpeechStateChange(listener) {
    if (typeof listener === 'function') this.speechStateListeners.add(listener);
    return () => this.speechStateListeners.delete(listener);
  }

  onVoicesChanged(listener) {
    if (typeof listener === 'function') this.voicesChangedListeners.add(listener);
    return () => this.voicesChangedListeners.delete(listener);
  }

  _setSpeechState(nextState) {
    if (this.speechState === nextState) return;
    this.speechState = nextState;
    this._setMusicDuck(nextState === 'speaking');
    this.speechStateListeners.forEach((fn) => {
      try {
        fn(nextState);
      } catch {
        // Silencio seguro
      }
    });
  }

  getSpeechState() {
    return this.speechState;
  }

  /* ==================== AUDIO DUCKING AUTOMÁTICO SUAVE ==================== */

  _setMusicDuck(shouldDuck, holdMs = 0) {
    if (this.duckReleaseTimer) {
      window.clearTimeout(this.duckReleaseTimer);
      this.duckReleaseTimer = null;
    }
    if (!this.ctx || !this.musicBus) {
      this.isDucked = Boolean(shouldDuck);
      return;
    }

    const applyTarget = (duck) => {
      this.isDucked = duck;
      const now = this.ctx.currentTime;
      const factor = duck ? 0.56 : 1.0;
      const ramp = duck ? 0.24 : 0.72;
      try {
        this.musicBus.gain.cancelScheduledValues(now);
        this.musicBus.gain.setValueAtTime(Math.max(0.0001, this.musicBus.gain.value), now);
        this.musicBus.gain.linearRampToValueAtTime(Math.max(0.0001, this.musicVolume * factor), now + ramp);
        if (this.ambienceBus) {
          this.ambienceBus.gain.cancelScheduledValues(now);
          this.ambienceBus.gain.setValueAtTime(Math.max(0.0001, this.ambienceBus.gain.value), now);
          this.ambienceBus.gain.linearRampToValueAtTime(Math.max(0.0001, this.musicVolume * 0.45 * factor), now + ramp);
        }
      } catch {
        // Silencio seguro
      }
    };

    if (shouldDuck) {
      if (!this.isDucked) applyTarget(true);
      if (holdMs > 0) {
        this.duckReleaseTimer = window.setTimeout(() => {
          this.duckReleaseTimer = null;
          if (this.speechState !== 'speaking') applyTarget(false);
        }, holdMs);
      }
    } else if (this.isDucked) {
      applyTarget(false);
    }
  }

  /* ==================== MODO 1: VOCES INDIE CALIBRADAS (WEB AUDIO API) ==================== */

  _stopIndieReplay() {
    if (this.indieReplayTimer) {
      window.clearInterval(this.indieReplayTimer);
      this.indieReplayTimer = null;
    }
  }

  playIndieVoiceBlip(speakerRole = 'narrador', ch = '', { force = false } = {}) {
    // Protagonista silencioso: NUNCA reproduce timbre vocal para {nombre}
    if (isPlayerSpeakerRole(speakerRole, this.playerName)) return false;
    if (this.mutedAll) return false;
    if (!force && this.voiceMode !== 'indie') return false;
    if (!this.voiceEnabled || this.voiceVolume <= 0.01) return false;
    if (!force && !this.voiceAutoRead) return false;
    const roleKey = normalizeSpeakerRole(speakerRole);
    if (roleKey === 'jugador') return false;
    if (roleKey === 'narrador' && !this.narratorVoiceEnabled) return false;
    if (roleKey !== 'narrador' && !this.characterVoiceEnabled) return false;
    if (!ch || !/[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(ch)) return false;

    const sig = roleKey === 'narrador'
      ? (INDIE_NARRATOR_TIMBRES[this.narratorIndieTimbre] || INDIE_NARRATOR_TIMBRES.pergamino_grave)
      : (INDIE_VOICE_SIGNATURES[roleKey] || INDIE_VOICE_SIGNATURES.tales);
    const nowMs = performance.now();
    if (!force && (nowMs - this.lastBlipAt < sig.minGapMs)) return false;
    this.lastBlipAt = nowMs;

    const ctx = this._ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const triggerNote = () => {
      if (!this.ctx || !this.voiceIndieBus || this.ctx.state !== 'running') return;
      this._setMusicDuck(true, 480);

      const now = this.ctx.currentTime;
      const code = ch.charCodeAt(0);
      const vowelBoost = /[aáeéoóuú]/i.test(ch) ? 1.08 : 0.96;
      const pitchJitter = ((code % 7) - 3) * (sig.variance / 6.0);
      const freq = Math.max(98, (sig.baseHz + pitchJitter) * vowelBoost);

      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const overtoneGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = sig.wave;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.95, now + sig.dur);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * (sig.overtoneMult || 2), now);
      overtoneGain.gain.value = typeof sig.overtoneGain === 'number' ? sig.overtoneGain : 0.22;

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(sig.filterHz, now);
      filter.Q.value = 0.85;

      // Envolvente clara, cálida y sin clics digitales
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(sig.vol, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, now + sig.dur);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(env);
      env.connect(this.voiceIndieBus);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + sig.dur + 0.025);
      overtone.stop(now + sig.dur + 0.025);
      this.indieBlipCount += 1;
    };

    if (ctx.state === 'running') {
      triggerNote();
      return true;
    }
    return false;
  }

  /**
   * Reproduce una frase rítmica de Voz Indie para la línea actual (útil en Reproducir / Repetir
   * cuando el modo activo es 'indie' o cuando el texto está en velocidad instantánea).
   */
  playIndiePhrase(htmlText, speakerRole = 'narrador', { onEnd = null, isFallback = false } = {}) {
    this._stopIndieReplay();
    if (isPlayerSpeakerRole(speakerRole, this.playerName) || this.mutedAll || !this.voiceEnabled) return false;
    const clean = this._prepareSpeechText(htmlText);
    const letters = clean.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g, '').slice(0, 28);
    if (!letters.length) return false;

    this.ensureUnlocked();
    const roleKey = normalizeSpeakerRole(speakerRole);
    if (roleKey === 'jugador') return false;
    const sig = roleKey === 'narrador'
      ? (INDIE_NARRATOR_TIMBRES[this.narratorIndieTimbre] || INDIE_NARRATOR_TIMBRES.pergamino_grave)
      : (INDIE_VOICE_SIGNATURES[roleKey] || INDIE_VOICE_SIGNATURES.tales);
    const stepMs = Math.max(66, sig.minGapMs + 8);
    let idx = 0;

    this.lastPlaybackMethod = isFallback ? 'indie_fallback' : 'indie';
    this._setSpeechState('speaking');
    this.playIndieVoiceBlip(roleKey, letters[0], { force: true });
    idx = 1;

    this.indieReplayTimer = window.setInterval(() => {
      if (idx >= letters.length || this.mutedAll || !this.voiceEnabled) {
        this._stopIndieReplay();
        this._setSpeechState('idle');
        if (typeof onEnd === 'function') onEnd();
        return;
      }
      this.playIndieVoiceBlip(roleKey, letters[idx], { force: true });
      idx += 1;
    }, stepMs);
    return true;
  }

  /* ==================== MODO 2: VOCES EN ESPAÑOL (WEB SPEECH API) ==================== */

  _refreshVoices() {
    if (!this.speechSupported) return [];
    try {
      const all = window.speechSynthesis.getVoices() || [];
      if (!all.length) return [];

      const spanish = all.filter((v) => /^es\b|^es[-_]/i.test(v.lang || ''));
      if (!spanish.length) return [];

      // Deduplicación estricta por voiceURI y por nombre+idioma normalizados
      const seenUris = new Set();
      const seenNames = new Set();
      const deduped = [];
      for (const v of spanish) {
        const uriKey = String(v.voiceURI || '').trim().toLowerCase();
        const nameKey = `${String(v.name || '').trim().toLowerCase()}::${String(v.lang || '').trim().toLowerCase()}`;
        if ((uriKey && seenUris.has(uriKey)) || seenNames.has(nameKey)) continue;
        if (uriKey) seenUris.add(uriKey);
        seenNames.add(nameKey);
        deduped.push(v);
      }

      const ranked = [...deduped].sort((a, b) => {
        const score = (v) => {
          const lang = v.lang || '';
          if (/^es[-_]MX/i.test(lang)) return 0;
          if (/^es[-_](419|US|CO|AR|CL)/i.test(lang)) return 1;
          if (/^es[-_]ES/i.test(lang)) return 2;
          return 3;
        };
        return score(a) - score(b);
      });

      this.voices = ranked;
      this.maleVoices = ranked.filter((v) => MALE_VOICE_HINTS.test(v.name || ''));
      this.femaleVoices = ranked.filter((v) => FEMALE_VOICE_HINTS.test(v.name || ''));
      return ranked;
    } catch {
      return [];
    }
  }

  _initVoices() {
    if (!this.speechSupported) return;

    const load = () => {
      const ranked = this._refreshVoices();
      if (!ranked.length) return;
      this.voicesChangedListeners.forEach((fn) => {
        try {
          fn(this.voices);
        } catch {
          // Silencio seguro
        }
      });
    };

    load();
    // En vistas embebidas Chromium, getVoices() puede poblarse tras unos milisegundos
    window.setTimeout(load, 250);
    window.setTimeout(load, 900);
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', load);
    } else {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  getNarratorVoiceOptions() {
    const presetOptions = NARRATOR_VOICE_PRESETS.map((p) => ({
      id: p.id,
      label: p.label,
      group: 'Perfiles curados del Narrador (6)'
    }));

    const deviceOptions = this.voices.map((v) => ({
      id: `voice::${v.voiceURI || v.name}`,
      label: `${v.name.replace(/Microsoft |Google |Online \(Natural\) /gi, '').trim()} (${v.lang})`,
      group: 'Voces reales del sistema (Español)'
    }));

    return [...presetOptions, ...deviceOptions];
  }

  getIndieTimbreOptions() {
    return Object.values(INDIE_NARRATOR_TIMBRES).map((t) => ({
      id: t.id,
      label: t.label
    }));
  }

  normalizeNarratorPresetId(presetId) {
    if (!presetId) return 'cronista_clasico';
    if (String(presetId).startsWith('voice::')) return presetId;
    if (LEGACY_NARRATOR_PRESET_MAP[presetId]) return LEGACY_NARRATOR_PRESET_MAP[presetId];
    return NARRATOR_VOICE_PRESETS.some((p) => p.id === presetId) ? presetId : 'cronista_clasico';
  }

  _pickVoiceForGender(preferGender = 'any', slot = 0, excludeVoice = null) {
    if (!this.voices.length) return null;

    let pool = this.voices;
    if (preferGender === 'male' && this.maleVoices.length > 0) {
      pool = this.maleVoices;
    } else if (preferGender === 'female' && this.femaleVoices.length > 0) {
      pool = this.femaleVoices;
    }

    const filtered = excludeVoice && pool.length > 1
      ? pool.filter((v) => v !== excludeVoice)
      : pool;

    return filtered[Math.abs(slot) % filtered.length] || this.voices[0];
  }

  _resolveNarratorSpec(presetOverride = null) {
    const rawId = presetOverride || this.narratorVoicePreset || 'cronista_clasico';
    const presetId = this.normalizeNarratorPresetId(rawId);
    if (presetId.startsWith('voice::')) {
      const targetKey = presetId.slice('voice::'.length);
      const found = this.voices.find((v) => (v.voiceURI || v.name) === targetKey) || this.voices[0] || null;
      return {
        voice: found,
        lang: found ? found.lang : 'es-MX',
        pitch: 0.98,
        rate: 0.97,
        sample: 'La brisa del Egeo trae consigo las preguntas que despertaron el pensamiento.'
      };
    }

    const preset = NARRATOR_VOICE_PRESETS.find((p) => p.id === presetId) || NARRATOR_VOICE_PRESETS[0];
    const chosenVoice = this._pickVoiceForGender(preset.preferGender, preset.slot || 0);
    return {
      voice: chosenVoice,
      lang: chosenVoice ? chosenVoice.lang : 'es-MX',
      pitch: preset.pitch,
      rate: preset.rate,
      sample: preset.sample
    };
  }

  _resolveCharacterSpec(speakerRole, voiceProfile = null, customVoice = null) {
    const roleKey = normalizeSpeakerRole(speakerRole);
    const profileKey = CHARACTER_VOICE_PROFILES[roleKey]
      ? roleKey
      : (CHARACTER_VOICE_PROFILES[voiceProfile] ? voiceProfile : 'anciano');
    const base = CHARACTER_VOICE_PROFILES[profileKey] || CHARACTER_VOICE_PROFILES.anciano;

    const narratorVoice = this._resolveNarratorSpec().voice;
    const chosenVoice = this._pickVoiceForGender(base.preferGender, base.slot, narratorVoice);

    let pitch = base.pitch;
    let rate = base.rate;
    if (customVoice && typeof customVoice.pitch === 'number') {
      pitch = Number(((base.pitch + customVoice.pitch) / 2).toFixed(2));
    }
    if (customVoice && typeof customVoice.rate === 'number') {
      rate = Number(((base.rate + customVoice.rate) / 2).toFixed(2));
    }

    return {
      voice: chosenVoice,
      lang: (customVoice && customVoice.lang) || (chosenVoice ? chosenVoice.lang : 'es-MX'),
      pitch: Math.max(0.55, Math.min(1.45, pitch)),
      rate: Math.max(0.74, Math.min(1.28, rate))
    };
  }

  _prepareSpeechText(html) {
    if (!html) return '';
    return String(html)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, 'y')
      .replace(/[«»]/g, '')
      .replace(/\s*—\s*/g, ', ')
      .replace(/\.\.\./g, '… ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  canSpeakRole(speakerRole = 'narrador') {
    if (isPlayerSpeakerRole(speakerRole, this.playerName)) return false;
    if (this.mutedAll || !this.voiceEnabled || this.voiceVolume <= 0.01) return false;
    if (this.voiceMode !== 'speech') return false;
    const roleKey = normalizeSpeakerRole(speakerRole);
    if (roleKey === 'jugador') return false;
    if (roleKey === 'narrador') return this.narratorVoiceEnabled;
    return this.characterVoiceEnabled;
  }

  _clearSpeechTimers() {
    if (this._speechSpeakTimer) {
      window.clearTimeout(this._speechSpeakTimer);
      this._speechSpeakTimer = null;
    }
    if (this._speechStartWatchdog) {
      window.clearTimeout(this._speechStartWatchdog);
      this._speechStartWatchdog = null;
    }
    if (this._speechKeepAliveTimer) {
      window.clearInterval(this._speechKeepAliveTimer);
      this._speechKeepAliveTimer = null;
    }
  }

  stopSpeech() {
    this.speechToken += 1;
    this._clearSpeechTimers();
    this._currentUtterance = null;
    this.currentUtterance = null;
    this._stopIndieReplay();
    this._setSpeechState('idle');
    this._setMusicDuck(false);
    if (!this.speechSupported) return;
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Silencio seguro
    }
  }

  _speakUtteranceNow(cleanText, spec, roleKey, currentToken, onEnd = null) {
    if (currentToken !== this.speechToken) return;

    const triggerIndieFallback = () => {
      if (currentToken !== this.speechToken) return;
      this._clearSpeechTimers();
      this._currentUtterance = null;
      this.currentUtterance = null;
      const played = this.playIndiePhrase(cleanText, roleKey, { onEnd, isFallback: true });
      if (!played) {
        this._setSpeechState('idle');
        if (typeof onEnd === 'function') onEnd();
      }
    };

    if (!this.speechSupported) {
      triggerIndieFallback();
      return;
    }

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const utterance = new window.SpeechSynthesisUtterance(cleanText);
      utterance.lang = spec.lang || 'es-MX';
      if (spec.voice) {
        utterance.voice = spec.voice;
      }
      utterance.pitch = spec.pitch;
      utterance.rate = spec.rate;
      utterance.volume = Math.max(0.15, Math.min(1, this.voiceVolume));

      let started = false;
      let settled = false;

      utterance.onstart = () => {
        if (currentToken !== this.speechToken) return;
        started = true;
        if (this._speechStartWatchdog) {
          window.clearTimeout(this._speechStartWatchdog);
          this._speechStartWatchdog = null;
        }
        this.lastPlaybackMethod = 'speech';
        this._setSpeechState('speaking');
        // Evita el congelamiento de 15s en Chromium al leer líneas largas
        if (this._speechKeepAliveTimer) window.clearInterval(this._speechKeepAliveTimer);
        this._speechKeepAliveTimer = window.setInterval(() => {
          if (currentToken !== this.speechToken || !window.speechSynthesis.speaking) {
            if (this._speechKeepAliveTimer) {
              window.clearInterval(this._speechKeepAliveTimer);
              this._speechKeepAliveTimer = null;
            }
            return;
          }
          if (window.speechSynthesis.paused) {
            try {
              window.speechSynthesis.resume();
            } catch {
              // Silencio seguro
            }
          }
        }, 5000);
      };

      utterance.onpause = () => {
        if (currentToken !== this.speechToken) return;
        this._setSpeechState('paused');
      };

      utterance.onresume = () => {
        if (currentToken !== this.speechToken) return;
        this._setSpeechState('speaking');
      };

      utterance.onend = () => {
        if (settled || currentToken !== this.speechToken) return;
        settled = true;
        this._clearSpeechTimers();
        if (this._currentUtterance === utterance) {
          this._currentUtterance = null;
          this.currentUtterance = null;
        }
        this._setSpeechState('idle');
        if (typeof onEnd === 'function') onEnd();
      };

      utterance.onerror = (ev) => {
        if (settled || currentToken !== this.speechToken) return;
        settled = true;
        this._clearSpeechTimers();
        if (this._currentUtterance === utterance) {
          this._currentUtterance = null;
          this.currentUtterance = null;
        }
        const errCode = ev && ev.error ? String(ev.error).toLowerCase() : '';
        if (errCode === 'canceled' || errCode === 'interrupted') {
          this._setSpeechState('idle');
          return;
        }
        // Respaldo automático a Voz Indie audible si Web Speech falla en el navegador/webview
        triggerIndieFallback();
      };

      // Guarda referencia persistente para impedir recolección de basura prematura en Chromium
      this._currentUtterance = utterance;
      this.currentUtterance = utterance;
      this.lastPlaybackMethod = 'speech';
      this._setSpeechState('speaking');
      window.speechSynthesis.speak(utterance);

      // Watchdog anti-silencio: si el motor TTS embebido nunca arranca (p. ej. sin voces del SO), respalda con Voz Indie
      this._speechStartWatchdog = window.setTimeout(() => {
        this._speechStartWatchdog = null;
        if (settled || started || currentToken !== this.speechToken) return;
        if (!window.speechSynthesis.speaking) {
          try {
            window.speechSynthesis.cancel();
          } catch {
            // Silencio seguro
          }
          settled = true;
          triggerIndieFallback();
        }
      }, 650);
    } catch {
      triggerIndieFallback();
    }
  }

  speak(htmlText, speakerRole = 'narrador', voiceProfile = null, customVoice = null, { force = false, onEnd = null } = {}) {
    this.stopSpeech();

    // Protagonista estrictamente silencioso incluso ante llamadas forzadas
    if (isPlayerSpeakerRole(speakerRole, this.playerName)) {
      this.lastSpeechPayload = null;
      return false;
    }

    const roleKey = normalizeSpeakerRole(speakerRole);
    if (roleKey === 'jugador') {
      this.lastSpeechPayload = null;
      return false;
    }

    const clean = this._prepareSpeechText(htmlText);
    this.lastSpeechPayload = { htmlText, speakerRole: roleKey, voiceProfile, customVoice };
    if (!clean || this.mutedAll) return false;

    if (!force) {
      if (this.voiceMode !== 'speech') return false;
      if (!this.voiceAutoRead) return false;
      if (!this.canSpeakRole(roleKey)) return false;
    }

    const currentToken = this.speechToken;
    if (!this.speechSupported) {
      return this.playIndiePhrase(clean, roleKey, { onEnd, isFallback: true });
    }

    // Refresca la lista de voces si Chromium las cargó de forma asíncrona tras el arranque
    if (this.voices.length === 0) {
      this._refreshVoices();
    }

    const isNarrator = roleKey === 'narrador';
    const spec = isNarrator
      ? this._resolveNarratorSpec()
      : this._resolveCharacterSpec(roleKey, voiceProfile, customVoice);

    // Retardo limpio (~60 ms) con token de cancelación para no encadenar cancel()+speak() en el mismo tick
    this._speechSpeakTimer = window.setTimeout(() => {
      this._speechSpeakTimer = null;
      if (currentToken !== this.speechToken) return;
      if (!force && !this.canSpeakRole(roleKey)) return;
      if (this.voices.length === 0) {
        this._refreshVoices();
      }
      const refreshedSpec = isNarrator
        ? this._resolveNarratorSpec()
        : this._resolveCharacterSpec(roleKey, voiceProfile, customVoice);
      this._speakUtteranceNow(clean, refreshedSpec, roleKey, currentToken, onEnd);
    }, 60);

    return true;
  }

  previewNarratorVoice(presetId = null, { forceIndie = false } = {}) {
    if (this.mutedAll) return false;
    this.ensureUnlocked();
    this.stopSpeech();

    const spec = this._resolveNarratorSpec(presetId);
    const sample = spec.sample || 'La brisa del Egeo trae consigo las preguntas que despertaron el pensamiento.';
    if (forceIndie || this.voiceMode === 'indie' || !this.speechSupported) {
      return this.playIndiePhrase(sample, 'narrador', { isFallback: !forceIndie && !this.speechSupported });
    }

    if (this.voices.length === 0) this._refreshVoices();
    const freshSpec = this._resolveNarratorSpec(presetId);
    const currentToken = this.speechToken;

    this._speechSpeakTimer = window.setTimeout(() => {
      this._speechSpeakTimer = null;
      this._speakUtteranceNow(sample, freshSpec, 'narrador', currentToken);
    }, 60);
    return true;
  }

  previewCharacterVoice(charId = 'tales') {
    if (this.mutedAll) return false;
    this.ensureUnlocked();
    this.stopSpeech();

    const roleKey = normalizeSpeakerRole(charId || 'tales');
    const safeRole = roleKey === 'jugador' || roleKey === 'narrador' ? 'tales' : roleKey;
    const sample = 'Observa con calma lo que tienes delante: el hielo, la lluvia y el vapor siguen siendo la misma agua.';
    if (this.voiceMode === 'indie' || !this.speechSupported) {
      return this.playIndiePhrase(sample, safeRole, { isFallback: !this.speechSupported });
    }

    if (this.voices.length === 0) this._refreshVoices();
    const spec = this._resolveCharacterSpec(safeRole, 'anciano', null);
    const currentToken = this.speechToken;

    this._speechSpeakTimer = window.setTimeout(() => {
      this._speechSpeakTimer = null;
      this._speakUtteranceNow(sample, spec, safeRole, currentToken);
    }, 60);
    return true;
  }

  togglePauseOrPlay(onEnd = null) {
    if (!this.lastSpeechPayload || this.mutedAll) return 'idle';
    if (isPlayerSpeakerRole(this.lastSpeechPayload.speakerRole, this.playerName)) return 'idle';
    this.ensureUnlocked();

    if (this.voiceMode === 'indie' || !this.speechSupported) {
      if (this.indieReplayTimer) {
        this._stopIndieReplay();
        this._setSpeechState('idle');
        return 'paused';
      }
      const p = this.lastSpeechPayload;
      return this.playIndiePhrase(p.htmlText, p.speakerRole, { onEnd, isFallback: !this.speechSupported })
        ? 'speaking'
        : 'idle';
    }

    try {
      if (this.speechState === 'speaking' && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        this._setSpeechState('paused');
        return 'paused';
      }
      if (this.speechState === 'paused' || window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        this._setSpeechState('speaking');
        return 'speaking';
      }
    } catch {
      // Relanza limpio si pause/resume falla
    }
    return this.repeatCurrentLine(onEnd) ? 'speaking' : 'idle';
  }

  repeatCurrentLine(onEnd = null) {
    if (!this.lastSpeechPayload || isPlayerSpeakerRole(this.lastSpeechPayload.speakerRole, this.playerName) || this.mutedAll) return false;
    this.ensureUnlocked();
    const p = this.lastSpeechPayload;
    if (this.voiceMode === 'indie' || !this.speechSupported) {
      return this.playIndiePhrase(p.htmlText, p.speakerRole, { onEnd, isFallback: !this.speechSupported });
    }
    return this.speak(p.htmlText, p.speakerRole, p.voiceProfile, p.customVoice, { force: true, onEnd });
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = Boolean(enabled);
    if (!this.voiceEnabled) this.stopSpeech();
    return this.voiceEnabled;
  }

  toggleVoice() {
    return this.setVoiceEnabled(!this.voiceEnabled);
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = Boolean(enabled);
    return this.sfxEnabled;
  }

  /* ==================== CADENA DSP MASTERIZADA + ESPACIO ESTÉREO ==================== */

  _ensureContext() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this.ctx = new AudioCtx();

    // Master Chain: MasterWarmFilter -> DynamicsCompressor -> MasterGain -> Destination
    this.masterFilter = this.ctx.createBiquadFilter();
    this.masterFilter.type = 'lowpass';
    this.masterFilter.frequency.value = 11500;
    this.masterFilter.Q.value = 0.5;

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -16;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 4;
    this.compressor.attack.value = 0.008;
    this.compressor.release.value = 0.22;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.mutedAll ? 0.0001 : 0.92;

    this.masterFilter.connect(this.compressor);
    this.compressor.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    // Buses independientes
    this.musicBus = this.ctx.createGain();
    this.musicBus.gain.value = this.musicVolume;
    this.musicBus.connect(this.masterFilter);

    this.ambienceBus = this.ctx.createGain();
    this.ambienceBus.gain.value = this.musicVolume * 0.45;
    this.ambienceBus.connect(this.masterFilter);

    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = this.sfxVolume * 0.85;
    this.sfxBus.connect(this.masterFilter);

    this.voiceIndieBus = this.ctx.createGain();
    this.voiceIndieBus.gain.value = this.voiceVolume * 0.92;
    this.voiceIndieBus.connect(this.masterFilter);

    // Espacio acústico cálido (delay estéreo cruzado amortiguado para audífonos)
    this.spaceSend = this.ctx.createGain();
    this.spaceSend.gain.value = 0.36;

    const delayL = this.ctx.createDelay(1.0);
    const delayR = this.ctx.createDelay(1.0);
    delayL.delayTime.value = 0.185;
    delayR.delayTime.value = 0.27;

    const dampL = this.ctx.createBiquadFilter();
    const dampR = this.ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampR.type = 'lowpass';
    dampL.frequency.value = 1850;
    dampR.frequency.value = 1650;

    const fbL = this.ctx.createGain();
    const fbR = this.ctx.createGain();
    fbL.gain.value = 0.28;
    fbR.gain.value = 0.26;

    this.spaceSend.connect(delayL);
    this.spaceSend.connect(delayR);
    delayL.connect(dampL);
    delayR.connect(dampR);
    dampL.connect(fbL);
    dampR.connect(fbR);
    fbL.connect(delayR);
    fbR.connect(delayL);

    if (typeof this.ctx.createStereoPanner === 'function') {
      const panL = this.ctx.createStereoPanner();
      const panR = this.ctx.createStereoPanner();
      panL.pan.value = -0.55;
      panR.pan.value = 0.55;
      dampL.connect(panL);
      dampR.connect(panR);
      panL.connect(this.musicBus);
      panR.connect(this.musicBus);
    } else {
      dampL.connect(this.musicBus);
      dampR.connect(this.musicBus);
    }

    // Buffer de ruido rosa suave (para brisa, oleaje y brasero)
    const sampleRate = this.ctx.sampleRate;
    const len = sampleRate * 3;
    const buf = this.ctx.createBuffer(1, len, sampleRate);
    const out = buf.getChannelData(0);
    let b0 = 0; let b1 = 0; let b2 = 0; let b3 = 0; let b4 = 0; let b5 = 0; let b6 = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }
    this.noiseBuffer = buf;

    return this.ctx;
  }

  /* ==================== AMBIENTE SUTIL DE ENTORNO (MAR / BRISA / BRASERO / TEMPLO) ==================== */

  _startAmbienceBed(envType) {
    if (!this.ctx || !this.noiseBuffer || !this.ambienceBus) return;
    if (this.activeAmbience && this.activeAmbience.envType === envType) return;
    this._stopAmbienceBed(0.9);
    if (!envType || envType === 'none') return;

    const specs = {
      sea: { freq: 340, q: 0.7, vol: 0.11, lfoHz: 0.14, lfoDepth: 0.045 },
      breeze: { freq: 520, q: 1.1, vol: 0.075, lfoHz: 0.11, lfoDepth: 0.028 },
      hearth: { freq: 240, q: 0.9, vol: 0.085, lfoHz: 0.28, lfoDepth: 0.025 },
      temple: { freq: 210, q: 0.6, vol: 0.055, lfoHz: 0.08, lfoDepth: 0.018 }
    };
    const s = specs[envType] || specs.breeze;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = s.freq;
    filter.Q.value = s.q;

    const bedGain = this.ctx.createGain();
    bedGain.gain.setValueAtTime(0.0001, now);
    bedGain.gain.linearRampToValueAtTime(s.vol, now + 1.5);

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = s.lfoHz;
    lfoGain.gain.value = s.lfoDepth;
    lfo.connect(lfoGain);
    lfoGain.connect(bedGain.gain);

    src.connect(filter);
    filter.connect(bedGain);
    bedGain.connect(this.ambienceBus);

    src.start(now);
    lfo.start(now);
    this.activeAmbience = { envType, src, lfo, bedGain, filter };
  }

  _stopAmbienceBed(fadeSec = 0.8) {
    const bed = this.activeAmbience;
    if (!bed) return;
    this.activeAmbience = null;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    try {
      bed.bedGain.gain.cancelScheduledValues(now);
      bed.bedGain.gain.setValueAtTime(Math.max(0.0001, bed.bedGain.gain.value), now);
      bed.bedGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
    } catch {
      // Silencio seguro
    }
    window.setTimeout(() => {
      try {
        bed.src.stop();
        bed.lfo.stop();
        bed.src.disconnect();
        bed.lfo.disconnect();
        bed.filter.disconnect();
        bed.bedGain.disconnect();
      } catch {
        // Ya detenido
      }
    }, Math.round(fadeSec * 1000) + 100);
  }

  /* ==================== BANDA SONORA DINÁMICA CON CROSSFADE SUAVE ==================== */

  setChapterContext(chapterId = null) {
    if (this.chapterContext === chapterId) return;
    this.chapterContext = chapterId;
    if (this.musicEnabled && this.activeMood && this.activeMood !== 'silencio' && this.activeMood !== 'menu') {
      this._crossfadeToMood(this.activeMood);
    }
  }

  _getChapterTint(moodKey) {
    if (moodKey === 'menu' || !this.chapterContext) {
      return { ratio: 1, cutoffMult: 1, waveOverride: null, envBed: 'breeze' };
    }
    const tint = CHAPTER_SOUND_TINTS[this.chapterContext];
    if (!tint) return { ratio: 1, cutoffMult: 1, waveOverride: null, envBed: 'breeze' };
    const ratio = Math.pow(2, (tint.semitones || 0) / 12);
    return {
      ratio,
      cutoffMult: tint.cutoffMult || 1,
      waveOverride: tint.waveOverride || null,
      envBed: tint.envBed || 'breeze'
    };
  }

  setAmbient(mood) {
    const aliasMap = { duelo: 'examen' };
    const normalized = aliasMap[mood] || mood;
    const isSilence = !normalized || normalized === 'silencio';
    this.desiredMood = isSilence ? 'silencio' : (AMBIENT_PROFILES[normalized] ? normalized : 'calma');

    if (!this.musicEnabled) return;

    if (this.desiredMood === 'silencio') {
      this._fadeOutLayer(this.activeLayer, 1.1);
      this._stopAmbienceBed(1.0);
      this.activeLayer = null;
      this.activeMood = null;
      return;
    }

    if (this.activeMood === this.desiredMood && this.activeLayer) {
      return;
    }

    this._crossfadeToMood(this.desiredMood);
  }

  _disposeLayer(layer) {
    if (!layer || layer.disposed) return;
    layer.disposed = true;
    if (layer.timer) {
      window.clearInterval(layer.timer);
      layer.timer = null;
    }
    for (const n of layer.nodes || []) {
      try {
        n.osc.stop();
        n.lfo.stop();
        n.osc.disconnect();
        n.lfo.disconnect();
      } catch {
        // Ya detenido
      }
    }
    try {
      layer.layerGain.disconnect();
      layer.filter.disconnect();
    } catch {
      // Ya desconectado
    }
    this.fadingLayers.delete(layer);
  }

  _fadeOutLayer(layer, durationSec = 1.35) {
    if (!layer || layer.disposed) return;
    if (layer.timer) {
      window.clearInterval(layer.timer);
      layer.timer = null;
    }
    this.fadingLayers.add(layer);

    if (!this.ctx) {
      this._disposeLayer(layer);
      return;
    }

    const now = this.ctx.currentTime;
    try {
      layer.layerGain.gain.cancelScheduledValues(now);
      layer.layerGain.gain.setValueAtTime(Math.max(0.0001, layer.layerGain.gain.value), now);
      layer.layerGain.gain.linearRampToValueAtTime(0.0001, now + durationSec);
    } catch {
      // Silencio seguro
    }

    window.setTimeout(() => {
      this._disposeLayer(layer);
    }, Math.round(durationSec * 1000) + 120);
  }

  _crossfadeToMood(moodKey) {
    const profile = AMBIENT_PROFILES[moodKey] || AMBIENT_PROFILES.calma;
    const ctx = this._ensureContext();
    if (!ctx) return;

    if (this.activeLayer) {
      this._fadeOutLayer(this.activeLayer, 1.35);
      this.activeLayer = null;
    }

    const tint = this._getChapterTint(moodKey);
    const now = ctx.currentTime;

    const envBed = profile.ambienceType === 'chapter' ? tint.envBed : profile.ambienceType;
    this._startAmbienceBed(envBed);

    const layerGain = ctx.createGain();
    layerGain.gain.setValueAtTime(0.0001, now);
    layerGain.gain.linearRampToValueAtTime(profile.volume, now + 1.5);
    layerGain.connect(this.musicBus);
    if (this.spaceSend) {
      layerGain.connect(this.spaceSend);
    }

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = Math.round(profile.cutoff * tint.cutoffMult);
    filter.Q.value = 0.78;
    filter.connect(layerGain);

    // Drones cálidos tipo chelo/pad con respiración LFO
    const nodes = profile.drone.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : (idx % 2 === 1 ? 'triangle' : 'sine');
      osc.frequency.value = freq * tint.ratio;
      gain.gain.value = idx === 0 ? 0.23 : idx === 1 ? 0.13 : 0.06;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.068 + idx * 0.025;
      lfoGain.gain.value = idx === 0 ? 0.026 : 0.016;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(now);
      lfo.start(now);
      return { osc, lfo, gain };
    });

    const layer = {
      moodKey,
      layerGain,
      filter,
      nodes,
      timer: null,
      stepIndex: 0,
      disposed: false
    };

    const pluckWave = tint.waveOverride || profile.pluckWave || 'triangle';
    layer.timer = window.setInterval(() => {
      if (layer.disposed || !this.musicEnabled || this.activeLayer !== layer || !this.ctx || this.ctx.state !== 'running') {
        return;
      }
      const noteFreq = profile.motif[layer.stepIndex % profile.motif.length] * tint.ratio;
      this._pluckHarpNote(layer.layerGain, noteFreq, profile.pluckGain, profile.pluckDecay || 2.5, pluckWave);

      if (profile.harmonicBell && layer.stepIndex % 2 === 0) {
        this._pluckHarpNote(layer.layerGain, noteFreq * 2, profile.pluckGain * 0.3, (profile.pluckDecay || 2.8) * 1.15, 'sine');
      }
      if (profile.pulseBass && layer.stepIndex % 2 === 0) {
        this._pluckHarpNote(layer.layerGain, (profile.pulseFreq || 73.42) * tint.ratio, profile.pluckGain * 0.7, 0.62, 'sine');
      }
      layer.stepIndex += 1;
    }, profile.intervalMs);

    this.activeLayer = layer;
    this.activeMood = moodKey;
  }

  _pluckHarpNote(targetGainNode, freq, peakGain = 0.08, decaySec = 2.4, waveType = 'triangle') {
    if (!this.ctx || !targetGainNode) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const harm = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();
    const harmGain = this.ctx.createGain();

    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, now);
    harm.type = 'sine';
    harm.frequency.setValueAtTime(freq * 2, now);
    harmGain.gain.value = 0.16;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + decaySec);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.032);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decaySec);

    osc.connect(filter);
    harm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(targetGainNode);

    osc.start(now);
    harm.start(now);
    osc.stop(now + decaySec + 0.05);
    harm.stop(now + decaySec + 0.05);
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = Boolean(enabled);
    if (this.musicEnabled) {
      if (this.desiredMood && this.desiredMood !== 'silencio') {
        this._crossfadeToMood(this.desiredMood);
      }
    } else {
      if (this.activeLayer) {
        this._fadeOutLayer(this.activeLayer, 0.65);
        this.activeLayer = null;
      }
      this._stopAmbienceBed(0.6);
      this.activeMood = null;
    }
    return this.musicEnabled;
  }

  toggleMusic() {
    return this.setMusicEnabled(!this.musicEnabled);
  }

  /* ==================== EFECTOS DE SONIDO ORGÁNICOS Y TÁCTILES (UI SFX) ==================== */

  playSfx(type = 'advance') {
    if (this.mutedAll || !this.sfxEnabled || this.sfxVolume <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const presets = {
      advance: { notes: [370, 440], dur: 0.12, vol: 0.022, wave: 'sine', step: 0.022, cutoff: 1200 },
      carousel: { notes: [392], dur: 0.085, vol: 0.02, wave: 'sine', step: 0, cutoff: 1100 },
      level_enter: { notes: [293.66, 440, 587.33], dur: 0.44, vol: 0.036, wave: 'triangle', step: 0.065, cutoff: 1600, space: true },
      term_popover: { notes: [523.25, 659.25, 783.99], dur: 0.34, vol: 0.03, wave: 'sine', step: 0.042, cutoff: 2200, space: true },
      choice: { notes: [440, 523.25], dur: 0.24, vol: 0.032, wave: 'triangle', step: 0.05, cutoff: 1450 },
      player_reply: { notes: [349.23, 440], dur: 0.18, vol: 0.024, wave: 'sine', step: 0.045, cutoff: 1150 },
      codice_open: { notes: [392, 587.33], dur: 0.28, vol: 0.03, wave: 'sine', step: 0.055, cutoff: 1700, space: true },
      codice_close: { notes: [523.25, 392], dur: 0.22, vol: 0.024, wave: 'sine', step: 0.048, cutoff: 1300 },
      quote: { notes: [587.33, 659.25, 880], dur: 0.52, vol: 0.034, wave: 'sine', step: 0.075, cutoff: 2100, space: true },
      correct: { notes: [440, 554.37, 659.25], dur: 0.38, vol: 0.038, wave: 'triangle', step: 0.06, cutoff: 1850, space: true },
      wrong: { notes: [277.18, 246.94], dur: 0.34, vol: 0.034, wave: 'sine', step: 0.09, cutoff: 900 },
      ending_real: { notes: [293.66, 440, 587.33, 739.99], dur: 0.78, vol: 0.042, wave: 'triangle', step: 0.105, cutoff: 2200, space: true },
      ending_neutral: { notes: [293.66, 349.23, 440], dur: 0.62, vol: 0.036, wave: 'sine', step: 0.095, cutoff: 1650, space: true },
      ending_malo: { notes: [293.66, 261.63, 220], dur: 0.68, vol: 0.036, wave: 'sine', step: 0.115, cutoff: 1050, space: true },
      achievement_unlock: { notes: [392, 493.88, 587.33, 783.99], dur: 0.66, vol: 0.034, wave: 'triangle', step: 0.072, cutoff: 2100, space: true },
      boss_intro: { notes: [196, 293.66, 392, 587.33], dur: 0.85, vol: 0.038, wave: 'triangle', step: 0.09, cutoff: 1650, space: true },
      relic_crack: { notes: [196, 155.56, 130.81], dur: 0.34, vol: 0.036, wave: 'triangle', step: 0.06, cutoff: 620 },
      boss_defeat_solemn: { notes: [293.66, 261.63, 233.08, 174.61], dur: 0.92, vol: 0.042, wave: 'triangle', step: 0.145, cutoff: 860, space: true },
      relic_complete_bronze: { notes: [293.66, 369.99, 440, 587.33], dur: 0.78, vol: 0.04, wave: 'triangle', step: 0.085, cutoff: 1850, space: true },
      relic_complete_silver: { notes: [329.63, 440, 523.25, 659.25], dur: 0.88, vol: 0.042, wave: 'triangle', step: 0.084, cutoff: 2150, space: true },
      relic_complete_gold: { notes: [293.66, 440, 554.37, 659.25, 880], dur: 0.94, vol: 0.044, wave: 'triangle', step: 0.084, cutoff: 2350, space: true },
      relic_complete_pure: { notes: [293.66, 440, 587.33, 739.99, 880, 1174.66], dur: 1.15, vol: 0.048, wave: 'triangle', step: 0.076, cutoff: 2800, space: true }
    };

    const p = presets[type] || presets.advance;
    p.notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = p.wave;
      osc.frequency.value = freq;
      filter.type = 'lowpass';
      filter.frequency.value = p.cutoff || 1500;
      const t = now + idx * p.step;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(p.vol, t + 0.016);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + p.dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      if (p.space && this.spaceSend) {
        gain.connect(this.spaceSend);
      }

      osc.start(t);
      osc.stop(t + p.dur + 0.04);
    });
  }

  /**
   * SFX táctil y contundente al cincelar una placa de piedra opaca del Jefe Final:
   * golpe seco de cincel sobre roca (ruido filtrado + cuerpo grave) seguido de un
   * matiz metálico en crescendo según los tramos liberados.
   */
  playBossBreakSfx(breakStageType = 'coastal_limestone', stepNumber = 1, totalSteps = 6) {
    if (this.mutedAll || !this.sfxEnabled || this.sfxVolume <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const materialProfiles = {
      coastal_limestone: { base: [293.66, 440, 587.33], wave: 'triangle', cutoff: 1900, crackHz: 195, noiseHz: 1550 },
      igneous_slag: { base: [246.94, 369.99, 554.37], wave: 'sawtooth', cutoff: 1450, crackHz: 150, noiseHz: 1150 },
      marble_illusion: { base: [329.63, 493.88, 659.25], wave: 'triangle', cutoff: 2350, crackHz: 255, noiseHz: 2050 },
      celestial_rings: { base: [293.66, 440, 659.25], wave: 'sine', cutoff: 2450, crackHz: 215, noiseHz: 1750 },
      wind_rock: { base: [349.23, 523.25, 698.46], wave: 'sine', cutoff: 2350, crackHz: 260, noiseHz: 1850 },
      harmonic_lattice: { base: [329.63, 493.88, 659.25], wave: 'triangle', cutoff: 2600, crackHz: 230, noiseHz: 1950 },
      four_root_locks: { base: [261.63, 392.0, 587.33], wave: 'triangle', cutoff: 2050, crackHz: 175, noiseHz: 1400 },
      nous_meteor: { base: [293.66, 440.0, 659.25], wave: 'triangle', cutoff: 2250, crackHz: 210, noiseHz: 1700 },
      atom_marble: { base: [329.63, 493.88, 659.25], wave: 'sine', cutoff: 2450, crackHz: 240, noiseHz: 1900 },
      portico_scale: { base: [277.18, 415.3, 622.25], wave: 'triangle', cutoff: 2150, crackHz: 195, noiseHz: 1550 },
      agora_compass: { base: [293.66, 440.0, 587.33], wave: 'triangle', cutoff: 2300, crackHz: 205, noiseHz: 1650 },
      academy_marble: { base: [261.63, 392.0, 523.25], wave: 'sine', cutoff: 2400, crackHz: 210, noiseHz: 1750 },
      lyceum_axis: { base: [293.66, 440.0, 659.25], wave: 'triangle', cutoff: 2250, crackHz: 200, noiseHz: 1620 },
      garden_limestone: { base: [329.63, 493.88, 659.25], wave: 'sine', cutoff: 2350, crackHz: 230, noiseHz: 1800 },
      stoa_granite: { base: [246.94, 369.99, 554.37], wave: 'triangle', cutoff: 1980, crackHz: 180, noiseHz: 1450 }
    };

    const prof = materialProfiles[breakStageType] || materialProfiles.coastal_limestone;
    const stepIdx = Math.min(6, Math.max(0, (Number(stepNumber) || 1) - 1));
    const ratio = Math.min(1, (Number(stepNumber) || 1) / Math.max(2, Number(totalSteps) || 6));
    const stepShift = Math.pow(1.059463, stepIdx);
    const crescendoGain = 0.032 + ratio * 0.022;
    const now = ctx.currentTime;

    // 1A. Golpe seco de piedra fracturándose (ruido filtrado pasa-banda de 95 ms)
    try {
      const sampleCount = Math.floor(ctx.sampleRate * 0.11);
      const noiseBuf = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < sampleCount; i += 1) {
        const env = Math.pow(1 - i / sampleCount, 2.2);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(prof.noiseHz, now);
      bp.Q.value = 1.4;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.linearRampToValueAtTime(0.088, now + 0.004);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.105);
      noiseSrc.connect(bp);
      bp.connect(nGain);
      nGain.connect(this.sfxBus);
      noiseSrc.start(now);
      noiseSrc.stop(now + 0.115);
    } catch {
      // Fallback seguro si el navegador restringe createBuffer
    }

    // 1B. Cuerpo grave de impacto de cincel/martillo sobre roca
    const crackOsc = ctx.createOscillator();
    const crackGain = ctx.createGain();
    crackOsc.type = 'triangle';
    crackOsc.frequency.setValueAtTime(prof.crackHz * 1.8, now);
    crackOsc.frequency.exponentialRampToValueAtTime(prof.crackHz * 0.36, now + 0.095);
    crackGain.gain.setValueAtTime(0.0001, now);
    crackGain.gain.linearRampToValueAtTime(0.068, now + 0.005);
    crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    crackOsc.connect(crackGain);
    crackGain.connect(this.sfxBus);
    crackOsc.start(now);
    crackOsc.stop(now + 0.14);

    // 2. Matiz metálico resonante en crescendo al quedar descubierto el amuleto
    prof.base.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = idx === 2 ? 'sine' : prof.wave;
      osc.frequency.value = f * stepShift;
      filter.type = 'lowpass';
      filter.frequency.value = prof.cutoff + ratio * 550;
      const t = now + 0.032 + idx * 0.044;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(crescendoGain, t + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.52);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      if (this.spaceSend) gain.connect(this.spaceSend);
      osc.start(t);
      osc.stop(t + 0.56);
    });
  }

  /**
   * Golpe torcido / fractura en falso al fallar una pregunta del Jefe Final.
   */
  playBossMissSfx() {
    if (this.mutedAll || !this.sfxEnabled || this.sfxVolume <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;

    // Ruido sordo de piedra golpeada en falso
    try {
      const sampleCount = Math.floor(ctx.sampleRate * 0.12);
      const buf = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < sampleCount; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / sampleCount, 1.8);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.setValueAtTime(420, now);
      lp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.072, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.115);
      src.connect(lp);
      lp.connect(g);
      g.connect(this.sfxBus);
      src.start(now);
      src.stop(now + 0.13);
    } catch {
      // noop
    }

    // Dos golpes graves descendentes apagados
    [174.61, 138.59].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.075);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.84, now + idx * 0.075 + 0.24);
      filter.type = 'lowpass';
      filter.frequency.value = 540;
      const t = now + idx * 0.075;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.044, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.31);
    });
  }

  /**
   * Acorde armónico ascendente único por fragmento forjado durante el Jefe Final.
   */
  playRelicFragmentSfx(stepNumber = 1) {
    if (this.mutedAll || !this.sfxEnabled || this.sfxVolume <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const scale = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0];
    const baseIdx = Math.max(0, Math.min(scale.length - 2, (Number(stepNumber) || 1) - 1));
    const notes = [scale[baseIdx], scale[baseIdx + 1], scale[Math.min(scale.length - 1, baseIdx + 2)]];
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = idx === 2 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      filter.type = 'lowpass';
      filter.frequency.value = 2100 + baseIdx * 140;
      const t = now + idx * 0.055;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.036, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.44);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      if (this.spaceSend) gain.connect(this.spaceSend);

      osc.start(t);
      osc.stop(t + 0.48);
    });
  }

  playCue(type = 'choice') {
    const map = {
      positive: 'correct',
      negative: 'wrong',
      term: 'term_popover',
      ending: 'ending_neutral'
    };
    this.playSfx(map[type] || type);
  }
}

export const audio = new LogosAudio();
