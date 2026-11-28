/**
 * Crónicas del Logos — Gestor Optimizado de Escenarios Pictóricos (60 FPS)
 * - Mapea los 7 capítulos de Filosofía a sus fondos raster comprimidos en assets/backgrounds/.
 * - Precarga únicamente el fondo del capítulo activo y libera la referencia anterior para ahorrar RAM móvil.
 * - Crossfade cinematográfico sin destellos blancos ni layout shifts.
 * - Capa ambiental ligera en CSS puro (12 partículas exactas, solo transform y opacity),
 *   pausada automáticamente con visibilitychange y [data-reduced-motion="true"].
 */

export const CHAPTER_BACKGROUNDS = {
  filosofia_cap01_tales: {
    id: 'cap1_tales',
    src: 'assets/backgrounds/cap1_tales.jpg',
    alt: 'Muelle y Terraza de Mileto al atardecer dorado',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'sundust',
    atmosphereClass: 'vn-bg-atmo--tales'
  },
  fil_02_heraclito: {
    id: 'cap2_heraclito',
    src: 'assets/backgrounds/cap2_heraclito.jpg',
    alt: 'Atrio del Templo de Artemisa en Éfeso al crepúsculo encendido',
    focus: '50% 46%',
    questionFocus: '50% 36%',
    particleKind: 'embers',
    atmosphereClass: 'vn-bg-atmo--heraclito'
  },
  fil_03_parmenides: {
    id: 'cap3_parmenides',
    src: 'assets/backgrounds/cap3_parmenides.jpg',
    alt: 'Acrópolis de Elea bajo mediodía luminoso y sereno',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'glints',
    atmosphereClass: 'vn-bg-atmo--parmenides'
  },
  fil_04_anaximandro: {
    id: 'cap4_anaximandro',
    src: 'assets/backgrounds/cap4_anaximandro.jpg',
    alt: 'Mirador astronómico de Mileto bajo anochecer cósmico',
    focus: '50% 42%',
    questionFocus: '50% 30%',
    particleKind: 'starlight',
    atmosphereClass: 'vn-bg-atmo--anaximandro'
  },
  fil_05_anaximenes: {
    id: 'cap5_anaximenes',
    src: 'assets/backgrounds/cap5_anaximenes.jpg',
    alt: 'Acantilado de los Vientos en Mileto durante una mañana clara',
    focus: '50% 43%',
    questionFocus: '50% 32%',
    particleKind: 'breeze',
    atmosphereClass: 'vn-bg-atmo--anaximenes'
  },
  fil_06_pitagoras: {
    id: 'cap6_pitagoras',
    src: 'assets/backgrounds/cap6_pitagoras.jpg',
    alt: 'Peristilo armónico de Samos en la tarde mediterránea',
    focus: '50% 45%',
    questionFocus: '50% 35%',
    particleKind: 'sunbeams',
    atmosphereClass: 'vn-bg-atmo--pitagoras'
  },
  fil_07_empedocles: {
    id: 'cap7_empedocles',
    src: 'assets/backgrounds/cap7_empedocles.jpg',
    alt: 'Templo del acantilado en Agrigento bajo el sol cálido de Sicilia',
    focus: '50% 44%',
    questionFocus: '50% 33%',
    particleKind: 'sicily',
    atmosphereClass: 'vn-bg-atmo--empedocles'
  },
  fil_08_anaxagoras: {
    id: 'cap8_anaxagoras',
    src: 'assets/backgrounds/cap8_anaxagoras.jpg',
    alt: 'Patio clásico de piedra en Atenas bajo luz mediterránea clara',
    focus: '50% 44%',
    questionFocus: '50% 33%',
    particleKind: 'sundust',
    atmosphereClass: 'vn-bg-atmo--parmenides'
  },
  fil_09_democrito: {
    id: 'cap9_democrito',
    src: 'assets/backgrounds/cap9_democrito.jpg',
    alt: 'Taller y patio costero de piedra en Abdera frente al mar Egeo',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'sea',
    atmosphereClass: 'vn-bg-atmo--tales'
  },
  fil_10_protagoras: {
    id: 'cap10_protagoras',
    src: 'assets/backgrounds/cap10_protagoras.jpg',
    alt: 'Pórtico de mármol y plaza cívica luminosa en Atenas',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'sundust',
    atmosphereClass: 'vn-bg-atmo--parmenides'
  },
  fil_11_socrates: {
    id: 'cap11_socrates',
    src: 'assets/backgrounds/cap11_socrates.jpg',
    alt: 'Ágora clásica de Atenas bajo la sombra de un plátano y columnas al sol',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'sundust',
    atmosphereClass: 'vn-bg-atmo--pitagoras'
  },
  fil_12_platon: {
    id: 'cap12_platon',
    src: 'assets/backgrounds/cap12_platon.jpg',
    alt: 'Jardines sombreados de olivos y pórtico de la Academia en Atenas',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'sundust',
    atmosphereClass: 'vn-bg-atmo--parmenides'
  },
  fil_13_aristoteles: {
    id: 'cap13_aristoteles',
    src: 'assets/backgrounds/cap13_aristoteles.jpg',
    alt: 'Columnatas soleadas y senderos de paseo del Liceo en Atenas',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'sundust',
    atmosphereClass: 'vn-bg-atmo--pitagoras'
  },
  fil_14_epicuro: {
    id: 'cap14_epicuro',
    src: 'assets/backgrounds/cap14_epicuro.jpg',
    alt: 'Patio sereno y emparrado del Jardín de Epicuro en Atenas',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'sundust',
    atmosphereClass: 'vn-bg-atmo--tales'
  },
  fil_15_zenon: {
    id: 'cap15_zenon',
    src: 'assets/backgrounds/cap15_zenon.jpg',
    alt: 'Columnas monumentales y frisos de la Stoa Poikile en Atenas',
    focus: '50% 44%',
    questionFocus: '50% 34%',
    particleKind: 'sundust',
    atmosphereClass: 'vn-bg-atmo--empedocles'
  }
};

