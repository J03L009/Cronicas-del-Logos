/**
 * Crónicas del Logos — Módulo de Persistencia Versionado (localStorage v3)
 * Incluye saneamiento automático ante versiones antiguas/corruptas y respaldo
 * completo de progreso (Exportar / Importar JSON o código) sin pérdida de datos.
 */

const STORAGE_KEY = 'cronicas_del_logos_v1';
const SCHEMA_VERSION = 4;

const VALID_MODES = new Set(['corta', 'media', 'profunda']);
const VALID_VOICE_MODES = new Set(['indie', 'speech']);
const VALID_TEXT_SIZES = new Set(['normal', 'large']);
const VALID_TYPE_SPEEDS = new Set(['slow', 'normal', 'instant']);
const VALID_RELIC_TIERS = new Set(['none', 'bronze', 'silver', 'gold', 'pure-gold']);
const RELIC_TIER_RANK = { none: 0, bronze: 1, silver: 2, gold: 3, 'pure-gold': 4 };
const CHAPTER_THEME_MAP = {
  filosofia_cap01_tales: 'menu_tales',
  fil_02_heraclito: 'menu_heraclito',
  fil_03_parmenides: 'menu_parmenides',
  fil_04_anaximandro: 'menu_anaximandro',
  fil_05_anaximenes: 'menu_anaximenes',
  fil_06_pitagoras: 'menu_pitagoras',
  fil_07_empedocles: 'menu_empedocles',
  fil_08_anaxagoras: 'menu_anaxagoras',
  fil_09_democrito: 'menu_democrito',
  fil_10_protagoras: 'menu_protagoras',
  fil_11_socrates: 'menu_socrates',
  fil_12_platon: 'menu_platon',
  fil_13_aristoteles: 'menu_aristoteles',
  fil_14_epicuro: 'menu_epicuro',
  fil_15_zenon: 'menu_zenon'
};

function clampUnit(val, fallback) {
  if (val === null || val === undefined || val === '' || typeof val === 'boolean') {
    return fallback;
  }
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1, Math.round(n * 100) / 100));
}

function createDefaultState() {
  return {
    version: SCHEMA_VERSION,
    player: {
      name: '',
      avatarId: 'viajero_clasico',
      aiNoticeAccepted: false,
      tutorialCompleted: false
    },
    achievements: {
      unlocked: {},
      amulets: {},
      menuThemes: {
        archivo_clasico: true
      },
      equippedMenuTheme: 'archivo_clasico',
      equippedTitle: null,
      stats: {
        termsConsulted: 0,
        mapOpened: false
      }
    },
    settings: {
      voiceMode: 'speech', // 'speech' (Web Speech API) | 'indie' (Web Audio API)
      voiceEnabled: true,
      voiceAutoRead: true,
      voiceAutoAdvance: false,
      narratorVoiceEnabled: true,
      characterVoiceEnabled: true,
      narratorVoicePreset: 'cronista_clasico',
      narratorIndieTimbre: 'pergamino_grave',
      musicEnabled: true,
      sfxEnabled: true,
      musicVolume: 0.62,
      sfxVolume: 0.76,
      voiceVolume: 0.95,
      mutedAll: false,
      voiceSpeechMigrated: true,
      textSize: 'normal', // 'normal' | 'large'
      typeSpeed: 'normal', // 'slow' | 'normal' | 'instant'
      reducedMotion: false,
      testMode: false
    },
    chapters: {}
  };
}

function createDefaultChapterRecord() {
  return {
    currentNodeId: null,
    currentSintonia: 50,
    currentMode: 'profunda',
    visitedNodes: [],
    discoveredTerms: [],
    discoveredQuotes: [],
    bestSintonia: 0,
    endingsUnlocked: {
      malo: false,
      neutral: false,
      real: false
    },
    extraScenesUnlocked: false,
    cgUnlocked: false,
    contrasteWon: false,
    bossBestScore: null,
    relicTier: 'none',
    bossMastered100: false,
    completedCount: 0,
    lastPlayedAt: null
  };
}

