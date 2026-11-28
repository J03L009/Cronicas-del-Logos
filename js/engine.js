/**
 * Crónicas del Logos — Motor Modular de Novela Visual RPG
 * Máquina de estados: WELCOME (Aviso IA + Nombre) -> TITLE -> SELECTOR (9 Materias -> Capítulos) -> VN -> ENDING -> BOSS.
 * Soporta:
 *  - Nombre editable desde Menú Principal y Ajustes con interpolación moderada de {nombre}
 *  - 9 materias con logotipos SVG propios, Literatura independiente, palabras clave, Escena Extra y orden cronológico
 *  - Escenarios vivos intercambiables por `fondoId` (p. ej. puerto_mileto, muelle_atardecer)
 *  - Diagramas progresivos paso a paso por `diagramaId` y `diagramaPaso` (o avance automático consecutivo)
 *  - Ambientes sonoros dinámicos por capítulo/escena (calma, tension, solemne, examen, silencio) + SFX sutiles + voces coherentes
 *  - Frases célebres en escena y Códice, regla de 3 finales (<50%, 50%-90%, >90% + Escena Extra) y Jefe Final variado
 */

import { storage } from './storage.js';
import { audio } from './audio.js';
import { fetchCsvObjects, splitPipeList, parseSkipMap } from './csv.js';
import { createHorizontalCarousel, enableSubCarouselDrag } from './carousel.js';
import { CharacterPresenceController } from './lipSync.js';
import {
  CHAPTER_NARRATIVE_THREADS,
  CHAPTER_CG_META,
  EXTRA_SCENE_QUOTES,
  renderLogosMapSvg
} from './archiveViews.js';
import {
  getExtraCinematicScript,
  renderExtraCinemaMotifSvg,
  // [QA_TEMP_UNLOCK_START]
  EXTRA_CINEMATIC_SCRIPTS
  // [QA_TEMP_UNLOCK_END]
} from './extraCinematic.js';
import { CHAPTER_VISUAL_THEMES } from './portraits.js';
import {
  preloadChapterBackground,
  applyBackgroundToStage,
  applySelectorBackdrop,
  clearSelectorBackdrop,
  preloadSelectorNeighborBackgrounds,
  renderEditorialCoverMarkup,
  resolveBackgroundConfig,
  resolveChapterCover,
  resolveSubjectCover
} from './backgrounds.js';
import { getChapterLoaderTheme } from './chapterLoaders.js';
import {
  ARCHIVE_SEALS,
  buildAchievementEvalContext,
  computeMastery150,
  evaluateAndUnlockSeals,
  getBossMasterySealForChapter,
  getSealById,
  renderMastery150BarHtml,
  renderParchmentQuoteHtml
} from './achievements.js';
import {
  evaluateBossAmuletOutcome,
  getAllBossAmulets,
  getBossArenaConfig,
  renderAmuletSvg,
  renderBossBreakStageSvg,
  renderBossIntroEmblemSvg,
  renderBossParticlesHtml,
  renderDefeatBuriedSealSvg,
  renderGrandSealSvg,
  renderRelicSvg,
  toRomanFragment
} from './boss.js';
import {
  MENU_THEMES,
  PROFILE_AVATARS,
  getMenuThemeById,
  getMenuThemeForChapter,
  getProfileAvatarById,
  renderAnimatedMenuThemeMarkup
} from './menuThemes.js';
import { renderDiegeticExample, resolveDiegeticExampleForNode } from './examples.js';
import { TutorialController } from './tutorial.js';
import {
  getIcon,
  getConceptIcon,
  getSubjectLogo,
  hydrateIcons,
  renderScene,
  renderCoverScene,
  renderJoniaBanner,
  renderDiagram,
  renderCharacter,
  bindPortraitFallbacks,
  updateCharacterExpression,
  normalizeExpression,
  preloadCharacterExpressions,
  getExpressionLabel
} from './art.js';

const SCREEN_IDS = {
  WELCOME: 'screen-welcome',
  TITLE: 'screen-title',
  SELECTOR: 'screen-selector',
  VN: 'screen-vn',
  ENDING: 'screen-ending',
  BOSS: 'screen-boss'
};

const READING_MODE_DEFAULTS = {
  corta: {
    etiqueta: 'Lectura corta',
    etiquetaCorta: '2 preguntas · Sin Final Real',
    resumen: 'Recorrido ágil · Duelo de 2 preguntas · Final Real requiere Lectura profunda',
    preguntasJefe: 2,
    permiteFinalReal: false,
    escalaSintonia: 1.4,
    incluirPrologo: [0, 2],
    saltarNodos: {}
  },
  media: {
    etiqueta: 'Lectura media',
    etiquetaCorta: '4 preguntas · Sin Final Real',
    resumen: 'Recorrido intermedio · Duelo de 4 preguntas · Final Real requiere Lectura profunda',
    preguntasJefe: 4,
    permiteFinalReal: false,
    escalaSintonia: 1.15,
    incluirPrologo: [0, 1, 2],
    saltarNodos: {}
  },
  profunda: {
    etiqueta: 'Lectura profunda',
    etiquetaCorta: '6 preguntas · Final Real',
    resumen: 'Recorrido completo · Duelo de 6 preguntas · Único modo con Final Real',
    preguntasJefe: 6,
    permiteFinalReal: true,
    escalaSintonia: 1,
    incluirPrologo: [0, 1, 2],
    saltarNodos: {}
  }
};

class LogosEngine {
  constructor() {
    this.manifest = null;
    this.chapterCache = new Map();
    this.allChapters = [];
    this.activeSubjectId = null;
    this.selectorView = 'subjects'; // 'subjects' | 'chapters'
    this.activeChapter = null;
    this.selectedReadingMode = 'profunda'; // 'corta' | 'media' | 'profunda'
    this.codiceTab = 'terms'; // 'terms' | 'quotes'
    this.codiceFilter = 'all'; // 'all' | chapterId

    this.vn = {
      mode: 'story', // 'prologo' | 'story' | 'ending' | 'extra'
      readingMode: 'profunda',
      blockedRealByMode: false,
      nodeId: null,
      currentNode: null,
      sequenceList: [],
      sequenceIndex: 0,
      endingType: null,
      sintonia: 50,
      visitedNodes: new Set(),
      currentSceneId: null,
      currentCharId: null,
      activeDiagramId: null,
      activeDiagramStep: 0,
      history: [],
      stepCounter: 0,
      modeChoicePlan: new Map(),
      pendingEval: null,
      currentEval: null,
      lineRenderToken: 0,
      typewriterDone: false,
      speechDone: false
    };

    this.typewriter = {
      timer: null,
      isTyping: false,
      segments: [],
      segIndex: 0,
      charIndex: 0,
      onComplete: null
    };

    this.boss = {
      questions: [],
      index: 0,
      correct: 0,
      playerHp: 100,
      bossHp: 100,
      answered: false
    };

    this.toastTimer = null;
    this.sintoniaToastTimer = null;
    this.microTipTimer = null;
    this.autoAdvanceTimer = null;
    this.chapterIntroTimer = null;
    this.chapterIntroFinishCb = null;
    this.tutorial = null;
    this.activePopoverTermId = null;
    this.headphonesDismissed = false;
    this._resumeWelcomeAfterTutorial = false;
    this.shownMicroTips = new Set();
    this.subjectsCarousel = null;
    this.chaptersCarousel = null;
    this.sealsFilter = 'all';
    this.achievementQueue = [];
    this.achievementToastTimer = null;
    this.presence = new CharacterPresenceController();
    this.currentScreen = SCREEN_IDS.TITLE;
    this.dom = {};
  }

  async init() {
    this._cacheDom();
    hydrateIcons(document);
    this.presence.attach(this.dom.stageCharacter);

    const settings = storage.getSettings();
    const playerInit = storage.getPlayer();
    audio.configure({
      voiceMode: settings.voiceMode || 'speech',
      voiceEnabled: settings.voiceEnabled !== false,
      voiceAutoRead: settings.voiceAutoRead !== false,
      voiceAutoAdvance: Boolean(settings.voiceAutoAdvance),
      narratorVoiceEnabled: settings.narratorVoiceEnabled !== false,
      characterVoiceEnabled: settings.characterVoiceEnabled !== false,
      narratorVoicePreset: settings.narratorVoicePreset || 'cronista_clasico',
      narratorIndieTimbre: settings.narratorIndieTimbre || 'pergamino_grave',
      musicEnabled: settings.musicEnabled !== false,
      sfxEnabled: settings.sfxEnabled !== false,
      musicVolume: typeof settings.musicVolume === 'number' ? settings.musicVolume : 0.62,
      sfxVolume: typeof settings.sfxVolume === 'number' ? settings.sfxVolume : 0.76,
      voiceVolume: typeof settings.voiceVolume === 'number' ? settings.voiceVolume : 0.95,
      mutedAll: Boolean(settings.mutedAll),
      playerName: playerInit.name || ''
    });
    this._applyReadingComfort(settings);
    this._syncVolumeSliders(settings);
    this.tutorial = new TutorialController({
      overlayEl: this.dom.tutorialOverlay,
      onTermDemoClick: (defObj) => this._openTermPopoverFromObj(defObj),
      onComplete: () => {
        storage.setTutorialCompleted(true);
        if (this._resumeWelcomeAfterTutorial) {
          this._resumeWelcomeAfterTutorial = false;
          const p = storage.getPlayer();
          if (!p.aiNoticeAccepted) {
            this._showWelcomeStep('ai');
            this.setScreen(SCREEN_IDS.WELCOME);
          } else if (!p.name) {
            this._showWelcomeStep('name');
            this.setScreen(SCREEN_IDS.WELCOME);
          }
        }
      },
      interpolateFn: (txt) => this._interpolatePlain(txt),
      playSfx: (sfx) => audio.playSfx(sfx)
    });
    audio.onSpeechStateChange((state) => {
      this._syncVoicePlaybackButtons();
      this.presence.setVoiceSpeaking(state === 'speaking');
    });
    audio.onVoicesChanged(() => this._populateNarratorVoiceSelect());
    this._syncAudioButtons();
    this._syncVoicePlaybackButtons();
    this._populateNarratorVoiceSelect();

    const coverArt = renderEditorialCoverMarkup();
    this.dom.welcomeBgArt.innerHTML = coverArt;
    this._applyTitleMenuTheme();
    if (this.dom.joniaBannerArt) {
      this.dom.joniaBannerArt.innerHTML = `
        <div class="jonia-feature-card__crest" aria-hidden="true">
          <svg viewBox="0 0 260 96" fill="none" stroke="currentColor" stroke-width="1.1">
            <circle cx="212" cy="48" r="36" stroke-opacity="0.22" stroke-dasharray="3 4"/>
            <circle cx="212" cy="48" r="24" stroke-opacity="0.35"/>
            <polygon points="212,28 228,60 196,60" stroke-opacity="0.45" fill="currentColor" fill-opacity="0.08"/>
            <line x1="12" y1="78" x2="150" y2="78" stroke-opacity="0.22"/>
          </svg>
        </div>
      `;
    }

    this._bindEvents();
    this._bindCoverParallax();

    try {
      await this._loadCatalogFromCsv();
      await this._preloadAvailableChapters();
      this._checkAchievements({ silent: true });
      this._refreshTitleStats();
      this._refreshPlayerIdentity();
      this._renderSubjectsGrid();
      // [QA_TEMP_UNLOCK_START]
      this._bindQaTempControls();
      // [QA_TEMP_UNLOCK_END]

      if (this.allChapters.length > 0) {
        this.activeChapter = this.allChapters[0];
        this._applyChapterTheme(this.activeChapter.colorAcento || this.activeChapter.temaColor);
      }
    } catch (err) {
      this._showGlobalToast('Error al cargar el catálogo de crónicas.');
      console.error('[Crónicas del Logos] Error en inicialización:', err);
    }

    this._routeInitialScreen();
    this._showHeadphonesGate();
  }

  _showHeadphonesGate() {
    if (!this.dom.headphonesGate || this.headphonesDismissed) return;
    this.dom.headphonesGate.hidden = false;
  }

  _dismissHeadphonesGate() {
    this.headphonesDismissed = true;
    audio.unlockAudio();
    if (this.dom.headphonesGate) {
      this.dom.headphonesGate.classList.add('is-leaving');
      window.setTimeout(() => {
        this.dom.headphonesGate.hidden = true;
        this.dom.headphonesGate.classList.remove('is-leaving');
      }, 240);
    }
    audio.playSfx('level_enter');

    // Tutorial obligatorio inmediato para todo jugador nuevo (tutorialCompleted !== true)
    const player = storage.getPlayer();
    if (player.tutorialCompleted !== true && this.tutorial) {
      this._resumeWelcomeAfterTutorial = !player.aiNoticeAccepted || !player.name;
      if (this.currentScreen !== SCREEN_IDS.TITLE) {
        this.setScreen(SCREEN_IDS.TITLE);
      }
      window.setTimeout(() => {
        if (storage.getPlayer().tutorialCompleted !== true && this.tutorial && !this.tutorial.isOpen) {
          this.tutorial.open(0, { mandatory: true });
        }
      }, 260);
    }
  }

  _routeInitialScreen() {
    const player = storage.getPlayer();
    if (!player.aiNoticeAccepted) {
      this._showWelcomeStep('ai');
      this.setScreen(SCREEN_IDS.WELCOME);
      return;
    }
    if (!player.name) {
      this._showWelcomeStep('name');
      this.setScreen(SCREEN_IDS.WELCOME);
      return;
    }
    this.setScreen(SCREEN_IDS.TITLE);
  }

  _showWelcomeStep(step) {
    const isAi = step === 'ai';
    this.dom.welcomeStepAi.hidden = !isAi;
    this.dom.welcomeStepName.hidden = isAi;
    this.dom.welcomeStepPill.textContent = isAi ? 'Paso 1 de 2' : 'Paso 2 de 2';
    if (this.dom.welcomeDot1) this.dom.welcomeDot1.classList.toggle('welcome-dot--active', isAi);
    if (this.dom.welcomeDot2) this.dom.welcomeDot2.classList.toggle('welcome-dot--active', !isAi);
    this.dom.welcomeNameError.hidden = true;
    if (!isAi) {
      window.setTimeout(() => this.dom.inputPlayerName.focus(), 120);
    }
  }

  _cacheDom() {
    const q = (id) => document.getElementById(id);
    this.dom = {
      appShell: q('app-shell'),
      headphonesGate: q('headphones-gate'),
      btnAcceptHeadphones: q('btn-accept-headphones'),
      btnTitleTutorial: q('btn-title-tutorial'),
      btnTitleSeals: q('btn-title-seals'),
      statSealsCount: q('stat-seals-count'),
      selectorBgCue: q('selector-bg-cue'),

      // Welcome
      welcomeBgArt: q('welcome-bg-art'),
      welcomeStepPill: q('welcome-step-pill'),
      welcomeDot1: q('welcome-dot-1'),
      welcomeDot2: q('welcome-dot-2'),
      welcomeStepAi: q('welcome-step-ai'),
      welcomeStepName: q('welcome-step-name'),
      btnAcceptAi: q('btn-accept-ai'),
      inputPlayerName: q('input-player-name'),
      welcomeNameError: q('welcome-name-error'),

      // Title
      titleBgArt: q('title-bg-art'),
      joniaBannerArt: q('jonia-banner-art'),
      joniaFeatureCard: q('jonia-feature-card'),
      joniaEraPill: q('jonia-era-pill'),
      joniaCardTitle: q('jonia-card-title'),
      joniaCardSub: q('jonia-card-sub'),
      playerNameBar: q('player-name-bar'),
      titlePlayerAvatar: q('title-player-avatar'),
      titlePlayerName: q('title-player-name'),
      titlePlayerHonorific: q('title-player-honorific'),
      btnEditNameInline: q('btn-edit-name-inline'),
      statTotalEndings: q('stat-total-endings'),
      statBestSintonia: q('stat-best-sintonia'),
      statBestExam: q('stat-best-exam'),
      btnTitleSettings: q('btn-title-settings'),
      btnTitleSettingsTile: q('btn-title-settings-tile'),
      btnTitleMap: q('btn-title-map'),
      btnTitleGallery: q('btn-title-gallery'),
      btnEnterSelector: q('btn-enter-selector'),
      btnEnterSelectorTitle: q('btn-enter-selector-title'),
      btnEnterSelectorSub: q('btn-enter-selector-sub'),
      btnTitleCodice: q('btn-title-codice'),

      // Selector (2 pasos: carrusel de materias -> carrusel de capítulos)
      screenSelector: q('screen-selector'),
      selectorBackdrop: q('selector-backdrop'),
      selectorBackdropMedia: q('selector-backdrop-media'),
      selectorBackdropAura: q('selector-backdrop-aura'),
      selectorTapRipple: q('selector-tap-ripple'),
      btnSelectorBack: q('btn-selector-back'),
      btnSelectorMap: q('btn-selector-map'),
      btnSelectorSettings: q('btn-selector-settings'),
      selectorHeading: q('selector-heading'),
      selectorSubtitle: q('selector-subtitle'),
      selectorSubjectsView: q('selector-subjects-view'),
      subjectsCounter: q('subjects-counter'),
      subjectsTestmodePill: q('subjects-testmode-pill'),
      subjectsGrid: q('subjects-grid'),
      btnSubjectsPrev: q('btn-subjects-prev'),
      btnSubjectsNext: q('btn-subjects-next'),
      subjectsDots: q('subjects-dots'),
      selectorChaptersView: q('selector-chapters-view'),
      chaptersSubjectBanner: q('chapters-subject-banner'),
      chaptersEraLabel: q('chapters-era-label'),
      chaptersCounter: q('chapters-counter'),
      chaptersTestmodePill: q('chapters-testmode-pill'),
      chapterList: q('chapter-list'),
      btnChaptersPrev: q('btn-chapters-prev'),
      btnChaptersNext: q('btn-chapters-next'),
      chaptersDots: q('chapters-dots'),

      // VN
      screenVn: q('screen-vn'),
      btnVnMenu: q('btn-vn-menu'),
      btnVnRestart: q('btn-vn-restart'),
      btnVnCodice: q('btn-vn-codice'),
      btnVnPrev: q('btn-vn-prev'),
      btnVnVoicePlay: q('btn-vn-voice-play'),
      btnVnVoiceRepeat: q('btn-vn-voice-repeat'),
      btnVnAutoToggle: q('btn-vn-auto-toggle'),
      codiceBadgeDot: q('codice-badge-dot'),
      hudSintoniaVal: q('hud-sintonia-val'),
      hudSintoniaFill: q('hud-sintonia-fill'),
      hudSintoniaBarWrap: q('hud-sintonia-bar-wrap'),
      vnStage: q('vn-stage'),
      stageBg: q('stage-bg'),
      stageAtmosphere: q('stage-atmosphere'),
      stageCharacter: q('stage-character'),
      stageDiagram: q('stage-diagram'),
      vnChapterIntro: q('vn-chapter-intro'),
      chapterIntroBg: q('chapter-intro-bg'),
      chapterIntroMotif: q('chapter-intro-motif'),
      chapterIntroPortrait: q('chapter-intro-portrait'),
      chapterIntroEpigraph: q('chapter-intro-epigraph'),
      chapterIntroKicker: q('chapter-intro-kicker'),
      chapterIntroTitle: q('chapter-intro-title'),
      chapterIntroTagline: q('chapter-intro-tagline'),
      chapterIntroBridge: q('chapter-intro-bridge'),
      btnSkipChapterIntro: q('btn-skip-chapter-intro'),
      vnSceneTag: q('vn-scene-tag'),
      vnModeTag: q('vn-mode-tag'),
      vnExtraTag: q('vn-extra-tag'),
      sintoniaToast: q('sintonia-toast'),
      vnSpeakerPill: q('vn-speaker-pill'),
      vnSpeakerName: q('vn-speaker-name'),
      vnSpeakerExpr: q('vn-speaker-expr'),
      vnNodeCounter: q('vn-node-counter'),
      dialogueCard: q('dialogue-card'),
      dialogueScroll: q('dialogue-scroll'),
      dialogueEvalNote: q('dialogue-eval-note'),
      dialogueEvalBadge: q('dialogue-eval-badge'),
      dialogueEvalDelta: q('dialogue-eval-delta'),
      dialogueEvalText: q('dialogue-eval-text'),
      dialogueAside: q('dialogue-aside'),
      dialogueQuoteBanner: q('dialogue-quote-banner'),
      dialogueQuoteText: q('dialogue-quote-text'),
      dialogueQuoteAuthor: q('dialogue-quote-author'),
      dialogueQuoteSeal: q('dialogue-quote-seal'),
      dialogueText: q('dialogue-text'),
      dialogueFooter: q('dialogue-footer'),
      dialogueHint: q('dialogue-hint'),
      dialogueCaret: q('dialogue-caret'),
      choicesPanel: q('choices-panel'),

      // Ending
      btnEndingSelector: q('btn-ending-selector'),
      btnEndingCodice: q('btn-ending-codice'),
      endingChapterName: q('ending-chapter-name'),
      endingSealCard: q('ending-seal-card'),
      endingSealIcon: q('ending-seal-icon'),
      endingTierBadge: q('ending-tier-badge'),
      endingTitle: q('ending-title'),
      endingSummary: q('ending-summary'),
      endingParchmentWrap: q('ending-parchment-wrap'),
      endingSintoniaVal: q('ending-sintonia-val'),
      endingCodiceVal: q('ending-codice-val'),
      endingUnlockedVal: q('ending-unlocked-val'),
      endingRuleNote: q('ending-rule-note'),
      endingBridgeNote: q('ending-bridge-note'),
      endingCgReward: q('ending-cg-reward'),
      endingCgArt: q('ending-cg-art'),
      endingCgTitle: q('ending-cg-title'),
      btnEndingOpenGallery: q('btn-ending-open-gallery'),
      btnStartBoss: q('btn-start-boss'),
      btnPlayExtras: q('btn-play-extras'),
      btnReplayChapter: q('btn-replay-chapter'),
      btnReturnSelector: q('btn-return-selector'),

      // Boss + Contraste del Logos + Reliquia Fragmentada + Cortinilla
      screenBoss: q('screen-boss'),
      bossBody: q('boss-body'),
      bossArenaBgImg: q('boss-arena-bg-img'),
      bossParticlesHost: q('boss-particles-host'),
      bossHeading: q('boss-heading'),
      btnBossExit: q('btn-boss-exit'),
      bossSubtitle: q('boss-subtitle'),
      bossArenaCard: q('boss-arena-card'),
      bossAvatar: q('boss-avatar'),
      bossName: q('boss-name'),
      bossQCounter: q('boss-q-counter'),
      bossHpFill: q('boss-hp-fill'),
      playerHpText: q('player-hp-text'),
      playerHpFill: q('player-hp-fill'),
      bossRelicHud: q('boss-relic-hud'),
      bossRelicSvgWrap: q('boss-relic-svg-wrap'),
      bossRelicCount: q('boss-relic-count'),
      bossSealTitleLabel: q('boss-seal-title-label'),
      bossForgePill: q('boss-forge-pill'),
      bossFinalReveal: q('boss-final-reveal'),
      bossFinalRevealBadge: q('boss-final-reveal-badge'),
      bossFinalRevealSvg: q('boss-final-reveal-svg'),
      bossFinalRevealTitle: q('boss-final-reveal-title'),
      bossFinalRevealIdea: q('boss-final-reveal-idea'),
      bossFinalRevealThemeNotice: q('boss-final-reveal-theme-notice'),
      btnSkipBossReveal: q('btn-skip-boss-reveal'),
      bossVerdictModal: q('boss-verdict-modal'),
      bossVerdictBackdrop: q('boss-verdict-backdrop'),
      bossVerdictCard: q('boss-verdict-card'),
      bossVerdictVisual: q('boss-verdict-visual'),
      bossVerdictHeader: q('boss-verdict-header'),
      bossVerdictIcon: q('boss-verdict-icon'),
      bossVerdictTitle: q('boss-verdict-title'),
      bossVerdictPill: q('boss-verdict-pill'),
      bossVerdictBody: q('boss-verdict-body'),
      btnBossVerdictContinue: q('btn-boss-verdict-continue'),
      btnBossVerdictSecondary: q('btn-boss-verdict-secondary'),
      btnBossEquipMenuTheme: q('btn-boss-equip-menu-theme'),
      settingsAvatarGrid: q('settings-avatar-grid'),
      settingsMenuThemesGrid: q('settings-menu-themes-grid'),
      settingsEquippedThemeLabel: q('settings-equipped-theme-label'),
      bossIntroCurtain: q('boss-intro-curtain'),
      bossIntroEmblem: q('boss-intro-emblem'),
      bossIntroKicker: q('boss-intro-kicker'),
      bossIntroTitle: q('boss-intro-title'),
      bossIntroSub: q('boss-intro-sub'),
      bossIntroRelic: q('boss-intro-relic'),
      btnSkipBossIntro: q('btn-skip-boss-intro'),
      bossQuestionWrap: q('boss-question-wrap'),
      bossExamTag: q('boss-exam-tag'),
      bossExamTopic: q('boss-exam-topic'),
      bossQuestionText: q('boss-question-text'),
      bossOptions: q('boss-options'),
      bossFeedback: q('boss-feedback'),
      bossFeedbackHeader: q('boss-feedback-header'),
      bossFeedbackBody: q('boss-feedback-body'),
      btnBossNext: q('btn-boss-next'),
      bossContrasteCard: q('boss-contraste-card'),
      bossContrasteParadox: q('boss-contraste-paradox'),
      bossContrasteConcepts: q('boss-contraste-concepts'),
      bossContrasteFeedback: q('boss-contraste-feedback'),
      bossContrasteFbHead: q('boss-contraste-fb-head'),
      bossContrasteFbBody: q('boss-contraste-fb-body'),
      btnContrasteFinish: q('btn-contraste-finish'),
      bossResultCard: q('boss-result-card'),
      bossResultShowcase: q('boss-result-showcase'),
      bossResultBurst: q('boss-result-burst'),
      bossResultRelic: q('boss-result-relic'),
      bossResultBadge: q('boss-result-badge'),
      bossResultRelicName: q('boss-result-relic-name'),
      bossResultAmuletIdea: q('boss-result-amulet-idea'),
      bossResultTitle: q('boss-result-title'),
      bossResultSummary: q('boss-result-summary'),
      bossResultReward: q('boss-result-reward'),
      bossResScore: q('boss-res-score'),
      bossResPct: q('boss-res-pct'),
      bossResBest: q('boss-res-best'),
      btnBossOpenParchment: q('btn-boss-open-parchment'),
      btnBossOpenAmulets: q('btn-boss-open-amulets'),
      btnBossOpenExtra: q('btn-boss-open-extra'),
      btnBossRetry: q('btn-boss-retry'),
      btnBossCodice: q('btn-boss-codice'),
      btnBossReturn: q('btn-boss-return'),

      // Modal Códice
      modalCodice: q('modal-codice'),
      codiceModalTitle: q('codice-modal-title'),
      codiceCountLabel: q('codice-count-label'),
      tabCodiceTerms: q('tab-codice-terms'),
      tabCodiceQuotes: q('tab-codice-quotes'),
      codiceFilterBar: q('codice-filter-bar'),
      codiceList: q('codice-list'),
      btnCloseCodice: q('btn-close-codice'),

      // Modal Ajustes (4 pestañas internas)
      modalSettings: q('modal-settings'),
      btnCloseSettings: q('btn-close-settings'),
      settingsTabs: q('settings-tabs'),
      settingsModalBody: q('settings-modal-body'),
      formSettingsName: q('form-settings-name'),
      inputSettingsName: q('input-settings-name'),
      settingsNameError: q('settings-name-error'),
      settingsEquippedTitleLabel: q('settings-equipped-title-label'),
      settingsTitlesList: q('settings-titles-list'),
      settingsNarratorVoiceCard: q('settings-narrator-voice-card'),
      selectNarratorVoice: q('select-narrator-voice'),
      selectIndieTimbre: q('select-indie-timbre'),
      btnTestNarratorVoice: q('btn-test-narrator-voice'),
      btnTestCharacterVoice: q('btn-test-character-voice'),
      btnToggleAutoRead: q('btn-toggle-autoread'),
      btnToggleAutoAdvance: q('btn-toggle-autoadvance'),
      btnToggleNarratorVoice: q('btn-toggle-narrator-voice'),
      btnToggleCharacterVoice: q('btn-toggle-character-voice'),
      btnToggleMuteAll: q('btn-toggle-mute-all'),
      btnToggleReducedMotion: q('btn-toggle-reduced-motion'),
      btnExportDownload: q('btn-export-download'),
      btnExportCopy: q('btn-export-copy'),
      btnImportToggle: q('btn-import-toggle'),
      inputImportFile: q('input-import-file'),
      settingsImportPanel: q('settings-import-panel'),
      btnImportPickFile: q('btn-import-pick-file'),
      inputImportCode: q('input-import-code'),
      btnImportApply: q('btn-import-apply'),
      btnResetProgress: q('btn-reset-progress'),
      settingsResetConfirm: q('settings-reset-confirm'),
      btnResetCancel: q('btn-reset-cancel'),
      btnResetConfirm: q('btn-reset-confirm'),
      btnToggleSfx: q('btn-toggle-sfx'),
      btnToggleTestMode: q('btn-toggle-testmode'),
      rangeVolMusic: q('range-vol-music'),
      valVolMusic: q('val-vol-music'),
      rangeVolSfx: q('range-vol-sfx'),
      valVolSfx: q('val-vol-sfx'),
      rangeVolVoice: q('range-vol-voice'),
      valVolVoice: q('val-vol-voice'),
      btnSettingsSeals: q('btn-settings-seals'),
      btnSettingsTutorial: q('btn-settings-tutorial'),
      settingsVoiceDualDesc: q('settings-voice-dual-desc'),
      chapterIntroPhrase: q('chapter-intro-phrase'),
      chapterIntroStatus: q('chapter-intro-status'),
      chapterIntroStatusText: q('chapter-intro-status-text'),
      chapterIntroBarFill: q('chapter-intro-bar-fill'),

      // Sala de Sellos (Logros), Lector de Pergamino y Aviso Ceremonial
      modalSeals: q('modal-seals'),
      btnCloseSeals: q('btn-close-seals'),
      sealsCountLabel: q('seals-count-label'),
      sealsProfileIdentity: q('seals-profile-identity'),
      btnUnequipTitle: q('btn-unequip-title'),
      sealsProgressFill: q('seals-progress-fill'),
      sealsFilterBar: q('seals-filter-bar'),
      sealsList: q('seals-list'),
      parchmentReader: q('parchment-reader'),
      parchmentReaderTitle: q('parchment-reader-title'),
      parchmentReaderBody: q('parchment-reader-body'),
      btnCloseParchment: q('btn-close-parchment'),
      achievementToast: q('achievement-toast'),
      achievementToastSeal: q('achievement-toast-seal'),
      achievementToastTitle: q('achievement-toast-title'),
      achievementToastReward: q('achievement-toast-reward'),

      // Tutorial Interactivo y Popover de Palabra Naranja
      tutorialOverlay: q('tutorial-overlay'),
      termPopover: q('term-popover'),
      termPopoverCard: q('term-popover-card'),
      termPopoverScroll: q('term-popover-scroll'),
      termPopoverTitle: q('term-popover-title'),
      termPopoverEtym: q('term-popover-etym'),
      termPopoverAuthor: q('term-popover-author'),
      termPopoverDef: q('term-popover-def'),
      termPopoverDetail: q('term-popover-detail'),
      termPopoverDetailText: q('term-popover-detail-text'),
      btnTermPopoverDetail: q('btn-term-popover-detail'),
      termPopoverDetailBtnLabel: q('term-popover-detail-btn-label'),
      btnTermPopoverCodice: q('btn-term-popover-codice'),
      btnTermPopoverClose: q('btn-term-popover-close'),

      // Modal Mapa del Logos
      modalMap: q('modal-map'),
      btnCloseMap: q('btn-close-map'),
      mapProgressLabel: q('map-progress-label'),
      logosMapCanvas: q('logos-map-canvas'),
      logosMapDetail: q('logos-map-detail'),
      logosMapDisciplines: q('logos-map-disciplines'),

      // Modal Galería del Archivo + Visor CG
      modalGallery: q('modal-gallery'),
      btnCloseGallery: q('btn-close-gallery'),
      galleryCountLabel: q('gallery-count-label'),
      galleryTrack: q('gallery-track'),
      btnGalleryPrev: q('btn-gallery-prev'),
      btnGalleryNext: q('btn-gallery-next'),
      galleryDots: q('gallery-dots'),
      galleryCounter: q('gallery-counter'),
      cgLightbox: q('cg-lightbox'),
      btnCloseLightbox: q('btn-close-lightbox'),
      cgLightboxArt: q('cg-lightbox-art'),
      cgLightboxTitle: q('cg-lightbox-title'),
      cgLightboxText: q('cg-lightbox-text'),

      microTip: q('micro-tip'),
      globalToast: q('global-toast')
    };
  }