const SCENE_FALLBACK_TO_CHAPTER = {
  puerto_mileto: 'filosofia_cap01_tales',
  muelle_atardecer: 'filosofia_cap01_tales',
  rio_efeso: 'fil_02_heraclito',
  efeso_templo: 'fil_02_heraclito',
  elea_portico: 'fil_03_parmenides',
  camino_elea: 'fil_03_parmenides',
  terraza_mileto: 'fil_04_anaximandro',
  mileto_observatorio: 'fil_04_anaximandro',
  agora_mileto: 'fil_05_anaximenes',
  samos_puerto: 'fil_06_pitagoras',
  crotona_patio: 'fil_06_pitagoras',
  agrigento_acantilado: 'fil_07_empedocles',
  atenas_patio: 'fil_08_anaxagoras',
  abdera_taller: 'fil_09_democrito',
  atenas_portico: 'fil_10_protagoras',
  atenas_agora: 'fil_11_socrates',
  atenas_academia: 'fil_12_platon',
  atenas_liceo: 'fil_13_aristoteles',
  atenas_jardin: 'fil_14_epicuro',
  atenas_stoa: 'fil_15_zenon'
};

// 12 partículas exactas (dentro del límite estricto de 10-14) con posiciones
// diseñadas para rodear los flancos y la atmósfera sin tapar el rostro del filósofo.
const PARTICLE_SEEDS = [
  { x: 11, y: 24, size: 3.4, dur: 9.2, delay: -1.4 },
  { x: 19, y: 58, size: 2.8, dur: 11.4, delay: -4.8 },
  { x: 26, y: 38, size: 2.4, dur: 8.6, delay: -2.2 },
  { x: 33, y: 74, size: 3.0, dur: 10.2, delay: -6.1 },
  { x: 42, y: 22, size: 2.2, dur: 12.0, delay: -3.5 },
  { x: 58, y: 20, size: 2.4, dur: 11.0, delay: -7.2 },
  { x: 67, y: 72, size: 3.2, dur: 9.8, delay: -2.9 },
  { x: 74, y: 36, size: 2.6, dur: 8.8, delay: -5.4 },
  { x: 81, y: 60, size: 3.4, dur: 10.8, delay: -0.9 },
  { x: 89, y: 28, size: 2.8, dur: 9.6, delay: -4.1 },
  { x: 15, y: 78, size: 2.6, dur: 12.4, delay: -8.0 },
  { x: 86, y: 80, size: 2.4, dur: 11.6, delay: -6.5 }
];