function sanitizeStringArray(arr) {
  if (!Array.isArray(arr)) return [];
  const out = [];
  const seen = new Set();
  for (const item of arr) {
    if (typeof item === 'string' && item.trim() && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function sanitizeChapterRecord(raw) {
  const base = createDefaultChapterRecord();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return base;
  }

  const numSint = Number(raw.currentSintonia);
  const numBest = Number(raw.bestSintonia);
  const numCompleted = Number(raw.completedCount);
  const rawEndings = (raw.endingsUnlocked && typeof raw.endingsUnlocked === 'object' && !Array.isArray(raw.endingsUnlocked))
    ? raw.endingsUnlocked
    : {};

  let bossBestScore = null;
  if (raw.bossBestScore && typeof raw.bossBestScore === 'object' && !Array.isArray(raw.bossBestScore)) {
    const correct = Number(raw.bossBestScore.correct);
    const total = Number(raw.bossBestScore.total);
    const percent = Number(raw.bossBestScore.percent);
    if (Number.isFinite(correct) && Number.isFinite(total) && total > 0) {
      bossBestScore = {
        correct: Math.max(0, Math.min(total, Math.round(correct))),
        total: Math.max(1, Math.round(total)),
        percent: Number.isFinite(percent)
          ? Math.max(0, Math.min(100, Math.round(percent)))
          : Math.round((Math.max(0, correct) / total) * 100)
      };
    }
  }

  const realUnlocked = Boolean(rawEndings.real);
  const bossMastered100 = Boolean(raw.bossMastered100 || (bossBestScore && bossBestScore.percent >= 100));
  let relicTier = VALID_RELIC_TIERS.has(raw.relicTier) ? raw.relicTier : 'none';
  if (bossMastered100 && relicTier !== 'pure-gold') {
    relicTier = 'gold';
  } else if (relicTier === 'none' && bossBestScore && bossBestScore.total > 0) {
    relicTier = bossBestScore.percent >= 57 ? 'silver' : 'bronze';
  }

  return {
    currentNodeId: typeof raw.currentNodeId === 'string' && raw.currentNodeId.trim() ? raw.currentNodeId.trim() : null,
    currentSintonia: Number.isFinite(numSint) ? Math.max(0, Math.min(100, Math.round(numSint))) : base.currentSintonia,
    currentMode: VALID_MODES.has(raw.currentMode) ? raw.currentMode : base.currentMode,
    visitedNodes: sanitizeStringArray(raw.visitedNodes),
    discoveredTerms: sanitizeStringArray(raw.discoveredTerms),
    discoveredQuotes: sanitizeStringArray(raw.discoveredQuotes),
    bestSintonia: Number.isFinite(numBest) ? Math.max(0, Math.min(100, Math.round(numBest))) : 0,
    endingsUnlocked: {
      malo: Boolean(rawEndings.malo),
      neutral: Boolean(rawEndings.neutral),
      real: realUnlocked
    },
    extraScenesUnlocked: Boolean(raw.extraScenesUnlocked || realUnlocked),
    cgUnlocked: Boolean(raw.cgUnlocked || realUnlocked),
    contrasteWon: Boolean(raw.contrasteWon),
    bossBestScore,
    relicTier,
    bossMastered100,
    completedCount: Number.isFinite(numCompleted) && numCompleted > 0 ? Math.floor(numCompleted) : 0,
    lastPlayedAt: typeof raw.lastPlayedAt === 'string' ? raw.lastPlayedAt : null
  };
}

function sanitizeRootState(parsed) {
  const def = createDefaultState();
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return def;
  }

  const rawPlayer = (parsed.player && typeof parsed.player === 'object' && !Array.isArray(parsed.player))
    ? parsed.player
    : {};
  const rawSettings = (parsed.settings && typeof parsed.settings === 'object' && !Array.isArray(parsed.settings))
    ? parsed.settings
    : {};
  const rawChapters = (parsed.chapters && typeof parsed.chapters === 'object' && !Array.isArray(parsed.chapters))
    ? parsed.chapters
    : {};
  const rawAch = (parsed.achievements && typeof parsed.achievements === 'object' && !Array.isArray(parsed.achievements))
    ? parsed.achievements
    : {};
  const rawUnlocked = (rawAch.unlocked && typeof rawAch.unlocked === 'object' && !Array.isArray(rawAch.unlocked))
    ? rawAch.unlocked
    : {};
  const cleanUnlocked = {};
  for (const [k, v] of Object.entries(rawUnlocked)) {
    if (typeof k === 'string' && k.trim() && v) {
      cleanUnlocked[k.trim()] = typeof v === 'string' ? v : new Date().toISOString();
    }
  }
  const rawAmulets = (rawAch.amulets && typeof rawAch.amulets === 'object' && !Array.isArray(rawAch.amulets))
    ? rawAch.amulets
    : {};
  const cleanAmulets = {};
  for (const [aid, entry] of Object.entries(rawAmulets)) {
    if (typeof aid === 'string' && aid.trim() && entry && typeof entry === 'object') {
      const tierVal = VALID_RELIC_TIERS.has(entry.tier) && entry.tier !== 'none' ? entry.tier : 'bronze';
      cleanAmulets[aid.trim()] = {
        chapterId: typeof entry.chapterId === 'string' ? entry.chapterId : '',
        tier: tierVal,
        unlockedAt: typeof entry.unlockedAt === 'string' ? entry.unlockedAt : new Date().toISOString()
      };
    }
  }
  const rawStats = (rawAch.stats && typeof rawAch.stats === 'object' && !Array.isArray(rawAch.stats))
    ? rawAch.stats
    : {};
  const cleanTermsConsulted = Number(rawStats.termsConsulted);

  const rawMenuThemes = (rawAch.menuThemes && typeof rawAch.menuThemes === 'object' && !Array.isArray(rawAch.menuThemes))
    ? rawAch.menuThemes
    : {};
  const cleanMenuThemes = { archivo_clasico: true };
  for (const [tid, val] of Object.entries(rawMenuThemes)) {
    if (typeof tid === 'string' && tid.trim() && val) {
      cleanMenuThemes[tid.trim()] = typeof val === 'string' ? val : true;
    }
  }
  const chapters = {};
  for (const [key, val] of Object.entries(rawChapters)) {
    if (typeof key === 'string' && key.trim()) {
      const chRec = sanitizeChapterRecord(val);
      chapters[key] = chRec;
      // Retro-compatibilidad: si el capítulo ya tiene amuleto forjado o buena sintonía (>= 70%), desbloquea su fondo de menú
      const autoThemeId = CHAPTER_THEME_MAP[key];
      if (autoThemeId && (chRec.relicTier !== 'none' || chRec.bestSintonia >= 70 || chRec.endingsUnlocked.real)) {
        if (!cleanMenuThemes[autoThemeId]) {
          cleanMenuThemes[autoThemeId] = true;
        }
      }
    }
  }
  const rawEquippedTheme = typeof rawAch.equippedMenuTheme === 'string' && rawAch.equippedMenuTheme.trim()
    ? rawAch.equippedMenuTheme.trim()
    : 'archivo_clasico';
  const safeEquippedTheme = (cleanMenuThemes[rawEquippedTheme] || Boolean(rawSettings.testMode))
    ? rawEquippedTheme
    : 'archivo_clasico';

  const isPreV4 = !Number.isFinite(Number(parsed.version)) || Number(parsed.version) < 4;
  const needsVoiceUpgrade = isPreV4 || rawSettings.voiceSpeechMigrated !== true;
  const rawVoiceVol = clampUnit(rawSettings.voiceVolume, def.settings.voiceVolume);
  const safeVoiceVol = needsVoiceUpgrade
    ? Math.max(0.92, rawVoiceVol <= 0.01 ? def.settings.voiceVolume : rawVoiceVol)
    : rawVoiceVol;
  const safeVoiceMode = needsVoiceUpgrade
    ? 'speech'
    : (VALID_VOICE_MODES.has(rawSettings.voiceMode) ? rawSettings.voiceMode : def.settings.voiceMode);

  return {
    version: SCHEMA_VERSION,
    player: {
      name: typeof rawPlayer.name === 'string' ? rawPlayer.name.trim().slice(0, 24) : '',
      avatarId: typeof rawPlayer.avatarId === 'string' && rawPlayer.avatarId.trim()
        ? rawPlayer.avatarId.trim().slice(0, 32)
        : 'viajero_clasico',
      aiNoticeAccepted: Boolean(rawPlayer.aiNoticeAccepted),
      tutorialCompleted: Boolean(rawPlayer.tutorialCompleted)
    },
    achievements: {
      unlocked: cleanUnlocked,
      amulets: cleanAmulets,
      menuThemes: cleanMenuThemes,
      equippedMenuTheme: safeEquippedTheme,
      equippedTitle: typeof rawAch.equippedTitle === 'string' && rawAch.equippedTitle.trim()
        ? rawAch.equippedTitle.trim().slice(0, 40)
        : null,
      stats: {
        termsConsulted: Number.isFinite(cleanTermsConsulted) && cleanTermsConsulted > 0
          ? Math.floor(cleanTermsConsulted)
          : 0,
        mapOpened: Boolean(rawStats.mapOpened)
      }
    },
    settings: {
      voiceMode: safeVoiceMode,
      voiceEnabled: needsVoiceUpgrade ? true : rawSettings.voiceEnabled !== false,
      voiceAutoRead: needsVoiceUpgrade ? true : rawSettings.voiceAutoRead !== false,
      voiceAutoAdvance: Boolean(rawSettings.voiceAutoAdvance),
      narratorVoiceEnabled: needsVoiceUpgrade ? true : rawSettings.narratorVoiceEnabled !== false,
      characterVoiceEnabled: needsVoiceUpgrade ? true : rawSettings.characterVoiceEnabled !== false,
      narratorVoicePreset: typeof rawSettings.narratorVoicePreset === 'string' && rawSettings.narratorVoicePreset.trim()
        ? rawSettings.narratorVoicePreset.trim()
        : def.settings.narratorVoicePreset,
      narratorIndieTimbre: typeof rawSettings.narratorIndieTimbre === 'string' && rawSettings.narratorIndieTimbre.trim()
        ? rawSettings.narratorIndieTimbre.trim()
        : def.settings.narratorIndieTimbre,
      musicEnabled: rawSettings.musicEnabled !== undefined ? Boolean(rawSettings.musicEnabled) : def.settings.musicEnabled,
      sfxEnabled: rawSettings.sfxEnabled !== false,
      musicVolume: clampUnit(rawSettings.musicVolume, def.settings.musicVolume),
      sfxVolume: clampUnit(rawSettings.sfxVolume, def.settings.sfxVolume),
      voiceVolume: safeVoiceVol,
      mutedAll: needsVoiceUpgrade ? false : Boolean(rawSettings.mutedAll),
      voiceSpeechMigrated: true,
      textSize: VALID_TEXT_SIZES.has(rawSettings.textSize) ? rawSettings.textSize : def.settings.textSize,
      typeSpeed: VALID_TYPE_SPEEDS.has(rawSettings.typeSpeed) ? rawSettings.typeSpeed : def.settings.typeSpeed,
      reducedMotion: Boolean(rawSettings.reducedMotion),
      testMode: Boolean(rawSettings.testMode)
    },
    chapters
  };
}

class LogosStorage {
  constructor() {
    this.data = this._load();
  }

  _load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const sanitized = sanitizeRootState(parsed);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
      } catch {
        // Ignora fallo de cuota
      }
      return sanitized;
    } catch {
      const fresh = createDefaultState();
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      } catch {
        // Ignora fallo de cuota
      }
      return fresh;
    }
  }

  _save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignora fallo de cuota o modo privado
    }
  }

  exportBackupJson() {
    const payload = {
      app: 'CronicasDelLogos',
      exportedAt: new Date().toISOString(),
      ...this.data
    };
    return JSON.stringify(payload, null, 2);
  }

  importBackupJson(rawText) {
    if (!rawText || typeof rawText !== 'string') {
      return { ok: false, message: 'No se proporcionó un respaldo válido.' };
    }
    try {
      const parsed = JSON.parse(rawText.trim());
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ok: false, message: 'El formato del respaldo no es compatible.' };
      }
      if (!parsed.player && !parsed.chapters && !parsed.settings) {
        return { ok: false, message: 'El archivo no contiene datos de Crónicas del Logos.' };
      }
      this.data = sanitizeRootState(parsed);
      this._save();
      return { ok: true, message: 'Progreso importado correctamente.', state: this.data };
    } catch {
      return { ok: false, message: 'El texto o archivo JSON tiene un error de formato.' };
    }
  }

  getPlayer() {
    return { ...this.data.player };
  }

  setAiNoticeAccepted(accepted = true) {
    this.data.player.aiNoticeAccepted = Boolean(accepted);
    this._save();
    return this.getPlayer();
  }

  setTutorialCompleted(completed = true) {
    this.data.player.tutorialCompleted = Boolean(completed);
    this._save();
    return this.getPlayer();
  }

  setPlayerName(name) {
    const cleaned = String(name || '').trim().slice(0, 24);
    this.data.player.name = cleaned;
    this._save();
    return this.getPlayer();
  }

  setPlayerAvatar(avatarId = 'viajero_clasico') {
    const cleaned = String(avatarId || 'viajero_clasico').trim().slice(0, 32) || 'viajero_clasico';
    this.data.player.avatarId = cleaned;
    this._save();
    return this.getPlayer();
  }

  getAchievements() {
    const ach = this.data.achievements || createDefaultState().achievements;
    return {
      unlocked: { ...(ach.unlocked || {}) },
      amulets: { ...(ach.amulets || {}) },
      menuThemes: { archivo_clasico: true, ...(ach.menuThemes || {}) },
      equippedMenuTheme: ach.equippedMenuTheme || 'archivo_clasico',
      equippedTitle: ach.equippedTitle || null,
      stats: {
        termsConsulted: Number(ach.stats?.termsConsulted || 0),
        mapOpened: Boolean(ach.stats?.mapOpened)
      }
    };
  }

  unlockMenuTheme(themeId) {
    if (!themeId || typeof themeId !== 'string') return false;
    if (!this.data.achievements) {
      this.data.achievements = createDefaultState().achievements;
    }
    if (!this.data.achievements.menuThemes) {
      this.data.achievements.menuThemes = { archivo_clasico: true };
    }
    if (this.data.achievements.menuThemes[themeId]) return false;
    this.data.achievements.menuThemes[themeId] = new Date().toISOString();
    this._save();
    return true;
  }

  getUnlockedMenuThemes() {
    return { archivo_clasico: true, ...(this.data.achievements?.menuThemes || {}) };
  }

  setEquippedMenuTheme(themeId = 'archivo_clasico', { allowPreview = false } = {}) {
    if (!this.data.achievements) {
      this.data.achievements = createDefaultState().achievements;
    }
    const unlocked = this.getUnlockedMenuThemes();
    const target = (themeId && (unlocked[themeId] || allowPreview)) ? themeId : 'archivo_clasico';
    this.data.achievements.equippedMenuTheme = target;
    this._save();
    return target;
  }

  getEquippedMenuTheme() {
    return this.data.achievements?.equippedMenuTheme || 'archivo_clasico';
  }

  unlockAmulet(amuletId, chapterId, tier = 'bronze') {
    if (!amuletId) return false;
    if (!this.data.achievements) {
      this.data.achievements = createDefaultState().achievements;
    }
    if (!this.data.achievements.amulets) {
      this.data.achievements.amulets = {};
    }
    const safeTier = VALID_RELIC_TIERS.has(tier) && tier !== 'none' ? tier : 'bronze';
    const existing = this.data.achievements.amulets[amuletId];
    const nextRank = RELIC_TIER_RANK[safeTier] || 1;
    const prevRank = existing ? (RELIC_TIER_RANK[existing.tier] || 0) : 0;
    if (!existing || nextRank > prevRank) {
      this.data.achievements.amulets[amuletId] = {
        chapterId: String(chapterId || existing?.chapterId || ''),
        tier: safeTier,
        unlockedAt: existing?.unlockedAt || new Date().toISOString()
      };
      this._save();
      return true;
    }
    return false;
  }

  getUnlockedAmulets() {
    return { ...(this.data.achievements?.amulets || {}) };
  }

  unlockAchievement(sealId) {
    if (!sealId) return false;
    if (!this.data.achievements) {
      this.data.achievements = createDefaultState().achievements;
    }
    if (this.data.achievements.unlocked[sealId]) return false;
    this.data.achievements.unlocked[sealId] = new Date().toISOString();
    this._save();
    return true;
  }

  setEquippedTitle(titleText = null) {
    if (!this.data.achievements) {
      this.data.achievements = createDefaultState().achievements;
    }
    const cleaned = typeof titleText === 'string' && titleText.trim()
      ? titleText.trim().slice(0, 40)
      : null;
    this.data.achievements.equippedTitle = cleaned;
    this._save();
    return this.getAchievements();
  }

  recordTermConsulted() {
    if (!this.data.achievements) {
      this.data.achievements = createDefaultState().achievements;
    }
    this.data.achievements.stats.termsConsulted = Number(this.data.achievements.stats.termsConsulted || 0) + 1;
    this._save();
    return this.getAchievements();
  }

  recordMapOpened() {
    if (!this.data.achievements) {
      this.data.achievements = createDefaultState().achievements;
    }
    if (!this.data.achievements.stats.mapOpened) {
      this.data.achievements.stats.mapOpened = true;
      this._save();
    }
    return this.getAchievements();
  }

  getSettings() {
    return { ...this.data.settings };
  }

  updateSettings(partial) {
    this.data.settings = sanitizeRootState({
      ...this.data,
      settings: { ...this.data.settings, ...partial }
    }).settings;
    this._save();
    return this.getSettings();
  }

  getChapter(chapterId) {
    if (!chapterId || !this.data.chapters[chapterId]) {
      return createDefaultChapterRecord();
    }
    return sanitizeChapterRecord(this.data.chapters[chapterId]);
  }

  _ensureChapter(chapterId) {
    this.data.chapters[chapterId] = sanitizeChapterRecord(this.data.chapters[chapterId]);
    return this.data.chapters[chapterId];
  }

  markChapterDiscovered(chapterId) {
    if (!chapterId) return null;
    const rec = this._ensureChapter(chapterId);
    if (!rec.lastPlayedAt) {
      rec.lastPlayedAt = new Date().toISOString();
      this._save();
    }
    return rec;
  }

  saveProgress(chapterId, { nodeId, sintonia, visitedNodes, mode }) {
    const rec = this._ensureChapter(chapterId);
    rec.currentNodeId = nodeId;
    rec.currentSintonia = Math.max(0, Math.min(100, Math.round(sintonia)));
    if (mode && VALID_MODES.has(mode)) rec.currentMode = mode;
    if (Array.isArray(visitedNodes)) {
      rec.visitedNodes = sanitizeStringArray(visitedNodes);
    }
    if (rec.currentSintonia > rec.bestSintonia) {
      rec.bestSintonia = rec.currentSintonia;
    }
    rec.lastPlayedAt = new Date().toISOString();
    this._save();
    return this.getChapter(chapterId);
  }

  clearActiveRun(chapterId, mode = null) {
    const rec = this._ensureChapter(chapterId);
    rec.currentNodeId = null;
    rec.currentSintonia = 50;
    if (mode && VALID_MODES.has(mode)) rec.currentMode = mode;
    this._save();
  }

  registerDiscoveredTerms(chapterId, termIds) {
    if (!Array.isArray(termIds) || termIds.length === 0) return [];
    const rec = this._ensureChapter(chapterId);
    const existing = new Set(rec.discoveredTerms || []);
    const newlyAdded = [];
    for (const id of termIds) {
      if (id && !existing.has(id)) {
        existing.add(id);
        newlyAdded.push(id);
      }
    }
    if (newlyAdded.length > 0) {
      rec.discoveredTerms = Array.from(existing);
      this._save();
    }
    return newlyAdded;
  }

  registerDiscoveredQuotes(chapterId, quoteIds) {
    if (!Array.isArray(quoteIds) || quoteIds.length === 0) return [];
    const rec = this._ensureChapter(chapterId);
    const existing = new Set(rec.discoveredQuotes || []);
    const newlyAdded = [];
    for (const id of quoteIds) {
      if (id && !existing.has(id)) {
        existing.add(id);
        newlyAdded.push(id);
      }
    }
    if (newlyAdded.length > 0) {
      rec.discoveredQuotes = Array.from(existing);
      this._save();
    }
    return newlyAdded;
  }

  recordEnding(chapterId, endingType, finalSintonia) {
    const rec = this._ensureChapter(chapterId);
    const cleanSintonia = Math.max(0, Math.min(100, Math.round(finalSintonia)));
    const normalizedType = endingType === 'bad' ? 'malo' : endingType;

    // Acumulación independiente en localStorage v4: jamás sobrescribe otros finales ya obtenidos
    if (normalizedType === 'malo' || normalizedType === 'neutral' || normalizedType === 'real') {
      rec.endingsUnlocked[normalizedType] = true;
    }
    if (normalizedType === 'real') {
      rec.extraScenesUnlocked = true;
      rec.cgUnlocked = true;
    }
    if (cleanSintonia > (rec.bestSintonia || 0)) {
      rec.bestSintonia = cleanSintonia;
    }
    rec.completedCount = (rec.completedCount || 0) + 1;
    rec.currentNodeId = null;
    rec.lastPlayedAt = new Date().toISOString();

    // Desbloqueo automático del Fondo Maestro de Filosofía al completar los 15/15 capítulos en cualquier desenlace
    const philosophyIds = Object.keys(CHAPTER_THEME_MAP);
    const allPhilosophyDone = philosophyIds.length > 0 && philosophyIds.every((id) => {
      const ch = this.data.chapters[id];
      return Boolean(ch && ((ch.completedCount || 0) > 0 || ch.endingsUnlocked?.real || ch.endingsUnlocked?.neutral || ch.endingsUnlocked?.malo));
    });
    if (allPhilosophyDone) {
      if (!this.data.achievements) this.data.achievements = createDefaultState().achievements;
      if (!this.data.achievements.menuThemes) this.data.achievements.menuThemes = { archivo_clasico: true };
      if (!this.data.achievements.menuThemes.master_filosofia) {
        this.data.achievements.menuThemes.master_filosofia = new Date().toISOString();
      }
    }
    this._save();
    return this.getChapter(chapterId);
  }

  recordContrasteWin(chapterId) {
    const rec = this._ensureChapter(chapterId);
    rec.contrasteWon = true;
    this._save();
    return this.getChapter(chapterId);
  }

  recordBossScore(chapterId, correct, total, { passed = false, tier = 'none' } = {}) {
    const rec = this._ensureChapter(chapterId);
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    const prev = rec.bossBestScore;
    let changed = false;

    if (!prev || percent > prev.percent || (percent === prev.percent && correct > prev.correct)) {
      rec.bossBestScore = { correct, total, percent };
      changed = true;
    }

    const nextTier = VALID_RELIC_TIERS.has(tier) ? tier : (percent >= 100 ? 'gold' : (passed ? 'silver' : 'bronze'));
    if ((RELIC_TIER_RANK[nextTier] || 0) > (RELIC_TIER_RANK[rec.relicTier] || 0)) {
      rec.relicTier = nextTier;
      changed = true;
    }

    if (percent >= 100 && (nextTier === 'gold' || nextTier === 'pure-gold') && !rec.bossMastered100) {
      rec.bossMastered100 = true;
      if ((RELIC_TIER_RANK[rec.relicTier] || 0) < RELIC_TIER_RANK.gold) {
        rec.relicTier = 'gold';
      }
      changed = true;
    }

    if (passed && (rec.completedCount || 0) < 1) {
      rec.completedCount = 1;
      changed = true;
    }

    if (changed) {
      rec.lastPlayedAt = new Date().toISOString();
      this._save();
    }
    return this.getChapter(chapterId);
  }

  getGlobalSummary() {
    const ids = Object.keys(this.data.chapters);
    let totalEndings = 0;
    let totalCgs = 0;
    let bestSintonia = null;
    let bestExam = null;

    for (const id of ids) {
      const rec = this.getChapter(id);
      if (rec.endingsUnlocked.malo) totalEndings += 1;
      if (rec.endingsUnlocked.neutral) totalEndings += 1;
      if (rec.endingsUnlocked.real) totalEndings += 1;
      if (rec.cgUnlocked || rec.endingsUnlocked.real) totalCgs += 1;

      if (rec.bestSintonia > 0 && (bestSintonia === null || rec.bestSintonia > bestSintonia)) {
        bestSintonia = rec.bestSintonia;
      }
      if (rec.bossBestScore && (bestExam === null || rec.bossBestScore.percent > bestExam.percent)) {
        bestExam = rec.bossBestScore;
      }
    }

    return {
      totalEndings,
      totalCgs,
      bestSintonia,
      bestExam
    };
  }

  resetAllData({ preserveName = false } = {}) {
    const prevName = preserveName ? (this.data.player?.name || '') : '';
    const fresh = createDefaultState();
    fresh.player.aiNoticeAccepted = true;
    fresh.player.tutorialCompleted = true;
    fresh.player.name = prevName;
    this.data = fresh;
    this._save();
    return this.data;
  }

  // [QA_TEMP_UNLOCK_START]
  hasQaBackup() {
    try {
      return Boolean(window.localStorage.getItem('cronicas_logos_qa_backup_v4'));
    } catch {
      return false;
    }
  }

  saveQaBackupIfMissing() {
    try {
      if (!window.localStorage.getItem('cronicas_logos_qa_backup_v4')) {
        window.localStorage.setItem('cronicas_logos_qa_backup_v4', JSON.stringify(this.data));
        return true;
      }
    } catch {
      // Sin almacenamiento disponible
    }
    return false;
  }

  applyQaUnlockAll({
    chapters = [],
    amulets = [],
    menuThemes = [],
    sealIds = [],
    extraQuotesByChapter = {}
  } = {}) {
    this.saveQaBackupIfMissing();
    const now = new Date().toISOString();

    if (!this.data.achievements) {
      this.data.achievements = createDefaultState().achievements;
    }
    if (!this.data.achievements.unlocked) this.data.achievements.unlocked = {};
    if (!this.data.achievements.amulets) this.data.achievements.amulets = {};
    if (!this.data.achievements.menuThemes) this.data.achievements.menuThemes = { archivo_clasico: true };
    if (!this.data.achievements.stats) this.data.achievements.stats = { termsConsulted: 0, mapOpened: false };

    chapters.forEach((ch) => {
      const chId = typeof ch === 'string' ? ch : ch?.id;
      if (!chId) return;
      const rec = this._ensureChapter(chId);
      rec.endingsUnlocked = { malo: true, neutral: true, real: true };
      rec.bestSintonia = 100;
      rec.currentSintonia = 100;
      rec.extraScenesUnlocked = true;
      rec.cgUnlocked = true;
      rec.contrasteWon = true;
      rec.bossBestScore = { correct: 7, total: 7, percent: 100 };
      rec.relicTier = 'gold';
      rec.bossMastered100 = true;
      rec.completedCount = Math.max(1, rec.completedCount || 1);
      rec.lastPlayedAt = now;

      if (ch && Array.isArray(ch.termIds) && ch.termIds.length > 0) {
        const mergedTerms = new Set([...(rec.discoveredTerms || []), ...ch.termIds]);
        rec.discoveredTerms = Array.from(mergedTerms);
      }

      const quotesToAdd = [
        ...(ch && Array.isArray(ch.quoteIds) ? ch.quoteIds : []),
        ...(extraQuotesByChapter[chId] ? [extraQuotesByChapter[chId]] : [])
      ].filter(Boolean);
      if (quotesToAdd.length > 0) {
        const mergedQuotes = new Set([...(rec.discoveredQuotes || []), ...quotesToAdd]);
        rec.discoveredQuotes = Array.from(mergedQuotes);
      }
    });

    amulets.forEach((am) => {
      if (!am || !am.id) return;
      this.data.achievements.amulets[am.id] = {
        chapterId: am.chapterId || '',
        tier: 'gold',
        unlockedAt: now
      };
    });

    menuThemes.forEach((t) => {
      const tid = typeof t === 'string' ? t : t?.id;
      if (tid) this.data.achievements.menuThemes[tid] = true;
    });

    sealIds.forEach((sid) => {
      if (sid && !this.data.achievements.unlocked[sid]) {
        this.data.achievements.unlocked[sid] = now;
      }
    });

    this.data.achievements.stats.termsConsulted = Math.max(60, this.data.achievements.stats.termsConsulted || 0);
    this.data.achievements.stats.mapOpened = true;
    this.data.settings.testMode = true;
    this.data.player.aiNoticeAccepted = true;
    this.data.player.tutorialCompleted = true;

    this._save();
    return this.data;
  }

  restoreQaBackup() {
    let raw = null;
    try {
      raw = window.localStorage.getItem('cronicas_logos_qa_backup_v4');
    } catch {
      raw = null;
    }

    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        this.data = sanitizeRootState(parsed);
        window.localStorage.removeItem('cronicas_logos_qa_backup_v4');
        this._save();
        return { restored: true, state: this.data };
      } catch {
        try {
          window.localStorage.removeItem('cronicas_logos_qa_backup_v4');
        } catch {
          // Silencio seguro
        }
      }
    }

    this.resetAllData({ preserveName: true });
    return { restored: false, state: this.data };
  }
  // [QA_TEMP_UNLOCK_END]
}

export const storage = new LogosStorage();