  _bindEvents() {
    // Pantalla inicial de Audífonos + desbloqueo limpio de AudioContext
    if (this.dom.btnAcceptHeadphones) {
      this.dom.btnAcceptHeadphones.addEventListener('click', () => this._dismissHeadphonesGate());
    }

    // Botones de Guía / Tutorial interactivo
    if (this.dom.btnTitleTutorial) {
      this.dom.btnTitleTutorial.addEventListener('click', () => {
        audio.playSfx('choice');
        if (this.tutorial) this.tutorial.open(0);
      });
    }
    if (this.dom.btnSettingsSeals) {
      this.dom.btnSettingsSeals.addEventListener('click', () => {
        this.closeSettings();
        this.openSealsModal('all');
      });
    }
    if (this.dom.btnTitleSeals) {
      this.dom.btnTitleSeals.addEventListener('click', () => {
        this.openSealsModal('all');
      });
    }
    if (this.dom.btnCloseSeals) {
      this.dom.btnCloseSeals.addEventListener('click', () => this.closeSealsModal());
    }
    if (this.dom.modalSeals) {
      this.dom.modalSeals.addEventListener('click', (ev) => {
        if (ev.target === this.dom.modalSeals) this.closeSealsModal();
      });
    }
    if (this.dom.btnUnequipTitle) {
      this.dom.btnUnequipTitle.addEventListener('click', () => {
        storage.setEquippedTitle(null);
        this._refreshPlayerIdentity();
        this._renderSealsModal();
        audio.playSfx('advance');
        this._showGlobalToast('Título retirado del perfil');
      });
    }
    if (this.dom.sealsFilterBar) {
      this.dom.sealsFilterBar.querySelectorAll('[data-seals-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.sealsFilter = btn.getAttribute('data-seals-filter') || 'all';
          audio.playSfx('advance');
          this._renderSealsModal();
        });
      });
    }
    if (this.dom.btnCloseParchment) {
      this.dom.btnCloseParchment.addEventListener('click', () => this.closeParchmentReader());
    }
    if (this.dom.parchmentReader) {
      this.dom.parchmentReader.addEventListener('click', (ev) => {
        if (ev.target === this.dom.parchmentReader) this.closeParchmentReader();
      });
    }
    if (this.dom.achievementToast) {
      this.dom.achievementToast.addEventListener('click', () => {
        this._dismissAchievementToast();
      });
    }
    if (this.dom.btnSettingsTutorial) {
      this.dom.btnSettingsTutorial.addEventListener('click', () => {
        this.closeSettings();
        this.setScreen(SCREEN_IDS.TITLE);
        audio.playSfx('choice');
        if (this.tutorial) this.tutorial.open(0);
      });
    }

    // Popover instantáneo de palabra naranja (<span class="term">)
    if (this.dom.btnTermPopoverClose) {
      this.dom.btnTermPopoverClose.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._closeTermPopover();
      });
    }
    if (this.dom.termPopoverCard) {
      this.dom.termPopoverCard.addEventListener('click', (ev) => {
        ev.stopPropagation();
      });
    }
    if (this.dom.btnTermPopoverDetail) {
      this.dom.btnTermPopoverDetail.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._toggleTermPopoverDetail();
      });
    }
    if (this.dom.termPopover) {
      this.dom.termPopover.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (ev.target === this.dom.termPopover) {
          this._closeTermPopover();
        }
      });
    }
    if (this.dom.btnTermPopoverCodice) {
      this.dom.btnTermPopoverCodice.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const tid = this.activePopoverTermId;
        this._closeTermPopover();
        this.openCodice({ tab: 'terms', focusId: tid });
      });
    }

    // Sliders de volumen independiente en Ajustes
    const bindVolumeSlider = (sliderEl, valEl, channel, settingKey) => {
      if (!sliderEl) return;
      sliderEl.addEventListener('input', () => {
        const pct = Math.max(0, Math.min(100, Number(sliderEl.value) || 0));
        if (valEl) valEl.textContent = `${pct}%`;
        const unit = pct / 100;
        audio.setVolume(channel, unit);
        storage.updateSettings({ [settingKey]: unit });
      });
    };
    bindVolumeSlider(this.dom.rangeVolMusic, this.dom.valVolMusic, 'music', 'musicVolume');
    bindVolumeSlider(this.dom.rangeVolSfx, this.dom.valVolSfx, 'sfx', 'sfxVolume');
    bindVolumeSlider(this.dom.rangeVolVoice, this.dom.valVolVoice, 'voice', 'voiceVolume');

    // Botón rápido de silencio global
    document.querySelectorAll('[data-action="toggle-mute"]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const muted = audio.toggleMuteAll();
        storage.updateSettings({ mutedAll: muted });
        this._syncAudioButtons();
        this._showGlobalToast(muted ? 'Audio silenciado' : 'Audio activado');
      });
    });

    // Detector inteligente de toque en zona libre del fondo para iniciar capítulo enfocado (Drag vs. Tap estricto)
    if (this.dom.selectorChaptersView) {
      let bgTap = null;
      this.dom.selectorChaptersView.addEventListener('pointerdown', (ev) => {
        if (ev.button !== undefined && ev.button !== 0) return;
        const blocked = ev.target.closest('.chapter-card, button, a, input, select, .carousel-controls, .subject-banner, .difficulty-carousel, [data-no-bg-start]');
        bgTap = {
          eligible: !blocked,
          x: ev.clientX,
          y: ev.clientY,
          time: performance.now()
        };
      });
      this.dom.selectorChaptersView.addEventListener('pointerup', (ev) => {
        if (!bgTap || !bgTap.eligible) {
          bgTap = null;
          return;
        }
        const dx = Math.abs(ev.clientX - bgTap.x);
        const dy = Math.abs(ev.clientY - bgTap.y);
        const dt = performance.now() - bgTap.time;
        bgTap = null;

        if (dx >= 10 || dy >= 10 || dt > 420) return;
        if (this.chaptersCarousel && this.chaptersCarousel.isDraggingRecently()) return;
        if (this.dom.selectorTapRipple && this.dom.screenSelector) {
          const rect = this.dom.screenSelector.getBoundingClientRect();
          this.dom.selectorTapRipple.style.setProperty('--rx', `${Math.round(ev.clientX - rect.left)}px`);
          this.dom.selectorTapRipple.style.setProperty('--ry', `${Math.round(ev.clientY - rect.top)}px`);
          this.dom.selectorTapRipple.classList.remove('is-bursting');
          void this.dom.selectorTapRipple.offsetWidth;
          this.dom.selectorTapRipple.classList.add('is-bursting');
        }
        this._launchFocusedChapterFromBackground();
      });
      this.dom.selectorChaptersView.addEventListener('pointercancel', () => {
        bgTap = null;
      });
    }

    // Bienvenida: Aviso IA -> Nombre
    this.dom.btnAcceptAi.addEventListener('click', () => {
      storage.setAiNoticeAccepted(true);
      audio.playSfx('choice');
      this._showWelcomeStep('name');
    });

    this.dom.welcomeStepName.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const raw = (this.dom.inputPlayerName.value || '').trim();
      if (raw.length < 2) {
        this.dom.welcomeNameError.hidden = false;
        this.dom.inputPlayerName.focus();
        return;
      }
      this.dom.welcomeNameError.hidden = true;
      storage.setPlayerName(raw);
      audio.setPlayerName(raw);
      audio.playSfx('correct');
      this._refreshPlayerIdentity();
      this._refreshTitleStats();
      this.setScreen(SCREEN_IDS.TITLE);
      this._showGlobalToast(`Bienvenido, ${raw}`);
      if (storage.getPlayer().tutorialCompleted !== true && this.tutorial && !this.tutorial.isOpen) {
        window.setTimeout(() => this.tutorial.open(0, { mandatory: true }), 260);
      }
    });

    // Ajustes y edición directa del nombre desde el Menú Principal
    this.dom.btnTitleSettings.addEventListener('click', () => this.openSettings());
    if (this.dom.btnTitleSettingsTile) {
      this.dom.btnTitleSettingsTile.addEventListener('click', () => this.openSettings());
    }
    this.dom.btnEditNameInline.addEventListener('click', () => this.openSettings({ focusName: true }));
    if (this.dom.joniaFeatureCard) {
      const openJonia = () => {
        audio.playSfx('choice');
        this.openSelector('chapters', 'filosofia');
      };
      this.dom.joniaFeatureCard.addEventListener('click', openJonia);
      this.dom.joniaFeatureCard.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          openJonia();
        }
      });
    }
    this.dom.btnSelectorSettings.addEventListener('click', () => this.openSettings());
    this.dom.btnCloseSettings.addEventListener('click', () => this.closeSettings());
    this.dom.modalSettings.addEventListener('click', (ev) => {
      if (ev.target === this.dom.modalSettings) this.closeSettings();
    });

    this.dom.formSettingsName.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const raw = (this.dom.inputSettingsName.value || '').trim();
      if (raw.length < 2) {
        this.dom.settingsNameError.hidden = false;
        return;
      }
      this.dom.settingsNameError.hidden = true;
      storage.setPlayerName(raw);
      audio.setPlayerName(raw);
      this._refreshPlayerIdentity();
      audio.playSfx('choice');
      this._showGlobalToast(`Nombre actualizado a ${raw}`);
      this.closeSettings();
    });

    // Mapa del Logos, Galería del Archivo y Contraste
    if (this.dom.btnTitleMap) this.dom.btnTitleMap.addEventListener('click', () => this.openMap());
    if (this.dom.btnSelectorMap) this.dom.btnSelectorMap.addEventListener('click', () => this.openMap());
    if (this.dom.btnCloseMap) this.dom.btnCloseMap.addEventListener('click', () => this.closeMap());
    if (this.dom.modalMap) {
      this.dom.modalMap.addEventListener('click', (ev) => {
        if (ev.target === this.dom.modalMap) this.closeMap();
      });
    }

    if (this.dom.btnTitleGallery) this.dom.btnTitleGallery.addEventListener('click', () => this.openGallery());
    if (this.dom.btnEndingOpenGallery) {
      this.dom.btnEndingOpenGallery.addEventListener('click', () => {
        this.openGallery(this.activeChapter ? this.activeChapter.id : null);
      });
    }
    if (this.dom.btnCloseGallery) this.dom.btnCloseGallery.addEventListener('click', () => this.closeGallery());
    if (this.dom.modalGallery) {
      this.dom.modalGallery.addEventListener('click', (ev) => {
        if (ev.target === this.dom.modalGallery) this.closeGallery();
      });
    }
    if (this.dom.btnCloseLightbox) this.dom.btnCloseLightbox.addEventListener('click', () => this.closeCgLightbox());
    if (this.dom.cgLightbox) {
      this.dom.cgLightbox.addEventListener('click', (ev) => {
        if (ev.target === this.dom.cgLightbox) this.closeCgLightbox();
      });
    }

    if (this.dom.btnContrasteFinish) {
      this.dom.btnContrasteFinish.addEventListener('click', () => {
        audio.playSfx('advance');
        this._finishBossExam();
      });
    }

    // Modo de voz dual (Voces Indie / Voz Narrada) y Confort de lectura en Ajustes
    document.querySelectorAll('[data-voice-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-voice-mode');
        storage.updateSettings({ voiceMode: mode });
        audio.configure({ voiceMode: mode });
        audio.stopSpeech();
        this._syncVoicePlaybackButtons();
        audio.playSfx('choice');
        this._showGlobalToast(mode === 'indie' ? 'Modo: Voces Indie activado' : 'Modo: Voz Narrada activado');
      });
    });

    document.querySelectorAll('[data-text-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const size = btn.getAttribute('data-text-size');
        const next = storage.updateSettings({ textSize: size });
        this._applyReadingComfort(next);
        audio.playSfx('advance');
      });
    });

    document.querySelectorAll('[data-type-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const speed = btn.getAttribute('data-type-speed');
        const next = storage.updateSettings({ typeSpeed: speed });
        this._applyReadingComfort(next);
        audio.playSfx('advance');
      });
    });

    if (this.dom.btnToggleReducedMotion) {
      this.dom.btnToggleReducedMotion.addEventListener('click', () => {
        const cur = Boolean(storage.getSettings().reducedMotion);
        const next = storage.updateSettings({ reducedMotion: !cur });
        this._applyReadingComfort(next);
        audio.playSfx('choice');
      });
    }

    // Exportar / Importar respaldo JSON
    if (this.dom.btnExportDownload) {
      this.dom.btnExportDownload.addEventListener('click', () => {
        const json = storage.exportBackupJson();
        const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cronicas-del-logos-respaldo.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        audio.playSfx('correct');
        this._showGlobalToast('Respaldo descargado (.json)');
      });
    }

    if (this.dom.btnExportCopy) {
      this.dom.btnExportCopy.addEventListener('click', async () => {
        const json = storage.exportBackupJson();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(json);
          } else {
            const ta = document.createElement('textarea');
            ta.value = json;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          audio.playSfx('correct');
          this._showGlobalToast('Código de respaldo copiado');
        } catch {
          this._showGlobalToast('Usa Descargar .json para guardar tu copia');
        }
      });
    }

    if (this.dom.btnImportToggle && this.dom.settingsImportPanel) {
      this.dom.btnImportToggle.addEventListener('click', () => {
        this.dom.settingsImportPanel.hidden = !this.dom.settingsImportPanel.hidden;
        audio.playSfx('advance');
      });
    }

    if (this.dom.btnImportPickFile && this.dom.inputImportFile) {
      this.dom.btnImportPickFile.addEventListener('click', () => this.dom.inputImportFile.click());
      this.dom.inputImportFile.addEventListener('change', (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          this._applyImportedBackup(String(reader.result || ''));
          ev.target.value = '';
        };
        reader.readAsText(file, 'utf-8');
      });
    }

    if (this.dom.btnImportApply && this.dom.inputImportCode) {
      this.dom.btnImportApply.addEventListener('click', () => {
        this._applyImportedBackup(this.dom.inputImportCode.value || '');
      });
    }

    if (this.dom.settingsTabs) {
      this.dom.settingsTabs.querySelectorAll('[data-settings-tab]').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          const tabKey = tabBtn.getAttribute('data-settings-tab') || 'audio';
          this._switchSettingsTab(tabKey);
          audio.playSfx('advance');
        });
      });
    }

    if (this.dom.btnToggleMuteAll) {
      this.dom.btnToggleMuteAll.addEventListener('click', () => {
        const muted = audio.toggleMuteAll();
        storage.updateSettings({ mutedAll: muted });
        this._syncAudioButtons();
        this._showGlobalToast(muted ? 'Silencio global activado' : 'Audio activado');
      });
    }

    if (this.dom.selectNarratorVoice) {
      this.dom.selectNarratorVoice.addEventListener('change', () => {
        const preset = this.dom.selectNarratorVoice.value || 'cronista_clasico';
        storage.updateSettings({ narratorVoicePreset: preset });
        audio.configure({ narratorVoicePreset: preset });
        audio.previewNarratorVoice(preset);
        this._showGlobalToast('Voz del Narrador actualizada');
      });
    }

    if (this.dom.selectIndieTimbre) {
      this.dom.selectIndieTimbre.addEventListener('change', () => {
        const timbre = this.dom.selectIndieTimbre.value || 'pergamino_grave';
        storage.updateSettings({ narratorIndieTimbre: timbre });
        audio.configure({ narratorIndieTimbre: timbre });
        audio.previewNarratorVoice(null, { forceIndie: true });
        this._showGlobalToast('Timbre Indie actualizado');
      });
    }

    if (this.dom.btnResetProgress && this.dom.settingsResetConfirm) {
      this.dom.btnResetProgress.addEventListener('click', () => {
        this.dom.settingsResetConfirm.hidden = !this.dom.settingsResetConfirm.hidden;
        audio.playSfx('advance');
      });
    }
    if (this.dom.btnResetCancel && this.dom.settingsResetConfirm) {
      this.dom.btnResetCancel.addEventListener('click', () => {
        this.dom.settingsResetConfirm.hidden = true;
        audio.playSfx('advance');
      });
    }
    if (this.dom.btnResetConfirm) {
      this.dom.btnResetConfirm.addEventListener('click', () => {
        storage.resetAllData({ preserveName: true });
        const freshSettings = storage.getSettings();
        audio.configure({
          voiceMode: freshSettings.voiceMode,
          voiceEnabled: freshSettings.voiceEnabled,
          voiceAutoRead: freshSettings.voiceAutoRead,
          voiceAutoAdvance: freshSettings.voiceAutoAdvance,
          narratorVoiceEnabled: freshSettings.narratorVoiceEnabled,
          characterVoiceEnabled: freshSettings.characterVoiceEnabled,
          narratorVoicePreset: freshSettings.narratorVoicePreset,
          narratorIndieTimbre: freshSettings.narratorIndieTimbre,
          musicEnabled: freshSettings.musicEnabled,
          sfxEnabled: freshSettings.sfxEnabled,
          musicVolume: freshSettings.musicVolume,
          sfxVolume: freshSettings.sfxVolume,
          voiceVolume: freshSettings.voiceVolume,
          mutedAll: freshSettings.mutedAll
        });
        this._syncVolumeSliders(freshSettings);
        this._applyReadingComfort(freshSettings);
        this._syncAudioButtons();
        this._syncVoicePlaybackButtons();
        this._populateNarratorVoiceSelect();
        this._renderSettingsTitles();
        this._renderSettingsAvatars();
        this._renderSettingsMenuThemes();
        this._applyTitleMenuTheme();
        this._refreshPlayerIdentity();
        this._refreshTitleStats();
        this._renderSelectorCurrentView();
        if (this.dom.settingsResetConfirm) this.dom.settingsResetConfirm.hidden = true;
        audio.playSfx('choice');
        this._showGlobalToast('Progreso local reiniciado');
      });
    }

    if (this.dom.btnTestNarratorVoice) {
      this.dom.btnTestNarratorVoice.addEventListener('click', () => {
        const preset = (this.dom.selectNarratorVoice && this.dom.selectNarratorVoice.value) || storage.getSettings().narratorVoicePreset || 'cronista_clasico';
        audio.previewNarratorVoice(preset);
        this._showGlobalToast('Probando voz del Narrador');
      });
    }

    if (this.dom.btnTestCharacterVoice) {
      this.dom.btnTestCharacterVoice.addEventListener('click', () => {
        const activeChar = this.activeChapter?.jefe_final?.personaje || 'tales';
        audio.previewCharacterVoice(activeChar);
        this._showGlobalToast('Probando voz del personaje');
      });
    }

    if (this.dom.btnToggleAutoRead) {
      this.dom.btnToggleAutoRead.addEventListener('click', () => {
        const next = !(storage.getSettings().voiceAutoRead !== false);
        storage.updateSettings({ voiceAutoRead: next });
        audio.configure({ voiceAutoRead: next });
        this.dom.btnToggleAutoRead.setAttribute('aria-checked', String(next));
        if (!next) audio.stopSpeech();
        audio.playSfx('choice');
        this._showGlobalToast(next ? 'Lectura automática activada' : 'Lectura automática desactivada');
      });
    }

    if (this.dom.btnToggleAutoAdvance) {
      this.dom.btnToggleAutoAdvance.addEventListener('click', () => {
        this._toggleAutoAdvanceSetting();
      });
    }

    if (this.dom.btnToggleNarratorVoice) {
      this.dom.btnToggleNarratorVoice.addEventListener('click', () => {
        const next = !(storage.getSettings().narratorVoiceEnabled !== false);
        storage.updateSettings({ narratorVoiceEnabled: next });
        audio.configure({ narratorVoiceEnabled: next });
        this.dom.btnToggleNarratorVoice.setAttribute('aria-checked', String(next));
        if (!next && this.vn.currentNode && this.vn.currentNode.rol === 'narrador') {
          audio.stopSpeech();
        }
        audio.playSfx('choice');
        this._showGlobalToast(next ? 'Voz del Narrador activada' : 'Voz del Narrador silenciada');
      });
    }

    if (this.dom.btnToggleCharacterVoice) {
      this.dom.btnToggleCharacterVoice.addEventListener('click', () => {
        const next = !(storage.getSettings().characterVoiceEnabled !== false);
        storage.updateSettings({ characterVoiceEnabled: next });
        audio.configure({ characterVoiceEnabled: next });
        this.dom.btnToggleCharacterVoice.setAttribute('aria-checked', String(next));
        if (!next && this.vn.currentNode && this.vn.currentNode.rol !== 'narrador') {
          audio.stopSpeech();
        }
        audio.playSfx('choice');
        this._showGlobalToast(next ? 'Voces de personajes activadas' : 'Voces de personajes silenciadas');
      });
    }

    this.dom.btnToggleSfx.addEventListener('click', () => {
      const current = storage.getSettings().sfxEnabled !== false;
      const next = !current;
      storage.updateSettings({ sfxEnabled: next });
      audio.setSfxEnabled(next);
      this.dom.btnToggleSfx.setAttribute('aria-checked', String(next));
      if (next) audio.playSfx('choice');
      this._showGlobalToast(next ? 'Efectos de sonido activados' : 'Efectos de sonido silenciados');
    });

    this.dom.btnToggleTestMode.addEventListener('click', () => {
      const current = storage.getSettings().testMode;
      const next = !current;
      storage.updateSettings({ testMode: next });
      this.dom.btnToggleTestMode.setAttribute('aria-checked', String(next));
      audio.playSfx('choice');
      this._renderSelectorCurrentView();
      this._renderSettingsMenuThemes();
      this._showGlobalToast(next ? 'Modo de prueba activado' : 'Progresión cronológica restaurada');
    });

    // Navegación principal
    this.dom.btnEnterSelector.addEventListener('click', () => {
      audio.playSfx('choice');
      this.openSelector('subjects');
    });

    this.dom.btnTitleCodice.addEventListener('click', () => this.openCodice({ scope: 'all' }));

    this.dom.btnSelectorBack.addEventListener('click', () => {
      audio.playSfx('advance');
      if (this.selectorView === 'chapters') {
        this.openSelector('subjects');
      } else {
        this._refreshTitleStats();
        this.setScreen(SCREEN_IDS.TITLE);
      }
    });

    // Controles de audio independientes
    document.querySelectorAll('[data-action="toggle-voice"]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        audio.ensureUnlocked();
        const enabled = audio.toggleVoice();
        storage.updateSettings({ voiceEnabled: enabled });
        this._syncAudioButtons();
        this._syncVoicePlaybackButtons();
        this._showGlobalToast(enabled ? 'Narración por voz activada' : 'Narración por voz silenciada');
        if (enabled && this.currentScreen === SCREEN_IDS.VN && this.vn.currentNode) {
          const isPlayer = this.vn.currentNode.rol === 'jugador' || Boolean(this.vn.currentNode.isPlayerReply);
          if (!isPlayer) {
            const token = this.vn.lineRenderToken;
            const role = this.vn.currentNode.rol || 'narrador';
            if (audio.voiceMode === 'indie') {
              audio.playIndiePhrase(this._interpolate(this.vn.currentNode.texto), role, {
                onEnd: () => this._onCurrentSpeechEnded(token)
              });
            } else {
              audio.speak(
                this._interpolate(this.vn.currentNode.texto),
                role,
                this.vn.currentNode.vozPerfil,
                this.vn.currentNode.vozCustom || null,
                { onEnd: () => this._onCurrentSpeechEnded(token) }
              );
            }
            this._syncVoicePlaybackButtons();
          }
        }
      });
    });

    document.querySelectorAll('[data-action="toggle-music"]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const enabled = audio.toggleMusic();
        storage.updateSettings({ musicEnabled: enabled });
        this._syncAudioButtons();
        this._showGlobalToast(enabled ? 'Música ambiental activada' : 'Música ambiental detenida');
      });
    });

    // Controles de Novela Visual
    this.dom.btnVnMenu.addEventListener('click', () => {
      this._stopTypewriter();
      audio.stopSpeech();
      audio.playSfx('advance');
      this.openSelector('chapters');
    });

    this.dom.btnVnCodice.addEventListener('click', () => {
      this.dom.codiceBadgeDot.hidden = true;
      this.openCodice({ scope: 'chapter' });
    });

    this.dom.btnVnRestart.addEventListener('click', () => {
      if (!this.activeChapter) return;
      audio.playSfx('choice');
      this._showGlobalToast('Nivel reiniciado desde el principio');
      this.startChapter(this.activeChapter.id, {
        restart: true,
        readingMode: this.vn.readingMode || this.selectedReadingMode
      });
    });

    this.dom.btnVnPrev.addEventListener('click', (ev) => {
      ev.stopPropagation();
      this._stepBack();
    });

    if (this.dom.btnVnVoicePlay) {
      this.dom.btnVnVoicePlay.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (this.vn.currentNode && (this.vn.currentNode.rol === 'jugador' || this.vn.currentNode.isPlayerReply)) return;
        audio.ensureUnlocked();
        this._cancelAutoAdvance();
        const token = this.vn.lineRenderToken;
        const state = audio.togglePauseOrPlay(() => this._onCurrentSpeechEnded(token));
        this._syncVoicePlaybackButtons();
        this._showMicroTip(
          'voice_play_state',
          state === 'paused' ? 'Voz en pausa' : state === 'speaking' ? 'Reproduciendo voz' : 'Sin voz disponible',
          { repeat: true, durationMs: 1800 }
        );
      });
    }

    if (this.dom.btnVnVoiceRepeat) {
      this.dom.btnVnVoiceRepeat.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (this.vn.currentNode && (this.vn.currentNode.rol === 'jugador' || this.vn.currentNode.isPlayerReply)) return;
        audio.ensureUnlocked();
        this._cancelAutoAdvance();
        const token = this.vn.lineRenderToken;
        audio.repeatCurrentLine(() => this._onCurrentSpeechEnded(token));
        this._syncVoicePlaybackButtons();
        this._showMicroTip('voice_repeat', 'Repitiendo línea actual', { repeat: true, durationMs: 1800 });
      });
    }

    if (this.dom.btnVnAutoToggle) {
      this.dom.btnVnAutoToggle.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._toggleAutoAdvanceSetting({ fromVn: true });
      });
    }

    this.dom.dialogueQuoteBanner.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const qid = this.dom.dialogueQuoteBanner.getAttribute('data-quote');
      this.openCodice({ tab: 'quotes', focusId: qid });
    });

    const handleAdvanceTap = (ev) => {
      const termEl = ev.target.closest('.term');
      if (termEl) {
        ev.stopPropagation();
        ev.preventDefault();
        const termId = termEl.getAttribute('data-term') || this._matchTermIdByText(termEl.textContent);
        // Abre el popover instantáneo sin avanzar el diálogo ni reiniciar la voz del personaje
        this._openTermPopover(termId, termEl.textContent);
        return;
      }
      const quoteEl = ev.target.closest('.quote');
      if (quoteEl) {
        ev.stopPropagation();
        const quoteId = quoteEl.getAttribute('data-quote') || this._matchQuoteIdByText(quoteEl.textContent);
        this.openCodice({ tab: 'quotes', focusId: quoteId });
        return;
      }
      this._handleDialogueTap();
    };

    this.dom.dialogueCard.addEventListener('click', handleAdvanceTap);
    this.dom.vnStage.addEventListener('click', () => this._handleDialogueTap());

    if (this.dom.vnChapterIntro) {
      this.dom.vnChapterIntro.addEventListener('click', () => this._dismissChapterIntro());
    }
    if (this.dom.btnSkipChapterIntro) {
      this.dom.btnSkipChapterIntro.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._dismissChapterIntro();
      });
    }

    this.dom.bossFeedbackBody.addEventListener('click', (ev) => {
      const termEl = ev.target.closest('.term');
      if (termEl) {
        ev.stopPropagation();
        this.openCodice({ tab: 'terms', focusId: termEl.getAttribute('data-term') });
      }
    });

    // Pantalla de Final
    this.dom.btnEndingSelector.addEventListener('click', () => this.openSelector('chapters'));
    this.dom.btnEndingCodice.addEventListener('click', () => this.openCodice({ scope: 'chapter' }));
    this.dom.btnStartBoss.addEventListener('click', () => {
      audio.playSfx('choice');
      this.startBossExam();
    });
    this.dom.btnPlayExtras.addEventListener('click', () => {
      audio.playSfx('choice');
      this.startExtraScenes();
    });
    this.dom.btnReplayChapter.addEventListener('click', () => {
      if (this.activeChapter) {
        audio.playSfx('choice');
        this.startChapter(this.activeChapter.id, {
          restart: true,
          readingMode: this.vn.readingMode || this.selectedReadingMode
        });
      }
    });
    this.dom.btnReturnSelector.addEventListener('click', () => this.openSelector('subjects'));

    // Pantalla de Jefe Final
    this.dom.btnBossExit.addEventListener('click', () => {
      this._dismissBossIntroCurtain({ speakFirst: false });
      this._dismissBossFinalReveal({ showResult: false });
      audio.stopSpeech();
      this.openSelector('chapters');
    });
    if (this.dom.bossFinalReveal) {
      this.dom.bossFinalReveal.addEventListener('click', () => {
        this._dismissBossFinalReveal({ showResult: true });
      });
    }
    if (this.dom.btnSkipBossReveal) {
      this.dom.btnSkipBossReveal.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._dismissBossFinalReveal({ showResult: true });
      });
    }
    if (this.dom.btnBossVerdictContinue) {
      this.dom.btnBossVerdictContinue.addEventListener('click', () => {
        this._confirmBossVerdictModal();
      });
    }
    if (this.dom.btnBossVerdictSecondary) {
      this.dom.btnBossVerdictSecondary.addEventListener('click', () => {
        this._confirmBossVerdictSecondary();
      });
    }
    if (this.dom.bossVerdictBackdrop) {
      this.dom.bossVerdictBackdrop.addEventListener('click', () => {
        if (this._bossVerdictSecondaryFn) {
          this._confirmBossVerdictSecondary();
        } else {
          this._confirmBossVerdictModal();
        }
      });
    }
    if (this.dom.btnBossEquipMenuTheme) {
      this.dom.btnBossEquipMenuTheme.addEventListener('click', () => {
        const themeId = this.dom.btnBossEquipMenuTheme.getAttribute('data-theme-id');
        if (!themeId) return;
        const theme = getMenuThemeById(themeId);
        storage.setEquippedMenuTheme(themeId);
        this._applyTitleMenuTheme();
        audio.playSfx('choice');
        this._showGlobalToast(`Fondo de Menú equipado: ${theme.title}`);
        const lbl = this.dom.btnBossEquipMenuTheme.querySelector('span:last-child');
        if (lbl) lbl.textContent = 'Fondo equipado en Menú';
      });
    }
    if (this.dom.bossVerdictBody) {
      this.dom.bossVerdictBody.addEventListener('click', (ev) => {
        const termEl = ev.target.closest('.term');
        if (termEl) {
          ev.stopPropagation();
          this.openCodice({ tab: 'terms', focusId: termEl.getAttribute('data-term') });
        }
      });
    }
    if (this.dom.bossIntroCurtain) {
      this.dom.bossIntroCurtain.addEventListener('click', () => {
        this._dismissBossIntroCurtain({ speakFirst: true });
      });
    }
    if (this.dom.btnSkipBossIntro) {
      this.dom.btnSkipBossIntro.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._dismissBossIntroCurtain({ speakFirst: true });
      });
    }
    this.dom.btnBossNext.addEventListener('click', () => this._nextBossQuestion());
    this.dom.btnBossRetry.addEventListener('click', () => {
      audio.playSfx('choice');
      this.startBossExam();
    });
    if (this.dom.btnBossOpenParchment) {
      this.dom.btnBossOpenParchment.addEventListener('click', () => {
        if (!this.activeChapter) return;
        const seal = getBossMasterySealForChapter(this.activeChapter.id);
        if (seal) this.openParchmentReader(seal);
      });
    }
    if (this.dom.btnBossOpenAmulets) {
      this.dom.btnBossOpenAmulets.addEventListener('click', () => {
        this.openSealsModal('amulets');
      });
    }
    if (this.dom.btnBossOpenExtra) {
      this.dom.btnBossOpenExtra.addEventListener('click', () => {
        audio.playSfx('choice');
        this.startExtraScenes();
      });
    }
    this.dom.btnBossCodice.addEventListener('click', () => this.openCodice({ scope: 'chapter' }));
    this.dom.btnBossReturn.addEventListener('click', () => {
      this._dismissBossIntroCurtain({ speakFirst: false });
      this.openSelector('chapters');
    });

    // Modal Códice + pestañas
    this.dom.btnCloseCodice.addEventListener('click', () => this.closeCodice());
    this.dom.modalCodice.addEventListener('click', (ev) => {
      if (ev.target === this.dom.modalCodice) this.closeCodice();
    });
    this.dom.tabCodiceTerms.addEventListener('click', () => {
      this.codiceTab = 'terms';
      audio.playSfx('advance');
      this._renderCodiceContent();
    });
    this.dom.tabCodiceQuotes.addEventListener('click', () => {
      this.codiceTab = 'quotes';
      audio.playSfx('advance');
      this._renderCodiceContent();
    });

    document.addEventListener('keydown', (ev) => {
      if (this.dom.termPopover && !this.dom.termPopover.hidden) {
        if (ev.key === 'Escape') this._closeTermPopover();
        return;
      }
      if (this.tutorial && this.tutorial.isOpen) {
        if (ev.key === 'Escape' && !this.tutorial.isMandatory) this.tutorial.close(true);
        return;
      }
      if (this.dom.headphonesGate && !this.dom.headphonesGate.hidden) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          this._dismissHeadphonesGate();
        }
        return;
      }
      if (this.dom.cgLightbox && !this.dom.cgLightbox.hidden) {
        if (ev.key === 'Escape') this.closeCgLightbox();
        return;
      }
      if (this.dom.modalMap && !this.dom.modalMap.hidden) {
        if (ev.key === 'Escape') this.closeMap();
        return;
      }
      if (this.dom.modalGallery && !this.dom.modalGallery.hidden) {
        if (ev.key === 'Escape') this.closeGallery();
        return;
      }
      if (this.dom.parchmentReader && !this.dom.parchmentReader.hidden) {
        if (ev.key === 'Escape') this.closeParchmentReader();
        return;
      }
      if (this.dom.modalSeals && !this.dom.modalSeals.hidden) {
        if (ev.key === 'Escape') this.closeSealsModal();
        return;
      }
      if (!this.dom.modalSettings.hidden) {
        if (ev.key === 'Escape') this.closeSettings();
        return;
      }
      if (!this.dom.modalCodice.hidden) {
        if (ev.key === 'Escape') this.closeCodice();
        return;
      }
      if (this.currentScreen === SCREEN_IDS.SELECTOR) {
        const tag = document.activeElement && document.activeElement.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        const activeCarousel = this.selectorView === 'chapters' ? this.chaptersCarousel : this.subjectsCarousel;
        if (activeCarousel && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) {
          ev.preventDefault();
          const cur = activeCarousel.getActiveIndex();
          activeCarousel.scrollToIndex(ev.key === 'ArrowRight' ? cur + 1 : cur - 1, true);
          return;
        }
      }
      if (this.currentScreen === SCREEN_IDS.VN && this.dom.vnChapterIntro && !this.dom.vnChapterIntro.hidden) {
        if (ev.key === ' ' || ev.key === 'Enter' || ev.key === 'Escape') {
          ev.preventDefault();
          this._dismissChapterIntro();
        }
        return;
      }
      if (this.currentScreen === SCREEN_IDS.VN && (ev.key === ' ' || ev.key === 'Enter')) {
        if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
        ev.preventDefault();
        this._handleDialogueTap();
      }
    });

    // Reacomodo limpio al rotar celular (vertical <-> horizontal) o redimensionar monitor sin recargar estado
    let viewportSyncTimer = null;
    const syncViewportLayout = () => {
      if (viewportSyncTimer) window.clearTimeout(viewportSyncTimer);
      viewportSyncTimer = window.setTimeout(() => {
        viewportSyncTimer = null;
        if (this.currentScreen === SCREEN_IDS.SELECTOR) {
          const activeCarousel = this.selectorView === 'chapters' ? this.chaptersCarousel : this.subjectsCarousel;
          if (activeCarousel) activeCarousel.scrollToIndex(activeCarousel.getActiveIndex(), false);
        }
        if (this.currentScreen === SCREEN_IDS.VN && this.dom.dialogueScroll && this.dom.screenVn.classList.contains('is-question-active')) {
          this.dom.dialogueScroll.scrollTop = this.dom.dialogueScroll.scrollHeight;
        }
      }, 110);
    };
    window.addEventListener('resize', syncViewportLayout, { passive: true });
    window.addEventListener('orientationchange', syncViewportLayout, { passive: true });
  }

  /* ==================== IDENTIDAD DEL JUGADOR E INTERPOLACIÓN ==================== */

  _getPlayerName() {
    const name = storage.getPlayer().name;
    return name && name.trim() ? name.trim() : 'Viajero';
  }

  _escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  _interpolate(text) {
    if (!text) return '';
    return String(text).replace(/\{nombre\}/g, this._escapeHtml(this._getPlayerName()));
  }

  _interpolatePlain(text) {
    if (!text) return '';
    return String(text).replace(/\{nombre\}/g, this._getPlayerName());
  }

  _applyTitleMenuTheme(overrideThemeId = null) {
    if (!this.dom.titleBgArt) return;
    const themeId = overrideThemeId || storage.getEquippedMenuTheme() || 'archivo_clasico';
    this.dom.titleBgArt.innerHTML = renderAnimatedMenuThemeMarkup(themeId);
    const titleScreen = document.getElementById(SCREEN_IDS.TITLE);
    if (titleScreen) {
      titleScreen.setAttribute('data-menu-theme', themeId);
    }
  }

  _refreshPlayerIdentity() {
    const player = storage.getPlayer();
    const name = player.name;
    const avatar = getProfileAvatarById(player.avatarId);
    const ach = storage.getAchievements();
    const unlockedCount = Object.keys(ach.unlocked || {}).length;
    if (this.dom.statSealsCount) {
      this.dom.statSealsCount.textContent = `${unlockedCount}/${ARCHIVE_SEALS.length}`;
    }
    if (this.dom.titlePlayerAvatar) {
      if (avatar && avatar.src) {
        this.dom.titlePlayerAvatar.innerHTML = `<img src="${avatar.src}" alt="" class="player-avatar-chip__img" decoding="async" draggable="false"/>`;
        this.dom.titlePlayerAvatar.classList.add('has-photo');
      } else {
        this.dom.titlePlayerAvatar.innerHTML = `<span class="icon-slot icon-slot--xs">${getIcon('user')}</span>`;
        this.dom.titlePlayerAvatar.classList.remove('has-photo');
      }
    }
    if (this.dom.settingsVoiceDualDesc) {
      this.dom.settingsVoiceDualDesc.textContent = name
        ? `Tu personaje (${name}) siempre permanece silencioso en ambos modos.`
        : 'Tu personaje siempre permanece silencioso en ambos modos.';
    }
    if (name) {
      this.dom.titlePlayerName.textContent = name;
      if (this.dom.titlePlayerHonorific) {
        if (ach.equippedTitle) {
          this.dom.titlePlayerHonorific.textContent = ach.equippedTitle;
          this.dom.titlePlayerHonorific.hidden = false;
        } else {
          this.dom.titlePlayerHonorific.textContent = '';
          this.dom.titlePlayerHonorific.hidden = true;
        }
      }
      this.dom.playerNameBar.hidden = false;
    } else {
      this.dom.playerNameBar.hidden = true;
    }
  }

  /* ==================== SELLOS DEL ARCHIVO (LOGROS Y RECOMPENSAS) ==================== */

  _getChapterSealMark(chapterId) {
    const map = {
      filosofia_cap01_tales: 'MILETO',
      fil_02_heraclito: 'ÉFESO',
      fil_03_parmenides: 'ELEA',
      fil_04_anaximandro: 'MILETO',
      fil_05_anaximenes: 'JONIA',
      fil_06_pitagoras: 'SAMOS',
      fil_07_empedocles: 'SICILIA',
      fil_08_anaxagoras: 'ATENAS',
      fil_09_democrito: 'ABDERA',
      fil_10_protagoras: 'ATENAS',
      fil_11_socrates: 'ÁGORA',
      fil_12_platon: 'ACADEMIA',
      fil_13_aristoteles: 'LICEO',
      fil_14_epicuro: 'JARDÍN',
      fil_15_zenon: 'STOA'
    };
    return map[chapterId] || 'LOGOS';
  }

  _getChapterSignatureSealId(chapterId) {
    const map = {
      filosofia_cap01_tales: 'sombra_exacta',
      fil_02_heraclito: 'pulso_fuego',
      fil_03_parmenides: 'centinela_elea',
      fil_06_pitagoras: 'oido_monocordio',
      fil_07_empedocles: 'cuatro_raices'
    };
    return map[chapterId] || null;
  }

  _checkAchievements({ silent = false } = {}) {
    const newlyUnlocked = evaluateAndUnlockSeals(storage);
    this._refreshPlayerIdentity();
    if (!silent && newlyUnlocked.length > 0) {
      this.achievementQueue.push(...newlyUnlocked);
      if (!this.achievementToastTimer) {
        this._drainAchievementQueue();
      }
    }
    if (this.dom.modalSeals && !this.dom.modalSeals.hidden) {
      this._renderSealsModal();
    }
    return newlyUnlocked;
  }

  _drainAchievementQueue() {
    if (!this.dom.achievementToast || this.achievementQueue.length === 0) {
      this.achievementToastTimer = null;
      return;
    }
    const seal = this.achievementQueue.shift();
    if (!seal) {
      this.achievementToastTimer = null;
      return;
    }

    const toast = this.dom.achievementToast;
    toast.classList.remove('is-leaving');
    if (this.dom.achievementToastSeal) this.dom.achievementToastSeal.innerHTML = seal.svg;
    if (this.dom.achievementToastTitle) this.dom.achievementToastTitle.textContent = seal.title;
    if (this.dom.achievementToastReward) {
      this.dom.achievementToastReward.textContent = `Recompensa: ${seal.rewardSummary}`;
    }
    toast.hidden = false;
    // Acorde armónico ligero que no interrumpe la narración por voz
    audio.playSfx('achievement_unlock');

    this.achievementToastTimer = window.setTimeout(() => {
      this._dismissAchievementToast();
    }, 3500);
  }

  _dismissAchievementToast() {
    if (this.achievementToastTimer) {
      window.clearTimeout(this.achievementToastTimer);
      this.achievementToastTimer = null;
    }
    const toast = this.dom.achievementToast;
    if (!toast || toast.hidden) {
      if (this.achievementQueue.length > 0) this._drainAchievementQueue();
      return;
    }
    toast.classList.add('is-leaving');
    window.setTimeout(() => {
      toast.hidden = true;
      toast.classList.remove('is-leaving');
      if (this.achievementQueue.length > 0) {
        this._drainAchievementQueue();
      }
    }, 260);
  }

  openSealsModal(filter = 'all') {
    if (!this.dom.modalSeals) return;
    this._hideMicroTip();
    this._cancelAutoAdvance();
    this._checkAchievements({ silent: true });
    this.sealsFilter = filter || 'all';
    this._renderSealsModal();
    this.dom.modalSeals.hidden = false;
    audio.playSfx('codice_open');
  }

  closeSealsModal() {
    if (this.dom.modalSeals) this.dom.modalSeals.hidden = true;
    audio.playSfx('codice_close');
  }

  openParchmentReader(seal) {
    if (!this.dom.parchmentReader || !seal || !seal.parchment) return;
    const p = seal.parchment;
    if (this.dom.parchmentReaderTitle) {
      this.dom.parchmentReaderTitle.textContent = `PERGAMINO SECRETO · ${seal.title.toUpperCase()}`;
    }
    if (this.dom.parchmentReaderBody) {
      this.dom.parchmentReaderBody.innerHTML = renderParchmentQuoteHtml({
        quote: p.quote,
        author: p.author,
        era: p.era,
        note: p.commentary,
        sealMark: p.sealMark || 'LOGOS',
        statusLabel: 'Pergamino del Archivo'
      });
    }
    this.dom.parchmentReader.hidden = false;
    audio.playSfx('quote');
  }

  closeParchmentReader() {
    if (this.dom.parchmentReader) this.dom.parchmentReader.hidden = true;
    audio.playSfx('codice_close');
  }

  _renderSealsModal() {
    if (!this.dom.sealsList) return;
    const ach = storage.getAchievements();
    const unlockedMap = ach.unlocked || {};
    const equippedTitle = ach.equippedTitle || null;
    const playerName = storage.getPlayer().name || 'Viajero';
    const unlockedTotal = ARCHIVE_SEALS.filter((s) => Boolean(unlockedMap[s.id])).length;
    const pct = Math.round((unlockedTotal / ARCHIVE_SEALS.length) * 100);

    if (this.dom.sealsCountLabel) {
      this.dom.sealsCountLabel.textContent = `${unlockedTotal} de ${ARCHIVE_SEALS.length} sellos forjados en el Archivo`;
    }
    if (this.dom.sealsProgressFill) {
      this.dom.sealsProgressFill.style.width = `${pct}%`;
    }
    if (this.dom.sealsProfileIdentity) {
      this.dom.sealsProfileIdentity.textContent = equippedTitle
        ? `${playerName} · ${equippedTitle}`
        : `${playerName} (Sin título equipado)`;
    }
    if (this.dom.btnUnequipTitle) {
      this.dom.btnUnequipTitle.hidden = !equippedTitle;
    }

    if (this.dom.sealsFilterBar) {
      this.dom.sealsFilterBar.querySelectorAll('[data-seals-filter]').forEach((btn) => {
        const isAct = btn.getAttribute('data-seals-filter') === this.sealsFilter;
        btn.classList.toggle('is-active', isAct);
        btn.setAttribute('aria-selected', String(isAct));
      });
    }

    const evalCtx = buildAchievementEvalContext(storage);

    // Pestaña dedicada de Amuletos de Jefes Finales (guardados en localStorage v4)
    if (this.sealsFilter === 'amulets') {
      const unlockedAmulets = storage.getUnlockedAmulets();
      const allAmulets = getAllBossAmulets();
      this.dom.sealsList.innerHTML = '';

      allAmulets.forEach((cfg) => {
        const chRec = storage.getChapter(cfg.chapterId);
        const savedAm = unlockedAmulets[cfg.amuletId] || null;
        let tier = savedAm ? savedAm.tier : 'none';
        if (tier === 'none' && chRec && chRec.relicTier && chRec.relicTier !== 'none') {
          tier = chRec.relicTier;
          storage.unlockAmulet(cfg.amuletId, cfg.chapterId, tier);
        }
        const isUnlocked = tier !== 'none';
        const tierLabel = (tier === 'pure-gold' || tier === 'gold')
          ? 'Oro'
          : tier === 'silver'
            ? 'Plata'
            : tier === 'bronze'
              ? 'Bronce'
              : 'Sellado';

        const card = document.createElement('article');
        card.className = `seal-card amulet-card ${isUnlocked ? `seal-card--unlocked amulet-card--${tier}` : 'seal-card--locked'}`;
        card.style.setProperty('--seal-accent', cfg.accent || '#E8C962');
        card.innerHTML = `
          <div class="seal-card__top">
            <div class="amulet-card__medallion">${renderAmuletSvg(cfg.chapterId, { tier: isUnlocked ? tier : 'locked' })}</div>
            <div class="seal-card__info">
              <div class="seal-card__meta-row">
                <span class="seal-card__cat">${cfg.philosopher}</span>
                <span class="seal-card__state ${isUnlocked ? 'seal-card__state--open' : 'seal-card__state--locked'}">${tierLabel}</span>
              </div>
              <h3 class="seal-card__title">${cfg.amuletName}</h3>
              <p class="seal-card__desc">${isUnlocked ? cfg.amuletIdea : `Supera la Prueba Final (${cfg.obstacleName}) para liberar este amuleto.`}</p>
            </div>
          </div>
          <div class="seal-card__reward-box">
            <span class="seal-card__reward-label"><strong>Obstáculo de prueba:</strong> ${cfg.obstacleName}</span>
          </div>
        `;
        this.dom.sealsList.appendChild(card);
      });
      return;
    }

    // Pestaña dedicada de Fondos Animados del Menú Principal
    if (this.sealsFilter === 'themes') {
      const unlockedThemes = storage.getUnlockedMenuThemes();
      const equippedId = storage.getEquippedMenuTheme();
      const testMode = Boolean(storage.getSettings().testMode);
      this.dom.sealsList.innerHTML = '';

      MENU_THEMES.forEach((theme) => {
        const isUnlocked = Boolean(theme.defaultUnlocked || unlockedThemes[theme.id] || testMode);
        const isEquipped = equippedId === theme.id;
        const card = document.createElement('article');
        card.className = `seal-card theme-seal-card ${isUnlocked ? 'seal-card--unlocked' : 'seal-card--locked'}${isEquipped ? ' is-equipped' : ''}`;
        card.style.setProperty('--seal-accent', theme.accent || '#D4AF37');
        card.innerHTML = `
          <div class="theme-seal-card__thumb${isUnlocked ? '' : ' is-locked'}">
            <img src="${theme.src}" alt="" decoding="async" draggable="false"/>
            ${isUnlocked ? '' : `<span class="theme-seal-card__lock">${getIcon('lock')}</span>`}
            ${isEquipped ? '<span class="theme-seal-card__active-tag">Equipado</span>' : ''}
          </div>
          <div class="seal-card__info">
            <div class="seal-card__meta-row">
              <span class="seal-card__cat">${theme.philosopher}</span>
              <span class="seal-card__state ${isUnlocked ? 'seal-card__state--open' : 'seal-card__state--locked'}">${isEquipped ? 'Activo' : (isUnlocked ? 'Desbloqueado' : 'Bloqueado')}</span>
            </div>
            <h3 class="seal-card__title">${theme.title}</h3>
            <p class="seal-card__desc">${isUnlocked ? theme.subtitle : theme.unlockHint}</p>
            ${isUnlocked ? `
              <button type="button" class="btn ${isEquipped ? 'btn--secondary' : 'btn--gold-solid'} btn--sm theme-equip-btn" data-equip-theme="${theme.id}" ${isEquipped ? 'disabled' : ''}>
                <span>${isEquipped ? 'Fondo activo en Menú' : 'Equipar en Menú'}</span>
              </button>
            ` : ''}
          </div>
        `;
        const btn = card.querySelector('[data-equip-theme]');
        if (btn && !isEquipped) {
          btn.addEventListener('click', () => {
            storage.setEquippedMenuTheme(theme.id, { allowPreview: testMode });
            this._applyTitleMenuTheme();
            this._renderSealsModal();
            this._renderSettingsMenuThemes();
            audio.playSfx('choice');
            this._showGlobalToast(`Fondo equipado: ${theme.title}`);
          });
        }
        this.dom.sealsList.appendChild(card);
      });
      return;
    }

    const filtered = ARCHIVE_SEALS.filter((seal) => {
      const isUnlocked = Boolean(unlockedMap[seal.id]);
      if (this.sealsFilter === 'jefes100') return seal.category === 'jefes100';
      if (this.sealsFilter === 'unlocked') return isUnlocked;
      if (this.sealsFilter === 'titles') return Boolean(seal.rewardTitle);
      if (this.sealsFilter === 'parchments') return Boolean(seal.parchment);
      return true;
    });

    this.dom.sealsList.innerHTML = '';
    if (filtered.length === 0) {
      this.dom.sealsList.innerHTML = '<p class="codice-entry__def">Aún no has forjado sellos en esta categoría. Explora el Códice, el Mapa y las Pruebas Finales para desbloquear recompensas.</p>';
      return;
    }

    filtered.forEach((seal) => {
      const isUnlocked = Boolean(unlockedMap[seal.id]);
      const isEquipped = Boolean(seal.rewardTitle && equippedTitle === seal.rewardTitle);
      const card = document.createElement('article');
      card.className = `seal-card ${isUnlocked ? 'seal-card--unlocked' : 'seal-card--locked'}${seal.isSubjectSupreme ? ' seal-card--supreme' : ''}${seal.isBoss100 ? ' seal-card--boss100' : ''}`;
      card.style.setProperty('--seal-accent', seal.accent || '#E8C962');
      card.style.setProperty('--seal-wax', seal.waxColor || '#7B3422');

      let progressHtml = '';
      if (typeof seal.getProgress === 'function') {
        const prog = seal.getProgress(evalCtx);
        const progPct = prog.total > 0 ? Math.min(100, Math.round((prog.current / prog.total) * 100)) : 0;
        progressHtml = `
          <div class="seal-card__progress" aria-label="${prog.current} de ${prog.total} Jefes al 100%">
            <div class="seal-card__progress-row">
              <span>Avance de Materia</span>
              <strong>${prog.current} / ${prog.total} Jefes al 100%</strong>
            </div>
            <div class="seal-card__progress-track" aria-hidden="true">
              <span class="seal-card__progress-fill" style="width:${progPct}%"></span>
            </div>
          </div>
        `;
      }

      const actionsHtml = isUnlocked
        ? `
          <div class="seal-card__actions">
            ${seal.rewardTitle ? `
              <button type="button" class="btn btn--secondary btn--sm${isEquipped ? ' is-equipped' : ''}" data-equip-title="${seal.rewardTitle}">
                <span class="icon-slot icon-slot--xs">${getIcon(isEquipped ? 'check' : 'crown')}</span>
                <span>${isEquipped ? 'Título equipado' : 'Equipar título'}</span>
              </button>
            ` : ''}
            ${seal.parchment ? `
              <button type="button" class="btn btn--gold-solid btn--sm" data-open-parchment="${seal.id}">
                <span class="icon-slot icon-slot--xs">${getIcon('scroll')}</span>
                <span>Abrir pergamino</span>
              </button>
            ` : ''}
          </div>
        `
        : '';

      card.innerHTML = `
        <div class="seal-card__top">
          <div class="seal-card__emblem">${seal.svg}</div>
          <div class="seal-card__info">
            <div class="seal-card__meta-row">
              <span class="seal-card__cat">${seal.categoryLabel}</span>
              <span class="seal-card__state ${isUnlocked ? 'seal-card__state--open' : 'seal-card__state--locked'}">${isUnlocked ? 'Forjado' : 'Sellado'}</span>
            </div>
            <h3 class="seal-card__title">${seal.title}</h3>
            <p class="seal-card__desc">${isUnlocked ? seal.description : seal.hint}</p>
          </div>
        </div>
        ${progressHtml}
        <div class="seal-card__reward-box">
          <span class="seal-card__reward-label"><strong>Recompensa:</strong> ${seal.rewardSummary}</span>
          ${actionsHtml}
        </div>
      `;

      const equipBtn = card.querySelector('[data-equip-title]');
      if (equipBtn) {
        equipBtn.addEventListener('click', () => {
          const titleVal = equipBtn.getAttribute('data-equip-title');
          const next = equippedTitle === titleVal ? null : titleVal;
          storage.setEquippedTitle(next);
          this._refreshPlayerIdentity();
          this._renderSealsModal();
          audio.playSfx('choice');
          this._showGlobalToast(next ? `Título equipado: «${next}»` : 'Título retirado');
        });
      }

      const parchBtn = card.querySelector('[data-open-parchment]');
      if (parchBtn) {
        parchBtn.addEventListener('click', () => {
          const targetSeal = getSealById(parchBtn.getAttribute('data-open-parchment'));
          if (targetSeal) this.openParchmentReader(targetSeal);
        });
      }

      this.dom.sealsList.appendChild(card);
    });
  }

  _populateNarratorVoiceSelect() {
    const sel = this.dom.selectNarratorVoice;
    if (sel) {
      const currentPreset = audio.normalizeNarratorPresetId(
        storage.getSettings().narratorVoicePreset || audio.narratorVoicePreset || 'cronista_clasico'
      );
      const options = audio.getNarratorVoiceOptions();
      const groups = new Map();
      options.forEach((opt) => {
        if (!groups.has(opt.group)) groups.set(opt.group, []);
        groups.get(opt.group).push(opt);
      });

      sel.innerHTML = '';
      groups.forEach((list, groupLabel) => {
        const og = document.createElement('optgroup');
        og.label = groupLabel;
        list.forEach((item) => {
          const optEl = document.createElement('option');
          optEl.value = item.id;
          optEl.textContent = item.label;
          og.appendChild(optEl);
        });
        sel.appendChild(og);
      });

      const hasCurrent = options.some((o) => o.id === currentPreset);
      sel.value = hasCurrent ? currentPreset : 'cronista_clasico';
    }

    const indieSel = this.dom.selectIndieTimbre;
    if (indieSel) {
      const currentTimbre = storage.getSettings().narratorIndieTimbre || audio.narratorIndieTimbre || 'pergamino_grave';
      const timbres = audio.getIndieTimbreOptions();
      indieSel.innerHTML = '';
      timbres.forEach((item) => {
        const optEl = document.createElement('option');
        optEl.value = item.id;
        optEl.textContent = item.label;
        indieSel.appendChild(optEl);
      });
      indieSel.value = timbres.some((t) => t.id === currentTimbre) ? currentTimbre : 'pergamino_grave';
    }
  }

  _switchSettingsTab(tabKey = 'audio') {
    this.activeSettingsTab = tabKey;
    if (this.dom.settingsTabs) {
      this.dom.settingsTabs.querySelectorAll('[data-settings-tab]').forEach((btn) => {
        const active = btn.getAttribute('data-settings-tab') === tabKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    }
    if (this.dom.modalSettings) {
      this.dom.modalSettings.querySelectorAll('[data-settings-panel]').forEach((panel) => {
        panel.hidden = panel.getAttribute('data-settings-panel') !== tabKey;
      });
    }
    if (this.dom.settingsModalBody) {
      this.dom.settingsModalBody.scrollTop = 0;
    }
  }

  _renderSettingsTitles() {
    if (!this.dom.settingsTitlesList) return;
    const ach = storage.getAchievements();
    const unlockedMap = ach.unlocked || {};
    const equippedTitle = ach.equippedTitle || null;
    if (this.dom.settingsEquippedTitleLabel) {
      this.dom.settingsEquippedTitleLabel.textContent = equippedTitle
        ? `Actualmente equipado: «${equippedTitle}»`
        : 'Sin título equipado · Desbloquea títulos en la Sala de Sellos';
    }

    const unlockedTitles = ARCHIVE_SEALS.filter((s) => s.rewardTitle && unlockedMap[s.id]);
    this.dom.settingsTitlesList.innerHTML = '';
    if (unlockedTitles.length === 0) {
      this.dom.settingsTitlesList.innerHTML = '<p class="settings-card__desc">Aún no has forjado títulos honoríficos. Completa capítulos o pruebas al 100% para desbloquearlos.</p>';
      return;
    }

    unlockedTitles.forEach((seal) => {
      const isEq = equippedTitle === seal.rewardTitle;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `settings-title-pill${isEq ? ' is-equipped' : ''}`;
      btn.textContent = isEq ? `${seal.rewardTitle} · Activo` : seal.rewardTitle;
      btn.addEventListener('click', () => {
        const next = isEq ? null : seal.rewardTitle;
        storage.setEquippedTitle(next);
        this._refreshPlayerIdentity();
        this._renderSettingsTitles();
        audio.playSfx('choice');
        this._showGlobalToast(next ? `Título equipado: «${next}»` : 'Título retirado');
      });
      this.dom.settingsTitlesList.appendChild(btn);
    });
  }

  _renderSettingsAvatars() {
    if (!this.dom.settingsAvatarGrid) return;
    const currentId = storage.getPlayer().avatarId || 'viajero_clasico';
    this.dom.settingsAvatarGrid.innerHTML = '';

    PROFILE_AVATARS.forEach((av) => {
      const selected = av.id === currentId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `settings-avatar-btn${selected ? ' is-selected' : ''}`;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(selected));
      btn.setAttribute('aria-label', av.label);
      btn.title = av.label;
      btn.innerHTML = av.src
        ? `<img src="${av.src}" alt="" class="settings-avatar-btn__img" decoding="async" draggable="false"/>`
        : `<span class="icon-slot">${getIcon('user')}</span>`;
      btn.addEventListener('click', () => {
        storage.setPlayerAvatar(av.id);
        this._refreshPlayerIdentity();
        this._renderSettingsAvatars();
        audio.playSfx('choice');
        this._showGlobalToast(`Retrato actualizado: ${av.label}`);
      });
      this.dom.settingsAvatarGrid.appendChild(btn);
    });
  }

  _renderSettingsMenuThemes() {
    if (!this.dom.settingsMenuThemesGrid) return;
    const unlockedMap = storage.getUnlockedMenuThemes();
    const equippedId = storage.getEquippedMenuTheme();
    const testMode = Boolean(storage.getSettings().testMode);
    const activeTheme = getMenuThemeById(equippedId);

    if (this.dom.settingsEquippedThemeLabel) {
      const unlockedCount = MENU_THEMES.filter((t) => t.defaultUnlocked || unlockedMap[t.id]).length;
      this.dom.settingsEquippedThemeLabel.textContent = `Activo: ${activeTheme.title} · ${unlockedCount} de ${MENU_THEMES.length} desbloqueados`;
    }

    this.dom.settingsMenuThemesGrid.innerHTML = '';
    MENU_THEMES.forEach((theme) => {
      const isUnlocked = Boolean(theme.defaultUnlocked || unlockedMap[theme.id] || testMode);
      const isEquipped = equippedId === theme.id;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `menu-theme-tile${isEquipped ? ' is-equipped' : ''}${isUnlocked ? '' : ' is-locked'}`;
      card.setAttribute('role', 'listitem');
      card.setAttribute('data-theme-id', theme.id);
      card.disabled = !isUnlocked;
      card.style.setProperty('--tile-accent', theme.accent || '#D4AF37');
      card.innerHTML = `
        <span class="menu-theme-tile__preview">
          <img src="${theme.src}" alt="" decoding="async" draggable="false"/>
          ${isUnlocked ? '' : `<span class="menu-theme-tile__lock" aria-hidden="true">${getIcon('lock')}</span>`}
          ${isEquipped ? '<span class="menu-theme-tile__badge">Activo</span>' : ''}
        </span>
        <span class="menu-theme-tile__meta">
          <strong class="menu-theme-tile__title">${theme.title}</strong>
          <span class="menu-theme-tile__sub">${isUnlocked ? theme.philosopher : theme.unlockHint}</span>
        </span>
      `;
      if (isUnlocked) {
        card.addEventListener('click', () => {
          storage.setEquippedMenuTheme(theme.id, { allowPreview: testMode });
          this._applyTitleMenuTheme();
          this._renderSettingsMenuThemes();
          audio.playSfx('choice');
          this._showGlobalToast(`Fondo del Menú Principal: ${theme.title}`);
        });
      }
      this.dom.settingsMenuThemesGrid.appendChild(card);
    });
  }

  _toggleAutoAdvanceSetting({ fromVn = false } = {}) {
    const next = !Boolean(storage.getSettings().voiceAutoAdvance);
    storage.updateSettings({ voiceAutoAdvance: next });
    audio.configure({ voiceAutoAdvance: next });
    this._syncVoicePlaybackButtons();
    audio.playSfx('choice');

    if (!next) {
      this._cancelAutoAdvance();
    } else if (fromVn && this.currentScreen === SCREEN_IDS.VN) {
      this._maybeScheduleAutoAdvance(this.vn.lineRenderToken, audio.getSpeechState() === 'speaking');
    }

    if (fromVn) {
      this._showMicroTip(
        'auto_advance_toggle',
        next ? 'Auto-avance activado' : 'Auto-avance desactivado',
        { repeat: true, durationMs: 2200 }
      );
    } else {
      this._showGlobalToast(next ? 'Auto-avance activado' : 'Auto-avance desactivado');
    }
  }

  _applyReadingComfort(settings) {
    if (!settings || !this.dom.appShell) return;
    const textSize = settings.textSize || 'normal';
    const typeSpeed = settings.typeSpeed || 'normal';
    const reduced = Boolean(settings.reducedMotion);

    this.dom.appShell.setAttribute('data-text-size', textSize);
    this.dom.appShell.setAttribute('data-reduced-motion', String(reduced));

    document.querySelectorAll('[data-text-size]').forEach((b) => {
      const sel = b.getAttribute('data-text-size') === textSize;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-pressed', String(sel));
    });
    document.querySelectorAll('[data-type-speed]').forEach((b) => {
      const sel = b.getAttribute('data-type-speed') === typeSpeed;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-pressed', String(sel));
    });
    if (this.dom.btnToggleReducedMotion) {
      this.dom.btnToggleReducedMotion.setAttribute('aria-checked', String(reduced));
    }
  }

  _applyImportedBackup(rawText) {
    const res = storage.importBackupJson(rawText);
    if (!res.ok) {
      audio.playSfx('wrong');
      this._showGlobalToast(res.message);
      return;
    }
    const settings = storage.getSettings();
    const importedPlayer = storage.getPlayer();
    audio.configure({
      voiceMode: settings.voiceMode || 'speech',
      voiceEnabled: settings.voiceEnabled !== false,
      voiceAutoRead: settings.voiceAutoRead !== false,
      voiceAutoAdvance: Boolean(settings.voiceAutoAdvance),
      narratorVoiceEnabled: settings.narratorVoiceEnabled !== false,
      characterVoiceEnabled: settings.characterVoiceEnabled !== false,
      narratorVoicePreset: settings.narratorVoicePreset || 'sobria',
      musicVolume: typeof settings.musicVolume === 'number' ? settings.musicVolume : 0.62,
      sfxVolume: typeof settings.sfxVolume === 'number' ? settings.sfxVolume : 0.76,
      voiceVolume: typeof settings.voiceVolume === 'number' ? settings.voiceVolume : 0.95,
      mutedAll: Boolean(settings.mutedAll),
      sfxEnabled: settings.sfxEnabled !== false,
      playerName: importedPlayer.name || ''
    });
    this._applyReadingComfort(settings);
    this._syncVolumeSliders(settings);
    this._syncAudioButtons();
    this._syncVoicePlaybackButtons();
    this._applyTitleMenuTheme();
    this._refreshPlayerIdentity();
    this._refreshTitleStats();
    this._renderSelectorCurrentView();
    if (this.dom.inputImportCode) this.dom.inputImportCode.value = '';
    if (this.dom.settingsImportPanel) this.dom.settingsImportPanel.hidden = true;
    audio.playSfx('correct');
    this._showGlobalToast(res.message);
    this.closeSettings();
  }

  // [QA_TEMP_UNLOCK_START]
  _bindQaTempControls() {
    if (this._qaTempBound) {
      this._syncQaButtonsUi();
      return;
    }
    this._qaTempBound = true;

    const unlockIds = ['btn-qa-unlock-title', 'btn-qa-unlock-settings'];
    const restoreIds = ['btn-qa-restore-title', 'btn-qa-restore-settings'];

    unlockIds.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => this.runQaUnlockAll());
      }
    });

    restoreIds.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => this.runQaRestoreBackup());
      }
    });

    this._syncQaButtonsUi();
  }

  _syncQaButtonsUi() {
    const hasBackup = storage.hasQaBackup();
    const titleRestore = document.getElementById('btn-qa-restore-title');
    if (titleRestore) titleRestore.hidden = !hasBackup;

    const statusEl = document.getElementById('qa-backup-status');
    if (statusEl) {
      statusEl.textContent = hasBackup
        ? 'Modo QA activo · Tu partida original está respaldada en cronicas_logos_qa_backup_v4. Pulsa «QA · Restaurar Partida» cuando termines de inspeccionar.'
        : 'Desbloquea al instante los 15 capítulos (3 finales), Jefes Finales 7/7 Oro, 15 amuletos, Galería, Códice completo, fondos animados y Maestría al 150%, guardando un respaldo automático de tu partida real.';
    }
  }

  _refreshUiAfterQaChange() {
    const settings = storage.getSettings();
    this._applyReadingComfort(settings);
    this._applyTitleMenuTheme();
    this._refreshPlayerIdentity();
    this._refreshTitleStats();
    this._renderSelectorCurrentView();
    if (typeof this._renderMenuThemesGrid === 'function') {
      this._renderMenuThemesGrid();
    }
    if (this.dom.btnToggleTestMode) {
      const on = Boolean(settings.testMode);
      this.dom.btnToggleTestMode.setAttribute('aria-checked', String(on));
      this.dom.btnToggleTestMode.classList.toggle('is-on', on);
    }
    if (this.dom.modalGallery && !this.dom.modalGallery.hidden) {
      this.openGallery();
    }
    if (this.dom.modalSeals && !this.dom.modalSeals.hidden) {
      this.openSeals();
    }
    this._syncQaButtonsUi();
  }

  async runQaUnlockAll() {
    audio.ensureUnlocked();
    const manifestCaps = (this.manifest?.materias || []).flatMap((m) => Array.isArray(m?.capitulos) ? m.capitulos : []);
    const byId = new Map();
    [...manifestCaps, ...(this.allChapters || [])].forEach((c) => {
      if (!c || !c.id) return;
      if (c.estado && c.estado !== 'disponible') return;
      const prev = byId.get(c.id) || {};
      byId.set(c.id, { ...prev, ...c });
    });
    Object.keys(EXTRA_CINEMATIC_SCRIPTS || {}).forEach((chId) => {
      if (!byId.has(chId)) byId.set(chId, { id: chId });
    });
    const playable = Array.from(byId.values());

    // Recolecta conceptos del Códice (codice.csv) y citas ya cargadas en memoria para todos los capítulos
    const chapterPayloads = await Promise.all(
      playable.map(async (cap) => {
        let termIds = Array.isArray(cap.codice) ? cap.codice.map((t) => t.id).filter(Boolean) : [];
        const quoteIds = Array.isArray(cap.frasesCelebres)
          ? cap.frasesCelebres.map((q) => q.id || q.frase).filter(Boolean)
          : [];
        if (termIds.length === 0 && cap.carpetaCsv) {
          try {
            const rows = await fetchCsvObjects(`${cap.carpetaCsv}/codice.csv`);
            if (Array.isArray(rows)) {
              termIds = rows.map((r) => r.id).filter(Boolean);
            }
          } catch {
            // Silencio seguro
          }
        }
        return { id: cap.id, termIds, quoteIds };
      })
    );

    const extraQuotesByChapter = {};
    Object.entries(EXTRA_CINEMATIC_SCRIPTS || {}).forEach(([chId, sc]) => {
      if (sc && sc.finalQuote) extraQuotesByChapter[chId] = sc.finalQuote;
    });

    storage.applyQaUnlockAll({
      chapters: chapterPayloads,
      amulets: getAllBossAmulets(),
      menuThemes: MENU_THEMES,
      sealIds: ARCHIVE_SEALS.map((s) => s.id),
      extraQuotesByChapter
    });

    this._refreshUiAfterQaChange();
    audio.playSfx('ending_real');
    this._showGlobalToast('Modo QA activo: 15 capítulos, Códice, Galería, Fondos y Maestría al 150% desbloqueados.');
  }

  runQaRestoreBackup() {
    audio.ensureUnlocked();
    const res = storage.restoreQaBackup();
    this._refreshUiAfterQaChange();
    audio.playSfx('choice');
    this._showGlobalToast(
      res.restored
        ? 'Partida original restaurada desde el respaldo QA.'
        : 'Sin respaldo previo: progreso reiniciado al estado inicial.'
    );
  }
  // [QA_TEMP_UNLOCK_END]

  _syncVoicePlaybackButtons() {
    const state = audio.getSpeechState();
    const settings = storage.getSettings();
    const autoOn = Boolean(settings.voiceAutoAdvance);
    const voiceMode = settings.voiceMode || 'speech';

    document.querySelectorAll('[data-voice-mode]').forEach((b) => {
      const sel = b.getAttribute('data-voice-mode') === voiceMode;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-pressed', String(sel));
    });

    if (this.dom.btnVnVoicePlay) {
      const slot = this.dom.btnVnVoicePlay.querySelector('.icon-slot');
      const isSpeaking = state === 'speaking';
      if (slot) slot.innerHTML = getIcon(isSpeaking ? 'pause' : 'play');
      this.dom.btnVnVoicePlay.classList.toggle('is-active', isSpeaking || state === 'paused');
      this.dom.btnVnVoicePlay.setAttribute(
        'aria-label',
        isSpeaking ? 'Pausar voz' : state === 'paused' ? 'Reanudar voz' : 'Reproducir voz de esta línea'
      );
      this.dom.btnVnVoicePlay.title = isSpeaking ? 'Pausar voz' : state === 'paused' ? 'Reanudar voz' : 'Reproducir voz';
    }

    if (this.dom.btnVnAutoToggle) {
      this.dom.btnVnAutoToggle.classList.toggle('is-active', autoOn);
      this.dom.btnVnAutoToggle.setAttribute('aria-pressed', String(autoOn));
    }

    if (this.dom.btnToggleAutoRead) {
      this.dom.btnToggleAutoRead.setAttribute('aria-checked', String(settings.voiceAutoRead !== false));
    }
    if (this.dom.btnToggleAutoAdvance) {
      this.dom.btnToggleAutoAdvance.setAttribute('aria-checked', String(autoOn));
    }
    if (this.dom.btnToggleNarratorVoice) {
      this.dom.btnToggleNarratorVoice.setAttribute('aria-checked', String(settings.narratorVoiceEnabled !== false));
    }
    if (this.dom.btnToggleCharacterVoice) {
      this.dom.btnToggleCharacterVoice.setAttribute('aria-checked', String(settings.characterVoiceEnabled !== false));
    }
  }

  _cancelAutoAdvance() {
    if (this.autoAdvanceTimer) {
      window.clearTimeout(this.autoAdvanceTimer);
      this.autoAdvanceTimer = null;
    }
  }

  _onCurrentSpeechEnded(renderToken) {
    if (renderToken !== this.vn.lineRenderToken) return;
    this.vn.speechDone = true;
    this._syncVoicePlaybackButtons();
    this._maybeScheduleAutoAdvance(renderToken, true);
  }

  _maybeScheduleAutoAdvance(renderToken, spokeAudio = false) {
    this._cancelAutoAdvance();
    if (!audio.voiceAutoAdvance) return;
    if (this.currentScreen !== SCREEN_IDS.VN) return;
    if (renderToken !== this.vn.lineRenderToken) return;
    if (!this.vn.typewriterDone || !this.vn.speechDone) return;
    if (!this.dom.modalCodice.hidden || !this.dom.modalSettings.hidden) return;

    const node = this.vn.currentNode;
    if (!node) return;
    if (Array.isArray(node.opciones) && node.opciones.length > 0) return;

    const plainLen = String(node.texto || '').replace(/<[^>]+>/g, '').length;
    const delayMs = spokeAudio ? 760 : Math.min(3400, Math.max(1500, plainLen * 28));

    this.autoAdvanceTimer = window.setTimeout(() => {
      this.autoAdvanceTimer = null;
      if (
        this.currentScreen === SCREEN_IDS.VN &&
        audio.voiceAutoAdvance &&
        renderToken === this.vn.lineRenderToken &&
        this.dom.modalCodice.hidden &&
        this.dom.modalSettings.hidden
      ) {
        this._handleDialogueTap({ fromAuto: true });
      }
    }, delayMs);
  }

  openSettings({ focusName = false, tab = null } = {}) {
    this._hideMicroTip();
    this._cancelAutoAdvance();
    audio.stopSpeech();
    const player = storage.getPlayer();
    const settings = storage.getSettings();
    this.dom.inputSettingsName.value = player.name || '';
    this.dom.settingsNameError.hidden = true;
    this._populateNarratorVoiceSelect();
    this._syncVoicePlaybackButtons();
    this._syncAudioButtons();
    this._syncVolumeSliders(settings);
    this._applyReadingComfort(settings);
    this._renderSettingsTitles();
    this._renderSettingsAvatars();
    this._renderSettingsMenuThemes();
    if (this.dom.settingsResetConfirm) this.dom.settingsResetConfirm.hidden = true;
    this.dom.btnToggleSfx.setAttribute('aria-checked', String(settings.sfxEnabled !== false));
    this.dom.btnToggleTestMode.setAttribute('aria-checked', String(Boolean(settings.testMode)));

    const initialTab = tab || (focusName ? 'profile' : (this.activeSettingsTab || 'audio'));
    this._switchSettingsTab(initialTab);

    this.dom.modalSettings.hidden = false;
    audio.playSfx('codice_open');
    if (focusName) {
      window.setTimeout(() => {
        this.dom.inputSettingsName.focus();
        this.dom.inputSettingsName.select();
      }, 90);
    }
  }

  closeSettings() {
    this._hideMicroTip();
    audio.stopSpeech();
    this.dom.modalSettings.hidden = true;
    audio.playSfx('codice_close');
  }

  /* ==================== PARALLAX DE PORTADA Y MICRO-INSTRUCCIONES EFÍMERAS ==================== */

  _bindCoverParallax() {
    const titleScreen = document.getElementById(SCREEN_IDS.TITLE);
    if (!titleScreen || !this.dom.titleBgArt) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;
    let normX = 0;
    let normY = 0;

    const applyParallax = () => {
      rafId = null;
      const layers = this.dom.titleBgArt.querySelectorAll('.parallax-layer[data-parallax-depth]');
      layers.forEach((layer) => {
        const depth = Number(layer.getAttribute('data-parallax-depth') || 0.5);
        const tx = (normX * 12 * depth).toFixed(2);
        const ty = (normY * 9 * depth).toFixed(2);
        layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    };

    const schedule = (x, y) => {
      normX = Math.max(-1, Math.min(1, x));
      normY = Math.max(-1, Math.min(1, y));
      if (!rafId) rafId = window.requestAnimationFrame(applyParallax);
    };

    titleScreen.addEventListener('pointermove', (ev) => {
      if (this.currentScreen !== SCREEN_IDS.TITLE) return;
      const rect = titleScreen.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
      const ry = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
      schedule(rx, ry);
    }, { passive: true });

    titleScreen.addEventListener('pointerleave', () => {
      schedule(0, 0);
    }, { passive: true });
  }

  _showMicroTip(key, text, { durationMs = 3400, repeat = false } = {}) {
    if (!this.dom.microTip || !text) return;
    if (!repeat && key && this.shownMicroTips.has(key)) return;
    if (key) this.shownMicroTips.add(key);

    if (this.microTipTimer) window.clearTimeout(this.microTipTimer);
    this.dom.microTip.textContent = text;
    this.dom.microTip.hidden = false;
    this.microTipTimer = window.setTimeout(() => {
      this._hideMicroTip();
    }, durationMs);
  }

  _hideMicroTip() {
    if (this.microTipTimer) {
      window.clearTimeout(this.microTipTimer);
      this.microTipTimer = null;
    }
    if (this.dom.microTip) {
      this.dom.microTip.hidden = true;
    }
  }

  /* ==================== CARGA DE DATOS DESDE CSV (RFC 4180 UTF-8) ==================== */

  async _loadCatalogFromCsv() {
    const [materiasRows, capitulosRows] = await Promise.all([
      fetchCsvObjects('data/materias.csv'),
      fetchCsvObjects('data/capitulos.csv')
    ]);

    const chaptersBySubject = new Map();
    capitulosRows.forEach((row) => {
      const cap = {
        id: row.id,
        materiaId: row.materiaId,
        orden: Number(row.orden || 0),
        codigo: row.codigo || '',
        epoca: row.epoca || '',
        colorAcento: row.colorAcento || '#D4AF37',
        titulo: row.titulo || '',
        subtitulo: row.subtitulo || '',
        autorNombre: row.autorNombre || '',
        autorEpoca: row.autorEpoca || row.epoca || '',
        personajeId: row.personajeId || '',
        vozPerfil: row.vozPerfil || 'anciano',
        vozLang: row.vozLang || 'es-MX',
        vozPitch: row.vozPitch !== '' ? Number(row.vozPitch) : null,
        vozRate: row.vozRate !== '' ? Number(row.vozRate) : null,
        escenarioInicial: row.escenarioInicial || 'puerto_mileto',
        escenarioEtiqueta: row.escenarioEtiqueta || '',
        ambienteInicial: row.ambienteInicial || 'calma',
        sintoniaInicial: Number(row.sintoniaInicial || 50),
        umbralMalo: Number(row.umbralMalo || 50),
        umbralReal: Number(row.umbralReal || 90),
        palabrasClave: splitPipeList(row.palabrasClave),
        incluyeEscenaExtra: String(row.incluyeEscenaExtra).toLowerCase() === 'true',
        requiereAnterior: String(row.requiereAnterior).toLowerCase() === 'true',
        duracion: row.duracion || '',
        estado: row.estado || 'proximamente',
        carpetaCsv: row.carpetaCsv || '',
        resumenHistorico: row.resumenHistorico || '',
        contextoEpoca: row.contextoEpoca || '',
        aportesYObras: splitPipeList(row.aportesYObras),
        matizClave: row.matizClave || '',
        saltarCorta: parseSkipMap(row.saltarCorta),
        saltarMedia: parseSkipMap(row.saltarMedia),
        prologoCorta: splitPipeList(row.prologoCorta).map((n) => Number(n)).filter((n) => !Number.isNaN(n))
      };
      if (!chaptersBySubject.has(cap.materiaId)) {
        chaptersBySubject.set(cap.materiaId, []);
      }
      chaptersBySubject.get(cap.materiaId).push(cap);
    });

    const materias = materiasRows
      .map((m) => {
        const caps = (chaptersBySubject.get(m.id) || []).sort((a, b) => a.orden - b.orden);
        return {
          id: m.id,
          orden: Number(m.orden || 0),
          nombre: m.nombre || m.id,
          colorAcento: m.colorAcento || '#D4AF37',
          subtitulo: m.subtitulo || '',
          descripcion: m.descripcion || '',
          capitulos: caps
        };
      })
      .sort((a, b) => a.orden - b.orden);

    this.manifest = { materias };
    if (materias.length > 0) {
      this.activeSubjectId = materias[0].id;
    }
  }

  async _preloadAvailableChapters() {
    if (!this.manifest || !Array.isArray(this.manifest.materias)) return;
    const metas = [];
    this.manifest.materias.forEach((mat) => {
      const caps = [...(mat.capitulos || [])].sort((a, b) => (a.orden || 0) - (b.orden || 0));
      caps.forEach((cap) => {
        if (cap.estado === 'disponible' && cap.carpetaCsv) {
          metas.push({ ...cap, materiaNombre: mat.nombre });
        }
      });
    });

    const loaded = await Promise.all(
      metas.map(async (meta) => {
        try {
          return await this._loadChapterFromCsv(meta);
        } catch (err) {
          console.warn(`[Crónicas del Logos] No se pudo precargar ${meta.carpetaCsv}:`, err);
          return null;
        }
      })
    );
    this.allChapters = loaded.filter(Boolean);
  }

  async _loadChapterFromCsv(capMeta) {
    if (!capMeta || !capMeta.carpetaCsv) {
      throw new Error('Metadatos de capítulo sin carpetaCsv');
    }
    const cacheKey = capMeta.carpetaCsv;
    if (this.chapterCache.has(cacheKey)) {
      return this.chapterCache.get(cacheKey);
    }

    const base = capMeta.carpetaCsv.replace(/\/+$/, '');
    const [dialogosRows, opcionesRows, codiceRows, pruebasRows] = await Promise.all([
      fetchCsvObjects(`${base}/dialogos.csv`),
      fetchCsvObjects(`${base}/opciones.csv`),
      fetchCsvObjects(`${base}/codice.csv`),
      fetchCsvObjects(`${base}/pruebas.csv`)
    ]);

    const normalized = this._assembleChapterFromCsv(capMeta, {
      dialogosRows,
      opcionesRows,
      codiceRows,
      pruebasRows
    });

    this.chapterCache.set(cacheKey, normalized);
    return normalized;
  }

  _assembleChapterFromCsv(capMeta, { dialogosRows, opcionesRows, codiceRows, pruebasRows }) {
    const charId = capMeta.personajeId || 'tales';
    const charName = capMeta.autorNombre || capMeta.titulo || 'Pensador';
    const charVoiceProfile = capMeta.vozPerfil || 'anciano';
    const charVoiceCustom = (capMeta.vozPitch !== null || capMeta.vozRate !== null)
      ? {
          lang: capMeta.vozLang || 'es-MX',
          pitch: capMeta.vozPitch ?? 0.78,
          rate: capMeta.vozRate ?? 0.92
        }
      : null;

    const toSceneNode = (row) => {
      const isNarrator = row.rol === 'narrador' || row.hablante === 'Narrador';
      const node = {
        acto: row.acto || capMeta.titulo,
        hablante: row.hablante || (isNarrator ? 'Narrador' : charName),
        rol: isNarrator ? 'narrador' : (row.rol || charId),
        vozPerfil: isNarrator ? 'narrador' : charVoiceProfile,
        vozCustom: isNarrator ? null : charVoiceCustom,
        personaje: row.personaje || null,
        expresion: row.expresion || 'serio',
        texto: row.texto || '',
        siguiente: row.siguiente || null
      };
      if (row.lugar) node.lugar = row.lugar;
      if (row.fondoId) node.fondoId = row.fondoId;
      if (row.ambiente !== '') node.ambiente = row.ambiente;
      if (row.actividadEscena) node.actividadEscena = row.actividadEscena;
      if (row.acotacion) node.acotacion = row.acotacion;
      if (row.fraseCelebre) node.fraseCelebre = row.fraseCelebre;
      if (row.diagramaId) node.diagramaId = row.diagramaId;
      if (row.diagramaPaso !== '') node.diagramaPaso = Number(row.diagramaPaso);
      // Columnas opcionales preparadas para escalar a las 8 materias
      if (row.tipoEscena) node.tipoEscena = row.tipoEscena;
      if (row.ramaOpcional) node.ramaOpcional = row.ramaOpcional;
      if (row.conceptoRefutacion) node.conceptoRefutacion = row.conceptoRefutacion;
      if (row.citaAutor) node.citaAutor = row.citaAutor;
      if (row.notaHilo) node.notaHilo = row.notaHilo;
      return node;
    };

    // Agrupar filas de dialogos.csv por sección
    const bySection = {
      prologo: [],
      historia: [],
      final_meta: [],
      final_malo: [],
      final_neutral: [],
      final_real: [],
      escena_extra: []
    };
    dialogosRows.forEach((row) => {
      const sec = row.seccion || 'historia';
      if (bySection[sec]) bySection[sec].push(row);
    });
    Object.keys(bySection).forEach((k) => {
      bySection[k].sort((a, b) => Number(a.orden || 0) - Number(b.orden || 0));
    });

    // Agrupar opciones.csv por nodoId
    const optionsByNode = new Map();
    opcionesRows.forEach((opt) => {
      if (!opt.nodoId) return;
      if (!optionsByNode.has(opt.nodoId)) optionsByNode.set(opt.nodoId, []);
      optionsByNode.get(opt.nodoId).push(opt);
    });
    optionsByNode.forEach((list) => list.sort((a, b) => Number(a.orden || 0) - Number(b.orden || 0)));

    // Detectar si las opciones de diálogo cargan demasiado la posición A (índice 0)
    const choiceHistoryRows = bySection.historia.filter((r) => (optionsByNode.get(r.id) || []).length > 1);
    const bestIndicesInitial = choiceHistoryRows.map((r) => {
      const opts = optionsByNode.get(r.id) || [];
      let bestI = 0;
      let bestV = -Infinity;
      opts.forEach((o, i) => {
        const v = Number(o.deltaSintonia || 0);
        if (v > bestV) {
          bestV = v;
          bestI = i;
        }
      });
      return bestI;
    });
    const zeroCount = bestIndicesInitial.filter((idx) => idx === 0).length;
    const rebalanceZeroHeavy = choiceHistoryRows.length > 1 && zeroCount >= Math.ceil(choiceHistoryRows.length * 0.75);
    const usedSlots = new Set(bestIndicesInitial.filter((idx) => idx > 0));
    const slotPool = [1, 2, 3, 0].filter((slot) => !usedSlots.has(slot));
    let poolCursor = 0;
    let choiceQuestionCounter = 0;

    // 1. Prólogo y Nodos de historia
    const prologo = bySection.prologo.map(toSceneNode);
    const nodos = {};

    bySection.historia.forEach((row) => {
      const nodeObj = toSceneNode(row);
      const rawOpts = optionsByNode.get(row.id);

      if (Array.isArray(rawOpts) && rawOpts.length > 0) {
        let localBestIdx = 0;
        let localBestVal = -Infinity;
        let opcionesNorm = rawOpts.map((opt, optIdx) => {
          const delta = Number(opt.deltaSintonia || 0);
          if (delta > localBestVal) {
            localBestVal = delta;
            localBestIdx = optIdx;
          }

          let nextId = opt.siguiente || 'FINAL';
          if (opt.respuestaTexto) {
            const respId = `__resp_${row.id}_${optIdx}`;
            nodos[respId] = {
              acto: nodeObj.acto,
              hablante: charName,
              rol: charId,
              vozPerfil: charVoiceProfile,
              vozCustom: charVoiceCustom,
              personaje: charId,
              expresion: opt.respuestaExpresion || 'serio',
              texto: opt.respuestaTexto,
              siguiente: nextId
            };
            nextId = respId;
          }

          return {
            texto: opt.texto || '',
            sintonia: delta,
            grado: opt.grado || null,
            notaGrado: opt.notaGrado || '',
            ramaOpcional: opt.ramaOpcional || '',
            siguiente: nextId
          };
        });

        if (rebalanceZeroHeavy && opcionesNorm.length === 4 && localBestIdx === 0) {
          const fallbackPool = [1, 2, 3, 0];
          const targetSlot = poolCursor < slotPool.length
            ? slotPool[poolCursor]
            : fallbackPool[choiceQuestionCounter % fallbackPool.length];
          poolCursor += 1;
          if (targetSlot > 0) {
            const swapped = [...opcionesNorm];
            [swapped[0], swapped[targetSlot]] = [swapped[targetSlot], swapped[0]];
            opcionesNorm = swapped;
          }
        }
        choiceQuestionCounter += 1;
        nodeObj.opciones = opcionesNorm;
      }

      nodos[row.id] = nodeObj;
    });

    // 2. Finales y Escena Extra
    const finalMetaByType = {};
    bySection.final_meta.forEach((m) => {
      if (m.rol) finalMetaByType[m.rol] = m;
    });

    const extraScenes = bySection.escena_extra.map(toSceneNode);
    if (extraScenes.length > 0 && !extraScenes[extraScenes.length - 1].siguiente) {
      extraScenes[extraScenes.length - 1].siguiente = 'END_SEQUENCE';
    }

    const buildEndingBlock = (type, rows, defaultTitle, defaultBadge, defaultAmb) => {
      const metaRow = finalMetaByType[type] || {};
      const scenes = rows.map(toSceneNode);
      if (scenes.length > 0 && !scenes[scenes.length - 1].siguiente) {
        scenes[scenes.length - 1].siguiente = (type === 'real' && extraScenes.length > 0)
          ? 'EXTRA_SCENES'
          : 'END_SEQUENCE';
      }
      return {
        titulo: metaRow.lugar || defaultTitle,
        insignia: metaRow.acto || defaultBadge,
        ambiente: metaRow.ambiente || defaultAmb,
        resumen: metaRow.texto || '',
        regla: metaRow.acotacion || '',
        escenas: scenes
      };
    };

    const finales = {
      malo: buildEndingBlock('malo', bySection.final_malo, 'Final Malo', 'FINAL MALO · SINTONÍA < 50%', 'tension'),
      neutral: buildEndingBlock('neutral', bySection.final_neutral, 'Final Neutral', 'FINAL NEUTRAL · SINTONÍA 50% – 90%', 'calma'),
      real: buildEndingBlock('real', bySection.final_real, 'Final Real', 'FINAL REAL · LECTURA PROFUNDA', 'solemne')
    };

    // 3. Códice (conceptos de 2 niveles y frases célebres)
    const iconCycle = ['cosmos', 'origin_rings', 'magnet_vital', 'logos_eye', 'physis_leaf', 'triangles'];
    const codice = codiceRows
      .filter((r) => r.tipo === 'concepto')
      .map((r, idx) => {
        const shortDesc = (r.descripcionCorta || r.definicionOContexto || '').trim();
        const detailedDesc = (r.explicacionDetallada || r.nota || '').trim();
        return {
          id: r.id || this._slugify(r.terminoOFrase) || `concepto_${idx + 1}`,
          icono: r.icono || iconCycle[idx % iconCycle.length],
          termino: r.terminoOFrase || '',
          etimologia: r.subtituloOMomento || '',
          definicion: shortDesc,
          descripcionCorta: shortDesc,
          explicacionDetallada: detailedDesc,
          nota: (r.nota || '').trim()
        };
      });

    const frasesCelebres = codiceRows
      .filter((r) => r.tipo === 'frase')
      .map((r, idx) => ({
        id: r.id || `frase_${idx + 1}`,
        frase: r.terminoOFrase || '',
        momento: r.subtituloOMomento || 'Frase célebre',
        contexto: r.definicionOContexto || ''
      }));

    const codiceResumen = (capMeta.resumenHistorico || capMeta.contextoEpoca || capMeta.aportesYObras.length > 0)
      ? {
          resumenHistorico: capMeta.resumenHistorico,
          contextoEpoca: capMeta.contextoEpoca,
          aportesYObras: capMeta.aportesYObras,
          matizClave: capMeta.matizClave
        }
      : null;

    // 4. Pruebas del Jefe Final
    const bossQuestions = pruebasRows.map((q, idx) => {
      const correctIdx = Number(q.correcta || 0);
      const generalExp = q.explicacionGeneral || '';
      const opciones = [
        { texto: q.opcionA, exp: q.expA },
        { texto: q.opcionB, exp: q.expB },
        { texto: q.opcionC, exp: q.expC },
        { texto: q.opcionD, exp: q.expD }
      ]
        .filter((o) => Boolean(o.texto))
        .map((o, i) => ({
          texto: o.texto,
          correcta: i === correctIdx,
          explicacion: o.exp || generalExp
        }));

      return {
        id: q.id || `q_${idx + 1}`,
        modos: splitPipeList(q.modos).length > 0 ? splitPipeList(q.modos) : ['corta', 'media', 'profunda'],
        categoria: q.categoria || 'Dialéctica',
        tema: q.tema || capMeta.titulo,
        enunciado: q.enunciado || '',
        opciones,
        correcta: correctIdx,
        explicacion: generalExp
      };
    });

    const jefe_final = {
      nombre: `Prueba del Logos: ${charName}`,
      subtitulo: 'Preguntas cara a cara sobre el capítulo',
      personaje: charId,
      vozPerfil: charVoiceProfile,
      vozCustom: charVoiceCustom,
      ambiente: 'examen',
      preguntas: bossQuestions
    };

    // 5. Modos de lectura
    const modosLectura = {
      corta: {
        ...READING_MODE_DEFAULTS.corta,
        saltarNodos: capMeta.saltarCorta || {},
        incluirPrologo: capMeta.prologoCorta.length > 0 ? capMeta.prologoCorta : [0, 2]
      },
      media: {
        ...READING_MODE_DEFAULTS.media,
        saltarNodos: capMeta.saltarMedia || {}
      },
      profunda: {
        ...READING_MODE_DEFAULTS.profunda,
        saltarNodos: {}
      }
    };

    return {
      id: capMeta.id,
      materia: capMeta.materiaNombre || 'Filosofía',
      titulo: capMeta.titulo,
      autorNombre: charName,
      autorEpoca: capMeta.autorEpoca || capMeta.epoca || 'Antigüedad',
      colorAcento: capMeta.colorAcento || '#D4AF37',
      escenarioInicial: capMeta.escenarioInicial || 'puerto_mileto',
      escenarioEtiqueta: capMeta.escenarioEtiqueta || capMeta.autorEpoca || '',
      ambienteInicial: capMeta.ambienteInicial || 'calma',
      sintoniaInicial: capMeta.sintoniaInicial ?? 50,
      umbralMalo: capMeta.umbralMalo ?? 50,
      umbralReal: capMeta.umbralReal ?? 90,
      maxSintoniaPosible: 100,
      nodoInicial: bySection.historia.length > 0 ? bySection.historia[0].id : null,
      prologo,
      modosLectura,
      frasesCelebres,
      codice,
      codiceResumen,
      nodos,
      finales,
      escenas_extra: extraScenes,
      jefe_final
    };
  }

  _slugify(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
  }

  _matchTermIdByText(text) {
    if (!text) return null;
    const clean = this._slugify(text);
    const aliases = {
      el_ser_es: 'el_ser_y_el_no_ser',
      no_ser: 'el_ser_y_el_no_ser',
      doxa: 'v_a_de_la_opini_n_doxa',
      apeiron: 'peiron_lo_ilimitado_indeterminado'
    };
    const matchInList = (list) => {
      if (!Array.isArray(list)) return null;
      if (aliases[clean]) {
        const aliased = list.find((c) => c.id === aliases[clean]);
        if (aliased) return aliased.id;
      }
      const hit = list.find((c) => {
        const slug = this._slugify(c.termino);
        return c.id === clean || slug === clean || slug.includes(clean) || clean.includes(slug);
      });
      return hit ? hit.id : null;
    };
    const localHit = this.activeChapter ? matchInList(this.activeChapter.codice) : null;
    if (localHit) return localHit;
    for (const ch of (this.allChapters || [])) {
      const globalHit = matchInList(ch.codice);
      if (globalHit) return globalHit;
    }
    return aliases[clean] || null;
  }

  _matchQuoteIdByText(text) {
    if (!this.activeChapter || !Array.isArray(this.activeChapter.frasesCelebres) || !text) return null;
    const clean = this._slugify(text);
    const found = this.activeChapter.frasesCelebres.find((f) => {
      const qSlug = this._slugify(f.frase);
      return qSlug === clean || qSlug.includes(clean) || clean.includes(qSlug);
    });
    return found ? found.id : null;
  }

  _findFirstAvailableChapterMeta() {
    if (!this.manifest) return null;
    for (const materia of this.manifest.materias) {
      for (const cap of materia.capitulos) {
        if (cap.estado === 'disponible' && cap.carpetaCsv) return { ...cap, materiaNombre: materia.nombre };
      }
    }
    return null;
  }

  _findChapterMetaById(chapterId) {
    if (!this.manifest) return null;
    for (const materia of this.manifest.materias) {
      for (const cap of materia.capitulos) {
        if (cap.id === chapterId) return { ...cap, materiaNombre: materia.nombre };
      }
    }
    return null;
  }

  /* ==================== MÁQUINA DE ESTADOS DE PANTALLA ==================== */

  setScreen(screenId) {
    if (this.currentScreen !== screenId) {
      this._cancelAutoAdvance();
      this._dismissChapterIntro({ immediate: true, skipCallback: true });
      audio.stopSpeech();
      this._stopTypewriter();
      this._hideMicroTip();
      if (this.presence) {
        this.presence.stopAllSpeech();
        this.presence.setTurn('listening');
      }
    }
    this.currentScreen = screenId;

    Object.values(SCREEN_IDS).forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('screen--active', id === screenId);
    });

    if (screenId === SCREEN_IDS.WELCOME || screenId === SCREEN_IDS.TITLE || screenId === SCREEN_IDS.SELECTOR) {
      audio.setChapterContext(null);
      audio.setAmbient('menu');
      if (screenId !== SCREEN_IDS.SELECTOR) {
        this._applyChapterTheme('#D4AF37', null);
      }
    }
  }

  _syncAudioButtons() {
    document.querySelectorAll('[data-action="toggle-voice"]').forEach((btn) => {
      const slot = btn.querySelector('.icon-slot');
      if (slot) slot.innerHTML = getIcon(audio.voiceEnabled ? 'voice-on' : 'voice-off');
      btn.classList.toggle('icon-btn--active', audio.voiceEnabled);
      btn.setAttribute('aria-pressed', String(audio.voiceEnabled));
    });

    document.querySelectorAll('[data-action="toggle-music"]').forEach((btn) => {
      const slot = btn.querySelector('.icon-slot');
      if (slot) slot.innerHTML = getIcon(audio.musicEnabled ? 'music-on' : 'music-off');
      btn.classList.toggle('icon-btn--active', audio.musicEnabled);
      btn.setAttribute('aria-pressed', String(audio.musicEnabled));
    });

    document.querySelectorAll('[data-action="toggle-mute"]').forEach((btn) => {
      const slot = btn.querySelector('.icon-slot');
      if (slot) slot.innerHTML = getIcon(audio.mutedAll ? 'mute-on' : 'mute-off');
      btn.classList.toggle('icon-btn--active', audio.mutedAll);
      btn.setAttribute('aria-pressed', String(audio.mutedAll));
    });

    if (this.dom.btnToggleMuteAll) {
      this.dom.btnToggleMuteAll.setAttribute('aria-checked', String(Boolean(audio.mutedAll)));
    }
  }

  _syncVolumeSliders(settings) {
    const sync = (slider, label, val) => {
      const pct = Math.round(Math.max(0, Math.min(1, Number(val) || 0)) * 100);
      if (slider) slider.value = String(pct);
      if (label) label.textContent = `${pct}%`;
    };
    sync(this.dom.rangeVolMusic, this.dom.valVolMusic, settings.musicVolume ?? 0.62);
    sync(this.dom.rangeVolSfx, this.dom.valVolSfx, settings.sfxVolume ?? 0.76);
    sync(this.dom.rangeVolVoice, this.dom.valVolVoice, settings.voiceVolume ?? 0.95);
  }

  _launchFocusedChapterFromBackground() {
    if (this.currentScreen !== SCREEN_IDS.SELECTOR || this.selectorView !== 'chapters') return;
    const focusedCard = this.dom.chapterList ? this.dom.chapterList.querySelector('.chapter-card.is-focused') : null;
    if (!focusedCard || focusedCard.classList.contains('chapter-card--locked')) return;
    const playBtn = focusedCard.querySelector('[data-cmd="play"]');
    if (!playBtn || playBtn.disabled) return;

    this.dom.selectorChaptersView.classList.remove('is-bg-launching');
    void this.dom.selectorChaptersView.offsetWidth;
    this.dom.selectorChaptersView.classList.add('is-bg-launching');
    window.setTimeout(() => this.dom.selectorChaptersView.classList.remove('is-bg-launching'), 360);

    audio.playSfx('level_enter');
    playBtn.click();
  }

  _openTermPopover(termId, fallbackText = '') {
    let entry = null;
    let authorName = this.activeChapter ? (this.activeChapter.autorNombre || this.activeChapter.titulo) : '';
    const cleanFallback = this._slugify(fallbackText);
    const resolvedId = termId || this._matchTermIdByText(fallbackText);

    const findEntryInList = (list) => {
      if (!Array.isArray(list)) return null;
      return list.find((c) => c.id === resolvedId)
        || list.find((c) => {
          const slug = this._slugify(c.termino);
          return cleanFallback && (slug === cleanFallback || slug.includes(cleanFallback) || cleanFallback.includes(slug));
        });
    };

    if (this.activeChapter && Array.isArray(this.activeChapter.codice)) {
      entry = findEntryInList(this.activeChapter.codice);
    }

    if (!entry) {
      for (const ch of this.allChapters) {
        const hit = findEntryInList(ch.codice);
        if (hit) {
          entry = hit;
          authorName = ch.autorNombre || ch.titulo;
          break;
        }
      }
    }

    if (!entry) {
      this._openTermPopoverFromObj({
        id: resolvedId,
        termino: fallbackText || 'Concepto',
        etimologia: '',
        autor: authorName,
        descripcionCorta: 'Término filosófico clave registrado en el Códice del Logos.',
        explicacionDetallada: ''
      });
      return;
    }

    if (this.activeChapter) {
      storage.registerDiscoveredTerms(this.activeChapter.id, [entry.id]);
    }

    this._openTermPopoverFromObj({
      id: entry.id,
      termino: entry.termino,
      etimologia: entry.etimologia || '',
      autor: authorName,
      definicion: entry.descripcionCorta || entry.definicion || entry.nota || '',
      descripcionCorta: entry.descripcionCorta || entry.definicion || entry.nota || '',
      explicacionDetallada: entry.explicacionDetallada || entry.nota || ''
    });
  }

  _openTermPopoverFromObj({
    id = null,
    termino = '',
    etimologia = '',
    autor = '',
    definicion = '',
    descripcionCorta = '',
    explicacionDetallada = ''
  }) {
    if (!this.dom.termPopover) return;
    storage.recordTermConsulted();
    this._checkAchievements();
    this.activePopoverTermId = id;
    const shortText = (descripcionCorta || definicion || '').trim();
    const detailText = (explicacionDetallada || '').trim();
    const hasDetail = Boolean(detailText && detailText !== shortText);

    if (this.dom.termPopoverTitle) this.dom.termPopoverTitle.textContent = termino;
    if (this.dom.termPopoverEtym) {
      this.dom.termPopoverEtym.textContent = etimologia;
      this.dom.termPopoverEtym.hidden = !etimologia;
    }
    if (this.dom.termPopoverAuthor) {
      this.dom.termPopoverAuthor.textContent = autor ? `Autor · ${autor}` : '';
      this.dom.termPopoverAuthor.hidden = !autor;
    }
    if (this.dom.termPopoverDef) this.dom.termPopoverDef.textContent = shortText;
    if (this.dom.termPopoverDetailText) this.dom.termPopoverDetailText.textContent = detailText;
    if (this.dom.termPopoverDetail) this.dom.termPopoverDetail.hidden = true;
    if (this.dom.termPopoverCard) this.dom.termPopoverCard.classList.remove('is-detail-open');
    if (this.dom.btnTermPopoverDetail) {
      this.dom.btnTermPopoverDetail.hidden = !hasDetail;
      this.dom.btnTermPopoverDetail.setAttribute('aria-expanded', 'false');
    }
    if (this.dom.termPopoverDetailBtnLabel) {
      this.dom.termPopoverDetailBtnLabel.textContent = 'Ver más a detalle';
    }
    if (this.dom.btnTermPopoverCodice) {
      this.dom.btnTermPopoverCodice.hidden = !this.activeChapter;
    }
    if (this.dom.termPopoverScroll) this.dom.termPopoverScroll.scrollTop = 0;
    this.dom.termPopover.hidden = false;
    audio.playSfx('term_popover');
  }

  _toggleTermPopoverDetail() {
    if (!this.dom.termPopoverDetail || !this.dom.btnTermPopoverDetail) return;
    const willOpen = this.dom.termPopoverDetail.hidden;
    this.dom.termPopoverDetail.hidden = !willOpen;
    if (this.dom.termPopoverCard) {
      this.dom.termPopoverCard.classList.toggle('is-detail-open', willOpen);
    }
    this.dom.btnTermPopoverDetail.setAttribute('aria-expanded', String(willOpen));
    if (this.dom.termPopoverDetailBtnLabel) {
      this.dom.termPopoverDetailBtnLabel.textContent = willOpen ? 'Ocultar detalle' : 'Ver más a detalle';
    }
    if (willOpen && this.dom.termPopoverScroll) {
      window.requestAnimationFrame(() => {
        if (this.dom.termPopoverScroll) {
          this.dom.termPopoverScroll.scrollTo({
            top: this.dom.termPopoverScroll.scrollHeight,
            behavior: 'smooth'
          });
        }
      });
    }
    // Solo SFX suave de interfaz: jamás corta la voz ni avanza el diálogo
    audio.playSfx('advance');
  }

  _closeTermPopover() {
    if (!this.dom.termPopover || this.dom.termPopover.hidden) return;
    this.dom.termPopover.hidden = true;
    if (this.dom.termPopoverDetail) this.dom.termPopoverDetail.hidden = true;
    if (this.dom.termPopoverCard) this.dom.termPopoverCard.classList.remove('is-detail-open');
    if (this.dom.btnTermPopoverDetail) this.dom.btnTermPopoverDetail.setAttribute('aria-expanded', 'false');
    if (this.dom.termPopoverDetailBtnLabel) this.dom.termPopoverDetailBtnLabel.textContent = 'Ver más a detalle';
    this.activePopoverTermId = null;
  }

  _refreshTitleStats() {
    const summary = storage.getGlobalSummary();
    const liveChaptersCount = Math.max(1, this.allChapters.length);
    const totalPossibleEndings = liveChaptersCount * 3;
    this.dom.statTotalEndings.textContent = `${summary.totalEndings} / ${totalPossibleEndings}`;
    this.dom.statBestSintonia.textContent =
      summary.bestSintonia !== null ? `${summary.bestSintonia}%` : '--%';
    this.dom.statBestExam.textContent = summary.bestExam
      ? `${summary.bestExam.correct}/${summary.bestExam.total}`
      : '--';

    if (this.dom.joniaEraPill && this.allChapters.length > 0) {
      this.dom.joniaEraPill.textContent = `${this.allChapters.length} capítulos · Siglos VI–III a. C.`;
    }
    if (this.dom.joniaCardTitle && this.allChapters.length >= 3) {
      this.dom.joniaCardTitle.textContent = 'Jonia, Magna Grecia y Atenas';
    }
    if (this.dom.joniaCardSub && this.allChapters.length >= 2) {
      this.dom.joniaCardSub.textContent = 'De Tales de Mileto a Zenón de Citio';
    }

    // Barra de Maestría Global 0%–150% (0–100% Finales Reales + 100–150% Jefes Finales)
    const masterySlot = document.getElementById('title-mastery150-slot');
    if (masterySlot) {
      const playableIds = this.allChapters
        .filter((c) => c && (c.carpetaCsv || c.estado === 'disponible' || c.id))
        .map((c) => c.id);
      const globalMastery = computeMastery150(storage, playableIds.length > 0 ? playableIds : undefined);
      masterySlot.innerHTML = renderMastery150BarHtml(globalMastery, {
        label: 'Maestría Global',
        compact: true
      });
    }

    // Botón principal protagonista: "Continuar" si existe avance guardado, o "Comenzar" si es nuevo
    const hasAnySavedProgress =
      summary.totalEndings > 0 ||
      summary.bestSintonia !== null ||
      this.allChapters.some((cap) => {
        const rec = storage.getChapter(cap.id);
        return Boolean(rec && (rec.currentNodeId || rec.completedCount > 0 || (rec.visitedNodes && rec.visitedNodes.length > 0)));
      });
    if (this.dom.btnEnterSelectorTitle) {
      this.dom.btnEnterSelectorTitle.textContent = hasAnySavedProgress ? 'Continuar' : 'Comenzar';
    }
    if (this.dom.btnEnterSelectorSub) {
      this.dom.btnEnterSelectorSub.textContent = hasAnySavedProgress
        ? 'Retomar crónicas y disciplinas'
        : 'Entrar al Archivo de disciplinas';
    }
  }

  /* ==================== TEMA CROMÁTICO POR CAPÍTULO ==================== */

  _hexToRgba(hex, alpha) {
    const clean = String(hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(212, 175, 55, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  _ensureReadableAccent(colorHex) {
    const fallback = '#D4AF37';
    const clean = String(colorHex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return fallback;

    let r = parseInt(clean.slice(0, 2), 16);
    let g = parseInt(clean.slice(2, 4), 16);
    let b = parseInt(clean.slice(4, 6), 16);

    const lum = (rr, gg, bb) => {
      const toLin = (v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * toLin(rr) + 0.7152 * toLin(gg) + 0.0722 * toLin(bb);
    };

    const bgLum = lum(19, 24, 34); // --bg-slate (#131822)
    let guard = 0;
    while (((lum(r, g, b) + 0.05) / (bgLum + 0.05)) < 4.6 && guard < 12) {
      r = Math.min(242, Math.round(r + (242 - r) * 0.22));
      g = Math.min(236, Math.round(g + (236 - g) * 0.22));
      b = Math.min(220, Math.round(b + (220 - b) * 0.22));
      guard += 1;
    }

    const toHex = (n) => n.toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  _applyChapterTheme(colorHex, chapterId = null) {
    const theme = chapterId ? CHAPTER_VISUAL_THEMES[chapterId] : null;
    const accent = this._ensureReadableAccent(theme ? theme.accent : colorHex);
    const secondary = theme ? theme.secondary : '#E8C962';
    const surfaceDeep = theme ? theme.surfaceDeep : '#0B0E14';
    const surfaceMid = theme ? theme.surfaceMid : '#161D2C';

    this.dom.appShell.style.setProperty('--chapter-accent', accent);
    this.dom.appShell.style.setProperty('--chapter-accent-soft', this._hexToRgba(accent, 0.18));
    this.dom.appShell.style.setProperty('--chapter-accent-border', this._hexToRgba(accent, 0.52));
    this.dom.appShell.style.setProperty('--chapter-secondary', secondary);
    this.dom.appShell.style.setProperty('--chapter-surface-deep', surfaceDeep);
    this.dom.appShell.style.setProperty('--chapter-surface-mid', surfaceMid);

    if (this.dom.stageAtmosphere) {
      this.dom.stageAtmosphere.style.background = theme ? theme.stageTint : 'none';
    }
  }

  _toRomanNumeral(num) {
    const romans = [
      'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
      'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'
    ];
    return romans[Math.max(0, (Number(num) || 1) - 1)] || String(num || '');
  }

  _showChapterIntro(chapter, onDone) {
    const el = this.dom.vnChapterIntro;
    if (!el || !chapter) {
      if (typeof onDone === 'function') onDone();
      return;
    }

    this._dismissChapterIntro({ immediate: true, skipCallback: true });

    const loader = getChapterLoaderTheme(chapter.id, chapter);
    const shortKicker = loader.kicker || `CAPÍTULO ${this._toRomanNumeral(chapter.orden || 1)}`;

    el.style.setProperty('--intro-grad', loader.grad);
    el.style.setProperty('--loader-accent', loader.accent || '#D4AF37');
    el.setAttribute('data-loader-theme', loader.id || 'default');
    el.classList.remove('is-leaving', 'is-ready');
    this.chapterIntroReady = false;

    // Portada dedicada del capítulo como fondo de la pantalla de carga
    if (this.dom.chapterIntroBg) {
      const coverSrc = loader.coverSrc || (resolveChapterCover(chapter.id)?.src);
      this.dom.chapterIntroBg.innerHTML = coverSrc
        ? `<img class="vn-chapter-intro__bg-img" src="${coverSrc}" alt="" decoding="async" fetchpriority="high" draggable="false"/>`
        : '';
    }

    // Motivo SVG temático animado a 60 FPS (solo transform/opacity/stroke-dashoffset)
    if (this.dom.chapterIntroMotif) {
      this.dom.chapterIntroMotif.innerHTML = loader.motifSvg || '';
      this.dom.chapterIntroMotif.hidden = false;
    }
    if (this.dom.chapterIntroKicker) this.dom.chapterIntroKicker.textContent = shortKicker;
    if (this.dom.chapterIntroTitle) this.dom.chapterIntroTitle.textContent = loader.title || chapter.autorNombre || chapter.titulo;
    if (this.dom.chapterIntroEpigraph) this.dom.chapterIntroEpigraph.textContent = loader.origin || chapter.epoca || '';
    if (this.dom.chapterIntroPhrase) this.dom.chapterIntroPhrase.textContent = loader.phrase || '';

    if (this.dom.chapterIntroStatus) this.dom.chapterIntroStatus.hidden = false;
    if (this.dom.chapterIntroStatusText) this.dom.chapterIntroStatusText.textContent = 'Preparando archivo…';
    if (this.dom.btnSkipChapterIntro) this.dom.btnSkipChapterIntro.hidden = true;

    const restartAnimNodes = el.querySelectorAll('.vn-chapter-intro__bar span, .vn-chapter-intro__line, .vn-chapter-intro__bg-img');
    restartAnimNodes.forEach((node) => {
      node.style.animation = 'none';
      void node.offsetWidth;
      node.style.animation = '';
    });

    el.hidden = false;
    if (this.dom.globalToast) this.dom.globalToast.hidden = true;
    audio.playSfx('level_enter');

    this.chapterIntroFinishCb = typeof onDone === 'function' ? onDone : null;
    const introToken = (this.chapterIntroToken || 0) + 1;
    this.chapterIntroToken = introToken;

    // Precarga real en segundo plano de fondo de escena + portada antes de habilitar "Toca o haz clic para iniciar"
    const preloadUrls = [];
    const sceneBgCfg = resolveBackgroundConfig(chapter.escenarioInicial, chapter.id);
    if (sceneBgCfg && sceneBgCfg.src) preloadUrls.push(sceneBgCfg.src);
    if (loader.coverSrc) preloadUrls.push(loader.coverSrc);

    const loadImg = (url) => new Promise((resolve) => {
      if (typeof Image === 'undefined' || !url) {
        resolve();
        return;
      }
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = url;
      if (img.complete) resolve();
    });

    const minVisualDelay = new Promise((resolve) => window.setTimeout(resolve, storage.getSettings().reducedMotion ? 160 : 420));
    const maxSafetyWait = new Promise((resolve) => window.setTimeout(resolve, 1400));

    Promise.race([
      Promise.all([minVisualDelay, ...preloadUrls.map(loadImg)]),
      maxSafetyWait
    ]).then(() => {
      if (this.chapterIntroToken !== introToken || !el || el.hidden) return;
      this.chapterIntroReady = true;
      el.classList.add('is-ready');
      if (this.dom.chapterIntroStatus) this.dom.chapterIntroStatus.hidden = true;
      if (this.dom.btnSkipChapterIntro) this.dom.btnSkipChapterIntro.hidden = false;
    });
  }

  _dismissChapterIntro({ immediate = false, skipCallback = false } = {}) {
    if (this.chapterIntroTimer) {
      window.clearTimeout(this.chapterIntroTimer);
      this.chapterIntroTimer = null;
    }

    const el = this.dom.vnChapterIntro;
    if (!immediate && !skipCallback && el && !el.hidden && !this.chapterIntroReady) {
      // Si el usuario toca mientras termina la breve precarga, habilita y avanza limpiamente
      this.chapterIntroReady = true;
    }

    // Confirma AudioContext activo con el gesto del usuario al iniciar la escena
    if (!skipCallback) {
      audio.ensureUnlocked();
    }

    const cb = skipCallback ? null : this.chapterIntroFinishCb;
    this.chapterIntroFinishCb = null;
    this.chapterIntroToken = (this.chapterIntroToken || 0) + 1;

    const cleanupMotif = () => {
      // Desmonta el SVG animado al salir para no dejar loops vivos
      if (this.dom.chapterIntroMotif) this.dom.chapterIntroMotif.innerHTML = '';
    };

    if (!el || el.hidden) {
      cleanupMotif();
      if (cb) cb();
      return;
    }

    if (immediate) {
      el.hidden = true;
      el.classList.remove('is-leaving', 'is-ready');
      cleanupMotif();
      if (cb) cb();
      return;
    }

    if (el.classList.contains('is-leaving')) return;
    el.classList.add('is-leaving');
    audio.playSfx('choice');
    window.setTimeout(() => {
      el.hidden = true;
      el.classList.remove('is-leaving', 'is-ready');
      cleanupMotif();
      if (cb) cb();
    }, 280);
  }

  /* ==================== CARRUSELES HORIZONTALES: 9 MATERIAS -> CAPÍTULOS CRONOLÓGICOS ==================== */

  openSelector(view = 'subjects', subjectId = null) {
    if (storage.getPlayer().tutorialCompleted !== true && this.tutorial) {
      this.setScreen(SCREEN_IDS.TITLE);
      this.tutorial.open(0, { mandatory: true });
      return;
    }
    if (subjectId) this.activeSubjectId = subjectId;
    this.selectorView = view;
    this.setScreen(SCREEN_IDS.SELECTOR);
    this._renderSelectorCurrentView();
  }

  _renderSelectorCurrentView() {
    if (this.selectorView === 'chapters') {
      this._renderChaptersForActiveSubject();
    } else {
      this._renderSubjectsGrid();
    }
  }

  _renderSubjectsGrid() {
    if (!this.manifest) return;

    const settings = storage.getSettings();
    this.dom.selectorHeading.textContent = 'Disciplinas';
    this.dom.selectorSubtitle.textContent = 'Elige un tomo del Archivo';
    this.dom.selectorSubjectsView.hidden = false;
    this.dom.selectorChaptersView.hidden = true;
    this.dom.subjectsTestmodePill.hidden = !settings.testMode;

    if (this.dom.screenSelector) {
      this.dom.screenSelector.setAttribute('data-selector-mode', 'subjects');
    }
    clearSelectorBackdrop(this.dom.selectorBackdropMedia);

    this.dom.subjectsGrid.innerHTML = '';

    const materias = this.manifest.materias || [];
    const initialIdx = Math.max(0, materias.findIndex((m) => m.id === this.activeSubjectId));

    const updateSubjectBackdropMood = (mat) => {
      if (!mat) return;
      const readable = this._ensureReadableAccent(mat.colorAcento || '#D4AF37');
      this._applyChapterTheme(readable);
      if (this.dom.selectorBackdropAura) {
        this.dom.selectorBackdropAura.style.setProperty('--selector-mood-accent', readable);
        this.dom.selectorBackdropAura.style.setProperty('--selector-mood-soft', this._hexToRgba(readable, 0.24));
      }
    };

    materias.forEach((mat, idx) => {
      const chapters = mat.capitulos || [];
      const availableChapters = chapters.filter((c) => c.estado === 'disponible' && c.carpetaCsv);
      const availableCount = availableChapters.length;
      const isLive = availableCount > 0;

      let completedChapters = 0;
      let realEndings = 0;
      if (isLive) {
        availableChapters.forEach((c) => {
          const rec = storage.getChapter(c.id);
          if (rec.completedCount > 0) completedChapters += 1;
          if (rec.endingsUnlocked && rec.endingsUnlocked.real) realEndings += 1;
        });
      }
      const progressPct = isLive ? Math.round((completedChapters / availableCount) * 100) : 0;

      const card = document.createElement('button');
      card.type = 'button';
      card.role = 'listitem';
      card.className = `subject-card carousel-card archive-plaque${isLive ? ' subject-card--featured' : ' subject-card--sealed'}`;
      const readableAccent = this._ensureReadableAccent(mat.colorAcento || '#D4AF37');
      card.style.setProperty('--card-accent', readableAccent);

      const subjectCoverSrc = isLive ? resolveSubjectCover(mat.id) : null;
      card.innerHTML = `
        <svg class="archive-corners" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 14 V2 H14 M86 2 H98 V14 M98 86 V98 H86 M14 98 H2 V86" fill="none" stroke="currentColor" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
        </svg>
        ${subjectCoverSrc ? `<div class="subject-card__cover-art" aria-hidden="true"><img src="${subjectCoverSrc}" alt="" decoding="async" draggable="false"/></div>` : ''}
        <div class="subject-card__hero">
          <div class="subject-card__top">
            <span class="subject-card__volume">TOMO ${this._toRomanNumeral(idx + 1)}</span>
            <span class="subject-card__status${isLive ? ' subject-card__status--live' : ' subject-card__status--sealed'}">
              ${isLive ? `${availableCount} capítulos` : 'Próximamente'}
            </span>
          </div>
          <div class="subject-card__emblem-wrap">
            <div class="subject-card__logo subject-card__logo--lg">${getSubjectLogo(mat.id)}</div>
          </div>
          <h3 class="subject-card__name">${mat.nombre}</h3>
          <svg class="editorial-divider editorial-divider--sm" viewBox="0 0 140 10" aria-hidden="true">
            <line x1="0" y1="5" x2="60" y2="5" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
            <polygon points="70,1 74,5 70,9 66,5" fill="currentColor"/>
            <line x1="80" y1="5" x2="140" y2="5" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
          </svg>
          <p class="subject-card__sub">${mat.subtitulo}</p>
          ${isLive ? `
            ${renderMastery150BarHtml(
              computeMastery150(storage, availableChapters.map((c) => c.id)),
              { label: `Maestría · ${mat.nombre}`, compact: true }
            )}
          ` : `
            <div class="subject-seal-note">
              <span class="icon-slot icon-slot--xs">${getIcon('lock')}</span>
              <span>Archivo sellado · Próximamente</span>
            </div>
          `}
        </div>
        <div class="subject-card__cta">
          <span>${isLive ? 'Abrir crónicas' : 'Ver catálogo'}</span>
          <span class="icon-slot icon-slot--xs">${getIcon('chevron-right')}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        audio.playSfx('choice');
        this.activeSubjectId = mat.id;
        this.selectorView = 'chapters';
        this._renderChaptersForActiveSubject();
      });

      this.dom.subjectsGrid.appendChild(card);
    });

    if (materias[initialIdx]) {
      updateSubjectBackdropMood(materias[initialIdx]);
    }

    this.subjectsCarousel = createHorizontalCarousel({
      trackEl: this.dom.subjectsGrid,
      prevBtn: this.dom.btnSubjectsPrev,
      nextBtn: this.dom.btnSubjectsNext,
      dotsEl: this.dom.subjectsDots,
      counterEl: this.dom.subjectsCounter,
      initialIndex: initialIdx,
      onChange: (idx) => {
        const focusedMat = materias[idx];
        if (focusedMat) {
          this.activeSubjectId = focusedMat.id;
          updateSubjectBackdropMood(focusedMat);
        }
        audio.playSfx('advance');
      }
    });

    this._showMicroTip('subjects_swipe', 'Desliza para explorar cada disciplina');
  }

  _renderChaptersForActiveSubject() {
    if (!this.manifest) return;

    const settings = storage.getSettings();
    const subject = this.manifest.materias.find((m) => m.id === this.activeSubjectId) || this.manifest.materias[0];
    this.activeSubjectId = subject.id;

    this.dom.selectorHeading.textContent = subject.nombre;
    this.dom.selectorSubtitle.textContent = 'Orden cronológico';
    this.dom.selectorSubjectsView.hidden = true;
    this.dom.selectorChaptersView.hidden = false;
    if (this.dom.chaptersTestmodePill) {
      this.dom.chaptersTestmodePill.hidden = !settings.testMode;
    }
    if (this.dom.screenSelector) {
      this.dom.screenSelector.setAttribute('data-selector-mode', 'chapters');
    }
    if (this.dom.chaptersSubjectBanner) {
      this.dom.chaptersSubjectBanner.innerHTML = '';
      this.dom.chaptersSubjectBanner.hidden = true;
    }

    this.dom.chapterList.innerHTML = '';

    const chaptersOrdered = [...(subject.capitulos || [])].sort((a, b) => (a.orden || 0) - (b.orden || 0));
    const initialChapterIdx = this.activeChapter
      ? Math.max(0, chaptersOrdered.findIndex((c) => c.id === this.activeChapter.id))
      : 0;
    const chapterIds = chaptersOrdered.map((c) => c.id);

    const syncFocusedChapterBackdrop = (idx) => {
      const cap = chaptersOrdered[idx];
      if (!cap) return;
      const accent = this._ensureReadableAccent(cap.colorAcento || subject.colorAcento || '#D4AF37');
      this._applyChapterTheme(accent, cap.id);
      if (this.dom.selectorBackdropAura) {
        this.dom.selectorBackdropAura.style.setProperty('--selector-mood-accent', accent);
        this.dom.selectorBackdropAura.style.setProperty('--selector-mood-soft', this._hexToRgba(accent, 0.22));
      }
      const hasBg = applySelectorBackdrop(this.dom.selectorBackdropMedia, cap.id, cap.escenarioInicial);
      if (this.dom.screenSelector) {
        this.dom.screenSelector.classList.toggle('has-chapter-backdrop', hasBg);
      }
      preloadSelectorNeighborBackgrounds(chapterIds, idx);
      if (this.dom.chaptersEraLabel) {
        const theme = CHAPTER_VISUAL_THEMES[cap.id];
        this.dom.chaptersEraLabel.textContent = (theme && theme.epigraph) || cap.epoca || 'Orden cronológico';
      }
      if (this.dom.selectorBgCue) {
        const playable = cap.estado === 'disponible' && Boolean(cap.carpetaCsv);
        this.dom.selectorBgCue.hidden = !playable;
      }
    };

    chaptersOrdered.forEach((cap, idx) => {
      const card = document.createElement('article');
      card.setAttribute('role', 'listitem');
      const isPlayableFile = cap.estado === 'disponible' && Boolean(cap.carpetaCsv);
      const prevCap = idx > 0 ? chaptersOrdered[idx - 1] : null;
      const prevCompleted = !prevCap || storage.getChapter(prevCap.id).completedCount > 0;
      const lockedByChronology = isPlayableFile && !settings.testMode && Boolean(cap.requiereAnterior) && !prevCompleted;
      const isUnlockedPlayable = isPlayableFile && !lockedByChronology;

      const rec = storage.getChapter(cap.id);
      const hasSavedRun = Boolean(rec.currentNodeId);
      const isDiscovered = Boolean(
        rec.lastPlayedAt
        || rec.currentNodeId
        || rec.completedCount > 0
        || (Array.isArray(rec.visitedNodes) && rec.visitedNodes.length > 0)
        || rec.bossBestScore
        || (rec.relicTier && rec.relicTier !== 'none')
      );
      const isIncognito = isPlayableFile && !isDiscovered;
      const bestSint = rec.bestSintonia > 0 ? `${rec.bestSintonia}%` : '--%';
      const achUnlocked = storage.getAchievements().unlocked || {};
      const masterySeal = getBossMasterySealForChapter(cap.id);
      const isMastered100 = Boolean(
        rec.bossMastered100
        || rec.relicTier === 'pure-gold'
        || (masterySeal && achUnlocked[masterySeal.id])
      );

      card.className = `chapter-card carousel-card archive-plaque${isUnlockedPlayable ? '' : ' chapter-card--locked'}${isIncognito ? ' chapter-card--incognito' : ''}${isMastered100 ? ' chapter-card--mastered-100' : ''}`;
      const cardAccent = this._ensureReadableAccent(cap.colorAcento || subject.colorAcento || '#D4AF37');
      card.style.setProperty('--card-accent', cardAccent);

      const romanCode = `CAPÍTULO ${this._toRomanNumeral(cap.orden || idx + 1)}`;
      const sigSealId = this._getChapterSignatureSealId(cap.id);
      const sigSeal = sigSealId && achUnlocked[sigSealId] ? getSealById(sigSealId) : null;
      const topRightBadge = !isPlayableFile
        ? '<span class="chapter-state-tag">Próximamente</span>'
        : lockedByChronology
          ? `<span class="chapter-state-tag"><span class="icon-slot icon-slot--xs">${getIcon('lock')}</span>Bloqueado</span>`
          : isMastered100 || rec.relicTier === 'gold'
            ? `<span class="chapter-relic-badge chapter-relic-badge--gold" title="Amuleto de Oro forjado">${renderRelicSvg(cap.id, [], { tier: 'gold' })}<span>Oro</span></span>`
            : rec.relicTier === 'silver'
              ? `<span class="chapter-relic-badge chapter-relic-badge--silver" title="Amuleto de Plata forjado">${renderRelicSvg(cap.id, [], { tier: 'silver' })}<span>Plata</span></span>`
              : rec.relicTier === 'bronze'
                ? `<span class="chapter-relic-badge chapter-relic-badge--bronze" title="Amuleto de Bronce forjado">${renderRelicSvg(cap.id, [], { tier: 'bronze' })}<span>Bronce</span></span>`
                : sigSeal
                  ? `<span class="chapter-seal-chip" title="Sello forjado: ${sigSeal.title}">${sigSeal.svg}<span>${sigSeal.title}</span></span>`
                  : cap.incluyeEscenaExtra
                    ? `<span class="extra-scene-badge"><span class="icon-slot icon-slot--xs">${getIcon('crown')}</span>Final Real</span>`
                    : '';

      const activeMode = this.selectedReadingMode || rec.currentMode || 'profunda';
      const theme = CHAPTER_VISUAL_THEMES[cap.id];
      const shortTitle = (theme && theme.title) || cap.autorNombre || cap.titulo;
      const shortSub = isIncognito
        ? 'Entra al capítulo para revelar al pensador'
        : ((theme && theme.epigraph) || cap.epoca || cap.escenarioEtiqueta || '');

      const incognitoVeilHtml = isIncognito
        ? `<div class="chapter-card__incognito-veil" aria-hidden="true">
            <svg class="chapter-card__incognito-crest" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.65"/>
              <polygon points="24,8 38,24 24,40 10,24" stroke="currentColor" stroke-width="1.4" fill="rgba(12,16,26,0.58)"/>
              <text x="24" y="29" text-anchor="middle" fill="currentColor" font-family="Georgia, serif" font-size="16" font-weight="700">?</text>
            </svg>
            <span class="chapter-card__incognito-tag">Por descubrir</span>
          </div>`
        : '';

      const thumbHtml = cap.personajeId
        ? `<div class="chapter-card__portrait-stage${isIncognito ? ' chapter-card__portrait-stage--incognito' : ''}">${renderCharacter(cap.personajeId, 'serio', { compact: true, variant: 'card' })}${incognitoVeilHtml}</div>`
        : `<div class="chapter-card__portrait-stage chapter-card__portrait-stage--emblem">${getSubjectLogo(subject.id)}</div>`;

      const chapterCoverCfg = resolveChapterCover(cap.id);
      card.innerHTML = `
        <svg class="archive-corners" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 12 V2 H12 M88 2 H98 V12 M98 88 V98 H88 M12 98 H2 V88" fill="none" stroke="currentColor" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
        </svg>
        ${chapterCoverCfg ? `<div class="chapter-card__cover-strip" aria-hidden="true"><img src="${chapterCoverCfg.src}" alt="" decoding="async" draggable="false"/></div>` : ''}
        <div class="chapter-card__head">
          <div class="chapter-meta-badges">
            <span class="chapter-card__code">${romanCode}</span>
            ${topRightBadge}
          </div>
          <div class="chapter-card__hero-block">
            ${thumbHtml}
            <div class="chapter-card__identity">
              <h4 class="chapter-card__title">${shortTitle}</h4>
              <p class="chapter-card__subtitle">${shortSub}</p>
            </div>
          </div>
        </div>
        ${isUnlockedPlayable ? `
          <div class="chapter-progress-row" aria-label="Progreso del capítulo">
            <span class="chapter-sintonia-chip">
              <span class="icon-slot icon-slot--xs">${getIcon('spark')}</span>
              <span>Sintonía <strong>${bestSint}</strong></span>
            </span>
            <div class="endings-strip endings-strip--compact" aria-label="Finales conseguidos">
              <span class="ending-pill ending-pill--real${rec.endingsUnlocked.real ? ' is-unlocked' : ''}" title="Final Real">
                <span class="icon-slot icon-slot--xs">${getIcon(rec.endingsUnlocked.real ? 'check' : 'crown')}</span>Real
              </span>
              <span class="ending-pill ending-pill--neutral${rec.endingsUnlocked.neutral ? ' is-unlocked' : ''}" title="Final Neutral">
                <span class="icon-slot icon-slot--xs">${getIcon(rec.endingsUnlocked.neutral ? 'check' : 'scale')}</span>Neut.
              </span>
              <span class="ending-pill ending-pill--malo${rec.endingsUnlocked.malo ? ' is-unlocked' : ''}" title="Final Malo">
                <span class="icon-slot icon-slot--xs">${getIcon(rec.endingsUnlocked.malo ? 'check' : 'alert')}</span>Malo
              </span>
            </div>
          </div>

          <div class="difficulty-control" data-mode-group>
            <div class="difficulty-control__head">
              <span class="difficulty-control__label">Modo de lectura</span>
              <span class="difficulty-control__meta" data-mode-hint>${activeMode === 'profunda' ? 'Final Real y Escena Extra' : (READING_MODE_DEFAULTS[activeMode]?.etiquetaCorta || '')}</span>
            </div>
            <div class="difficulty-segmented" role="radiogroup" aria-label="Modo de lectura">
              <button type="button" class="difficulty-pill${activeMode === 'corta' ? ' is-selected' : ''}" data-mode="corta" aria-pressed="${activeMode === 'corta'}">
                <span class="difficulty-pill__name">Corta</span>
                <span class="difficulty-pill__sub">2 preg.</span>
              </button>
              <button type="button" class="difficulty-pill${activeMode === 'media' ? ' is-selected' : ''}" data-mode="media" aria-pressed="${activeMode === 'media'}">
                <span class="difficulty-pill__name">Media</span>
                <span class="difficulty-pill__sub">4 preg.</span>
              </button>
              <button type="button" class="difficulty-pill difficulty-pill--real${activeMode === 'profunda' ? ' is-selected' : ''}" data-mode="profunda" aria-pressed="${activeMode === 'profunda'}">
                <span class="difficulty-pill__name">Profunda</span>
                <span class="difficulty-pill__sub"><span class="icon-slot icon-slot--xs">${getIcon('crown')}</span>Final Real</span>
              </button>
            </div>
          </div>

          <div class="chapter-card__actions">
            <button type="button" class="btn btn--gold-solid chapter-play-btn" data-cmd="play">
              <span class="icon-slot icon-slot--xs">${getIcon('play')}</span>
              <span>${hasSavedRun ? 'Continuar' : 'Iniciar Crónica'}</span>
            </button>
            <div class="chapter-card__row-actions">
              <button type="button" class="btn btn--secondary btn--sm" data-cmd="boss">
                <span class="icon-slot icon-slot--xs">${getIcon('shield')}</span>
                <span>Jefe Final</span>
              </button>
              <button type="button" class="btn btn--ghost btn--sm" data-cmd="restart" aria-label="Reiniciar nivel">
                <span class="icon-slot icon-slot--xs">${getIcon('refresh')}</span>
                <span>Reiniciar</span>
              </button>
              ${rec.extraScenesUnlocked ? `
                <button type="button" class="btn btn--ghost btn--sm btn--extra-cue" data-cmd="extras" aria-label="Ver Escena Extra">
                  <span class="icon-slot icon-slot--xs">${getIcon('crown')}</span>
                  <span>Extra</span>
                </button>
              ` : ''}
            </div>
          </div>
        ` : `
          <div class="chapter-card__actions">
            <button type="button" class="btn btn--ghost" disabled>
              <span class="icon-slot icon-slot--xs">${getIcon('lock')}</span>
              <span>${lockedByChronology ? 'Completa el capítulo anterior' : 'Próximamente'}</span>
            </button>
          </div>
        `}
      `;

      bindPortraitFallbacks(card);

      // Si el usuario toca una tarjeta vecina parcialmente visible, la centra primero en el carrusel
      card.addEventListener('click', (ev) => {
        if (!card.classList.contains('is-focused') && this.chaptersCarousel) {
          ev.preventDefault();
          ev.stopPropagation();
          this.chaptersCarousel.scrollToIndex(idx, true);
        }
      }, true);

      if (isUnlockedPlayable) {
        const modeBtns = card.querySelectorAll('[data-mode]');
        const modeHintEl = card.querySelector('[data-mode-hint]');
        modeBtns.forEach((mBtn) => {
          mBtn.addEventListener('click', () => {
            const chosen = mBtn.getAttribute('data-mode');
            this.selectedReadingMode = chosen;
            audio.playSfx('advance');
            // Sincronizar el modo seleccionado en todas las tarjetas del carrusel
            this.dom.chapterList.querySelectorAll('[data-mode]').forEach((b) => {
              const isSel = b.getAttribute('data-mode') === chosen;
              b.classList.toggle('is-selected', isSel);
              b.setAttribute('aria-pressed', String(isSel));
            });
            this.dom.chapterList.querySelectorAll('[data-mode-hint]').forEach((h) => {
              h.textContent = chosen === 'profunda'
                ? 'Final Real y Escena Extra'
                : (READING_MODE_DEFAULTS[chosen]?.etiquetaCorta || '');
            });
            if (chosen !== 'profunda') {
              this._showMicroTip('mode_real_hint', 'Lectura profunda desbloquea el Final Real', { repeat: true, durationMs: 2800 });
            }
          });
        });

        const btnPlay = card.querySelector('[data-cmd="play"]');
        const btnBoss = card.querySelector('[data-cmd="boss"]');
        const btnRestart = card.querySelector('[data-cmd="restart"]');
        const btnExtras = card.querySelector('[data-cmd="extras"]');

        btnPlay.addEventListener('click', () => {
          audio.playSfx('choice');
          this.startChapter(cap.id, {
            restart: !hasSavedRun,
            readingMode: this.selectedReadingMode
          });
        });
        btnBoss.addEventListener('click', async () => {
          audio.playSfx('choice');
          this.activeChapter = await this._loadChapterFromCsv({ ...cap, materiaNombre: subject.nombre });
          this._applyChapterTheme(this.activeChapter.colorAcento, this.activeChapter.id);
          this.vn.readingMode = this.selectedReadingMode;
          this.startBossExam(this.selectedReadingMode);
        });
        btnRestart.addEventListener('click', () => {
          audio.playSfx('choice');
          this.startChapter(cap.id, {
            restart: true,
            readingMode: this.selectedReadingMode
          });
        });
        if (btnExtras) {
          btnExtras.addEventListener('click', async () => {
            audio.playSfx('choice');
            this.activeChapter = await this._loadChapterFromCsv({ ...cap, materiaNombre: subject.nombre });
            this._applyChapterTheme(this.activeChapter.colorAcento, this.activeChapter.id);
            this.startExtraScenes();
          });
        }
      }

      this.dom.chapterList.appendChild(card);
    });

    syncFocusedChapterBackdrop(initialChapterIdx);

    this.chaptersCarousel = createHorizontalCarousel({
      trackEl: this.dom.chapterList,
      prevBtn: this.dom.btnChaptersPrev,
      nextBtn: this.dom.btnChaptersNext,
      dotsEl: this.dom.chaptersDots,
      counterEl: this.dom.chaptersCounter,
      initialIndex: initialChapterIdx,
      onChange: (idx) => {
        syncFocusedChapterBackdrop(idx);
        audio.playSfx('advance');
      }
    });

    if (chaptersOrdered.length > 1) {
      this._showMicroTip('chapters_swipe', 'Desliza entre capítulos o toca el fondo para iniciar');
    }
  }

  /* ==================== FLUJO DE NOVELA VISUAL ==================== */

  _getReadingModeConfig(modeKey = null) {
    const key = modeKey || this.vn.readingMode || this.selectedReadingMode || 'profunda';
    const base = READING_MODE_DEFAULTS[key] || READING_MODE_DEFAULTS.profunda;
    const chapterOverrides = this.activeChapter && this.activeChapter.modosLectura
      ? this.activeChapter.modosLectura[key]
      : null;
    return {
      ...base,
      ...(chapterOverrides || {}),
      key
    };
  }

  _resolveNodeForMode(nodeId, modeKey = null) {
    if (!nodeId || nodeId === 'FINAL') return nodeId;
    const cfg = this._getReadingModeConfig(modeKey);
    const skipMap = cfg.saltarNodos || {};
    let current = nodeId;
    let guard = 0;
    while (skipMap[current] && guard < 12) {
      current = skipMap[current];
      guard += 1;
    }
    return current;
  }

  /**
   * Calcula el mapa exacto de bonificación óptima por pregunta activa en el modo de lectura elegido,
   * garantizando que responder de forma óptima lleve siempre de sintoniaInicial (50%) a 100% exacto.
   */
  _buildModeChoicePlan(chapter, modeKey) {
    const plan = new Map();
    if (!chapter || !chapter.nodos || !chapter.nodoInicial) return plan;

    const visited = new Set();
    const activeChoiceNodes = [];
    let currId = this._resolveNodeForMode(chapter.nodoInicial, modeKey);
    let guard = 0;

    while (currId && currId !== 'FINAL' && !visited.has(currId) && guard < 160) {
      visited.add(currId);
      guard += 1;
      const node = chapter.nodos[currId];
      if (!node) break;

      if (Array.isArray(node.opciones) && node.opciones.length > 0) {
        const bestRaw = Math.max(...node.opciones.map((o) => Number(o.sintonia || 0)));
        activeChoiceNodes.push({ id: currId, bestRaw: Math.max(1, bestRaw) });
        const firstNext = node.opciones[0].siguiente;
        currId = this._resolveNodeForMode(firstNext, modeKey);
      } else {
        currId = this._resolveNodeForMode(node.siguiente, modeKey);
      }
    }

    if (activeChoiceNodes.length === 0) return plan;

    const initVal = Number(chapter.sintoniaInicial ?? 50);
    const targetGain = Math.max(0, 100 - initVal);
    const rawTotal = activeChoiceNodes.reduce((acc, item) => acc + item.bestRaw, 0);

    if (rawTotal === targetGain) {
      activeChoiceNodes.forEach((item) => {
        plan.set(item.id, { targetBest: item.bestRaw, rawBest: item.bestRaw, ratio: 1 });
      });
      return plan;
    }

    // Distribución entera exacta (método de restos mayores) cuya suma es exactamente targetGain
    const exactShares = activeChoiceNodes.map((item, idx) => {
      const exact = (item.bestRaw / rawTotal) * targetGain;
      const floored = Math.floor(exact);
      return {
        idx,
        id: item.id,
        rawBest: item.bestRaw,
        floored,
        rem: exact - floored
      };
    });

    let remainder = targetGain - exactShares.reduce((acc, s) => acc + s.floored, 0);
    const byRem = [...exactShares].sort((a, b) => (b.rem - a.rem) || (a.idx - b.idx));
    for (let i = 0; i < remainder; i += 1) {
      byRem[i % byRem.length].floored += 1;
    }

    exactShares.forEach((s) => {
      plan.set(s.id, {
        targetBest: s.floored,
        rawBest: s.rawBest,
        ratio: s.floored / s.rawBest
      });
    });

    return plan;
  }

  _classifyOptionGrade(node, option) {
    const defaultNotes = {
      Precisa: 'Comprensión exacta de la idea central.',
      Parcial: 'Acierta un aspecto, pero falta matiz.',
      Imprecisa: 'Lectura incompleta o confusión cercana.',
      Desviada: 'Se aparta de la propuesta del pensador.'
    };
    const validGrades = ['Precisa', 'Parcial', 'Imprecisa', 'Desviada'];
    if (option.grado && validGrades.includes(option.grado)) {
      return {
        label: option.grado,
        key: option.grado.toLowerCase(),
        note: option.notaGrado || defaultNotes[option.grado]
      };
    }

    const opts = (node && Array.isArray(node.opciones)) ? node.opciones : [option];
    const sortedVals = [...opts].map((o) => Number(o.sintonia || 0)).sort((a, b) => b - a);
    const val = Number(option.sintonia || 0);
    const rank = Math.max(0, sortedVals.indexOf(val));
    const label = validGrades[Math.min(rank, 3)];
    return {
      label,
      key: label.toLowerCase(),
      note: option.notaGrado || defaultNotes[label]
    };
  }

  _resolveChoiceDelta(nodeId, option, gradeKey) {
    const rawDelta = Number(option.sintonia || 0);
    const entry = this.vn.modeChoicePlan && this.vn.modeChoicePlan.get(nodeId);
    if (!entry || entry.ratio === 1) {
      return rawDelta;
    }
    if (gradeKey === 'precisa') {
      return entry.targetBest;
    }
    if (gradeKey === 'parcial') {
      const scaled = Math.round((rawDelta > 0 ? rawDelta : 4) * entry.ratio);
      return Math.max(1, Math.min(entry.targetBest - 2, scaled));
    }
    if (gradeKey === 'imprecisa') {
      return -3;
    }
    if (gradeKey === 'desviada') {
      return -10;
    }
    if (rawDelta > 0) {
      const scaled = Math.round(rawDelta * entry.ratio);
      return Math.max(1, Math.min(entry.targetBest - 2, scaled));
    }
    if (rawDelta < 0) {
      return Math.max(-10, Math.min(-3, rawDelta));
    }
    return 0;
  }

  async startChapter(chapterId, { restart = false, readingMode = null } = {}) {
    audio.ensureUnlocked();
    const meta = this._findChapterMetaById(chapterId);
    if (!meta || !meta.carpetaCsv) return;

    try {
      this.activeChapter = await this._loadChapterFromCsv(meta);
    } catch (err) {
      this._showGlobalToast('No se pudo cargar el capítulo.');
      console.error(err);
      return;
    }

    // Revela el retrato del capítulo en el carrusel al entrar por primera vez (compatible con v4)
    storage.markChapterDiscovered(chapterId);

    const saved = storage.getChapter(chapterId);
    const isResuming = !restart && Boolean(saved.currentNodeId && this.activeChapter.nodos[saved.currentNodeId]);
    const activeReadingMode = isResuming
      ? (saved.currentMode || readingMode || this.selectedReadingMode || 'profunda')
      : (readingMode || this.selectedReadingMode || 'profunda');
    this.selectedReadingMode = activeReadingMode;

    const initialSintonia = isResuming ? saved.currentSintonia : this.activeChapter.sintoniaInicial;

    this._applyChapterTheme(this.activeChapter.colorAcento || this.activeChapter.temaColor, this.activeChapter.id);
    // Precarga exclusiva del fondo del capítulo activo (liberando la referencia previa)
    preloadChapterBackground(this.activeChapter.id);
    // Precarga instantánea de las 5 expresiones y capas de boca/parpadeo del pensador del capítulo
    const chapterCharId = this.activeChapter.jefe_final?.personaje || meta.personajeId || null;
    if (chapterCharId) preloadCharacterExpressions(chapterCharId);

    const modeChoicePlan = this._buildModeChoicePlan(this.activeChapter, activeReadingMode);

    this.vn = {
      mode: 'story',
      readingMode: activeReadingMode,
      blockedRealByMode: false,
      nodeId: isResuming ? saved.currentNodeId : this.activeChapter.nodoInicial,
      currentNode: null,
      sequenceList: [],
      sequenceIndex: 0,
      endingType: null,
      sintonia: initialSintonia,
      visitedNodes: new Set(restart ? [] : saved.visitedNodes),
      currentSceneId: null,
      currentCharId: null,
      activeDiagramId: null,
      activeDiagramStep: 0,
      history: [],
      stepCounter: 0,
      modeChoicePlan,
      pendingEval: null,
      currentEval: null,
      lineRenderToken: 0,
      typewriterDone: false,
      speechDone: false
    };

    if (restart) {
      storage.clearActiveRun(chapterId, activeReadingMode);
    }

    const modeCfg = this._getReadingModeConfig(activeReadingMode);
    if (this.dom.vnModeTag) {
      this.dom.vnModeTag.textContent = modeCfg.etiqueta;
    }

    this.dom.vnExtraTag.hidden = true;
    this.dom.codiceBadgeDot.hidden = true;
    this._updateSintoniaHud(this.vn.sintonia);
    this.setScreen(SCREEN_IDS.VN);

    audio.setChapterContext(this.activeChapter.id);
    audio.setAmbient(this.activeChapter.ambienteInicial || 'calma');

    const beginFirstScene = () => {
      if (this.currentScreen !== SCREEN_IDS.VN || !this.activeChapter || this.activeChapter.id !== chapterId) return;
      this._showMicroTip('vn_advance', 'Toca el cuadro para avanzar el diálogo');
      const prologo = this.activeChapter.prologo;
      if (!isResuming && Array.isArray(prologo) && prologo.length > 0) {
        const indices = Array.isArray(modeCfg.incluirPrologo) ? modeCfg.incluirPrologo : null;
        const filteredPrologo = indices
          ? indices.map((i) => prologo[i]).filter(Boolean)
          : prologo;
        if (filteredPrologo.length > 0) {
          this.vn.mode = 'prologo';
          this.vn.sequenceList = filteredPrologo;
          this.vn.sequenceIndex = 0;
          this.vn.currentNode = filteredPrologo[0];
          this._renderNode(this.vn.currentNode);
          return;
        }
      }
      this._showStoryNode(this.vn.nodeId);
    };

    if (!isResuming) {
      // Limpiar retrato/texto previos y pre-renderizar el fondo inicial detrás de la presentación
      this.dom.stageCharacter.innerHTML = '';
      this.dom.stageCharacter.classList.add('is-hidden');
      this.dom.dialogueText.textContent = '';
      this.dom.choicesPanel.hidden = true;
      this.dom.screenVn.classList.remove('has-choices', 'is-question-active');
      if (this.activeChapter.escenarioInicial) {
        this._swapBackground(this.activeChapter.escenarioInicial);
      }
      this._showChapterIntro(this.activeChapter, beginFirstScene);
      return;
    }

    beginFirstScene();
  }

  _showStoryNode(rawNodeId) {
    if (!this.activeChapter) return;
    const nodeId = this._resolveNodeForMode(rawNodeId);
    if (nodeId === 'FINAL') {
      this._triggerEndingEvaluation();
      return;
    }

    const node = this.activeChapter.nodos[nodeId];
    if (!node) {
      this._triggerEndingEvaluation();
      return;
    }

    this.vn.mode = 'story';
    this.vn.nodeId = nodeId;
    this.vn.currentNode = node;
    this.vn.visitedNodes.add(nodeId);

    storage.saveProgress(this.activeChapter.id, {
      nodeId,
      sintonia: this.vn.sintonia,
      mode: this.vn.readingMode,
      visitedNodes: Array.from(this.vn.visitedNodes)
    });
    if (this.vn.sintonia >= 100) {
      this._checkAchievements();
    }

    this._renderNode(node);
  }

  _findQuoteEntry(quoteRef) {
    if (!this.activeChapter || !Array.isArray(this.activeChapter.frasesCelebres) || !quoteRef) return null;
    const refSlug = this._slugify(quoteRef);
    return this.activeChapter.frasesCelebres.find((f) =>
      f.id === quoteRef || f.frase === quoteRef || this._slugify(f.frase) === refSlug
    ) || null;
  }

  _swapBackground(sceneId) {
    const chapterId = this.activeChapter ? this.activeChapter.id : null;
    const sceneKey = `${chapterId || 'none'}::${sceneId || ''}`;
    if (this.vn.currentSceneKey === sceneKey) return;
    this.vn.currentSceneKey = sceneKey;
    this.vn.currentSceneId = sceneId;

    applyBackgroundToStage(this.dom.stageBg, sceneId, chapterId, (fallbackId) =>
      renderScene(fallbackId, null)
    );
  }

  _renderNode(node, { forcedDiagramStep = null, forcedSceneId = null, forcedEval = undefined } = {}) {
    this._cancelAutoAdvance();
    this.vn.lineRenderToken = (this.vn.lineRenderToken || 0) + 1;
    const renderToken = this.vn.lineRenderToken;
    this.vn.typewriterDone = false;
    this.vn.speechDone = false;

    const hasChoices = Array.isArray(node.opciones) && node.opciones.length > 0;
    const isPlayerReply = node.rol === 'jugador' || Boolean(node.isPlayerReply);

    // 1. Banda sonora contextual por ocasión con crossfade suave y respeto a "silencio"
    if (Object.prototype.hasOwnProperty.call(node, 'ambiente') && node.ambiente === 'silencio') {
      audio.setAmbient('silencio');
    } else if (this.vn.mode === 'extra') {
      audio.setAmbient('final_real');
    } else if (this.vn.mode === 'ending' && this.vn.endingType) {
      audio.setAmbient(`final_${this.vn.endingType}`);
    } else if (Object.prototype.hasOwnProperty.call(node, 'ambiente') && node.ambiente) {
      audio.setAmbient(node.ambiente);
    } else if (node.fraseCelebre) {
      audio.setAmbient('solemne');
    } else if (hasChoices) {
      audio.setAmbient('debate');
    } else if (!isPlayerReply && (audio.desiredMood === 'debate' || audio.desiredMood === 'solemne')) {
      audio.setAmbient(this.activeChapter?.ambienteInicial || 'calma');
    }

    // 2. Escenario SVG por fondoId (conserva fondo activo si la escena siguiente no lo cambia)
    const sceneId = forcedSceneId || node.fondoId || node.escenario || this.vn.currentSceneId || this.activeChapter.escenarioInicial || 'puerto_mileto';
    this._swapBackground(sceneId);
    this.dom.vnStage.classList.toggle('scene-agitated', node.actividadEscena === 'agitacion');
    this.dom.stageBg.setAttribute('data-scene-phase', String(Math.abs(this.vn.stepCounter) % 4));
    const sceneLabels = {
      puerto_mileto: 'Puerto de Mileto',
      muelle_atardecer: 'Muelle al Atardecer',
      rio_efeso: 'Río de Éfeso',
      efeso_templo: 'Templo de Éfeso',
      elea_portico: 'Pórtico de Elea',
      camino_elea: 'Camino de Elea',
      terraza_mileto: 'Terraza de Mileto',
      mileto_observatorio: 'Observatorio de Mileto',
      agora_mileto: 'Ágora de Mileto',
      samos_puerto: 'Puerto de Samos',
      crotona_patio: 'Patio de Crotona',
      agrigento_acantilado: 'Acantilado de Agrigento'
    };
    this.dom.vnSceneTag.textContent =
      node.lugar || sceneLabels[sceneId] || this.activeChapter.escenarioEtiqueta || 'Puerto de Mileto';

    // 3. Retrato vivo estilizado del pensador (boca sincronizada, parpadeo natural y turno conversacional)
    const isNarrator = !isPlayerReply && (node.rol === 'narrador' || node.hablante === 'Narrador');
    const isCharacterSpeaking = Boolean(node.personaje) && !isNarrator && !isPlayerReply;

    if (node.personaje) {
      this.dom.stageCharacter.classList.remove('is-hidden');
      const expr = normalizeExpression(node.expresion || 'serio');
      preloadCharacterExpressions(node.personaje);
      if (this.vn.currentCharId !== node.personaje) {
        this.dom.stageCharacter.innerHTML = renderCharacter(node.personaje, expr, { variant: 'living' });
        bindPortraitFallbacks(this.dom.stageCharacter);
        this.vn.currentCharId = node.personaje;
        window.setTimeout(() => {
          const enteredCard = this.dom.stageCharacter.querySelector('.portrait-stage-card--living');
          if (enteredCard) enteredCard.classList.remove('is-entering');
        }, 480);
      } else {
        updateCharacterExpression(this.dom.stageCharacter, node.personaje, expr);
      }
      this.presence.attach(this.dom.stageCharacter);
      this.presence.setTurn(isCharacterSpeaking ? 'speaking' : 'listening');
      const liveCard = this.dom.stageCharacter.querySelector('.portrait-stage-card--living');
      if (liveCard) {
        const isKeyMoment = isCharacterSpeaking && (
          expr === 'solemne' || expr === 'desafiante' || Boolean(node.fraseCelebre)
        );
        liveCard.setAttribute('data-emphasis', isKeyMoment ? 'close' : 'normal');
      }
    } else {
      this.presence.stopAllSpeech();
      this.presence.setTurn('listening');
      this.dom.stageCharacter.classList.add('is-hidden');
    }

    // 4. Ejemplo visual animado diegético integrado al fondo (o diagrama progresivo paso a paso)
    const diegetic = resolveDiegeticExampleForNode(this.activeChapter ? this.activeChapter.id : null, node);
    if (diegetic) {
      let step = forcedDiagramStep !== null ? Number(forcedDiagramStep) : Number(diegetic.step);
      if (!step || Number.isNaN(step)) {
        step = this.vn.activeDiagramId === diegetic.id ? Math.min(4, this.vn.activeDiagramStep + 1) : 1;
      }
      this.vn.activeDiagramId = diegetic.id;
      this.vn.activeDiagramStep = step;

      const exampleSvg = renderDiegeticExample(diegetic.id, step) || renderDiagram(diegetic.id, step);
      if (exampleSvg) {
        this.dom.stageDiagram.innerHTML = exampleSvg;
        this.dom.stageDiagram.classList.toggle('vn-stage__diagram--diegetic', true);
        this.dom.stageDiagram.classList.toggle('vn-stage__diagram--explicit', Boolean(diegetic.explicit));
        this.dom.stageDiagram.hidden = false;
        this.dom.stageCharacter.classList.toggle('has-diagram', Boolean(diegetic.explicit));
      } else {
        this.dom.stageDiagram.hidden = true;
        this.dom.stageDiagram.classList.remove('vn-stage__diagram--explicit');
        this.dom.stageCharacter.classList.remove('has-diagram');
      }
    } else {
      this.vn.activeDiagramId = null;
      this.vn.activeDiagramStep = 0;
      this.dom.stageDiagram.hidden = true;
      this.dom.stageDiagram.classList.remove('vn-stage__diagram--explicit');
      this.dom.stageCharacter.classList.remove('has-diagram');
    }

    // Botón de retroceso (una mano)
    if (this.dom.btnVnPrev) {
      this.dom.btnVnPrev.disabled = this.vn.history.length === 0;
    }

    // 5. Etiqueta de hablante y expresión (distingue Narrador, Personaje y Turno silencioso de {nombre})
    this.dom.vnSpeakerPill.classList.toggle('speaker-pill--narrator', isNarrator);
    this.dom.vnSpeakerPill.classList.toggle('speaker-pill--player', isPlayerReply);
    this.dom.dialogueCard.classList.toggle('dialogue-card--player', isPlayerReply);
    const voiceCtrlGroup = this.dom.dialogueFooter ? this.dom.dialogueFooter.querySelector('.dialogue-voice-controls') : null;
    if (voiceCtrlGroup) {
      voiceCtrlGroup.classList.toggle('is-player-silent', isPlayerReply);
    }
    this.dom.vnSpeakerName.textContent = isPlayerReply
      ? this._getPlayerName()
      : this._interpolatePlain(node.hablante || 'Narrador');

    const exprLabel = isPlayerReply
      ? 'Tu respuesta'
      : (node.personaje && !isNarrator ? getExpressionLabel(node.expresion) : '');
    if (exprLabel) {
      this.dom.vnSpeakerExpr.textContent = exprLabel;
      this.dom.vnSpeakerExpr.hidden = false;
    } else {
      this.dom.vnSpeakerExpr.hidden = true;
    }

    this.dom.vnNodeCounter.textContent = node.acto || '';

    // 6. Etiqueta gradual de respuesta anterior + reacción física del pensador + Acotación humana
    const evalData = forcedEval !== undefined ? forcedEval : this.vn.pendingEval;
    this.vn.pendingEval = null;
    this.vn.currentEval = evalData || null;
    if (evalData && isCharacterSpeaking) {
      this.presence.triggerReaction(evalData.key);
    }
    if (this.dom.dialogueEvalNote) {
      if (evalData) {
        const sign = evalData.delta > 0 ? `+${evalData.delta}%` : `${evalData.delta}%`;
        this.dom.dialogueEvalNote.className = `dialogue-eval-note dialogue-eval-note--${evalData.key}`;
        this.dom.dialogueEvalBadge.textContent = `Respuesta ${evalData.label}`;
        this.dom.dialogueEvalDelta.textContent = `${sign} Sintonía`;
        this.dom.dialogueEvalText.textContent = evalData.note || '';
        this.dom.dialogueEvalNote.hidden = false;
      } else {
        this.dom.dialogueEvalNote.hidden = true;
      }
    }

    const asideText = this._interpolatePlain(node.acotacion || node.reaccionJugador || '');
    if (asideText) {
      this.dom.dialogueAside.textContent = asideText;
      this.dom.dialogueAside.hidden = false;
    } else {
      this.dom.dialogueAside.textContent = '';
      this.dom.dialogueAside.hidden = true;
    }

    // 7. Frase célebre destacada en escena (acabado pergamino antiguo)
    const quoteEntry = node.fraseCelebre ? this._findQuoteEntry(node.fraseCelebre) : null;
    if (quoteEntry) {
      this.dom.dialogueQuoteText.textContent = `«${quoteEntry.frase}»`;
      if (this.dom.dialogueQuoteAuthor) {
        this.dom.dialogueQuoteAuthor.textContent = `— ${this.activeChapter?.autorNombre || this.activeChapter?.titulo || 'Pensador'}`;
      }
      if (this.dom.dialogueQuoteSeal) {
        this.dom.dialogueQuoteSeal.textContent = this._getChapterSealMark(this.activeChapter?.id);
      }
      this.dom.dialogueQuoteBanner.setAttribute('data-quote', quoteEntry.id);
      this.dom.dialogueQuoteBanner.hidden = false;
      audio.playSfx('quote');
      const addedQ = storage.registerDiscoveredQuotes(this.activeChapter.id, [quoteEntry.id]);
      if (addedQ.length > 0) this.dom.codiceBadgeDot.hidden = false;
    } else {
      this.dom.dialogueQuoteBanner.hidden = true;
      this.dom.dialogueQuoteBanner.removeAttribute('data-quote');
    }

    // 8. Interpolar {nombre} y descubrir términos/frases
    const renderedHtml = this._interpolate(node.texto);
    this._discoverTermsFromHtml(renderedHtml);
    this._discoverQuotesFromHtml(renderedHtml);

    // 9. Ocultar opciones hasta completar máquina de escribir
    this.dom.choicesPanel.innerHTML = '';
    this.dom.choicesPanel.hidden = true;
    this.dom.screenVn.classList.remove('has-choices', 'is-question-active');
    this.dom.dialogueScroll.scrollTop = 0;

    // 10. Locución diferenciada por personaje/narrador con corte limpio y aviso de fin para Auto-avance
    const activeRole = isPlayerReply ? 'jugador' : (node.rol || (isNarrator ? 'narrador' : (node.personaje || 'tales')));
    const didSpeak = audio.speak(
      renderedHtml,
      activeRole,
      node.vozPerfil || null,
      node.vozCustom || null,
      {
        onEnd: () => this._onCurrentSpeechEnded(renderToken)
      }
    );
    if (!didSpeak) {
      this.vn.speechDone = true;
    }
    this._syncVoicePlaybackButtons();

    // 11. Efecto máquina de escribir seguro para HTML + sincronización de boca (lip-sync)
    this.dom.dialogueHint.textContent = 'Toca para completar';
    this.dom.dialogueCaret.style.visibility = 'hidden';

    // En velocidad instantánea con Modo Indie activo, dispara un pulso vocal breve para que nunca quede mudo
    if (!isPlayerReply && audio.voiceMode === 'indie' && storage.getSettings().typeSpeed === 'instant') {
      audio.playIndiePhrase(renderedHtml, activeRole);
    }

    this._startTypewriter(
      renderedHtml,
      () => {
        if (renderToken !== this.vn.lineRenderToken) return;
        this.vn.typewriterDone = true;
        this.presence.endTypewriterSpeech();
        if (hasChoices) {
          this.dom.dialogueHint.textContent = 'Elige tu respuesta abajo';
          this.dom.dialogueCaret.style.visibility = 'hidden';
          this._renderChoices(node.opciones);
        } else {
          this.dom.dialogueHint.textContent = isPlayerReply ? 'Toca para escuchar respuesta' : 'Toca para continuar';
          this.dom.dialogueCaret.style.visibility = 'visible';
          this._maybeScheduleAutoAdvance(renderToken, didSpeak);
        }
      },
      (ch) => {
        if (isCharacterSpeaking) this.presence.onTypedChar(ch);
        if (!isPlayerReply) audio.playIndieVoiceBlip(activeRole, ch);
      },
      { isCharacterSpeaking }
    );
  }

  _discoverTermsFromHtml(html) {
    if (!this.activeChapter || !html) return;
    const found = [];
    const attrRegex = /data-term=['"]([^'"]+)['"]/g;
    let match = attrRegex.exec(html);
    while (match) {
      found.push(match[1]);
      match = attrRegex.exec(html);
    }
    const spanRegex = /<span[^>]*class=['"][^'"]*\bterm\b[^'"]*['"][^>]*>([^<]+)<\/span>/gi;
    let sm = spanRegex.exec(html);
    while (sm) {
      const matchedId = this._matchTermIdByText(sm[1]);
      if (matchedId) found.push(matchedId);
      sm = spanRegex.exec(html);
    }
    if (found.length === 0) return;

    const added = storage.registerDiscoveredTerms(this.activeChapter.id, found);
    if (added.length > 0) this.dom.codiceBadgeDot.hidden = false;
  }

  _discoverQuotesFromHtml(html) {
    if (!this.activeChapter || !html) return;
    const found = [];
    const attrRegex = /data-quote=['"]([^'"]+)['"]/g;
    let match = attrRegex.exec(html);
    while (match) {
      found.push(match[1]);
      match = attrRegex.exec(html);
    }
    const spanRegex = /<span[^>]*class=['"][^'"]*\bquote\b[^'"]*['"][^>]*>([^<]+)<\/span>/gi;
    let sm = spanRegex.exec(html);
    while (sm) {
      const matchedId = this._matchQuoteIdByText(sm[1]);
      if (matchedId) found.push(matchedId);
      sm = spanRegex.exec(html);
    }
    if (found.length === 0) return;

    const added = storage.registerDiscoveredQuotes(this.activeChapter.id, found);
    if (added.length > 0) this.dom.codiceBadgeDot.hidden = false;
  }

  /* ==================== MÁQUINA DE ESCRIBIR SEGURA PARA HTML ==================== */

  _stopTypewriter() {
    if (this.typewriter.timer) {
      window.clearTimeout(this.typewriter.timer);
      this.typewriter.timer = null;
    }
    this.typewriter.isTyping = false;
    if (this.presence) this.presence.endTypewriterSpeech();
  }

  _startTypewriter(html, onComplete, onChar = null, { isCharacterSpeaking = false } = {}) {
    this._stopTypewriter();
    if (isCharacterSpeaking && this.presence) {
      this.presence.beginTypewriterSpeech();
    } else if (this.presence) {
      this.presence.stopAllSpeech();
    }

    const temp = document.createElement('div');
    temp.innerHTML = html;

    const segments = [];
    const buildSkeleton = (sourceNode) => {
      if (sourceNode.nodeType === Node.TEXT_NODE) {
        const textNode = document.createTextNode('');
        segments.push({ node: textNode, fullText: sourceNode.textContent || '' });
        return textNode;
      }
      if (sourceNode.nodeType === Node.ELEMENT_NODE) {
        const clone = document.createElement(sourceNode.tagName.toLowerCase());
        for (const attr of sourceNode.attributes) {
          clone.setAttribute(attr.name, attr.value);
        }
        sourceNode.childNodes.forEach((child) => {
          clone.appendChild(buildSkeleton(child));
        });
        return clone;
      }
      return document.createTextNode('');
    };

    this.dom.dialogueText.innerHTML = '';
    temp.childNodes.forEach((child) => {
      this.dom.dialogueText.appendChild(buildSkeleton(child));
    });

    this.typewriter = {
      timer: null,
      isTyping: true,
      segments,
      segIndex: 0,
      charIndex: 0,
      onComplete,
      onChar
    };

    const typeSpeed = storage.getSettings().typeSpeed || 'normal';
    if (segments.length === 0 || typeSpeed === 'instant') {
      this._finishTypewriter();
      return;
    }

    const baseDelay = typeSpeed === 'slow' ? 30 : 16;
    const stepSize = typeSpeed === 'slow' ? 1 : 2;

    const tick = () => {
      const tw = this.typewriter;
      if (!tw.isTyping) return;

      let extraPause = 0;
      for (let step = 0; step < stepSize; step += 1) {
        while (tw.segIndex < tw.segments.length && tw.charIndex >= tw.segments[tw.segIndex].fullText.length) {
          tw.segIndex += 1;
          tw.charIndex = 0;
        }
        if (tw.segIndex >= tw.segments.length) {
          this._finishTypewriter();
          return;
        }
        const seg = tw.segments[tw.segIndex];
        tw.charIndex += 1;
        const typedChar = seg.fullText.charAt(tw.charIndex - 1);
        seg.node.textContent = seg.fullText.slice(0, tw.charIndex);
        if (typeof tw.onChar === 'function' && typedChar) {
          tw.onChar(typedChar);
        }
        if (/[.!?…—]/.test(typedChar)) {
          extraPause = Math.max(extraPause, 220);
          break;
        }
        if (/[,;:]/.test(typedChar)) {
          extraPause = Math.max(extraPause, 120);
          break;
        }
      }

      const scroller = this.dom.dialogueScroll;
      if (scroller.scrollHeight > scroller.clientHeight) {
        scroller.scrollTop = scroller.scrollHeight;
      }

      tw.timer = window.setTimeout(tick, baseDelay + extraPause);
    };

    this.typewriter.timer = window.setTimeout(tick, baseDelay);
  }

  _finishTypewriter() {
    const cb = this.typewriter.onComplete;
    this._stopTypewriter();
    for (const seg of this.typewriter.segments) {
      seg.node.textContent = seg.fullText;
    }
    this.typewriter.onComplete = null;
    if (typeof cb === 'function') cb();
  }

  _pushHistorySnapshot() {
    if (!this.vn.currentNode) return;
    this.vn.history.push({
      mode: this.vn.mode,
      nodeId: this.vn.nodeId,
      playerReplyNode: this.vn.mode === 'player_reply' ? this.vn.currentNode : null,
      sequenceList: this.vn.sequenceList,
      sequenceIndex: this.vn.sequenceIndex,
      endingType: this.vn.endingType,
      sintonia: this.vn.sintonia,
      sceneId: this.vn.currentSceneId,
      activeDiagramId: this.vn.activeDiagramId,
      activeDiagramStep: this.vn.activeDiagramStep,
      extraTagVisible: !this.dom.vnExtraTag.hidden,
      ambientMood: audio.desiredMood,
      evalData: this.vn.currentEval
    });
    if (this.vn.history.length > 80) {
      this.vn.history.shift();
    }
  }

  _stepBack() {
    if (this.currentScreen !== SCREEN_IDS.VN || this.vn.history.length === 0) return;

    this._cancelAutoAdvance();
    this._stopTypewriter();
    audio.stopSpeech();
    audio.playSfx('advance');

    const prev = this.vn.history.pop();
    this.vn.mode = prev.mode;
    this.vn.nodeId = prev.nodeId;
    this.vn.sequenceList = prev.sequenceList;
    this.vn.sequenceIndex = prev.sequenceIndex;
    this.vn.endingType = prev.endingType;
    this.vn.sintonia = prev.sintonia;
    this.vn.pendingEval = null;
    this.vn.stepCounter = Math.max(0, this.vn.stepCounter - 1);

    this.dom.vnExtraTag.hidden = !prev.extraTagVisible;
    this._updateSintoniaHud(this.vn.sintonia);

    if (prev.ambientMood) {
      audio.setAmbient(prev.ambientMood);
    }

    let node = null;
    if (prev.mode === 'player_reply' && prev.playerReplyNode) {
      node = prev.playerReplyNode;
    } else if (prev.mode === 'story' && this.activeChapter) {
      node = this.activeChapter.nodos[prev.nodeId];
      storage.saveProgress(this.activeChapter.id, {
        nodeId: prev.nodeId,
        sintonia: this.vn.sintonia,
        visitedNodes: Array.from(this.vn.visitedNodes)
      });
    } else if (Array.isArray(prev.sequenceList)) {
      node = prev.sequenceList[prev.sequenceIndex];
    }

    if (node) {
      this.vn.currentNode = node;
      this._renderNode(node, {
        forcedDiagramStep: prev.activeDiagramId ? prev.activeDiagramStep : null,
        forcedSceneId: prev.sceneId || null,
        forcedEval: prev.evalData || null
      });
      this._showMicroTip('vn_rewind', 'Retrocediste un paso en el diálogo', { repeat: true, durationMs: 2200 });
    }
  }

  _handleDialogueTap({ fromAuto = false } = {}) {
    if (this.currentScreen !== SCREEN_IDS.VN) return;
    if (!fromAuto) audio.ensureUnlocked();
    this._cancelAutoAdvance();
    if (!fromAuto) this._hideMicroTip();

    if (this.typewriter.isTyping) {
      this._finishTypewriter();
      return;
    }

    const node = this.vn.currentNode;
    if (!node) return;
    if (Array.isArray(node.opciones) && node.opciones.length > 0) return;

    audio.stopSpeech();

    // Paso 2 del intercambio conversacional: tras mostrar la respuesta de {nombre}, entra el personaje con su reacción y Sintonía
    if (this.vn.mode === 'player_reply' && node._choiceOutcome) {
      const { delta, grade, siguiente } = node._choiceOutcome;
      this._pushHistorySnapshot();
      this.vn.stepCounter += 1;

      const nextVal = Math.max(0, Math.min(100, this.vn.sintonia + delta));
      this.vn.sintonia = nextVal;
      this.vn.pendingEval = {
        key: grade.key,
        label: grade.label,
        delta,
        note: grade.note
      };

      this._updateSintoniaHud(nextVal);
      this._showSintoniaToast(delta, grade);

      if (grade.key === 'precisa' || delta > 0) {
        audio.playSfx('correct');
        if (grade.key === 'precisa' && this.dom.vnStage) {
          this.dom.vnStage.classList.remove('is-flash-ok');
          void this.dom.vnStage.offsetWidth;
          this.dom.vnStage.classList.add('is-flash-ok');
          window.setTimeout(() => this.dom.vnStage.classList.remove('is-flash-ok'), 540);
        }
      } else if (delta < 0) {
        audio.playSfx('wrong');
      } else {
        audio.playSfx('choice');
      }

      // Micro-ramificación reactiva real cuando la respuesta es parcial o imprecisa/desviada
      if (grade.key !== 'precisa' && this.activeChapter && this.activeChapter.nodos && this.activeChapter.nodos[siguiente]) {
        const respNode = this.activeChapter.nodos[siguiente];
        const thread = CHAPTER_NARRATIVE_THREADS[this.activeChapter.id];
        const rebuttalText = node._choiceOutcome.ramaOpcional
          || (thread ? (grade.key === 'parcial' ? thread.rebuttalPartial : thread.rebuttalWrong) : '');

        if (rebuttalText && respNode && respNode.siguiente && !respNode._hasRebuttalInjected) {
          const origNext = respNode.siguiente;
          const rebId = `__rebuttal_${siguiente}`;
          this.activeChapter.nodos[rebId] = {
            acto: respNode.acto,
            hablante: respNode.hablante,
            rol: respNode.rol,
            vozPerfil: respNode.vozPerfil,
            vozCustom: respNode.vozCustom || null,
            personaje: respNode.personaje,
            expresion: grade.key === 'parcial' ? 'reflexivo' : 'desafiante',
            texto: rebuttalText,
            siguiente: origNext
          };
          respNode.siguiente = rebId;
          respNode._hasRebuttalInjected = true;
        }
      }

      this._showStoryNode(siguiente);
      return;
    }

    audio.playSfx('advance');
    this._pushHistorySnapshot();
    this.vn.stepCounter += 1;

    if (this.vn.mode === 'prologo') {
      this.vn.sequenceIndex += 1;
      if (this.vn.sequenceIndex < this.vn.sequenceList.length) {
        this.vn.currentNode = this.vn.sequenceList[this.vn.sequenceIndex];
        this._renderNode(this.vn.currentNode);
      } else {
        this._showStoryNode(this.activeChapter.nodoInicial);
      }
      return;
    }

    if (this.vn.mode === 'story') {
      this._showStoryNode(node.siguiente);
      return;
    }

    if (this.vn.mode === 'ending' || this.vn.mode === 'extra') {
      if (node.siguiente === 'EXTRA_SCENES') {
        this.startExtraScenes();
        return;
      }
      if (node.siguiente === 'END_SEQUENCE') {
        this._showEndingSummaryScreen();
        return;
      }
      this.vn.sequenceIndex += 1;
      if (this.vn.sequenceIndex < this.vn.sequenceList.length) {
        this.vn.currentNode = this.vn.sequenceList[this.vn.sequenceIndex];
        this._renderNode(this.vn.currentNode);
      } else {
        this._showEndingSummaryScreen();
      }
    }
  }

  /* ==================== OPCIONES Y SINTONÍA ==================== */

  _renderChoices(options) {
    this.dom.choicesPanel.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    // Aleatorización real (Fisher-Yates) en cada pregunta sin alterar Sintonía ni destinos
    const shuffled = Array.isArray(options) ? [...options] : [];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Evita repetir la misma letra óptima en dos preguntas seguidas
    if (shuffled.length >= 2) {
      let optIdx = 0;
      let maxVal = -Infinity;
      shuffled.forEach((opt, idx) => {
        const val = Number(opt.sintonia || 0);
        if (val > maxVal) {
          maxVal = val;
          optIdx = idx;
        }
      });
      if (this.vn && this.vn.lastOptimalChoiceSlot === optIdx) {
        const altSlots = shuffled.map((_, i) => i).filter((i) => i !== optIdx);
        const swapTarget = altSlots[Math.floor(Math.random() * altSlots.length)];
        [shuffled[optIdx], shuffled[swapTarget]] = [shuffled[swapTarget], shuffled[optIdx]];
        optIdx = swapTarget;
      }
      if (this.vn) this.vn.lastOptimalChoiceSlot = optIdx;
    }

    shuffled.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `
        <span class="choice-btn__letter">${letters[idx] || idx + 1}</span>
        <span>${this._interpolate(opt.texto)}</span>
      `;
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._selectChoice(opt);
      });
      this.dom.choicesPanel.appendChild(btn);
    });

    this.dom.choicesPanel.hidden = false;
    this.dom.choicesPanel.scrollTop = 0;
    this.dom.screenVn.classList.add('has-choices', 'is-question-active');
    window.requestAnimationFrame(() => {
      if (this.dom.dialogueScroll) {
        this.dom.dialogueScroll.scrollTop = this.dom.dialogueScroll.scrollHeight;
      }
    });
    this._showMicroTip('vn_choices', 'Tu elección ajusta la Sintonía');
  }

  _selectChoice(option) {
    this._cancelAutoAdvance();
    audio.stopSpeech();

    // Guarda el estado exacto del nodo de pregunta antes de elegir (para retroceso limpio sin alterar Sintonía)
    this._pushHistorySnapshot();
    this.vn.stepCounter += 1;

    const questionNode = this.vn.currentNode;
    const grade = this._classifyOptionGrade(questionNode, option);
    const delta = this._resolveChoiceDelta(this.vn.nodeId, option, grade.key);

    // Paso 1: Turno conversacional del jugador ({nombre}) con el texto exacto de su respuesta
    const playerTurnNode = {
      isPlayerReply: true,
      acto: (questionNode && questionNode.acto) || (this.activeChapter && this.activeChapter.titulo) || '',
      hablante: this._getPlayerName(),
      rol: 'jugador',
      vozPerfil: 'jugador',
      personaje: (questionNode && questionNode.personaje) || this.vn.currentCharId,
      expresion: (questionNode && questionNode.expresion) || 'reflexivo',
      texto: option.texto,
      siguiente: option.siguiente,
      _choiceOutcome: {
        delta,
        grade,
        ramaOpcional: option.ramaOpcional || '',
        siguiente: option.siguiente
      }
    };

    audio.playSfx('player_reply');
    this.dom.choicesPanel.hidden = true;
    this.dom.screenVn.classList.remove('has-choices', 'is-question-active');

    this.vn.mode = 'player_reply';
    this.vn.currentNode = playerTurnNode;
    this._renderNode(playerTurnNode, { forcedEval: null });
  }

  _updateSintoniaHud(val) {
    const clamped = Math.max(0, Math.min(100, Math.round(val)));
    this.dom.hudSintoniaVal.textContent = `${clamped}%`;
    this.dom.hudSintoniaFill.style.width = `${clamped}%`;
    this.dom.hudSintoniaBarWrap.setAttribute('aria-valuenow', String(clamped));

    this.dom.hudSintoniaFill.classList.remove('sintonia-bar__fill--low', 'sintonia-bar__fill--high');
    if (clamped < 50) {
      this.dom.hudSintoniaFill.classList.add('sintonia-bar__fill--low');
    } else if (clamped > 90) {
      this.dom.hudSintoniaFill.classList.add('sintonia-bar__fill--high');
    }
  }

  _showSintoniaToast(delta, grade = null) {
    const el = this.dom.sintoniaToast;
    if (this.sintoniaToastTimer) window.clearTimeout(this.sintoniaToastTimer);

    const signText = delta > 0 ? `+${delta}%` : `${delta}%`;
    el.className = 'sintonia-toast';
    if (grade && grade.key) {
      el.classList.add(`sintonia-toast--${grade.key}`);
      el.textContent = `${grade.label} · ${signText} Sintonía`;
    } else if (delta > 0) {
      el.classList.add('sintonia-toast--pos');
      el.textContent = `${signText} Sintonía`;
    } else if (delta < 0) {
      el.classList.add('sintonia-toast--neg');
      el.textContent = `${signText} Sintonía`;
    } else {
      el.classList.add('sintonia-toast--neu');
      el.textContent = 'Sintonía estable';
    }

    el.hidden = false;
    void el.offsetWidth;
    this.sintoniaToastTimer = window.setTimeout(() => {
      el.hidden = true;
    }, 2100);
  }

  /* ==================== REGLA DE LOS 3 FINALES + REGLA DE LECTURA PROFUNDA ==================== */

  evaluateEndingType(sintonia, readingMode = 'profunda') {
    const umbralMalo = this.activeChapter?.umbralMalo ?? 50;
    const umbralReal = this.activeChapter?.umbralReal ?? 90;

    if (sintonia < umbralMalo) return 'malo';
    if (sintonia > umbralReal) {
      const modeCfg = this._getReadingModeConfig(readingMode);
      return modeCfg.permiteFinalReal ? 'real' : 'neutral';
    }
    return 'neutral';
  }

  _triggerEndingEvaluation() {
    if (!this.activeChapter) return;
    const modeCfg = this._getReadingModeConfig();
    const umbralReal = this.activeChapter.umbralReal ?? 90;
    const wouldBeReal = this.vn.sintonia > umbralReal;
    const endingType = this.evaluateEndingType(this.vn.sintonia, modeCfg.key);
    this.vn.blockedRealByMode = wouldBeReal && !modeCfg.permiteFinalReal;
    this.vn.endingType = endingType;

    storage.recordEnding(this.activeChapter.id, endingType, this.vn.sintonia);
    if (this.vn.sintonia >= 70 || endingType === 'real') {
      const themeCfg = getMenuThemeForChapter(this.activeChapter.id);
      if (themeCfg && storage.unlockMenuTheme(themeCfg.id)) {
        this._showGlobalToast(`Fondo animado desbloqueado: ${themeCfg.title}`);
      }
    }
    this._checkAchievements();
    audio.playSfx(`ending_${endingType}`);
    audio.setAmbient(`final_${endingType}`);

    const endingData = this.activeChapter.finales[endingType];

    if (endingData && Array.isArray(endingData.escenas) && endingData.escenas.length > 0) {
      this.vn.mode = 'ending';
      this.vn.sequenceList = endingData.escenas;
      this.vn.sequenceIndex = 0;
      this.vn.currentNode = endingData.escenas[0];
      this.dom.vnExtraTag.hidden = true;
      this._renderNode(this.vn.currentNode);
    } else {
      this._showEndingSummaryScreen();
    }
  }

  startExtraScenes(options = {}) {
    const chapterId = options.chapterId || this.activeChapter?.id || null;
    const script = chapterId ? getExtraCinematicScript(chapterId) : null;
    if (script) {
      this.playExtraCinematic(chapterId, { returnTo: options.returnTo || 'ending' });
      return;
    }

    if (!this.activeChapter || !Array.isArray(this.activeChapter.escenas_extra)) return;
    if (this.activeChapter.escenas_extra.length === 0) {
      this._showEndingSummaryScreen();
      return;
    }

    const rec = storage.getChapter(this.activeChapter.id);
    if (rec.bestSintonia > this.vn.sintonia) {
      this.vn.sintonia = rec.bestSintonia;
    }
    this._updateSintoniaHud(this.vn.sintonia);

    this.vn.mode = 'extra';
    this.vn.endingType = 'real';
    this.vn.sequenceList = this.activeChapter.escenas_extra;
    this.vn.sequenceIndex = 0;
    this.vn.currentNode = this.vn.sequenceList[0];

    this.dom.vnExtraTag.hidden = false;
    this.setScreen(SCREEN_IDS.VN);
    audio.setChapterContext(this.activeChapter.id);
    audio.setAmbient('final_real');
    this._renderNode(this.vn.currentNode);
  }

  _bindCinemaEventsOnce() {
    if (this._cinemaBound) return;
    this._cinemaBound = true;

    const overlay = document.getElementById('extra-cinema-overlay');
    const stage = document.getElementById('cinema-stage');
    const btnNext = document.getElementById('btn-cinema-next');
    const btnSkip = document.getElementById('btn-cinema-skip');
    const btnClose = document.getElementById('btn-cinema-close');
    const btnReplay = document.getElementById('btn-cinema-replay');
    const btnContinue = document.getElementById('btn-cinema-continue');

    if (btnNext) {
      btnNext.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._advanceExtraCinemaBeat();
      });
    }
    if (stage) {
      stage.addEventListener('click', () => {
        if (this._cinemaState && !this._cinemaState.inFinale) {
          this._advanceExtraCinemaBeat();
        }
      });
    }
    if (btnSkip) {
      btnSkip.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._showExtraCinemaFinale();
      });
    }
    if (btnClose) {
      btnClose.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.closeExtraCinematic();
      });
    }
    if (btnReplay) {
      btnReplay.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (this._cinemaState?.chapterId) {
          audio.playSfx('choice');
          this.playExtraCinematic(this._cinemaState.chapterId, {
            returnTo: this._cinemaState.returnTo
          });
        }
      });
    }
    if (btnContinue) {
      btnContinue.addEventListener('click', (ev) => {
        ev.stopPropagation();
        audio.playSfx('choice');
        this.closeExtraCinematic();
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (!overlay || overlay.hidden) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        this.closeExtraCinematic();
      } else if (ev.key === ' ' || ev.key === 'ArrowRight' || ev.key === 'Enter') {
        if (this._cinemaState && !this._cinemaState.inFinale) {
          ev.preventDefault();
          this._advanceExtraCinemaBeat();
        }
      }
    });
  }

  _clearCinemaTimer() {
    if (this._cinemaAdvanceTimer) {
      window.clearTimeout(this._cinemaAdvanceTimer);
      this._cinemaAdvanceTimer = null;
    }
  }

  playExtraCinematic(chapterId, { returnTo = 'ending' } = {}) {
    const script = getExtraCinematicScript(chapterId);
    const overlay = document.getElementById('extra-cinema-overlay');
    if (!script || !overlay) return;

    this._bindCinemaEventsOnce();
    this._hideMicroTip();
    this._cancelAutoAdvance();
    this._clearCinemaTimer();
    audio.stopSpeech();

    const cinemaToken = (this._cinemaToken || 0) + 1;
    this._cinemaToken = cinemaToken;
    this._cinemaState = {
      chapterId,
      script,
      beatIndex: 0,
      inFinale: false,
      returnTo,
      token: cinemaToken
    };

    // Configurar estética y lienzo de escena
    overlay.style.setProperty('--cinema-accent', script.accent || '#D4AF37');
    overlay.dataset.motif = script.motif || '';
    overlay.classList.remove('is-finale');

    const kicker = document.getElementById('cinema-kicker');
    const title = document.getElementById('cinema-title');
    const loc = document.getElementById('cinema-loc');
    const speakerLabel = document.getElementById('cinema-speaker-label');
    const bgImg = document.getElementById('cinema-bg-img');
    const motifSlot = document.getElementById('cinema-motif-slot');
    const finale = document.getElementById('cinema-finale');
    const subWrap = document.getElementById('cinema-subtitle-wrap');
    const btnSkip = document.getElementById('btn-cinema-skip');
    const btnNext = document.getElementById('btn-cinema-next');

    if (kicker) kicker.textContent = `ESCENA EXTRA · CAPÍTULO ${script.roman}`;
    if (title) title.textContent = script.title;
    if (loc) loc.textContent = script.locationEra;
    if (speakerLabel) speakerLabel.textContent = script.philosopher;
    if (finale) finale.hidden = true;
    if (subWrap) subWrap.hidden = false;
    if (btnSkip) btnSkip.hidden = false;
    if (btnNext) btnNext.hidden = false;

    if (bgImg) {
      bgImg.onerror = () => {
        if (script.fallbackBg && !bgImg.dataset.fallbackApplied) {
          bgImg.dataset.fallbackApplied = '1';
          bgImg.src = script.fallbackBg;
        }
      };
      bgImg.dataset.fallbackApplied = '';
      bgImg.src = script.bgSrc || script.fallbackBg || '';
      bgImg.alt = `Escena cinematográfica: ${script.title}`;
    }

    if (motifSlot) {
      motifSlot.innerHTML = renderExtraCinemaMotifSvg(script);
    }

    // Mostrar overlay en modo cine puro a pantalla completa (oculta visualmente toda UI de novela visual)
    overlay.hidden = false;
    hydrateIcons(overlay);

    // Música ambiental contemplativa profunda y contexto del capítulo
    audio.setChapterContext(chapterId);
    audio.setAmbient('final_real');

    this._renderExtraCinemaBeat(0);
  }

  _renderExtraCinemaBeat(index) {
    const st = this._cinemaState;
    if (!st || st.token !== this._cinemaToken) return;
    const { script } = st;
    const beats = script.beats || [];
    if (index >= beats.length) {
      this._showExtraCinemaFinale();
      return;
    }

    this._clearCinemaTimer();
    st.beatIndex = index;
    st.inFinale = false;

    const beat = beats[index];
    const overlay = document.getElementById('extra-cinema-overlay');
    const bgWrap = document.getElementById('cinema-bg-wrap');
    const subText = document.getElementById('cinema-subtitle-text');
    const progressFill = document.getElementById('cinema-progress-fill');
    const stepIndicator = document.getElementById('cinema-step-indicator');
    const btnNext = document.getElementById('btn-cinema-next');

    // Actualizar clase de plano/atmósfera (p. ej. oscurecimiento y corona del eclipse en Tales)
    if (overlay) {
      overlay.dataset.beat = String(index);
      overlay.dataset.mood = beat.moodClass || '';
    }

    // Reiniciar animación Ken Burns suavemente por cada plano
    if (bgWrap) {
      bgWrap.className = 'cinema-stage__bg-wrap';
      void bgWrap.offsetWidth;
      bgWrap.classList.add(beat.camera || 'kb-zoom-in');
    }

    const spokenText = this._interpolatePlain(beat.text);
    if (subText) {
      subText.classList.remove('is-visible');
      void subText.offsetWidth;
      subText.textContent = spokenText;
      subText.classList.add('is-visible');
    }

    const pct = Math.round(((index + 1) / beats.length) * 100);
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (stepIndicator) stepIndicator.textContent = `${index + 1} / ${beats.length}`;
    if (btnNext) {
      const lbl = btnNext.querySelector('span:first-child');
      if (lbl) lbl.textContent = index === beats.length - 1 ? 'Ver pergamino' : 'Siguiente plano';
    }

    // Solo habla el filósofo (sin Narrador). Al terminar la locución o el temporizador, avanza con suavidad.
    const token = st.token;
    const expectedBeat = index;
    const fallbackMs = Math.max(4800, beat.durationMs || 6500);

    const scheduleNext = (delayMs) => {
      this._clearCinemaTimer();
      this._cinemaAdvanceTimer = window.setTimeout(() => {
        if (!this._cinemaState || this._cinemaState.token !== token || this._cinemaState.beatIndex !== expectedBeat || this._cinemaState.inFinale) {
          return;
        }
        this._renderExtraCinemaBeat(expectedBeat + 1);
      }, delayMs);
    };

    const spoke = audio.speak(spokenText, script.speakerRole, null, null, {
      force: false,
      onEnd: () => {
        if (!this._cinemaState || this._cinemaState.token !== token || this._cinemaState.beatIndex !== expectedBeat || this._cinemaState.inFinale) {
          return;
        }
        scheduleNext(1100);
      }
    });

    // Temporizador de seguridad por si la voz está silenciada o el motor de voz no dispara onEnd
    scheduleNext(spoke ? fallbackMs + 4500 : fallbackMs);
  }

  _advanceExtraCinemaBeat() {
    const st = this._cinemaState;
    if (!st || st.inFinale) return;
    audio.stopSpeech();
    this._clearCinemaTimer();
    this._renderExtraCinemaBeat(st.beatIndex + 1);
  }

  _showExtraCinemaFinale() {
    const st = this._cinemaState;
    if (!st) return;
    st.inFinale = true;
    this._clearCinemaTimer();
    audio.stopSpeech();

    const { script, chapterId } = st;
    const overlay = document.getElementById('extra-cinema-overlay');
    const finale = document.getElementById('cinema-finale');
    const subWrap = document.getElementById('cinema-subtitle-wrap');
    const parchmentSlot = document.getElementById('cinema-finale-parchment');
    const btnSkip = document.getElementById('btn-cinema-skip');
    const btnNext = document.getElementById('btn-cinema-next');
    const progressFill = document.getElementById('cinema-progress-fill');
    const stepIndicator = document.getElementById('cinema-step-indicator');

    if (overlay) overlay.classList.add('is-finale');
    if (subWrap) subWrap.hidden = true;
    if (btnSkip) btnSkip.hidden = true;
    if (btnNext) btnNext.hidden = true;
    if (progressFill) progressFill.style.width = '100%';
    if (stepIndicator) stepIndicator.textContent = 'PERGAMINO FINAL';

    if (parchmentSlot) {
      parchmentSlot.innerHTML = renderParchmentQuoteHtml({
        quote: script.finalQuote,
        author: script.philosopher,
        era: script.era,
        sealMark: script.sealMark,
        note: `${script.title} · ${script.locationEra}`
      });
    }

    // Persistir frase sabia y desbloqueo de escena extra en localStorage v4 sin romper el esquema
    if (chapterId && script.finalQuote && typeof storage.registerDiscoveredQuotes === 'function') {
      storage.registerDiscoveredQuotes(chapterId, [script.finalQuote]);
    }

    if (finale) finale.hidden = false;
    audio.playSfx('ending_real');
  }

  closeExtraCinematic() {
    const overlay = document.getElementById('extra-cinema-overlay');
    const st = this._cinemaState;
    this._clearCinemaTimer();
    audio.stopSpeech();
    this._cinemaToken = (this._cinemaToken || 0) + 1;
    this._cinemaState = null;

    if (overlay) {
      overlay.hidden = true;
      overlay.classList.remove('is-finale');
    }

    if (st?.returnTo === 'gallery') {
      this.openGallery(st.chapterId);
    } else if (this.activeChapter) {
      this._showEndingSummaryScreen();
    }
  }

  _showEndingSummaryScreen() {
    if (!this.activeChapter) return;
    const rec = storage.getChapter(this.activeChapter.id);
    const endingType = this.vn.endingType || (rec.endingsUnlocked.real ? 'real' : 'neutral');
    const endingData = this.activeChapter.finales[endingType];

    const modeCfg = this._getReadingModeConfig();
    this.dom.endingChapterName.textContent = `${this.activeChapter.titulo} · ${modeCfg.etiqueta}`;
    this.dom.endingSealCard.className = `ending-seal-card ending-seal-card--${endingType}`;

    const sealIcon = endingType === 'real' ? 'crown' : endingType === 'malo' ? 'alert' : 'scale';
    this.dom.endingSealIcon.innerHTML = `<span class="icon-slot icon-slot--lg">${getIcon(sealIcon)}</span>`;
    this.dom.endingTierBadge.textContent = endingData.insignia;
    this.dom.endingTitle.textContent = endingData.titulo;
    this.dom.endingSummary.textContent = this._interpolatePlain(endingData.resumen);

    if (this.dom.endingParchmentWrap) {
      const sigQuote = Array.isArray(this.activeChapter.frasesCelebres) && this.activeChapter.frasesCelebres[0]
        ? this.activeChapter.frasesCelebres[0]
        : null;
      if (sigQuote) {
        this.dom.endingParchmentWrap.innerHTML = renderParchmentQuoteHtml({
          quote: sigQuote.frase,
          author: this.activeChapter.autorNombre || this.activeChapter.titulo,
          era: this.activeChapter.autorEpoca || this.activeChapter.epoca || '',
          sealMark: this._getChapterSealMark(this.activeChapter.id),
          compact: true
        });
        this.dom.endingParchmentWrap.hidden = false;
      } else {
        this.dom.endingParchmentWrap.innerHTML = '';
        this.dom.endingParchmentWrap.hidden = true;
      }
    }

    this.dom.endingRuleNote.classList.toggle('ending-rule-note--highlight', Boolean(this.vn.blockedRealByMode));
    if (this.vn.blockedRealByMode) {
      this.dom.endingRuleNote.textContent =
        `Alcanzaste ${Math.round(this.vn.sintonia)}% de Sintonía en ${modeCfg.etiqueta}, pero el Final Real y su Escena Extra solo pueden obtenerse en el modo Lectura profunda. Prueba el capítulo en Lectura profunda para desbloquearlo.`;
    } else if (!modeCfg.permiteFinalReal) {
      this.dom.endingRuleNote.textContent =
        `${this._interpolatePlain(endingData.regla)} Recuerda: el Final Real (con Escena Extra) requiere jugar en Lectura profunda.`;
    } else {
      this.dom.endingRuleNote.textContent = this._interpolatePlain(endingData.regla);
    }

    const unlockedCount = [
      rec.endingsUnlocked.real,
      rec.endingsUnlocked.neutral,
      rec.endingsUnlocked.malo
    ].filter(Boolean).length;

    const totalTerms = (this.activeChapter.codice || []).length;
    this.dom.endingSintoniaVal.textContent = `${Math.round(this.vn.sintonia)}%`;
    this.dom.endingCodiceVal.textContent = `${rec.discoveredTerms.length} / ${totalTerms}`;
    this.dom.endingUnlockedVal.textContent = `${unlockedCount} / 3`;

    this.dom.btnPlayExtras.hidden = !rec.extraScenesUnlocked;

    // Puente narrativo hacia el siguiente pensador + Escena Recompensa CG del Final Real
    const thread = CHAPTER_NARRATIVE_THREADS[this.activeChapter.id];
    if (this.dom.endingBridgeNote) {
      if (thread && thread.bridgeOut) {
        this.dom.endingBridgeNote.textContent = thread.bridgeOut;
        this.dom.endingBridgeNote.hidden = false;
      } else {
        this.dom.endingBridgeNote.hidden = true;
      }
    }

    const cgMeta = CHAPTER_CG_META[this.activeChapter.id];
    if (this.dom.endingCgReward) {
      if ((endingType === 'real' || rec.cgUnlocked) && cgMeta) {
        const rewardTheme = getMenuThemeForChapter(this.activeChapter.id);
        const rewardArtSrc = rewardTheme && rewardTheme.src ? rewardTheme.src : null;
        this.dom.endingCgArt.innerHTML = rewardArtSrc
          ? `<img class="ending-cg-reward__img" src="${rewardArtSrc}" alt="Ilustración de ${cgMeta.title}" decoding="async" draggable="false"/>`
          : cgMeta.renderSvg();
        this.dom.endingCgTitle.textContent = cgMeta.title;
        this.dom.endingCgReward.hidden = false;
      } else {
        this.dom.endingCgReward.hidden = true;
      }
    }

    const qCount = modeCfg.preguntasJefe || 6;
    const bossBtnSpan = this.dom.btnStartBoss.querySelector('span:last-child');
    if (bossBtnSpan) {
      bossBtnSpan.textContent = `Enfrentar al Jefe Final (${qCount} preguntas)`;
    }

    this.setScreen(SCREEN_IDS.ENDING);
  }

  /* ==================== JEFE FINAL (DUELO CON MEZCLA BALANCEADA) ==================== */

  _prepareBossQuestions(rawQuestions) {
    const usedPositions = new Map();

    return (rawQuestions || []).map((q) => {
      const normalized = (q.opciones || []).map((opt, idx) => {
        if (typeof opt === 'string') {
          return {
            texto: opt,
            esCorrecta: idx === q.correcta,
            explicacion: q.explicacion || ''
          };
        }
        return {
          texto: opt.texto || '',
          esCorrecta: typeof opt.correcta === 'boolean'
            ? opt.correcta
            : (typeof opt.esCorrecta === 'boolean' ? opt.esCorrecta : idx === q.correcta),
          explicacion: opt.explicacion || q.explicacion || ''
        };
      });

      const shuffled = [...normalized];
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      let correctIdx = shuffled.findIndex((o) => o.esCorrecta);
      const maxPerSlot = Math.max(1, Math.ceil((rawQuestions.length || 5) / 3));
      if (correctIdx >= 0 && (usedPositions.get(correctIdx) || 0) >= maxPerSlot) {
        const candidates = shuffled
          .map((_, idx) => idx)
          .filter((idx) => (usedPositions.get(idx) || 0) < maxPerSlot);
        if (candidates.length > 0) {
          const targetIdx = candidates[Math.floor(Math.random() * candidates.length)];
          [shuffled[correctIdx], shuffled[targetIdx]] = [shuffled[targetIdx], shuffled[correctIdx]];
          correctIdx = targetIdx;
        }
      }

      if (correctIdx >= 0) {
        usedPositions.set(correctIdx, (usedPositions.get(correctIdx) || 0) + 1);
      }

      return { ...q, opciones: shuffled, correcta: correctIdx };
    });
  }

  startBossExam(readingMode = null) {
    if (!this.activeChapter || !this.activeChapter.jefe_final) return;

    this._hideMicroTip();
    this._dismissBossIntroCurtain({ speakFirst: false });
    this._dismissBossFinalReveal({ showResult: false });
    this._closeBossVerdictModal();
    if (this.bossForgePillTimer) {
      window.clearTimeout(this.bossForgePillTimer);
      this.bossForgePillTimer = null;
    }

    const modeKey = readingMode || this.vn.readingMode || this.selectedReadingMode || 'profunda';
    const modeCfg = this._getReadingModeConfig(modeKey);
    const bossData = this.activeChapter.jefe_final;
    const bossCfg = getBossArenaConfig(this.activeChapter.id, this.activeChapter);
    const allQuestions = bossData.preguntas || [];

    // Selecciona preguntas adaptadas al modo (corta: 2, media: 4, profunda: 6)
    const tagged = allQuestions.filter((q) => !Array.isArray(q.modos) || q.modos.includes(modeKey));
    const targetCount = Math.min(allQuestions.length, modeCfg.preguntasJefe || allQuestions.length);
    const pool = tagged.length >= targetCount ? tagged.slice(0, targetCount) : allQuestions.slice(0, targetCount);
    const preparedQuestions = this._prepareBossQuestions(pool);

    this.boss = {
      chapterId: this.activeChapter.id,
      arenaCfg: bossCfg,
      questions: preparedQuestions,
      fragments: new Array(preparedQuestions.length).fill('pending'),
      lastChangedIdx: -1,
      lastAction: 'none',
      readingMode: modeKey,
      index: 0,
      correct: 0,
      playerHp: 100,
      bossHp: 100,
      answered: false,
      contrasteDone: false,
      contrasteWon: false,
      introActive: false
    };

    // Atmósfera de arena: fondo pictórico con contraste dramático, acento y 14 partículas elementales
    if (this.dom.screenBoss) {
      this.dom.screenBoss.style.setProperty('--boss-accent', bossCfg.accent || '#D4AF37');
      this.dom.screenBoss.classList.remove('boss-tier--bronze', 'boss-tier--silver', 'boss-tier--gold', 'boss-tier--pure-gold', 'boss-state--defeat', 'is-miss-vignette');
    }
    const bgCfg = resolveBackgroundConfig(this.activeChapter.escenarioInicial, this.activeChapter.id);
    if (this.dom.bossArenaBgImg) {
      if (bgCfg && bgCfg.src) {
        this.dom.bossArenaBgImg.src = bgCfg.src;
        this.dom.bossArenaBgImg.hidden = false;
      } else {
        this.dom.bossArenaBgImg.hidden = true;
      }
    }
    if (this.dom.bossParticlesHost) {
      this.dom.bossParticlesHost.innerHTML = renderBossParticlesHtml(bossCfg.particleKind || 'sundust');
    }
    if (this.dom.bossHeading) {
      this.dom.bossHeading.textContent = bossCfg.trialTitle || 'Prueba Final · Duelo del Logos';
    }
    if (this.dom.bossSealTitleLabel) {
      this.dom.bossSealTitleLabel.textContent = bossCfg.sealTitle || 'Gran Sello';
    }
    this.dom.bossName.textContent = bossData.nombre;
    this.dom.bossSubtitle.textContent = `${modeCfg.etiqueta} · ${bossCfg.sealTitle}`;
    this.dom.bossAvatar.innerHTML = renderCharacter(bossData.personaje || 'tales', 'desafiante', { compact: false, variant: 'living' });
    bindPortraitFallbacks(this.dom.bossAvatar);
    if (this.dom.bossArenaCard) {
      this.dom.bossArenaCard.classList.remove('is-hit-gold', 'is-shake-soft');
    }
    if (this.dom.bossForgePill) {
      this.dom.bossForgePill.hidden = true;
    }

    this.dom.bossQuestionWrap.hidden = false;
    if (this.dom.bossContrasteCard) this.dom.bossContrasteCard.hidden = true;
    this.dom.bossResultCard.hidden = true;

    this._updateBossRelicHud();
    this.setScreen(SCREEN_IDS.BOSS);
    if (this.dom.bossBody) this.dom.bossBody.scrollTop = 0;
    audio.setChapterContext(this.activeChapter.id);
    audio.setAmbient(bossData.ambiente || 'examen');
    this._renderBossQuestion({ deferSpeech: true });
    this._playBossIntroCurtain(bossCfg);
  }

  _playBossIntroCurtain(bossCfg) {
    const curtain = this.dom.bossIntroCurtain;
    if (!curtain) {
      this._speakCurrentBossQuestion();
      return;
    }
    if (this.dom.bossIntroEmblem) {
      this.dom.bossIntroEmblem.innerHTML = renderBossIntroEmblemSvg(bossCfg.chapterId);
    }
    if (this.dom.bossIntroKicker) this.dom.bossIntroKicker.textContent = bossCfg.kicker || 'PRUEBA FINAL';
    if (this.dom.bossIntroTitle) this.dom.bossIntroTitle.textContent = bossCfg.trialTitle || 'DUELO DEL LOGOS';
    if (this.dom.bossIntroSub) this.dom.bossIntroSub.textContent = bossCfg.subtitle || '';
    if (this.dom.bossIntroRelic) {
      this.dom.bossIntroRelic.textContent = `Amuleto en juego · ${bossCfg.amuletName}`;
    }

    this.boss.introActive = true;
    curtain.classList.remove('is-leaving');
    curtain.hidden = false;
    void curtain.offsetWidth;
    audio.playSfx('boss_intro');

    const reduced = Boolean(storage.getSettings().reducedMotion);
    const duration = reduced ? 900 : 2000;
    this.bossIntroTimer = window.setTimeout(() => {
      this._dismissBossIntroCurtain({ speakFirst: true });
    }, duration);
  }

  _dismissBossIntroCurtain({ speakFirst = false } = {}) {
    if (this.bossIntroTimer) {
      window.clearTimeout(this.bossIntroTimer);
      this.bossIntroTimer = null;
    }
    const curtain = this.dom.bossIntroCurtain;
    if (!curtain || curtain.hidden) {
      if (this.boss) this.boss.introActive = false;
      return;
    }
    const wasActive = Boolean(this.boss && this.boss.introActive);
    if (this.boss) this.boss.introActive = false;
    curtain.classList.add('is-leaving');
    window.setTimeout(() => {
      curtain.hidden = true;
      curtain.classList.remove('is-leaving');
      if (speakFirst && wasActive && this.currentScreen === SCREEN_IDS.BOSS) {
        this._speakCurrentBossQuestion();
      }
    }, 240);
  }

  _updateBossRelicHud() {
    if (!this.boss || !this.dom.bossRelicSvgWrap) return;
    const states = this.boss.fragments || [];
    const brokenCount = states.filter((s) => s === 'forged').length;
    this.dom.bossRelicSvgWrap.innerHTML = renderGrandSealSvg(this.boss.chapterId, states, {
      lastChangedIdx: this.boss.lastChangedIdx,
      lastAction: this.boss.lastAction || 'none'
    });
    if (this.dom.bossRelicCount) {
      this.dom.bossRelicCount.textContent = `${brokenCount} / ${states.length}`;
    }
  }

  _showBossForgePill(text, tone = 'forged') {
    const pill = this.dom.bossForgePill;
    if (!pill) return;
    if (this.bossForgePillTimer) window.clearTimeout(this.bossForgePillTimer);
    pill.className = `boss-forge-pill boss-forge-pill--${tone}`;
    pill.textContent = text;
    pill.hidden = false;
    void pill.offsetWidth;
    this.bossForgePillTimer = window.setTimeout(() => {
      pill.hidden = true;
      this.bossForgePillTimer = null;
    }, 2100);
  }

  _triggerBossArenaReaction(isCorrect) {
    const card = this.dom.bossArenaCard;
    if (!card) return;
    card.classList.remove('is-hit-gold', 'is-shake-soft');
    void card.offsetWidth;
    if (isCorrect) {
      card.classList.add('is-hit-gold');
    } else if (!storage.getSettings().reducedMotion) {
      card.classList.add('is-shake-soft');
    }
    window.setTimeout(() => {
      card.classList.remove('is-hit-gold', 'is-shake-soft');
    }, 520);
  }

  _speakCurrentBossQuestion() {
    if (!this.boss || !this.boss.questions) return;
    const q = this.boss.questions[this.boss.index];
    if (!q) return;
    const enunciado = this._interpolatePlain(q.enunciado);
    const bossCharId = this.activeChapter?.jefe_final?.personaje || 'tales';
    const bossVoiceProfile = this.activeChapter?.jefe_final?.vozPerfil || 'anciano';
    const bossVoiceCustom = this.activeChapter?.jefe_final?.vozCustom || null;
    audio.speak(enunciado, bossCharId, bossVoiceProfile, bossVoiceCustom);
  }

  _renderBossQuestion({ deferSpeech = false } = {}) {
    const q = this.boss.questions[this.boss.index];
    if (!q) {
      this._finishBossExam();
      return;
    }

    this.boss.answered = false;
    this.boss.lastAction = 'none';
    this._updateBossRelicHud();
    const total = this.boss.questions.length;

    this.dom.bossQCounter.textContent = `${this.boss.index + 1} / ${total}`;
    this.dom.bossHpFill.style.width = `${Math.max(0, this.boss.bossHp)}%`;
    this.dom.playerHpFill.style.width = `${Math.max(0, this.boss.playerHp)}%`;
    this.dom.playerHpText.textContent = `${Math.max(0, Math.round(this.boss.playerHp))}%`;

    // Cero pistas en el Jefe Final: etiqueta neutral sin revelar concepto ni escena
    this.dom.bossExamTag.textContent = `Desafío ${toRomanFragment(this.boss.index + 1)}`;
    this.dom.bossExamTopic.textContent = '';
    this.dom.bossExamTopic.hidden = true;
    const enunciado = this._interpolatePlain(q.enunciado);
    this.dom.bossQuestionText.textContent = enunciado;
    this.dom.bossFeedback.hidden = true;
    if (this.dom.bossBody) this.dom.bossBody.scrollTop = 0;

    const letters = ['A', 'B', 'C', 'D'];
    this.dom.bossOptions.innerHTML = '';

    q.opciones.forEach((optObj, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'boss-option';
      btn.innerHTML = `
        <span class="choice-btn__letter">${letters[idx]}</span>
        <span>${this._interpolate(optObj.texto)}</span>
      `;
      btn.addEventListener('click', () => this._answerBossQuestion(idx));
      this.dom.bossOptions.appendChild(btn);
    });

    if (!deferSpeech) {
      this._speakCurrentBossQuestion();
    }
  }

  _answerBossQuestion(selectedIdx) {
    if (this.boss.answered) return;
    this.boss.answered = true;

    const q = this.boss.questions[this.boss.index];
    const total = this.boss.questions.length;
    const selectedOpt = q.opciones[selectedIdx];
    const isCorrect = selectedIdx === q.correcta;

    const buttons = this.dom.bossOptions.querySelectorAll('.boss-option');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correcta) {
        btn.classList.add('boss-option--correct');
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add('boss-option--wrong');
      }
    });

    const bossCharId = this.activeChapter?.jefe_final?.personaje || 'tales';
    const bossVoiceProfile = this.activeChapter?.jefe_final?.vozPerfil || 'anciano';
    const bossVoiceCustom = this.activeChapter?.jefe_final?.vozCustom || null;
    const bossCfg = this.boss.arenaCfg || getBossArenaConfig(this.activeChapter.id, this.activeChapter);
    const romanFrag = toRomanFragment(this.boss.index + 1);

    const stepDamage = 100 / total;
    if (isCorrect) {
      this.boss.correct += 1;
      this.boss.bossHp = Math.max(0, this.boss.bossHp - stepDamage);
      this.boss.fragments[this.boss.index] = 'forged';
      this.boss.lastChangedIdx = this.boss.index;
      this.boss.lastAction = 'strike';
      updateCharacterExpression(this.dom.bossAvatar, bossCharId, 'solemne');
      audio.playBossBreakSfx(bossCfg.breakStageType, this.boss.correct, total);
      this._showBossForgePill(`${bossCfg.breakVerb} · ${romanFrag}`, 'forged');
      this.dom.bossFeedbackHeader.className = 'boss-feedback__header boss-feedback__header--ok';
      this.dom.bossFeedbackHeader.innerHTML = `<span class="icon-slot icon-slot--xs">${getIcon('check')}</span><span>Criterio firme · ${bossCfg.breakVerb} (${romanFrag})</span>`;
    } else {
      this.boss.playerHp = Math.max(0, this.boss.playerHp - Math.ceil(stepDamage));
      this.boss.fragments[this.boss.index] = 'cracked';
      this.boss.lastChangedIdx = this.boss.index;
      this.boss.lastAction = 'rebound';
      updateCharacterExpression(this.dom.bossAvatar, bossCharId, 'serio');
      audio.playBossMissSfx();
      if (this.dom.screenBoss) {
        this.dom.screenBoss.classList.remove('is-miss-vignette');
        void this.dom.screenBoss.offsetWidth;
        this.dom.screenBoss.classList.add('is-miss-vignette');
        window.setTimeout(() => {
          if (this.dom.screenBoss) this.dom.screenBoss.classList.remove('is-miss-vignette');
        }, 460);
      }
      this._showBossForgePill(`${bossCfg.obstacleName} resiste`, 'cracked');
      this.dom.bossFeedbackHeader.className = 'boss-feedback__header boss-feedback__header--err';
      this.dom.bossFeedbackHeader.innerHTML = `<span class="icon-slot icon-slot--xs">${getIcon('alert')}</span><span>Argumento impreciso · Tramo sin cincelar</span>`;
    }

    this._updateBossRelicHud();
    this._triggerBossArenaReaction(isCorrect);

    this.dom.bossHpFill.style.width = `${Math.max(0, this.boss.bossHp)}%`;
    this.dom.playerHpFill.style.width = `${Math.max(0, this.boss.playerHp)}%`;
    this.dom.playerHpText.textContent = `${Math.max(0, Math.round(this.boss.playerHp))}%`;

    const explanationHtml = this._interpolate((selectedOpt && selectedOpt.explicacion) || q.explicacion || '');
    this.dom.bossFeedbackBody.innerHTML = explanationHtml;
    this._discoverTermsFromHtml(explanationHtml);

    const isLast = this.boss.index >= total - 1;
    const hasFinalDecisive = Boolean(this.activeChapter && CHAPTER_NARRATIVE_THREADS[this.activeChapter.id]?.contraste);
    const nextLabel = isLast
      ? (hasFinalDecisive ? 'Pregunta Final Decisiva' : 'Forjar Reliquia Final')
      : 'Siguiente Desafío';
    this.dom.btnBossNext.querySelector('span').textContent = nextLabel;

    this.dom.bossFeedback.hidden = true;
    this._openBossVerdictModal({
      isOk: isCorrect,
      title: isCorrect ? `Criterio firme · ${bossCfg.breakVerb} (${romanFrag})` : 'Argumento impreciso · Tramo sin cincelar',
      pill: isCorrect ? `${bossCfg.breakVerb} · ${romanFrag}` : `${bossCfg.obstacleName} resiste`,
      bodyHtml: explanationHtml,
      buttonLabel: nextLabel,
      onContinue: () => this._nextBossQuestion()
    });
    audio.speak(explanationHtml, bossCharId, bossVoiceProfile, bossVoiceCustom);
  }

  _nextBossQuestion() {
    audio.stopSpeech();
    audio.playSfx('advance');
    const bossCharId = this.activeChapter?.jefe_final?.personaje || 'tales';
    this.boss.index += 1;
    if (this.boss.index < this.boss.questions.length) {
      updateCharacterExpression(this.dom.bossAvatar, bossCharId, 'desafiante');
      this._renderBossQuestion();
    } else if (this.activeChapter && CHAPTER_NARRATIVE_THREADS[this.activeChapter.id]?.contraste && !this.boss.contrasteDone) {
      this._startContrasteDelLogos();
    } else {
      this._finishBossExam();
    }
  }

  _startContrasteDelLogos() {
    const thread = CHAPTER_NARRATIVE_THREADS[this.activeChapter.id];
    if (!thread || !thread.contraste || !this.dom.bossContrasteCard) {
      this._finishBossExam();
      return;
    }

    const c = thread.contraste;
    this.boss.contrasteDone = true;
    this.boss.contrasteWon = false;

    this.dom.bossQuestionWrap.hidden = true;
    this.dom.bossResultCard.hidden = true;
    this.dom.bossContrasteFeedback.hidden = true;
    this.dom.bossContrasteParadox.textContent = c.paradoja;
    this.dom.bossContrasteConcepts.innerHTML = '';

    // Construye 4 conceptos reales del Códice (el correcto + 3 distractores de este y otros capítulos)
    const correctObj = {
      id: c.conceptoCorrectoId,
      termino: c.conceptoCorrectoLabel,
      autor: this.activeChapter.autorNombre || 'Códice',
      isCorrect: true
    };

    const distractors = [];
    const seenTerms = new Set([this._slugify(c.conceptoCorrectoLabel)]);
    const poolChapters = this._getCodiceChaptersPool();
    for (const ch of poolChapters) {
      for (const entry of (ch.codice || [])) {
        const slug = this._slugify(entry.termino);
        if (!seenTerms.has(slug) && entry.id !== c.conceptoCorrectoId) {
          seenTerms.add(slug);
          distractors.push({
            id: entry.id,
            termino: entry.termino,
            autor: ch.autorNombre || ch.titulo,
            isCorrect: false
          });
        }
      }
    }

    for (let i = distractors.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
    }

    const choices = [correctObj, ...distractors.slice(0, 3)];
    for (let i = choices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }

    choices.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'contraste-concept-btn';
      // Sin pista de autor/capítulo en las opciones de la pregunta final decisiva
      btn.innerHTML = `
        <span class="contraste-concept-btn__title">${item.termino}</span>
      `;
      btn.addEventListener('click', () => {
        const allBtns = this.dom.bossContrasteConcepts.querySelectorAll('.contraste-concept-btn');
        allBtns.forEach((b, idx) => {
          b.disabled = true;
          if (choices[idx].isCorrect) b.classList.add('is-correct');
          else if (b === btn) b.classList.add('is-wrong');
        });

        const bossCharId = this.activeChapter?.jefe_final?.personaje || 'tales';
        let verdictOk = false;
        let verdictTitle = '';
        let verdictBody = '';
        if (item.isCorrect) {
          this.boss.contrasteWon = true;
          storage.recordContrasteWin(this.activeChapter.id);
          updateCharacterExpression(this.dom.bossAvatar, bossCharId, 'solemne');
          audio.playSfx('correct');
          verdictOk = true;
          verdictTitle = 'Pregunta final superada · Golpe decisivo firme';
          verdictBody = c.explicacionOk;
        } else {
          updateCharacterExpression(this.dom.bossAvatar, bossCharId, 'serio');
          audio.playBossMissSfx();
          verdictOk = false;
          verdictTitle = 'Fallo en la pregunta final decisiva';
          verdictBody = c.explicacionErr;
        }
        this.dom.bossContrasteFeedback.hidden = true;
        this._openBossVerdictModal({
          isOk: verdictOk,
          title: verdictTitle,
          pill: verdictOk ? 'Golpe decisivo acertado' : 'Penalización de golpe final',
          bodyHtml: verdictBody,
          buttonLabel: 'Ver calidad del Amuleto',
          onContinue: () => this._finishBossExam()
        });
      });
      this.dom.bossContrasteConcepts.appendChild(btn);
    });

    this.dom.bossContrasteCard.hidden = false;
  }

  _finishBossExam() {
    if (this.dom.bossContrasteCard) this.dom.bossContrasteCard.hidden = true;
    this._hideMicroTip();

    const hasFinalQuestion = Boolean(
      this.activeChapter
      && CHAPTER_NARRATIVE_THREADS[this.activeChapter.id]?.contraste
      && this.boss.contrasteDone
    );
    const outcome = evaluateBossAmuletOutcome({
      normalCorrect: this.boss.correct,
      normalTotal: this.boss.questions.length,
      finalWon: this.boss.contrasteWon,
      hasFinalQuestion
    });

    const {
      tier: relicTier,
      isPerfect100,
      passed,
      penalizedByFinal,
      totalCorrect,
      totalChallenges,
      normalWrong,
      percent
    } = outcome;

    const isGold = relicTier === 'gold';
    const isSilver = relicTier === 'silver';
    const isBronze = relicTier === 'bronze';
    const visualTier = relicTier;

    const rec = storage.recordBossScore(this.activeChapter.id, totalCorrect, totalChallenges, {
      passed: true,
      tier: relicTier
    });
    const bossCfg = this.boss.arenaCfg || getBossArenaConfig(this.activeChapter.id, this.activeChapter);
    const themeCfg = getMenuThemeForChapter(this.activeChapter.id);
    let newlyUnlockedMenuTheme = false;
    if (bossCfg.amuletId) {
      storage.unlockAmulet(bossCfg.amuletId, this.activeChapter.id, relicTier);
    }
    if (passed && themeCfg) {
      newlyUnlockedMenuTheme = storage.unlockMenuTheme(themeCfg.id);
    }
    this._checkAchievements();

    const bestPct = rec.bossBestScore ? rec.bossBestScore.percent : percent;
    const playerName = this._getPlayerName();
    const bossCharId = this.activeChapter?.jefe_final?.personaje || 'tales';
    const masterySeal = getBossMasterySealForChapter(this.activeChapter.id);

    this.dom.bossQuestionWrap.hidden = true;
    this.dom.bossResultCard.hidden = false;
    if (this.dom.bossBody) this.dom.bossBody.scrollTop = 0;
    this.dom.bossResultCard.className = `boss-result-card boss-result-card--${visualTier}${isBronze ? ' boss-result-card--defeat' : ''}`;
    if (this.dom.screenBoss) {
      this.dom.screenBoss.classList.remove('boss-tier--bronze', 'boss-tier--silver', 'boss-tier--gold', 'boss-tier--pure-gold', 'boss-state--defeat');
      this.dom.screenBoss.classList.add(`boss-tier--${relicTier}`);
      if (isBronze && (penalizedByFinal || totalCorrect === 0)) {
        this.dom.screenBoss.classList.add('boss-state--defeat');
      }
    }

    // Secuencia visual del Amuleto coherente con su calidad (Oro / Plata / Bronce)
    if (this.dom.bossResultRelic) {
      this.dom.bossResultRelic.innerHTML = totalCorrect > 0
        ? renderAmuletSvg(this.activeChapter.id, { tier: visualTier, shimmer: isGold || isSilver })
        : renderDefeatBuriedSealSvg(this.activeChapter.id, this.boss.fragments);
    }
    if (this.dom.bossResultBurst) {
      this.dom.bossResultBurst.classList.toggle('is-radiant', isGold || isSilver);
    }
    if (this.dom.bossResultRelicName) {
      this.dom.bossResultRelicName.textContent = bossCfg.amuletName;
    }
    if (this.dom.bossResultAmuletIdea) {
      this.dom.bossResultAmuletIdea.textContent = totalCorrect > 0
        ? bossCfg.amuletIdea
        : `Sepultada bajo ${bossCfg.obstacleName.toLowerCase()} fracturada`;
    }

    const themeNoticeText = passed && themeCfg
      ? (newlyUnlockedMenuTheme
          ? `Fondo animado del Menú Principal desbloqueado · ${themeCfg.title}`
          : `Fondo animado disponible en Perfil · ${themeCfg.title}`)
      : '';

    if (isGold) {
      this.dom.bossResultBadge.textContent = 'PERFECCIÓN ABSOLUTA · AMULETO DE ORO';
      this.dom.bossResultTitle.textContent = 'Amuleto Forjado en Oro';
      this.dom.bossResultSummary.textContent = `Acertaste los ${totalCorrect} de ${totalChallenges} desafíos y la pregunta final decisiva sin un solo fallo, ${playerName}, revelando la ${bossCfg.amuletName} en Oro.`;
    } else if (isSilver) {
      this.dom.bossResultBadge.textContent = 'FORJADO DE PLATA · AMULETO DE PLATA';
      this.dom.bossResultTitle.textContent = 'Amuleto Forjado en Plata';
      this.dom.bossResultSummary.textContent = outcome.finalFailed
        ? `Lograste ${totalCorrect} de ${totalChallenges} aciertos, ${playerName}, pero el fallo en la pregunta final impidió alcanzar Oro. Acerta todos los desafíos para forjarlo en Oro.`
        : `Superaste el duelo con ${totalCorrect} de ${totalChallenges} aciertos y golpe decisivo firme, ${playerName}, forjando la ${bossCfg.amuletName} en Plata.`;
    } else if (penalizedByFinal && normalWrong >= 2) {
      this.dom.bossResultBadge.textContent = 'PENALIZACIÓN DECISIVA · AMULETO DE BRONCE';
      this.dom.bossResultTitle.textContent = 'Amuleto Rebajado a Bronce';
      this.dom.bossResultSummary.textContent = `Con ${normalWrong} fallos previos y el fallo en la pregunta final decisiva (${totalCorrect} de ${totalChallenges} aciertos), el forjado no alcanzó Plata y descendió a Bronce, ${playerName}.`;
    } else {
      this.dom.bossResultBadge.textContent = 'FORJADO INICIAL · AMULETO DE BRONCE';
      this.dom.bossResultTitle.textContent = 'Amuleto Forjado en Bronce';
      this.dom.bossResultSummary.textContent = `Obtuviste ${totalCorrect} de ${totalChallenges} aciertos, ${playerName}, dejando la ${bossCfg.amuletName} en acabado de Bronce. Vuelve a intentar el forjado para elevarla a Plata u Oro.`;
    }

    if (this.dom.bossResultReward) {
      if (isGold && isPerfect100 && masterySeal) {
        this.dom.bossResultReward.innerHTML = `
          <span class="boss-result-reward__kicker">AMULETO DE ORO (100%) Y LOGRO DESBLOQUEADO</span>
          <p class="boss-result-reward__line"><strong>${bossCfg.amuletName}</strong> guardada en Oro · ${masterySeal.title}${themeCfg ? ` · Fondo «${themeCfg.title}» desbloqueado` : ''}</p>
        `;
        this.dom.bossResultReward.hidden = false;
      } else if (isSilver) {
        this.dom.bossResultReward.innerHTML = `
          <span class="boss-result-reward__kicker">AMULETO GUARDADO EN PLATA</span>
          <p class="boss-result-reward__line"><strong>${bossCfg.amuletName}</strong> añadida en Plata${themeCfg ? ` · Fondo «${themeCfg.title}» desbloqueado` : ''}.</p>
        `;
        this.dom.bossResultReward.hidden = false;
      } else {
        this.dom.bossResultReward.innerHTML = `
          <span class="boss-result-reward__kicker">AMULETO GUARDADO EN BRONCE</span>
          <p class="boss-result-reward__line"><strong>${bossCfg.amuletName}</strong> registrada en Bronce. Supera el umbral con la pregunta final para forjarla en Plata u Oro.</p>
        `;
        this.dom.bossResultReward.hidden = false;
      }
    }

    if (this.dom.btnBossEquipMenuTheme) {
      if (passed && themeCfg) {
        const alreadyEq = storage.getEquippedMenuTheme() === themeCfg.id;
        this.dom.btnBossEquipMenuTheme.setAttribute('data-theme-id', themeCfg.id);
        const span = this.dom.btnBossEquipMenuTheme.querySelector('span:last-child');
        if (span) span.textContent = alreadyEq ? 'Fondo activo en Menú' : `Equipar fondo «${themeCfg.title}»`;
        this.dom.btnBossEquipMenuTheme.hidden = false;
      } else {
        this.dom.btnBossEquipMenuTheme.hidden = true;
      }
    }
    if (this.dom.btnBossRetry) {
      const retrySpan = this.dom.btnBossRetry.querySelector('span:last-child');
      if (retrySpan) {
        retrySpan.textContent = isGold ? 'Repetir Prueba' : 'Volver a intentar el forjado';
      }
    }
    if (this.dom.btnBossOpenParchment) {
      this.dom.btnBossOpenParchment.hidden = !(isGold && isPerfect100 && masterySeal && masterySeal.parchment);
    }
    if (this.dom.btnBossOpenAmulets) {
      this.dom.btnBossOpenAmulets.hidden = false;
    }
    if (this.dom.btnBossOpenExtra) {
      this.dom.btnBossOpenExtra.hidden = !((isGold || isSilver) && rec.extraScenesUnlocked);
    }

    this.dom.bossResScore.textContent = `${totalCorrect} / ${totalChallenges}`;
    this.dom.bossResPct.textContent = `${percent}%`;
    this.dom.bossResBest.textContent = `${bestPct}%`;

    updateCharacterExpression(this.dom.bossAvatar, bossCharId, passed ? 'solemne' : 'serio');
    audio.setAmbient(passed ? 'final_real' : 'final_malo');
    if (isGold) {
      audio.playSfx('relic_complete_pure');
    } else if (isSilver) {
      audio.playSfx('relic_complete_silver');
    } else if (penalizedByFinal || totalCorrect === 0) {
      audio.playSfx('boss_defeat_solemn');
    } else {
      audio.playSfx('relic_complete_bronze');
    }

    if (passed && this.dom.bossFinalReveal) {
      this.dom.bossResultCard.hidden = true;
      this._playBossFinalReveal({
        chapterId: this.activeChapter.id,
        bossCfg,
        visualTier,
        themeNoticeText,
        badgeText: isGold
          ? 'AMULETO DE ORO · 100% PERFECCIÓN'
          : 'AMULETO DE PLATA · FORJADO NOBLE'
      });
    } else {
      const bronzeTitle = penalizedByFinal && normalWrong >= 2
        ? 'Amuleto de Bronce · Penalización en pregunta final'
        : 'Amuleto de Bronce · Forjado incompleto';
      const bronzePill = `${totalCorrect} / ${totalChallenges} aciertos · Acabado Bronce`;
      const bronzeBody = penalizedByFinal && normalWrong >= 2
        ? `Fallaste ${normalWrong} preguntas y además la <strong>pregunta final decisiva</strong>: la ${bossCfg.amuletName} no pudo subir a Plata y quedó rebajada a <strong>Bronce</strong>, ${playerName}.`
        : `Cerraste con ${totalCorrect} de ${totalChallenges} aciertos, dejando la <strong>${bossCfg.amuletName}</strong> en <strong>Bronce</strong>, ${playerName}. Intenta nuevamente para elevarla a Plata u Oro.`;
      const bronzeVisual = totalCorrect > 0
        ? renderAmuletSvg(this.activeChapter.id, { tier: 'bronze' })
        : renderDefeatBuriedSealSvg(this.activeChapter.id, this.boss.fragments);
      this._openBossVerdictModal({
        isOk: false,
        title: bronzeTitle,
        pill: bronzePill,
        visualHtml: bronzeVisual,
        bodyHtml: bronzeBody,
        buttonLabel: 'Volver a intentar el forjado',
        onContinue: () => this.startBossExam(),
        secondaryLabel: 'Ver resumen y Códice',
        onSecondary: () => {
          this.dom.bossResultCard.hidden = false;
        }
      });
    }
  }

  _openBossVerdictModal({
    isOk = true,
    title = '',
    pill = '',
    visualHtml = '',
    bodyHtml = '',
    buttonLabel = 'Continuar',
    onContinue = null,
    secondaryLabel = '',
    onSecondary = null
  } = {}) {
    const modal = this.dom.bossVerdictModal;
    if (!modal) {
      if (typeof onContinue === 'function') onContinue();
      return;
    }
    this._bossVerdictContinueFn = typeof onContinue === 'function' ? onContinue : null;
    this._bossVerdictSecondaryFn = typeof onSecondary === 'function' ? onSecondary : null;
    if (this.dom.bossVerdictCard) {
      this.dom.bossVerdictCard.className = `boss-verdict-modal__card boss-verdict-modal__card--${isOk ? 'ok' : 'err'}${visualHtml ? ' has-visual' : ''}`;
    }
    if (this.dom.bossVerdictVisual) {
      if (visualHtml) {
        this.dom.bossVerdictVisual.innerHTML = visualHtml;
        this.dom.bossVerdictVisual.hidden = false;
      } else {
        this.dom.bossVerdictVisual.innerHTML = '';
        this.dom.bossVerdictVisual.hidden = true;
      }
    }
    if (this.dom.bossVerdictIcon) {
      this.dom.bossVerdictIcon.innerHTML = getIcon(isOk ? 'check' : 'alert');
    }
    if (this.dom.bossVerdictTitle) {
      this.dom.bossVerdictTitle.textContent = title;
    }
    if (this.dom.bossVerdictPill) {
      if (pill) {
        this.dom.bossVerdictPill.textContent = pill;
        this.dom.bossVerdictPill.hidden = false;
      } else {
        this.dom.bossVerdictPill.hidden = true;
      }
    }
    if (this.dom.bossVerdictBody) {
      this.dom.bossVerdictBody.innerHTML = bodyHtml;
      this._discoverTermsFromHtml(bodyHtml);
    }
    if (this.dom.btnBossVerdictContinue) {
      const span = this.dom.btnBossVerdictContinue.querySelector('span');
      if (span) span.textContent = buttonLabel;
    }
    if (this.dom.btnBossVerdictSecondary) {
      if (secondaryLabel && typeof onSecondary === 'function') {
        const sSpan = this.dom.btnBossVerdictSecondary.querySelector('span');
        if (sSpan) sSpan.textContent = secondaryLabel;
        this.dom.btnBossVerdictSecondary.hidden = false;
      } else {
        this.dom.btnBossVerdictSecondary.hidden = true;
      }
    }
    modal.hidden = false;
    void modal.offsetWidth;
  }

  _closeBossVerdictModal() {
    this._bossVerdictContinueFn = null;
    this._bossVerdictSecondaryFn = null;
    if (this.dom.bossVerdictModal) {
      this.dom.bossVerdictModal.hidden = true;
    }
  }

  _confirmBossVerdictModal() {
    const fn = this._bossVerdictContinueFn;
    this._closeBossVerdictModal();
    if (typeof fn === 'function') {
      fn();
    }
  }

  _confirmBossVerdictSecondary() {
    const fn = this._bossVerdictSecondaryFn;
    this._closeBossVerdictModal();
    if (typeof fn === 'function') {
      fn();
    }
  }

  _playBossFinalReveal({ chapterId, bossCfg, visualTier = 'pure-gold', badgeText = '', themeNoticeText = '' }) {
    const overlay = this.dom.bossFinalReveal;
    if (!overlay) {
      this.dom.bossResultCard.hidden = false;
      return;
    }
    if (this.bossRevealTimer) {
      window.clearTimeout(this.bossRevealTimer);
      this.bossRevealTimer = null;
    }
    overlay.className = `boss-final-reveal boss-final-reveal--${visualTier}`;
    if (this.dom.bossFinalRevealBadge) {
      this.dom.bossFinalRevealBadge.textContent = badgeText;
    }
    if (this.dom.bossFinalRevealSvg) {
      this.dom.bossFinalRevealSvg.innerHTML = renderAmuletSvg(chapterId, { tier: visualTier, shimmer: true });
    }
    if (this.dom.bossFinalRevealTitle) {
      this.dom.bossFinalRevealTitle.textContent = bossCfg.relicName || bossCfg.amuletName || 'Reliquia Final';
    }
    if (this.dom.bossFinalRevealIdea) {
      this.dom.bossFinalRevealIdea.textContent = bossCfg.amuletIdea || '';
    }
    if (this.dom.bossFinalRevealThemeNotice) {
      if (themeNoticeText) {
        this.dom.bossFinalRevealThemeNotice.textContent = themeNoticeText;
        this.dom.bossFinalRevealThemeNotice.hidden = false;
      } else {
        this.dom.bossFinalRevealThemeNotice.hidden = true;
      }
    }
    overlay.hidden = false;
    void overlay.offsetWidth;

    const reduced = Boolean(storage.getSettings().reducedMotion);
    this.bossRevealTimer = window.setTimeout(() => {
      this._dismissBossFinalReveal({ showResult: true });
    }, reduced ? 1500 : 2800);
  }

  _dismissBossFinalReveal({ showResult = true } = {}) {
    if (this.bossRevealTimer) {
      window.clearTimeout(this.bossRevealTimer);
      this.bossRevealTimer = null;
    }
    const overlay = this.dom.bossFinalReveal;
    if (!overlay || overlay.hidden) {
      if (showResult && this.dom.bossResultCard) this.dom.bossResultCard.hidden = false;
      return;
    }
    overlay.classList.add('is-leaving');
    window.setTimeout(() => {
      overlay.hidden = true;
      overlay.classList.remove('is-leaving');
      if (showResult && this.dom.bossResultCard && this.currentScreen === SCREEN_IDS.BOSS) {
        this.dom.bossResultCard.hidden = false;
        if (this.dom.bossBody) this.dom.bossBody.scrollTop = 0;
      }
    }, 220);
  }

  /* ==================== MODAL DEL CÓDICE (GENERAL + POR PENSADOR, CON ATRIBUCIÓN EXPLÍCITA) ==================== */

  _getCodiceChaptersPool() {
    if (this.allChapters.length > 0) {
      if (this.activeChapter && !this.allChapters.some((c) => c.id === this.activeChapter.id)) {
        return [...this.allChapters, this.activeChapter];
      }
      return this.allChapters;
    }
    return this.activeChapter ? [this.activeChapter] : [];
  }

  openCodice(options = null) {
    this._hideMicroTip();
    this._cancelAutoAdvance();
    const pool = this._getCodiceChaptersPool();
    if (pool.length === 0) {
      this._showGlobalToast('El Códice se activará al cargar un capítulo.');
      return;
    }

    let tab = this.codiceTab || 'terms';
    let focusId = null;
    let scope = null;

    if (typeof options === 'string') {
      tab = 'terms';
      focusId = options;
      scope = 'chapter';
    } else if (options && typeof options === 'object') {
      tab = options.tab || 'terms';
      focusId = options.focusId || null;
      scope = options.scope || (focusId ? 'chapter' : null);
    }

    if (scope === 'all') {
      this.codiceFilter = 'all';
    } else if (scope === 'chapter' && this.activeChapter) {
      this.codiceFilter = this.activeChapter.id;
    } else if (!this.codiceFilter) {
      this.codiceFilter = this.activeChapter ? this.activeChapter.id : 'all';
    }

    this.codiceTab = tab;
    if (focusId && this.activeChapter) {
      if (tab === 'terms') {
        storage.registerDiscoveredTerms(this.activeChapter.id, [focusId]);
      } else if (tab === 'quotes') {
        storage.registerDiscoveredQuotes(this.activeChapter.id, [focusId]);
      }
    }

    this._renderCodiceContent(focusId);
    this.dom.modalCodice.hidden = false;
    audio.playSfx('codice_open');
    this._showMicroTip('codice_open', 'Toca un concepto para desplegarlo');
  }

  _renderCodiceFilterBar(pool) {
    const bar = this.dom.codiceFilterBar;
    if (!bar) return;

    if (pool.length <= 1) {
      bar.hidden = true;
      bar.innerHTML = '';
      return;
    }

    bar.hidden = false;
    bar.innerHTML = '';

    const createPill = (id, label, accent) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isActive = this.codiceFilter === id;
      btn.className = `codice-filter-pill${isActive ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(isActive));
      if (accent) btn.style.setProperty('--pill-accent', accent);
      btn.innerHTML = `
        ${accent ? '<span class="codice-filter-pill__dot" aria-hidden="true"></span>' : ''}
        <span>${label}</span>
      `;
      btn.addEventListener('click', () => {
        if (this.codiceFilter === id) return;
        this.codiceFilter = id;
        audio.playSfx('advance');
        this._renderCodiceContent();
      });
      bar.appendChild(btn);
    };

    createPill('all', 'Todos', null);
    pool.forEach((ch) => {
      createPill(ch.id, ch.autorNombre || ch.titulo, ch.colorAcento || ch.temaColor || '#D4AF37');
    });
  }

  _renderCodiceContent(focusId = null) {
    const pool = this._getCodiceChaptersPool();
    if (pool.length === 0) return;

    if (this.codiceFilter !== 'all' && !pool.some((c) => c.id === this.codiceFilter)) {
      this.codiceFilter = 'all';
    }

    this._renderCodiceFilterBar(pool);

    const selectedChapters = this.codiceFilter === 'all'
      ? pool
      : pool.filter((c) => c.id === this.codiceFilter);

    const isTerms = this.codiceTab === 'terms';
    this.dom.tabCodiceTerms.classList.toggle('codice-tab--active', isTerms);
    this.dom.tabCodiceTerms.setAttribute('aria-selected', String(isTerms));
    this.dom.tabCodiceQuotes.classList.toggle('codice-tab--active', !isTerms);
    this.dom.tabCodiceQuotes.setAttribute('aria-selected', String(!isTerms));

    if (this.dom.codiceModalTitle) {
      this.dom.codiceModalTitle.textContent = selectedChapters.length === 1
        ? `Códice · ${selectedChapters[0].autorNombre || selectedChapters[0].titulo}`
        : 'Códice General del Logos';
    }

    let totalTerms = 0;
    let totalDiscoveredTerms = 0;
    let totalQuotes = 0;
    let totalDiscoveredQuotes = 0;

    selectedChapters.forEach((ch) => {
      const rec = storage.getChapter(ch.id);
      const tList = ch.codice || [];
      const qList = ch.frasesCelebres || [];
      const tSet = new Set(rec.discoveredTerms || []);
      const qSet = new Set(rec.discoveredQuotes || []);
      totalTerms += tList.length;
      totalQuotes += qList.length;
      totalDiscoveredTerms += tList.filter((t) => tSet.has(t.id)).length;
      totalDiscoveredQuotes += qList.filter((q) => qSet.has(q.id)).length;
    });

    this.dom.codiceCountLabel.textContent = isTerms
      ? `${totalDiscoveredTerms} de ${totalTerms} conceptos descubiertos · ${totalQuotes} frases célebres`
      : `${totalDiscoveredQuotes} de ${totalQuotes} frases célebres escuchadas · ${selectedChapters.length} ${selectedChapters.length === 1 ? 'pensador' : 'pensadores'}`;

    this.dom.codiceList.innerHTML = '';
    let focusEl = null;
    const isMulti = selectedChapters.length > 1;
    let globalCardIdx = 0;

    selectedChapters.forEach((ch) => {
      const rec = storage.getChapter(ch.id);
      const chapterAccent = ch.colorAcento || ch.temaColor || '#D4AF37';
      const autorNombre = ch.autorNombre || ch.titulo || 'Pensador';
      const autorEpoca = ch.autorEpoca || ch.escenarioEtiqueta || 'Antigüedad';
      const materiaLabel = ch.materia || 'Filosofía';

      if (isMulti) {
        const divider = document.createElement('div');
        divider.className = 'codice-section-divider';
        divider.style.setProperty('--section-accent', chapterAccent);
        divider.innerHTML = `
          <span class="codice-section-divider__dot" aria-hidden="true"></span>
          <span class="codice-section-divider__name">${autorNombre}</span>
          <span class="codice-section-divider__meta">${autorEpoca}</span>
        `;
        this.dom.codiceList.appendChild(divider);
      }

      if (isTerms) {
        const terms = ch.codice || [];
        const discoveredSet = new Set(rec.discoveredTerms || []);
        const conceptPalette = [chapterAccent, '#D4AF37', '#63A88A', '#7E8FD4', '#C98E4B'];

        if (ch.codiceResumen) {
          const ov = ch.codiceResumen;
          const overviewOpen = !isMulti;
          const overviewCard = document.createElement('article');
          overviewCard.className = `codice-overview-card codice-accordion${overviewOpen ? ' is-open' : ''}`;
          overviewCard.style.setProperty('--chapter-accent', chapterAccent);
          overviewCard.style.setProperty('--chapter-accent-border', this._hexToRgba(chapterAccent, 0.48));
          const aportesHtml = (ov.aportesYObras || []).map((a) => `<li>${a}</li>`).join('');
          overviewCard.innerHTML = `
            <button type="button" class="codice-overview-card__trigger" aria-expanded="${overviewOpen}">
              <span class="codice-overview-card__head">
                <span class="codice-overview-card__title">Contexto histórico · ${autorNombre}</span>
                <span class="codice-overview-card__sub">${autorEpoca}</span>
              </span>
              <span class="codice-entry__chevron" aria-hidden="true">${getIcon('chevron-down')}</span>
            </button>
            <div class="codice-overview-card__panel" ${overviewOpen ? '' : 'hidden'}>
              ${ov.resumenHistorico ? `<p class="codice-overview-card__text">${ov.resumenHistorico}</p>` : ''}
              ${ov.contextoEpoca ? `<p class="codice-overview-card__text">${ov.contextoEpoca}</p>` : ''}
              ${aportesHtml ? `<ul class="codice-overview-list">${aportesHtml}</ul>` : ''}
              ${ov.matizClave ? `<p class="codice-entry__tip"><strong>Matiz clave:</strong> ${ov.matizClave}</p>` : ''}
            </div>
          `;
          const ovTrigger = overviewCard.querySelector('.codice-overview-card__trigger');
          const ovPanel = overviewCard.querySelector('.codice-overview-card__panel');
          ovTrigger.addEventListener('click', () => {
            const nextOpen = ovPanel.hidden;
            ovPanel.hidden = !nextOpen;
            overviewCard.classList.toggle('is-open', nextOpen);
            ovTrigger.setAttribute('aria-expanded', String(nextOpen));
            audio.playSfx('advance');
          });
          this.dom.codiceList.appendChild(overviewCard);
        }

        terms.forEach((entry, idx) => {
          const isDiscovered = discoveredSet.has(entry.id);
          const isFocused = focusId === entry.id && (!this.activeChapter || ch.id === this.activeChapter.id || !isMulti);
          const isOpen = Boolean(isFocused);
          const shortDesc = (entry.descripcionCorta || entry.definicion || '').trim();
          const detailDesc = (entry.explicacionDetallada || '').trim();
          const noteText = (entry.nota || entry.clave || '').trim();
          const hasDetailBlock = Boolean(detailDesc && detailDesc !== shortDesc);
          const showExtraNote = Boolean(noteText && noteText !== detailDesc && noteText !== shortDesc);
          const itemAccent = entry.colorAcento || conceptPalette[idx % conceptPalette.length];
          const numLabel = String(idx + 1).padStart(2, '0');

          const card = document.createElement('article');
          card.className = `codice-entry codice-accordion${isOpen ? ' is-open' : ''}${isFocused ? ' codice-entry--focus' : ''}${!isDiscovered ? ' codice-entry--locked' : ''}`;
          card.style.setProperty('--concept-accent', itemAccent);
          card.style.setProperty('--author-accent', chapterAccent);
          card.innerHTML = `
            <button type="button" class="codice-entry__trigger" aria-expanded="${isOpen}">
              <span class="codice-entry__badge" aria-hidden="true">${getConceptIcon(entry.icono, globalCardIdx)}</span>
              <span class="codice-entry__summary">
                <span class="codice-entry__title-row">
                  <span class="codice-entry__num">${numLabel}</span>
                  <span class="codice-entry__term">${entry.termino}</span>
                </span>
                <span class="codice-entry__who">
                  <span class="codice-entry__who-dot" aria-hidden="true"></span>
                  <strong>${autorNombre}</strong>
                  <span>· ${autorEpoca}</span>
                </span>
              </span>
              <span class="codice-entry__right">
                <span class="codice-entry__status${isDiscovered ? ' is-found' : ''}">${isDiscovered ? 'Visto' : 'Por ver'}</span>
                <span class="codice-entry__chevron" aria-hidden="true">${getIcon('chevron-down')}</span>
              </span>
            </button>
            <div class="codice-entry__panel" ${isOpen ? '' : 'hidden'}>
              <div class="codice-entry__panel-inner">
                <div class="codice-entry__panel-meta">
                  <span class="codice-entry__discipline">${materiaLabel}</span>
                  ${entry.etimologia ? `<span class="codice-entry__etym">${entry.etimologia}</span>` : ''}
                </div>
                <p class="codice-entry__def">${shortDesc}</p>
                ${hasDetailBlock ? `
                  <div class="codice-detail-wrap">
                    <button type="button" class="codice-detail-toggle" aria-expanded="false">Ver más a detalle</button>
                    <div class="codice-detail-box" hidden>
                      <span class="codice-detail-box__label">Explicación a fondo</span>
                      <p class="codice-detail-box__text">${detailDesc}</p>
                      ${showExtraNote ? `<p class="codice-entry__tip"><strong>Apunte del viaje:</strong> ${noteText}</p>` : ''}
                    </div>
                  </div>
                ` : (showExtraNote ? `<p class="codice-entry__tip"><strong>Apunte del viaje:</strong> ${noteText}</p>` : '')}
              </div>
            </div>
          `;

          const triggerBtn = card.querySelector('.codice-entry__trigger');
          const panelEl = card.querySelector('.codice-entry__panel');
          triggerBtn.addEventListener('click', () => {
            const nextOpen = panelEl.hidden;
            panelEl.hidden = !nextOpen;
            card.classList.toggle('is-open', nextOpen);
            triggerBtn.setAttribute('aria-expanded', String(nextOpen));
            audio.playSfx('advance');
          });

          const detailToggleBtn = card.querySelector('.codice-detail-toggle');
          const detailBoxEl = card.querySelector('.codice-detail-box');
          if (detailToggleBtn && detailBoxEl) {
            detailToggleBtn.addEventListener('click', (ev) => {
              ev.stopPropagation();
              const willExpand = detailBoxEl.hidden;
              detailBoxEl.hidden = !willExpand;
              detailToggleBtn.setAttribute('aria-expanded', String(willExpand));
              detailToggleBtn.textContent = willExpand ? 'Ocultar detalle' : 'Ver más a detalle';
              detailToggleBtn.classList.toggle('is-expanded', willExpand);
              audio.playSfx('advance');
            });
          }

          this.dom.codiceList.appendChild(card);
          if (isFocused) focusEl = card;
          globalCardIdx += 1;
        });
      } else {
        const quotes = ch.frasesCelebres || [];
        const discoveredQuotes = new Set(rec.discoveredQuotes || []);
        const sealMark = this._getChapterSealMark(ch.id);

        quotes.forEach((item, idx) => {
          const isDiscovered = discoveredQuotes.has(item.id);
          const isFocused = focusId === item.id;
          const qNum = String(idx + 1).padStart(2, '0');

          const card = document.createElement('article');
          card.className = `quote-card quote-card--parchment${isFocused ? ' quote-card--focus' : ''}${!isDiscovered ? ' quote-card--locked' : ''}`;
          card.innerHTML = renderParchmentQuoteHtml({
            quote: item.frase,
            author: autorNombre,
            era: autorEpoca,
            note: item.contexto,
            sealMark,
            statusLabel: `Frase ${qNum} · ${isDiscovered ? 'Escuchada' : 'Por descubrir'}`
          });
          this.dom.codiceList.appendChild(card);
          if (isFocused) focusEl = card;
        });
      }
    });

    if (this.dom.codiceList.children.length === 0) {
      this.dom.codiceList.innerHTML = '<p class="codice-entry__def">Aún no hay registros en esta sección del Códice.</p>';
    }

    if (focusEl) {
      window.setTimeout(() => {
        focusEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }

  closeCodice() {
    this._hideMicroTip();
    this.dom.modalCodice.hidden = true;
    audio.playSfx('codice_close');
  }

  /* ==================== MAPA DEL LOGOS Y GALERÍA DE ESCENAS CG ==================== */

  openMap(selectedId = null) {
    if (!this.dom.modalMap) return;
    this._hideMicroTip();
    this._cancelAutoAdvance();
    storage.recordMapOpened();
    const targetId = selectedId || (this.activeChapter ? this.activeChapter.id : 'filosofia_cap01_tales');
    this._renderMapModal(targetId);
    this.dom.modalMap.hidden = false;
    audio.playSfx('codice_open');
    this._checkAchievements();
    this._showMicroTip('map_tap', 'Toca un nodo para explorar su vínculo');
  }

  _renderMapModal(selectedId) {
    const restoredCount = this.allChapters.filter((ch) => storage.getChapter(ch.id).completedCount > 0).length;
    if (this.dom.mapProgressLabel) {
      this.dom.mapProgressLabel.textContent = `${restoredCount} de ${this.allChapters.length} nodos restaurados en el Archivo del Logos`;
    }

    this.dom.logosMapCanvas.innerHTML = renderLogosMapSvg(storage, selectedId);
    this.dom.logosMapCanvas.querySelectorAll('.map-node[data-map-chapter]').forEach((nodeEl) => {
      const chId = nodeEl.getAttribute('data-map-chapter');
      const select = () => {
        audio.playSfx('advance');
        this._renderMapModal(chId);
      };
      nodeEl.addEventListener('click', select);
      nodeEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          select();
        }
      });
    });

    const ch = this.allChapters.find((c) => c.id === selectedId) || this.allChapters[0];
    if (ch && this.dom.logosMapDetail) {
      const rec = storage.getChapter(ch.id);
      const thread = CHAPTER_NARRATIVE_THREADS[ch.id] || {};
      const unlockedEndings = [rec.endingsUnlocked.real, rec.endingsUnlocked.neutral, rec.endingsUnlocked.malo].filter(Boolean).length;
      const firstQuote = (ch.frasesCelebres && ch.frasesCelebres[0]) ? ch.frasesCelebres[0].frase : '';

      this.dom.logosMapDetail.style.setProperty('--detail-accent', this._ensureReadableAccent(ch.colorAcento));
      this.dom.logosMapDetail.innerHTML = `
        <div class="map-detail-card__head">
          <h3 class="map-detail-card__title">${ch.autorNombre || ch.titulo}</h3>
          <span class="carousel-counter">Finales ${unlockedEndings}/3</span>
        </div>
        ${firstQuote ? renderParchmentQuoteHtml({
          quote: firstQuote,
          author: ch.autorNombre || ch.titulo,
          era: ch.autorEpoca || ch.epoca || '',
          sealMark: this._getChapterSealMark(ch.id),
          compact: true
        }) : ''}
        <p class="map-detail-card__bridge">${thread.bridgeIn || ch.autorEpoca}</p>
        <button type="button" class="btn btn--primary btn--sm" id="btn-map-open-chapter">
          <span class="icon-slot icon-slot--xs">${getIcon('compass')}</span>
          <span>Ir al capítulo</span>
        </button>
      `;

      const goBtn = this.dom.logosMapDetail.querySelector('#btn-map-open-chapter');
      if (goBtn) {
        goBtn.addEventListener('click', () => {
          this.activeChapter = ch;
          this.closeMap();
          this.openSelector('chapters', 'filosofia');
        });
      }
    }

    if (this.dom.logosMapDisciplines && this.manifest && Array.isArray(this.manifest.materias)) {
      this.dom.logosMapDisciplines.innerHTML = this.manifest.materias.map((m) => {
        const live = (m.capitulos || []).some((c) => c.estado === 'disponible');
        return `<span class="map-discipline-chip${live ? ' is-live' : ''}">${m.nombre} · ${live ? 'Activa' : 'Próximamente'}</span>`;
      }).join('');
    }
  }

  closeMap() {
    this._hideMicroTip();
    if (this.dom.modalMap) this.dom.modalMap.hidden = true;
    audio.playSfx('codice_close');
  }

  _buildGalleryEntries() {
    const playableChapters = (this.allChapters || [])
      .filter((c) => c && c.estado === 'disponible' && Boolean(c.carpetaCsv))
      .sort((a, b) => (a.orden || 0) - (b.orden || 0));

    const settings = storage.getSettings();
    const seen = new Set();
    const list = [];

    playableChapters.forEach((cap, idx) => {
      seen.add(cap.id);
      const meta = CHAPTER_CG_META[cap.id] || {};
      const rec = storage.getChapter(cap.id);
      const isTrulyUnlocked = Boolean(rec.cgUnlocked || rec.endingsUnlocked?.real);
      const isUnlocked = Boolean(isTrulyUnlocked || settings.testMode);
      const roman = this._toRomanNumeral(cap.orden || idx + 1);
      const cover = resolveChapterCover(cap.id);
      const rewardTheme = getMenuThemeForChapter(cap.id);
      const philosopher = cap.autorNombre || meta.subtitle || cap.titulo;

      list.push({
        chapterId: cap.id,
        orden: cap.orden || idx + 1,
        roman,
        kicker: `CAPÍTULO ${roman} · ${philosopher.toUpperCase()}`,
        philosopher,
        title: meta.title || cap.titulo,
        subtitle: meta.subtitle || `${philosopher} · Final Real`,
        quote: meta.quote || EXTRA_SCENE_QUOTES[cap.id] || cap.matizClave || '',
        caption: meta.caption || cap.subtitulo || '',
        accent: this._ensureReadableAccent(meta.accent || cap.colorAcento || '#D4AF37'),
        artSrc: (rewardTheme && rewardTheme.src) || (cover && cover.src) || null,
        renderSvg: typeof meta.renderSvg === 'function' ? meta.renderSvg : null,
        isUnlocked,
        isTrulyUnlocked,
        requirementText: `Alcanza el Final Real (más de 90% de Sintonía en Lectura profunda) en el Capítulo ${roman}.`
      });
    });

    // Respaldo si algún capítulo aún no se cargó en allChapters
    if (list.length === 0) {
      Object.entries(CHAPTER_CG_META).forEach(([chId, meta], idx) => {
        if (seen.has(chId)) return;
        const rec = storage.getChapter(chId);
        const isTrulyUnlocked = Boolean(rec.cgUnlocked || rec.endingsUnlocked?.real);
        const isUnlocked = Boolean(isTrulyUnlocked || settings.testMode);
        const roman = this._toRomanNumeral(idx + 1);
        const cover = resolveChapterCover(chId);
        list.push({
          chapterId: chId,
          orden: idx + 1,
          roman,
          kicker: `CAPÍTULO ${roman} · ${(meta.subtitle || '').toUpperCase()}`,
          philosopher: meta.subtitle || `Capítulo ${roman}`,
          title: meta.title,
          subtitle: meta.subtitle,
          quote: meta.quote || EXTRA_SCENE_QUOTES[chId] || '',
          caption: meta.caption || '',
          accent: this._ensureReadableAccent(meta.accent || '#D4AF37'),
          artSrc: (cover && cover.src) || null,
          renderSvg: typeof meta.renderSvg === 'function' ? meta.renderSvg : null,
          isUnlocked,
          isTrulyUnlocked,
          requirementText: `Alcanza el Final Real en Lectura profunda en el Capítulo ${roman}.`
        });
      });
    }

    return list;
  }

  _bindGalleryEventsOnce() {
    if (this._galleryEventsBound) return;
    this._galleryEventsBound = true;

    const filterWrap = document.getElementById('gallery-filter-pills');
    if (filterWrap) {
      filterWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-gallery-filter]');
        if (!btn) return;
        const nextFilter = btn.dataset.galleryFilter || 'all';
        if (nextFilter === this._galleryFilter) return;
        this._galleryFilter = nextFilter;
        this._galleryIndex = 0;
        filterWrap.querySelectorAll('[data-gallery-filter]').forEach((b) => {
          const active = b.dataset.galleryFilter === nextFilter;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        this._renderGalleryExhibit();
        audio.playSfx('ui_click');
      });
    }

    const prevBtn = this.dom.btnGalleryPrev;
    const nextBtn = this.dom.btnGalleryNext;
    if (prevBtn) prevBtn.addEventListener('click', () => this._stepGallery(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => this._stepGallery(1));

    const jumpSelect = document.getElementById('gallery-jump-select');
    if (jumpSelect) {
      jumpSelect.addEventListener('change', (e) => {
        const idx = Number(e.target.value);
        if (Number.isFinite(idx)) {
          this._galleryIndex = idx;
          this._renderGalleryExhibit();
          audio.playSfx('carousel');
        }
      });
    }

    const lbBack = document.getElementById('btn-lightbox-back');
    if (lbBack) lbBack.addEventListener('click', () => this.closeCgLightbox());

    const lbReplay = document.getElementById('btn-lightbox-replay');
    if (lbReplay) {
      lbReplay.addEventListener('click', () => {
        const chId = lbReplay.dataset.chapterId;
        if (chId) {
          this.closeCgLightbox();
          this.replayExtraSceneFromGallery(chId);
        }
      });
    }

    // Navegación por teclado (ArrowLeft / ArrowRight / Escape)
    window.addEventListener('keydown', (e) => {
      if (this.dom.cgLightbox && !this.dom.cgLightbox.hidden) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.closeCgLightbox();
        }
        return;
      }
      if (!this.dom.modalGallery || this.dom.modalGallery.hidden) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this._stepGallery(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this._stepGallery(1);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.closeGallery();
      }
    }, true);

    // Gesto táctil horizontal suave sobre el escenario de exposición
    if (this.dom.galleryTrack) {
      let sx = 0;
      let sy = 0;
      this.dom.galleryTrack.addEventListener('touchstart', (e) => {
        if (!e.touches || !e.touches[0]) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: true });
      this.dom.galleryTrack.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          this._stepGallery(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
  }

  _getFilteredGalleryEntries() {
    const all = this._galleryEntries || [];
    if (this._galleryFilter === 'unlocked') return all.filter((item) => item.isUnlocked);
    if (this._galleryFilter === 'locked') return all.filter((item) => !item.isUnlocked);
    return all;
  }

  _stepGallery(delta) {
    const list = this._getFilteredGalleryEntries();
    if (list.length <= 1) return;
    this._galleryIndex = (this._galleryIndex + delta + list.length) % list.length;
    this._renderGalleryExhibit();
    audio.playSfx('carousel');
  }

  _renderGalleryExhibit() {
    const stage = this.dom.galleryTrack;
    if (!stage) return;

    const list = this._getFilteredGalleryEntries();
    const jumpSelect = document.getElementById('gallery-jump-select');
    const progressFill = document.getElementById('gallery-progress-fill');

    if (list.length === 0) {
      const msg = this._galleryFilter === 'unlocked'
        ? 'Aún no has desbloqueado ninguna escena recompensa. Alcanza el Final Real en Lectura profunda para revelarlas aquí.'
        : 'Todas las escenas recompensa ya han sido desbloqueadas en tu Archivo.';
      stage.innerHTML = `
        <div class="gallery-empty-state">
          <span class="icon-slot icon-slot--lg">${getIcon('gallery')}</span>
          <p>${msg}</p>
        </div>
      `;
      if (this.dom.galleryCounter) this.dom.galleryCounter.textContent = '0 / 0';
      if (jumpSelect) jumpSelect.innerHTML = '<option value="0">Sin elementos</option>';
      if (this.dom.btnGalleryPrev) this.dom.btnGalleryPrev.disabled = true;
      if (this.dom.btnGalleryNext) this.dom.btnGalleryNext.disabled = true;
      if (progressFill) progressFill.style.width = '0%';
      return;
    }

    const safeIdx = Math.max(0, Math.min(list.length - 1, this._galleryIndex || 0));
    this._galleryIndex = safeIdx;
    const item = list[safeIdx];

    const artMarkup = item.artSrc
      ? `<img class="gallery-exhibit__img" src="${item.artSrc}" alt="Ilustración de ${item.title}" decoding="async" draggable="false"/>`
      : (item.renderSvg ? item.renderSvg() : '');

    stage.innerHTML = `
      <article class="gallery-exhibit${item.isUnlocked ? '' : ' gallery-exhibit--locked'}" style="--card-accent:${item.accent};">
        <div class="gallery-exhibit__media">
          ${artMarkup}
          ${item.isUnlocked ? '' : `
            <div class="gallery-exhibit__veil">
              <div class="gallery-exhibit__seal-emblem" aria-hidden="true">
                <span class="icon-slot icon-slot--lg">${getIcon('lock')}</span>
              </div>
              <span class="gallery-exhibit__lock-kicker">ESCENA VELADA</span>
              <p class="gallery-exhibit__lock-req">${item.requirementText}</p>
            </div>
          `}
        </div>

        <div class="gallery-exhibit__details">
          <div class="gallery-exhibit__meta-row">
            <span class="gallery-exhibit__kicker">${item.kicker}</span>
            <span class="gallery-exhibit__status${item.isUnlocked ? ' is-unlocked' : ''}">
              ${item.isUnlocked ? 'Final Real' : 'Bloqueada'}
            </span>
          </div>

          <h3 class="gallery-exhibit__title">${item.isUnlocked ? item.title : `Escena Recompensa · Capítulo ${item.roman}`}</h3>

          ${item.isUnlocked && item.quote ? `
            <blockquote class="gallery-exhibit__quote">“${item.quote}”</blockquote>
          ` : ''}

          <p class="gallery-exhibit__caption">
            ${item.isUnlocked ? item.caption : item.requirementText}
          </p>

          ${item.isUnlocked ? `
            <div class="gallery-exhibit__actions">
              <button type="button" class="btn btn--secondary gallery-action-btn" data-open-cg="${item.chapterId}">
                <span class="icon-slot icon-slot--xs">${getIcon('gallery')}</span>
                <span>Ver en grande</span>
              </button>
              <button type="button" class="btn btn--gold-solid gallery-action-btn" data-replay-extra="${item.chapterId}">
                <span class="icon-slot icon-slot--xs">${getIcon('play')}</span>
                <span>Revivir escena</span>
              </button>
            </div>
          ` : ''}
        </div>
      </article>
    `;

    const openBtn = stage.querySelector('[data-open-cg]');
    if (openBtn) openBtn.addEventListener('click', () => this.openCgLightbox(item));

    const replayBtn = stage.querySelector('[data-replay-extra]');
    if (replayBtn) replayBtn.addEventListener('click', () => this.replayExtraSceneFromGallery(item.chapterId));

    if (this.dom.galleryCounter) {
      this.dom.galleryCounter.textContent = `${safeIdx + 1} / ${list.length}`;
    }
    if (progressFill) {
      progressFill.style.width = `${Math.round(((safeIdx + 1) / list.length) * 100)}%`;
    }
    if (this.dom.btnGalleryPrev) this.dom.btnGalleryPrev.disabled = list.length <= 1;
    if (this.dom.btnGalleryNext) this.dom.btnGalleryNext.disabled = list.length <= 1;

    if (jumpSelect) {
      jumpSelect.innerHTML = list.map((entry, idx) =>
        `<option value="${idx}"${idx === safeIdx ? ' selected' : ''}>Cap. ${entry.roman} · ${entry.philosopher}</option>`
      ).join('');
    }
  }

  async replayExtraSceneFromGallery(chapterId) {
    const meta = this._findChapterMetaById(chapterId);
    if (!meta || !meta.carpetaCsv) return;
    audio.ensureUnlocked();
    try {
      this.activeChapter = await this._loadChapterFromCsv(meta);
    } catch (err) {
      this._showGlobalToast('No se pudo cargar la escena extra.');
      console.error(err);
      return;
    }
    this._applyChapterTheme(this.activeChapter.colorAcento || this.activeChapter.temaColor, this.activeChapter.id);
    preloadChapterBackground(this.activeChapter.id);
    const chapterCharId = this.activeChapter.jefe_final?.personaje || meta.personajeId || null;
    if (chapterCharId) preloadCharacterExpressions(chapterCharId);

    const saved = storage.getChapter(chapterId);
    this.vn = {
      mode: 'extra',
      readingMode: 'profunda',
      blockedRealByMode: false,
      nodeId: this.activeChapter.nodoInicial,
      currentNode: null,
      sequenceList: [],
      sequenceIndex: 0,
      endingType: 'real',
      sintonia: Math.max(95, saved.bestSintonia || 95),
      history: [],
      modeChoicePlan: null
    };
    this.closeGallery();
    this.startExtraScenes({ chapterId, returnTo: 'gallery' });
  }

  openGallery(focusChapterId = null) {
    if (!this.dom.modalGallery) return;
    this._hideMicroTip();
    this._cancelAutoAdvance();
    this._bindGalleryEventsOnce();

    this._galleryEntries = this._buildGalleryEntries();
    this._galleryFilter = 'all';

    const filterWrap = document.getElementById('gallery-filter-pills');
    if (filterWrap) {
      filterWrap.querySelectorAll('[data-gallery-filter]').forEach((b) => {
        const active = b.dataset.galleryFilter === 'all';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    }

    const total = this._galleryEntries.length;
    const unlockedCount = this._galleryEntries.filter((e) => e.isTrulyUnlocked).length;
    if (this.dom.galleryCountLabel) {
      this.dom.galleryCountLabel.textContent = `${unlockedCount} de ${total} escenas recompensa desbloqueadas`;
    }

    const focusIdx = focusChapterId
      ? this._galleryEntries.findIndex((e) => e.chapterId === focusChapterId)
      : 0;
    this._galleryIndex = focusIdx >= 0 ? focusIdx : 0;

    this._renderGalleryExhibit();
    this.dom.modalGallery.hidden = false;
    audio.playSfx('codice_open');
  }

  closeGallery() {
    this._hideMicroTip();
    if (this.dom.modalGallery) this.dom.modalGallery.hidden = true;
    audio.playSfx('codice_close');
  }

  openCgLightbox(item) {
    if (!this.dom.cgLightbox || !item) return;
    this.dom.cgLightboxArt.innerHTML = item.artSrc
      ? `<img class="cg-lightbox__img" src="${item.artSrc}" alt="Ilustración de ${item.title}" decoding="async" draggable="false"/>`
      : (item.renderSvg ? item.renderSvg() : '');
    const kickerEl = document.getElementById('cg-lightbox-kicker');
    if (kickerEl) kickerEl.textContent = item.kicker || item.subtitle || '';
    this.dom.cgLightboxTitle.textContent = item.title || '';
    const quoteEl = document.getElementById('cg-lightbox-quote');
    if (quoteEl) {
      quoteEl.textContent = item.quote ? `“${item.quote}”` : '';
      quoteEl.hidden = !item.quote;
    }
    this.dom.cgLightboxText.textContent = item.caption || '';
    const replayBtn = document.getElementById('btn-lightbox-replay');
    if (replayBtn) {
      replayBtn.hidden = !item.chapterId;
      replayBtn.dataset.chapterId = item.chapterId || '';
    }
    this.dom.cgLightbox.hidden = false;
    audio.playSfx('quote');
  }

  closeCgLightbox() {
    if (this.dom.cgLightbox) this.dom.cgLightbox.hidden = true;
    audio.playSfx('codice_close');
  }

  /* ==================== TOAST GLOBAL ==================== */

  _showGlobalToast(message) {
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.dom.globalToast.textContent = message;
    this.dom.globalToast.hidden = false;
    this.toastTimer = window.setTimeout(() => {
      this.dom.globalToast.hidden = true;
    }, 2200);
  }
}

const engine = new LogosEngine();
window.LogosEngine = engine;
window.LogosAudio = audio;
document.addEventListener('DOMContentLoaded', () => {
  engine.init();
});