let activePreloadedChapterId = null;
let activePreloadedImage = null;
let visibilityBound = false;

function ensureVisibilityListener() {
  if (visibilityBound || typeof document === 'undefined') return;
  visibilityBound = true;
  const syncVisibility = () => {
    const hidden = document.visibilityState === 'hidden';
    document.documentElement.classList.toggle('is-tab-hidden', hidden);
  };
  document.addEventListener('visibilitychange', syncVisibility, { passive: true });
  syncVisibility();
}

ensureVisibilityListener();

export function resolveBackgroundConfig(sceneId, chapterId = null) {
  if (chapterId && CHAPTER_BACKGROUNDS[chapterId]) {
    return CHAPTER_BACKGROUNDS[chapterId];
  }
  const fallbackChapter = sceneId ? SCENE_FALLBACK_TO_CHAPTER[sceneId] : null;
  if (fallbackChapter && CHAPTER_BACKGROUNDS[fallbackChapter]) {
    return CHAPTER_BACKGROUNDS[fallbackChapter];
  }
  return null;
}

export function hasChapterBackground(sceneId, chapterId = null) {
  return Boolean(resolveBackgroundConfig(sceneId, chapterId));
}

export function resolveSceneMood(sceneId, chapterId = null) {
  if (!sceneId) return 'default';
  if (sceneId === 'muelle_atardecer' && chapterId !== 'filosofia_cap01_tales') return 'dusk';
  if (sceneId === 'muelle_atardecer') return 'golden-late';
  if (sceneId === 'camino_elea') return 'horizon';
  if (sceneId === 'puerto_mileto' && chapterId && chapterId !== 'filosofia_cap01_tales') return 'harbor';
  return 'default';
}

/**
 * Precarga únicamente el fondo del capítulo activo y libera la referencia previa.
 */
export function preloadChapterBackground(chapterId) {
  ensureVisibilityListener();
  const cfg = resolveBackgroundConfig(null, chapterId);
  if (!cfg) return;
  if (activePreloadedChapterId === cfg.id && activePreloadedImage) return;

  releaseBackgroundCache();

  if (typeof Image === 'undefined') return;
  const img = new Image();
  img.decoding = 'async';
  img.src = cfg.src;
  activePreloadedChapterId = cfg.id;
  activePreloadedImage = img;
}

export function releaseBackgroundCache() {
  if (activePreloadedImage) {
    try {
      activePreloadedImage.onload = null;
      activePreloadedImage.onerror = null;
      activePreloadedImage.src = '';
    } catch (_) {
      // noop
    }
  }
  activePreloadedImage = null;
  activePreloadedChapterId = null;
}

function buildParticlesMarkup(particleKind) {
  const spans = PARTICLE_SEEDS.map((p, idx) =>
    `<span class="vn-ambient-particle vn-ambient-particle--${particleKind}" style="--px:${p.x}%;--py:${p.y}%;--ps:${p.size}px;--pd:${p.dur}s;--pdelay:${p.delay}s;--pi:${idx}"></span>`
  ).join('');
  return `<div class="vn-ambient-particles vn-ambient-particles--${particleKind}" aria-hidden="true">${spans}</div>`;
}

export function renderBackgroundMarkup(sceneId, chapterId = null) {
  ensureVisibilityListener();
  const cfg = resolveBackgroundConfig(sceneId, chapterId);
  if (!cfg) return '';
  const mood = resolveSceneMood(sceneId, chapterId);
  return `
    <div class="vn-bg-layer is-visible" data-bg-id="${cfg.id}" data-scene-mood="${mood}" style="--bg-focus:${cfg.focus};--bg-focus-question:${cfg.questionFocus};">
      <img class="vn-stage-bg-img" src="${cfg.src}" alt="${cfg.alt}" decoding="async" fetchpriority="high" draggable="false"/>
      <div class="vn-bg-atmosphere ${cfg.atmosphereClass}" aria-hidden="true"></div>
      ${buildParticlesMarkup(cfg.particleKind)}
    </div>
  `;
}

/**
 * Aplica el fondo al contenedor #stage-bg con crossfade cinematográfico sin destellos blancos
 * ni saltos de layout. Si el archivo del capítulo no cambió (p. ej. cambio de acto dentro del
 * mismo capítulo), mantiene la imagen montada y solo transiciona suavemente el matiz atmosférico.
 */
export function applyBackgroundToStage(stageBgEl, sceneId, chapterId = null, fallbackRenderer = null) {
  ensureVisibilityListener();
  if (!stageBgEl) return;

  const cfg = resolveBackgroundConfig(sceneId, chapterId);
  if (!cfg) {
    if (typeof fallbackRenderer === 'function') {
      stageBgEl.innerHTML = fallbackRenderer(sceneId);
    }
    return;
  }

  const mood = resolveSceneMood(sceneId, chapterId);
  const existingLayer = stageBgEl.querySelector('.vn-bg-layer.is-visible');

  // Si ya está montado el mismo fondo del capítulo, solo ajustamos el matiz de acto sin recargar
  if (existingLayer && existingLayer.getAttribute('data-bg-id') === cfg.id) {
    existingLayer.setAttribute('data-scene-mood', mood);
    stageBgEl.setAttribute('data-active-bg', cfg.id);
    return;
  }

  stageBgEl.setAttribute('data-active-bg', cfg.id);

  // Primer render inmediato (sin espera de crossfade)
  if (!existingLayer) {
    stageBgEl.innerHTML = renderBackgroundMarkup(sceneId, chapterId);
    return;
  }

  // Crossfade suave en dos capas: montamos la nueva encima en opacity 0 -> 1 y limpiamos la vieja
  const incoming = document.createElement('div');
  incoming.className = 'vn-bg-layer vn-bg-layer--incoming';
  incoming.setAttribute('data-bg-id', cfg.id);
  incoming.setAttribute('data-scene-mood', mood);
  incoming.style.setProperty('--bg-focus', cfg.focus);
  incoming.style.setProperty('--bg-focus-question', cfg.questionFocus);
  incoming.innerHTML = `
    <img class="vn-stage-bg-img" src="${cfg.src}" alt="${cfg.alt}" decoding="async" fetchpriority="high" draggable="false"/>
    <div class="vn-bg-atmosphere ${cfg.atmosphereClass}" aria-hidden="true"></div>
    ${buildParticlesMarkup(cfg.particleKind)}
  `;
  stageBgEl.appendChild(incoming);

  const reveal = () => {
    window.requestAnimationFrame(() => {
      incoming.classList.add('is-visible');
      incoming.classList.remove('vn-bg-layer--incoming');
      if (stageBgEl._bgCleanupTimer) {
        window.clearTimeout(stageBgEl._bgCleanupTimer);
      }
      stageBgEl._bgCleanupTimer = window.setTimeout(() => {
        if (!incoming.isConnected) return;
        const layers = stageBgEl.querySelectorAll('.vn-bg-layer');
        layers.forEach((layer) => {
          if (layer !== incoming) layer.remove();
        });
      }, 340);
    });
  };

  const imgEl = incoming.querySelector('img');
  if (imgEl && !imgEl.complete) {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      reveal();
    };
    imgEl.addEventListener('load', done, { once: true });
    imgEl.addEventListener('error', done, { once: true });
    window.setTimeout(done, 180);
  } else {
    reveal();
  }
}

/* ==================== BACKDROP DINÁMICO PARA CARRUSEL Y PORTADA ==================== */

const selectorNeighborCache = new Map();

export const TITLE_HERO_COVER = 'assets/covers/title_hero.jpg';

export const SUBJECT_COVERS = {
  filosofia: 'assets/covers/subject_filosofia.jpg'
};

export const CHAPTER_COVERS = {
  filosofia_cap01_tales: { id: 'cover_cap01_tales', src: 'assets/covers/cap01_tales.jpg', alt: 'Portada · Tales de Mileto' },
  fil_02_heraclito: { id: 'cover_cap02_heraclito', src: 'assets/covers/cap02_heraclito.jpg', alt: 'Portada · Heráclito de Éfeso' },
  fil_03_parmenides: { id: 'cover_cap03_parmenides', src: 'assets/covers/cap03_parmenides.jpg', alt: 'Portada · Parménides de Elea' },
  fil_04_anaximandro: { id: 'cover_cap04_anaximandro', src: 'assets/covers/cap04_anaximandro.jpg', alt: 'Portada · Anaximandro de Mileto' },
  fil_05_anaximenes: { id: 'cover_cap05_anaximenes', src: 'assets/covers/cap05_anaximenes.jpg', alt: 'Portada · Anaxímenes de Mileto' },
  fil_06_pitagoras: { id: 'cover_cap06_pitagoras', src: 'assets/covers/cap06_pitagoras.jpg', alt: 'Portada · Pitágoras de Samos' },
  fil_07_empedocles: { id: 'cover_cap07_empedocles', src: 'assets/covers/cap07_empedocles.jpg', alt: 'Portada · Empédocles de Agrigento' },
  fil_08_anaxagoras: { id: 'cover_cap08_anaxagoras', src: 'assets/covers/cap08_anaxagoras.jpg', alt: 'Portada · Anaxágoras de Clazomenai' },
  fil_09_democrito: { id: 'cover_cap09_democrito', src: 'assets/covers/cap09_democrito.jpg', alt: 'Portada · Demócrito de Abdera' },
  fil_10_protagoras: { id: 'cover_cap10_protagoras', src: 'assets/covers/cap10_protagoras.jpg', alt: 'Portada · Protágoras de Abdera' },
  fil_11_socrates: { id: 'cover_cap11_socrates', src: 'assets/covers/cap11_socrates.jpg', alt: 'Portada · Sócrates' },
  fil_12_platon: { id: 'cover_cap12_platon', src: 'assets/covers/cap12_platon.jpg', alt: 'Portada · Platón' },
  fil_13_aristoteles: { id: 'cover_cap13_aristoteles', src: 'assets/covers/cap13_aristoteles.jpg', alt: 'Portada · Aristóteles de Estagira' },
  fil_14_epicuro: { id: 'cover_cap14_epicuro', src: 'assets/covers/cap14_epicuro.jpg', alt: 'Portada · Epicuro' },
  fil_15_zenon: { id: 'cover_cap15_zenon', src: 'assets/covers/cap15_zenon.jpg', alt: 'Portada · Zenón de Citio' }
};

export function resolveChapterCover(chapterId) {
  if (chapterId && CHAPTER_COVERS[chapterId]) return CHAPTER_COVERS[chapterId];
  return null;
}

export function resolveSubjectCover(subjectId) {
  if (subjectId && SUBJECT_COVERS[subjectId]) return SUBJECT_COVERS[subjectId];
  return null;
}

/**
 * Precarga ligera con decoding="async" del capítulo enfocado y sus vecinos inmediato izq/der
 * para que deslizar rápido en el carrusel nunca muestre parpadeos ni tirones.
 */
export function preloadSelectorNeighborBackgrounds(chapterIds = [], focusedIndex = 0) {
  if (typeof Image === 'undefined' || !Array.isArray(chapterIds) || chapterIds.length === 0) return;
  const keepKeys = new Set();
  for (let delta = -1; delta <= 1; delta += 1) {
    const idx = focusedIndex + delta;
    if (idx < 0 || idx >= chapterIds.length) continue;
    const cfg = resolveChapterCover(chapterIds[idx]) || resolveBackgroundConfig(null, chapterIds[idx]);
    if (!cfg) continue;
    keepKeys.add(cfg.id);
    if (!selectorNeighborCache.has(cfg.id)) {
      const img = new Image();
      img.decoding = 'async';
      img.src = cfg.src;
      selectorNeighborCache.set(cfg.id, img);
    }
  }
  // Liberar referencias lejanas para mantener baja la memoria en móvil
  for (const [id, img] of selectorNeighborCache.entries()) {
    if (!keepKeys.has(id)) {
      try {
        img.src = '';
      } catch (_) {
        // noop
      }
      selectorNeighborCache.delete(id);
    }
  }
}

export function clearSelectorBackdrop(mediaEl) {
  if (!mediaEl) return;
  if (mediaEl._backdropCleanupTimer) {
    window.clearTimeout(mediaEl._backdropCleanupTimer);
    mediaEl._backdropCleanupTimer = null;
  }
  mediaEl._backdropToken = (mediaEl._backdropToken || 0) + 1;
  mediaEl.removeAttribute('data-active-backdrop');
  mediaEl.innerHTML = '';
}

/**
 * Cambia con crossfade suave (solo opacity/transform) la portada ilustrada exclusiva
 * en el Selector de Capítulos al deslizar hacia derecha o izquierda.
 */
export function applySelectorBackdrop(mediaEl, chapterId, sceneId = null) {
  if (!mediaEl) return false;
  const cfg = resolveChapterCover(chapterId) || resolveBackgroundConfig(sceneId, chapterId);
  if (!cfg) {
    clearSelectorBackdrop(mediaEl);
    return false;
  }

  const existingVisible = mediaEl.querySelector('.selector-bg-slide.is-visible');
  if (mediaEl.getAttribute('data-active-backdrop') === cfg.id && existingVisible) {
    return true;
  }

  const token = (mediaEl._backdropToken || 0) + 1;
  mediaEl._backdropToken = token;
  if (mediaEl._backdropCleanupTimer) {
    window.clearTimeout(mediaEl._backdropCleanupTimer);
    mediaEl._backdropCleanupTimer = null;
  }

  mediaEl.setAttribute('data-active-backdrop', cfg.id);

  const slide = document.createElement('div');
  slide.className = existingVisible ? 'selector-bg-slide' : 'selector-bg-slide is-visible';
  slide.setAttribute('data-bg-id', cfg.id);
  slide.innerHTML = `<img class="selector-bg-slide__img" src="${cfg.src}" alt="" decoding="async" draggable="false"/>`;
  mediaEl.appendChild(slide);

  const show = () => {
    if (mediaEl._backdropToken !== token) {
      if (slide.isConnected) slide.remove();
      return;
    }
    window.requestAnimationFrame(() => {
      if (mediaEl._backdropToken !== token) return;
      slide.classList.add('is-visible');
      mediaEl._backdropCleanupTimer = window.setTimeout(() => {
        if (mediaEl._backdropToken !== token || !slide.isConnected) return;
        const slides = mediaEl.querySelectorAll('.selector-bg-slide');
        slides.forEach((el) => {
          if (el !== slide) el.remove();
        });
      }, 360);
    });
  };

  if (!existingVisible) {
    show();
    return true;
  }

  const imgEl = slide.querySelector('img');
  if (imgEl && !imgEl.complete) {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      show();
    };
    imgEl.addEventListener('load', finish, { once: true });
    imgEl.addEventListener('error', finish, { once: true });
    window.setTimeout(finish, 180);
  } else {
    show();
  }
  return true;
}

/**
 * Construye la portada viva exclusiva para la Pantalla de Título (assets/covers/title_hero.jpg).
 */
export function renderEditorialCoverMarkup() {
  ensureVisibilityListener();
  const dust = PARTICLE_SEEDS.slice(0, 10).map((p, idx) =>
    `<span class="vn-ambient-particle vn-ambient-particle--sundust" style="--px:${p.x}%;--py:${p.y}%;--ps:${p.size}px;--pd:${p.dur + 2}s;--pdelay:${p.delay}s;--pi:${idx}"></span>`
  ).join('');
  return `
    <div class="cover-editorial-stage">
      <img class="cover-editorial-stage__img parallax-layer" data-parallax-depth="0.35" src="${TITLE_HERO_COVER}" alt="" decoding="async" fetchpriority="high" draggable="false"/>
      <div class="cover-editorial-stage__scrim"></div>
      <div class="cover-editorial-stage__particles" aria-hidden="true">${dust}</div>
    </div>
  `;
}

