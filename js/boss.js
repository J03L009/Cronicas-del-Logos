/**
 * Crónicas del Logos — Jefes Finales: "Gran Sello Central", Cincelado en Vivo y Reliquias Únicas (60 FPS)
 * - Estructura escalable por personaje/capítulo (`amuletId`, `sealTitle`, `amuletName`, `breakStageType`, etc.).
 * - 7 Grandes Sellos de Piedra en bruto completamente distintos que se cincelan en bronce/oro con cada acierto.
 * - Efecto luminoso de Martillo/Cincel en aciertos, rebote opaco en fallos y revelación gigante final.
 * - Exclusivamente `transform`, `opacity` y `stroke-dashoffset` (0 feGaussianBlur, 0 drop-shadow animado).
 */

export const BOSS_ARENA_CONFIGS = {
  filosofia_cap01_tales: {
    chapterId: 'filosofia_cap01_tales',
    philosopher: 'Tales de Mileto',
    kicker: 'PRUEBA FINAL · CAPÍTULO I',
    trialTitle: 'EL JUICIO DE MILETO',
    subtitle: 'Muelle de Jonia · Tales de Mileto',
    sealTitle: 'Sello de la Medida',
    relicName: 'Reliquia de la Brújula Solar y la Gota',
    amuletId: 'amuleto_tales_brujula_gota',
    amuletName: 'Reliquia de la Brújula Solar y la Gota',
    amuletIdea: 'El agua sostiene la vida y la razón mide incluso la sombra de lo invisible.',
    obstacleName: 'Losa de Piedra con Marcas Solares',
    breakVerb: 'Losa cincelada',
    breakStageType: 'coastal_limestone',
    accent: '#59B5D6',
    particleKind: 'sundust',
    geometry: 'astrolabe',
    masterySealId: 'dominio_100_mileto'
  },
  fil_02_heraclito: {
    chapterId: 'fil_02_heraclito',
    philosopher: 'Heráclito de Éfeso',
    kicker: 'PRUEBA FINAL · CAPÍTULO II',
    trialTitle: 'EL CRISOL DE ÉFESO',
    subtitle: 'Templo de Artemisa · Heráclito de Éfeso',
    sealTitle: 'Sello del Devenir',
    relicName: 'Reliquia de la Llama Espiral',
    amuletId: 'amuleto_heraclito_llama_espiral',
    amuletName: 'Reliquia de la Llama Espiral',
    amuletIdea: 'Todo fluye con medida: el fuego vivo se transforma para preservar su orden.',
    obstacleName: 'Roca Basáltica de Escoria y Ceniza',
    breakVerb: 'Basalto cincelado',
    breakStageType: 'igneous_slag',
    accent: '#E88346',
    particleKind: 'embers',
    geometry: 'crucible',
    masterySealId: 'dominio_100_efeso'
  },
  fil_03_parmenides: {
    chapterId: 'fil_03_parmenides',
    philosopher: 'Parménides de Elea',
    kicker: 'PRUEBA FINAL · CAPÍTULO III',
    trialTitle: 'LA ESFERA DE ELEA',
    subtitle: 'Acrópolis de Elea · Parménides de Elea',
    sealTitle: 'Sello del Ser',
    relicName: 'Reliquia de la Esfera del Ser',
    amuletId: 'amuleto_parmenides_esfera_ser',
    amuletName: 'Reliquia de la Esfera del Ser',
    amuletIdea: 'Lo que verdaderamente es permanece entero, coherente e inmóvil ante la opinión.',
    obstacleName: 'Barrera Tosca de Apariencia',
    breakVerb: 'Bloque pulido',
    breakStageType: 'marble_illusion',
    accent: '#8C9BE0',
    particleKind: 'glints',
    geometry: 'sphere',
    masterySealId: 'dominio_100_elea'
  },
  fil_04_anaximandro: {
    chapterId: 'fil_04_anaximandro',
    philosopher: 'Anaximandro de Mileto',
    kicker: 'PRUEBA FINAL · CAPÍTULO IV',
    trialTitle: 'EL ABISMO DEL ÁPEIRON',
    subtitle: 'Mirador Astronómico · Anaximandro de Mileto',
    sealTitle: 'Sello del Ápeiron',
    relicName: 'Reliquia del Anillo Cósmico',
    amuletId: 'amuleto_anaximandro_anillo_cosmico',
    amuletName: 'Reliquia del Anillo Cósmico',
    amuletIdea: 'Del ápeiron brotan los contrarios y en él recuperan su equilibrio según el tiempo.',
    obstacleName: 'Anillo de Piedra Astronómica',
    breakVerb: 'Anillo cincelado',
    breakStageType: 'celestial_rings',
    accent: '#9E82E8',
    particleKind: 'starlight',
    geometry: 'orb',
    masterySealId: 'dominio_100_apeiron'
  },
  fil_05_anaximenes: {
    chapterId: 'fil_05_anaximenes',
    philosopher: 'Anaxímenes de Mileto',
    kicker: 'PRUEBA FINAL · CAPÍTULO V',
    trialTitle: 'LA PRUEBA DE LOS VIENTOS',
    subtitle: 'Acantilado de Mileto · Anaxímenes de Mileto',
    sealTitle: 'Sello del Aliento',
    relicName: 'Reliquia de la Espiral del Viento',
    amuletId: 'amuleto_anaximenes_espiral_viento',
    amuletName: 'Reliquia de la Espiral del Viento',
    amuletIdea: 'Un mismo aliento se dilata en fuego y se condensa hasta volverse roca firme.',
    obstacleName: 'Roca Erosionada por el Viento',
    breakVerb: 'Roca esculpida',
    breakStageType: 'wind_rock',
    accent: '#7BC4D4',
    particleKind: 'breeze',
    geometry: 'windrose',
    masterySealId: 'dominio_100_vientos'
  },
  fil_06_pitagoras: {
    chapterId: 'fil_06_pitagoras',
    philosopher: 'Pitágoras de Samos',
    kicker: 'PRUEBA FINAL · CAPÍTULO VI',
    trialTitle: 'EL COMPÁS DE CROTONA',
    subtitle: 'Peristilo de Crotona · Pitágoras de Samos',
    sealTitle: 'Sello de la Armonía',
    relicName: 'Reliquia de la Proporción Áurea',
    amuletId: 'amuleto_pitagoras_proporcion_aurea',
    amuletName: 'Reliquia de la Proporción Áurea',
    amuletIdea: 'El número, el intervalo y la proporción afinan la armonía del cosmos y del alma.',
    obstacleName: 'Celosía Geométrica Disonante',
    breakVerb: 'Celosía afinada',
    breakStageType: 'harmonic_lattice',
    accent: '#E5BD59',
    particleKind: 'sunbeams',
    geometry: 'tetraktys',
    masterySealId: 'dominio_100_crotona'
  },
  fil_07_empedocles: {
    chapterId: 'fil_07_empedocles',
    philosopher: 'Empédocles de Agrigento',
    kicker: 'PRUEBA FINAL · CAPÍTULO VII',
    trialTitle: 'EL CÍRCULO DE AGRIGENTO',
    subtitle: 'Acantilado de Sicilia · Empédocles de Agrigento',
    sealTitle: 'Sello de las Raíces',
    relicName: 'Reliquia del Crisol de las Raíces',
    amuletId: 'amuleto_empedocles_crisol_raices',
    amuletName: 'Reliquia del Crisol de las Raíces',
    amuletIdea: 'Nada nace de la nada: las cuatro raíces eternas se unen por Amor y se separan por Odio.',
    obstacleName: 'Sello Cuatripartito con Trabas Elementales',
    breakVerb: 'Traba cincelada',
    breakStageType: 'four_root_locks',
    accent: '#DF8262',
    particleKind: 'sicily',
    geometry: 'fourroots',
    masterySealId: 'dominio_100_agrigento'
  }
};

export const SUBJECT_BOSS_CONFIGS = {
  filosofia: {
    subjectId: 'filosofia',
    kicker: 'JUICIO SUPREMO · FILOSOFÍA',
    trialTitle: 'EL TRIBUNAL DEL LOGOS',
    sealTitle: 'Gran Sello del Logos',
    relicName: 'Corona de la Filosofía',
    amuletId: 'amuleto_soberano_filosofia',
    amuletName: 'Corona de la Filosofía',
    amuletIdea: 'Síntesis del pensamiento helénico desde Mileto hasta Sicilia.',
    obstacleName: 'Monolito del Archivo',
    breakVerb: 'Sello cincelado',
    breakStageType: 'celestial_rings',
    accent: '#F5DB86',
    particleKind: 'sundust',
    geometry: 'astrolabe',
    masterySealId: 'soberano_filosofia'
  }
};

export function getAllBossAmulets() {
  return Object.values(BOSS_ARENA_CONFIGS);
}

export function getBossArenaConfig(chapterId, fallbackChapter = null) {
  if (chapterId && BOSS_ARENA_CONFIGS[chapterId]) {
    return BOSS_ARENA_CONFIGS[chapterId];
  }
  const title = (fallbackChapter && (fallbackChapter.autorNombre || fallbackChapter.titulo)) || 'Prueba del Logos';
  return {
    chapterId: chapterId || 'default',
    philosopher: title,
    kicker: 'PRUEBA FINAL',
    trialTitle: `EL JUICIO DE ${String(title).toUpperCase()}`,
    subtitle: (fallbackChapter && fallbackChapter.epoca) || 'Duelo dialéctico',
    sealTitle: `Sello de ${title}`,
    relicName: `Reliquia de ${title}`,
    amuletId: `amuleto_${chapterId || 'default'}`,
    amuletName: `Reliquia de ${title}`,
    amuletIdea: 'Testimonio forjado al sostener el diálogo con claridad.',
    obstacleName: 'Piedra del Archivo',
    breakVerb: 'Piedra cincelada',
    breakStageType: 'coastal_limestone',
    accent: '#D4AF37',
    particleKind: 'sundust',
    geometry: 'astrolabe',
    masterySealId: null
  };
}

export function toRomanFragment(num) {
  const map = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  return map[Math.max(0, Math.min(map.length - 1, (Number(num) || 1) - 1))] || String(num);
}

const BOSS_PARTICLE_SEEDS = [
  { x: 6, y: 18, size: 3.2, dur: 7.4, delay: -0.9 },
  { x: 13, y: 46, size: 2.6, dur: 9.1, delay: -3.2 },
  { x: 9, y: 76, size: 3.4, dur: 8.2, delay: -5.0 },
  { x: 22, y: 28, size: 2.2, dur: 10.0, delay: -1.8 },
  { x: 28, y: 66, size: 2.8, dur: 8.8, delay: -4.1 },
  { x: 38, y: 16, size: 2.4, dur: 9.6, delay: -2.4 },
  { x: 48, y: 84, size: 2.6, dur: 7.8, delay: -6.0 },
  { x: 56, y: 14, size: 2.2, dur: 10.4, delay: -3.7 },
  { x: 66, y: 74, size: 3.0, dur: 8.4, delay: -1.2 },
  { x: 74, y: 32, size: 2.4, dur: 9.2, delay: -4.9 },
  { x: 83, y: 58, size: 3.2, dur: 7.6, delay: -2.1 },
  { x: 91, y: 22, size: 2.8, dur: 8.9, delay: -5.5 },
  { x: 93, y: 72, size: 2.4, dur: 9.8, delay: -0.4 },
  { x: 18, y: 88, size: 2.2, dur: 10.6, delay: -6.8 }
];

export function renderBossParticlesHtml(particleKind = 'sundust') {
  const spans = BOSS_PARTICLE_SEEDS.map((p, idx) =>
    `<span class="boss-particle boss-particle--${particleKind}" style="--px:${p.x}%;--py:${p.y}%;--ps:${p.size}px;--pd:${p.dur}s;--pdelay:${p.delay}s;--pi:${idx}"></span>`
  ).join('');
  return `<div class="boss-particles boss-particles--${particleKind}" aria-hidden="true">${spans}</div>`;
}

/* ==================== 7 RELIQUIAS / AMULETOS SVG ÚNICOS ==================== */

function getAmuletArtworkSvg(breakStageType) {
  switch (breakStageType) {
    case 'coastal_limestone':
      // 1. Tales — Reliquia de la Brújula Solar y la Gota (canal de bronce + sombra perfecta + gota central)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <circle cx="60" cy="60" r="36" class="amulet-inner" stroke-dasharray="3 3"/>
        <line x1="60" y1="16" x2="60" y2="25" class="amulet-tick"/>
        <line x1="60" y1="95" x2="60" y2="104" class="amulet-tick"/>
        <line x1="16" y1="60" x2="25" y2="60" class="amulet-tick"/>
        <line x1="95" y1="60" x2="104" y2="60" class="amulet-tick"/>
        <line x1="84" y1="30" x2="36" y2="86" class="amulet-accent-line"/>
        <path d="M60 32 C68 46, 75 56, 75 66 A15 15 0 0 1 45 66 C45 56, 52 46, 60 32 Z" class="amulet-core-fill"/>
        <path d="M32 85 C42 80, 51 89, 60 85 C69 81, 78 88, 88 83" class="amulet-core-stroke"/>
        <circle cx="83" cy="33" r="4.2" class="amulet-gem"/>
      `;
    case 'igneous_slag':
      // 2. Heráclito — Reliquia de la Llama Espiral (espiral de flujo continuo en bronce y ámbar)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <path d="M22 62 C35 45, 48 77, 60 60 C72 43, 85 75, 98 58" class="amulet-accent-line"/>
        <path d="M60 21 C74 36, 83 48, 83 64 A23 23 0 0 1 37 64 C37 51, 45 43, 52 36 C51 45, 56 50, 61 50 C59 40, 58 30, 60 21 Z" class="amulet-core-fill"/>
        <path d="M60 43 C69 43, 74 52, 72 61 C70 69, 61 74, 53 71 C46 68, 44 59, 49 54 C54 49, 62 51, 63 57 C64 62, 59 65, 56 62" class="amulet-core-stroke"/>
        <circle cx="60" cy="60" r="3.4" class="amulet-gem"/>
      `;
    case 'marble_illusion':
      // 3. Parménides — Reliquia de la Esfera del Ser (círculo geométrico puro con eje áureo)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <circle cx="60" cy="60" r="32" class="amulet-core-fill"/>
        <ellipse cx="60" cy="60" rx="32" ry="12" class="amulet-core-stroke"/>
        <ellipse cx="60" cy="60" rx="12" ry="32" class="amulet-core-stroke"/>
        <line x1="60" y1="17" x2="60" y2="103" class="amulet-accent-line"/>
        <line x1="17" y1="60" x2="103" y2="60" class="amulet-inner"/>
        <circle cx="60" cy="60" r="5" class="amulet-gem"/>
      `;
    case 'celestial_rings':
      // 4. Anaximandro — Reliquia del Anillo Cósmico (doble banda celeste bronce/plata con vacío central)
      return `
        <circle cx="60" cy="60" r="45" class="amulet-rim"/>
        <circle cx="60" cy="60" r="35" class="amulet-silver-band" stroke-dasharray="6 3"/>
        <ellipse cx="60" cy="60" rx="42" ry="16" transform="rotate(-24 60 60)" class="amulet-accent-line"/>
        <ellipse cx="60" cy="60" rx="42" ry="16" transform="rotate(24 60 60)" class="amulet-silver-band"/>
        <circle cx="60" cy="60" r="13" class="amulet-void-core"/>
        <circle cx="31" cy="39" r="3.2" class="amulet-gem"/>
        <circle cx="89" cy="81" r="3.2" class="amulet-gem"/>
        <circle cx="88" cy="39" r="2.2" class="amulet-gem"/>
      `;
    case 'wind_rock':
      // 5. Anaxímenes — Reliquia de la Espiral del Viento (aire condensado y expandido en relieve)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <path d="M23 48 C40 36, 62 40, 72 52 C78 60, 72 72, 61 72 C52 72, 48 64, 53 58 C57 53, 64 56, 63 61" class="amulet-core-stroke"/>
        <path d="M21 66 C42 58, 66 64, 86 52 C92 48, 94 40, 88 36 C82 32, 74 36, 76 43" class="amulet-accent-line"/>
        <path d="M29 81 C48 76, 68 85, 93 74" class="amulet-silver-band"/>
        <polygon points="60,48 70,60 60,72 50,60" class="amulet-core-fill"/>
        <circle cx="60" cy="60" r="3.4" class="amulet-gem"/>
      `;
    case 'harmonic_lattice':
      // 6. Pitágoras — Reliquia de la Proporción Áurea (estrella/triángulo armónico con cuerdas bronce y plata)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <polygon points="60,21 94,82 26,82" class="amulet-core-fill"/>
        <polygon points="60,97 91,40 29,40" class="amulet-silver-band"/>
        <line x1="48" y1="36" x2="48" y2="83" class="amulet-accent-line"/>
        <line x1="60" y1="23" x2="60" y2="89" class="amulet-accent-line"/>
        <line x1="72" y1="36" x2="72" y2="83" class="amulet-accent-line"/>
        <circle cx="60" cy="40" r="2.7" class="amulet-gem"/>
        <circle cx="52" cy="56" r="2.7" class="amulet-gem"/>
        <circle cx="68" cy="56" r="2.7" class="amulet-gem"/>
        <circle cx="60" cy="71" r="3.5" class="amulet-gem"/>
      `;
    case 'four_root_locks':
    default:
      // 7. Empédocles — Reliquia del Crisol de las Raíces (cuatripartito en bronce, cobre, hierro y plata)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <polygon points="60,26 94,60 60,94 26,60" class="amulet-core-fill"/>
        <line x1="60" y1="20" x2="60" y2="100" class="amulet-inner"/>
        <line x1="20" y1="60" x2="100" y2="60" class="amulet-inner"/>
        <circle cx="60" cy="30" r="7.5" class="amulet-root-copper"/>
        <circle cx="90" cy="60" r="7.5" class="amulet-root-silver"/>
        <circle cx="60" cy="90" r="7.5" class="amulet-root-bronze"/>
        <circle cx="30" cy="60" r="7.5" class="amulet-root-iron"/>
        <circle cx="60" cy="60" r="6" class="amulet-gem"/>
      `;
  }
}

function buildRealisticDefsSvg() {
  return `
    <defs>
      <radialGradient id="sealContactShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#05060A" stop-opacity="0.72"/>
        <stop offset="65%" stop-color="#05060A" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#05060A" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="metalBronzeGrad" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stop-color="#F2CF88"/>
        <stop offset="32%" stop-color="#C8934B"/>
        <stop offset="70%" stop-color="#8B5E28"/>
        <stop offset="100%" stop-color="#523414"/>
      </linearGradient>
      <linearGradient id="metalGoldGrad" x1="12%" y1="8%" x2="88%" y2="92%">
        <stop offset="0%" stop-color="#FFF7D1"/>
        <stop offset="28%" stop-color="#F1C85B"/>
        <stop offset="68%" stop-color="#B98727"/>
        <stop offset="100%" stop-color="#6B4A10"/>
      </linearGradient>
      <linearGradient id="metalPureGoldGrad" x1="10%" y1="5%" x2="90%" y2="95%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="22%" stop-color="#FFE88D"/>
        <stop offset="58%" stop-color="#D9A738"/>
        <stop offset="100%" stop-color="#7E5914"/>
      </linearGradient>
      <linearGradient id="metalSilverGrad" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stop-color="#F4F8FF"/>
        <stop offset="40%" stop-color="#B9C6D9"/>
        <stop offset="78%" stop-color="#768499"/>
        <stop offset="100%" stop-color="#404A59"/>
      </linearGradient>
      <radialGradient id="amuletBezelGrad" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#292D3B"/>
        <stop offset="55%" stop-color="#141824"/>
        <stop offset="100%" stop-color="#090B12"/>
      </radialGradient>
      <linearGradient id="stoneLimestoneGrad" x1="18%" y1="12%" x2="82%" y2="88%">
        <stop offset="0%" stop-color="#ACA48F"/>
        <stop offset="52%" stop-color="#787161"/>
        <stop offset="100%" stop-color="#3E3A31"/>
      </linearGradient>
      <linearGradient id="stoneSlagGrad" x1="18%" y1="12%" x2="82%" y2="88%">
        <stop offset="0%" stop-color="#4A383A"/>
        <stop offset="55%" stop-color="#291E20"/>
        <stop offset="100%" stop-color="#140E10"/>
      </linearGradient>
      <linearGradient id="stoneMarbleGrad" x1="18%" y1="12%" x2="82%" y2="88%">
        <stop offset="0%" stop-color="#D2D8E6"/>
        <stop offset="50%" stop-color="#969FB4"/>
        <stop offset="100%" stop-color="#4E566A"/>
      </linearGradient>
      <linearGradient id="stoneWindGrad" x1="18%" y1="12%" x2="82%" y2="88%">
        <stop offset="0%" stop-color="#8FA8BA"/>
        <stop offset="52%" stop-color="#566E80"/>
        <stop offset="100%" stop-color="#2B3B48"/>
      </linearGradient>
      <linearGradient id="stoneLatticeGrad" x1="18%" y1="12%" x2="82%" y2="88%">
        <stop offset="0%" stop-color="#9C8456"/>
        <stop offset="52%" stop-color="#6B5836"/>
        <stop offset="100%" stop-color="#352B19"/>
      </linearGradient>
      <linearGradient id="stoneRootsGrad" x1="18%" y1="12%" x2="82%" y2="88%">
        <stop offset="0%" stop-color="#8C6254"/>
        <stop offset="52%" stop-color="#5C3D34"/>
        <stop offset="100%" stop-color="#2E1D18"/>
      </linearGradient>
    </defs>
  `;
}

export function renderAmuletSvg(chapterId, { tier = 'pure-gold' } = {}) {
  const cfg = getBossArenaConfig(chapterId);
  return `
    <svg class="boss-amulet-svg boss-amulet-svg--${tier}" viewBox="0 0 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      ${buildRealisticDefsSvg()}
      <ellipse cx="60" cy="111" rx="38" ry="5.5" fill="url(#sealContactShadow)" class="seal-contact-shadow"/>
      <circle cx="60" cy="60" r="54" class="amulet-outer-halo"/>
      <circle cx="60" cy="60" r="50" class="amulet-bezel"/>
      <circle cx="60" cy="60" r="47.5" class="amulet-bevel-highlight"/>
      ${getAmuletArtworkSvg(cfg.breakStageType)}
      <path d="M26 36 A42 42 0 0 1 86 26" class="amulet-specular-arc"/>
    </svg>
  `;
}

/* ==================== GRAN SELLO CENTRAL DE PIEDRA EN BRUTO + CINCELADO POR ZONA ==================== */

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

/**
 * Devuelve la coordenada normalizada (x, y en viewBox 0..120) donde impacta el cincel
 * para cada fragmento `idx` de `total`, para dirigir exactamente el martillazo luminoso.
 */
export function getChiselTargetPoint(idx, total) {
  const n = Math.max(2, total || 6);
  const angleDeg = ((idx + 0.5) / n) * 360;
  return polarToCartesian(60, 60, 32, angleDeg);
}

function buildRoughStoneShellSvg(breakStageType) {
  // Contorno irregular en piedra en bruto distinto por filósofo (aspecto tallado inacabado)
  const roughSilhouettes = {
    coastal_limestone: 'M60 5 L86 11 L107 28 L114 58 L106 89 L84 109 L56 114 L27 104 L10 81 L7 51 L19 23 L41 9 Z',
    igneous_slag: 'M58 4 L79 14 L103 20 L115 47 L110 79 L92 106 L62 115 L31 107 L12 86 L5 56 L17 26 L38 11 Z',
    marble_illusion: 'M14 14 L106 14 L108 58 L104 106 L16 106 L12 60 Z',
    celestial_rings: 'M60 6 L92 16 L112 44 L112 76 L92 104 L60 114 L28 104 L8 76 L8 44 L28 16 Z',
    wind_rock: 'M18 16 L98 11 L113 42 L106 78 L95 107 L24 109 L8 79 L12 42 Z',
    harmonic_lattice: 'M60 6 L109 34 L109 86 L60 114 L11 86 L11 34 Z',
    four_root_locks: 'M60 5 L98 22 L115 60 L98 98 L60 115 L22 98 L5 60 L22 22 Z'
  };
  const d = roughSilhouettes[breakStageType] || roughSilhouettes.coastal_limestone;
  return `<path d="${d}" class="grand-seal-raw-bed grand-seal-raw-bed--${breakStageType}"/>`;
}

function buildObstaclePiecesMarkup(breakStageType, states, lastChangedIdx) {
  const n = Math.max(2, states.length || 6);

  return states.map((st, idx) => {
    const isBroken = st === 'forged';
    const isPartial = st === 'cracked';
    const isFresh = idx === lastChangedIdx;
    const cls = `bpiece bpiece--${breakStageType} bpiece--${st}${isFresh ? ' is-just-hit' : ''}`;

    const ang = ((idx + 0.5) / n) * Math.PI * 2 - Math.PI / 2;
    const dx = Math.round(Math.cos(ang) * 28);
    const dy = Math.round(Math.sin(ang) * 28);
    const rot = ((idx % 2 === 0 ? 1 : -1) * (16 + idx * 4));
    const vars = `--dx:${dx}px;--dy:${dy}px;--drot:${rot}deg;`;

    if (breakStageType === 'coastal_limestone') {
      const a0 = (idx * 360) / n;
      const a1 = ((idx + 1) * 360) / n;
      const p1 = polarToCartesian(60, 60, 50, a0 + 2);
      const p2 = polarToCartesian(60, 60, 50, a1 - 2);
      const pm = polarToCartesian(60, 60, 29, (a0 + a1) / 2);
      return `
        <g class="${cls}" style="${vars}">
          <polygon points="60,60 ${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}" class="bpiece-stone bpiece-stone--limestone"/>
          <line x1="60" y1="60" x2="${pm.x.toFixed(1)}" y2="${pm.y.toFixed(1)}" class="bpiece-etch"/>
          ${isPartial ? `<path d="M60 60 L${pm.x.toFixed(1)} ${pm.y.toFixed(1)} L${p1.x.toFixed(1)} ${p1.y.toFixed(1)}" class="bpiece-hairline"/>` : ''}
        </g>`;
    }

    if (breakStageType === 'igneous_slag') {
      const a0 = (idx * 360) / n;
      const a1 = ((idx + 1) * 360) / n;
      const o1 = polarToCartesian(60, 60, 52, a0 + 2);
      const o2 = polarToCartesian(60, 60, 47, (a0 + a1) / 2);
      const o3 = polarToCartesian(60, 60, 52, a1 - 2);
      const i1 = polarToCartesian(60, 60, 13, (a0 + a1) / 2);
      return `
        <g class="${cls}" style="${vars}">
          <polygon points="${i1.x.toFixed(1)},${i1.y.toFixed(1)} ${o1.x.toFixed(1)},${o1.y.toFixed(1)} ${o2.x.toFixed(1)},${o2.y.toFixed(1)} ${o3.x.toFixed(1)},${o3.y.toFixed(1)}" class="bpiece-stone bpiece-stone--slag"/>
          <path d="M${i1.x.toFixed(1)} ${i1.y.toFixed(1)} L${o2.x.toFixed(1)} ${o2.y.toFixed(1)}" class="${isPartial ? 'bpiece-hairline' : 'bpiece-magma-seam'}"/>
        </g>`;
    }

    if (breakStageType === 'marble_illusion') {
      const cols = 2;
      const rows = Math.ceil(n / cols);
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const bw = 47;
      const bh = Math.floor(90 / rows);
      const bx = 12 + col * 49;
      const by = 15 + row * (bh + 2);
      const dropVars = `--dx:${col === 0 ? -16 : 16}px;--dy:34px;--drot:${col === 0 ? -14 : 14}deg;`;
      return `
        <g class="${cls}" style="${dropVars}">
          <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="3" class="bpiece-stone bpiece-stone--marble"/>
          <path d="M${bx + 6} ${by + 4} L${bx + bw - 8} ${by + bh - 4}" class="bpiece-etch"/>
          ${isPartial ? `<path d="M${bx + bw / 2} ${by} L${bx + bw / 2 - 5} ${by + bh}" class="bpiece-hairline"/>` : ''}
        </g>`;
    }

    if (breakStageType === 'celestial_rings') {
      const r = 18 + Math.round((idx / Math.max(1, n - 1)) * 32);
      const circ = Math.round(2 * Math.PI * r);
      const ringVars = `--dx:0px;--dy:0px;--drot:${idx % 2 === 0 ? 38 : -38}deg;--ring-len:${circ};`;
      return `
        <g class="${cls}" style="${ringVars}">
          <circle cx="60" cy="60" r="${r}" class="bpiece-ring-stone" stroke-dasharray="${isBroken ? '0 ' + circ : circ}" stroke-dashoffset="${isBroken ? circ : 0}"/>
          ${isPartial ? `<line x1="${60 + r - 5}" y1="55" x2="${60 + r + 5}" y2="65" class="bpiece-hairline"/>` : ''}
        </g>`;
    }

    if (breakStageType === 'wind_rock') {
      const sh = Math.floor(86 / n);
      const sy = 17 + idx * (sh + 2);
      const windVars = `--dx:${idx % 2 === 0 ? 38 : -38}px;--dy:-6px;--drot:${idx % 2 === 0 ? 7 : -7}deg;`;
      return `
        <g class="${cls}" style="${windVars}">
          <path d="M14 ${sy} L106 ${sy + 2} L101 ${sy + sh} L19 ${sy + sh - 1} Z" class="bpiece-stone bpiece-stone--wind"/>
          <path d="M22 ${sy + sh / 2} Q60 ${sy + sh / 2 - 4} 98 ${sy + sh / 2}" class="${isPartial ? 'bpiece-hairline' : 'bpiece-wind-cut'}"/>
        </g>`;
    }

    if (breakStageType === 'harmonic_lattice') {
      const angle = -60 + (idx * 120) / Math.max(1, n - 1);
      const latVars = `--dx:${idx % 2 === 0 ? -30 : 30}px;--dy:${idx % 2 === 0 ? -18 : 18}px;--drot:${angle > 0 ? 24 : -24}deg;`;
      return `
        <g class="${cls}" style="${latVars}">
          <g transform="rotate(${angle.toFixed(1)} 60 60)">
            <rect x="14" y="54" width="92" height="12" rx="2.5" class="bpiece-stone bpiece-stone--lattice"/>
            <line x1="22" y1="60" x2="98" y2="60" class="${isPartial ? 'bpiece-hairline' : 'bpiece-etch'}"/>
          </g>
        </g>`;
    }

    const a0 = (idx * 360) / n - 45;
    const a1 = a0 + 360 / n - 7;
    const p1 = polarToCartesian(60, 60, 51, a0);
    const p2 = polarToCartesian(60, 60, 51, a1);
    const p3 = polarToCartesian(60, 60, 20, a1);
    const p4 = polarToCartesian(60, 60, 20, a0);
    return `
      <g class="${cls}" style="${vars}">
        <polygon points="${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)} ${p3.x.toFixed(1)},${p3.y.toFixed(1)} ${p4.x.toFixed(1)},${p4.y.toFixed(1)}" class="bpiece-stone bpiece-stone--roots"/>
        ${isPartial ? `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p3.x.toFixed(1)}" y2="${p3.y.toFixed(1)}" class="bpiece-hairline"/>` : ''}
      </g>`;
  }).join('');
}

/**
 * Renderiza el GRAN SELLO CENTRAL (60-70% de la altura del escenario del Jefe)
 * combinando la piedra en bruto, las secciones forjadas que emergen en bronce/oro,
 * y el efecto luminoso de martillo/cincel o rebote en el punto exacto del golpe.
 */
export function renderGrandSealSvg(chapterId, fragmentStates = [], options = {}) {
  const cfg = getBossArenaConfig(chapterId);
  const lastChangedIdx = typeof options.lastChangedIdx === 'number' ? options.lastChangedIdx : -1;
  const lastAction = options.lastAction || 'none'; // 'strike' | 'rebound' | 'none'
  const total = Math.max(2, fragmentStates.length || 6);
  const states = fragmentStates.length > 0 ? fragmentStates : new Array(total).fill('pending');
  const forgedCount = states.filter((s) => s === 'forged').length;
  const progressRatio = forgedCount / states.length;
  const isComplete = forgedCount === states.length;
  const revealOpacity = (0.28 + progressRatio * 0.72).toFixed(2);

  // Efecto de Martillo / Cincel luminoso en el punto exacto golpeado
  let strikeFxSvg = '';
  if (lastChangedIdx >= 0 && lastAction === 'strike') {
    const pt = getChiselTargetPoint(lastChangedIdx, states.length);
    strikeFxSvg = `
      <g class="chisel-strike-fx" style="--sx:${pt.x.toFixed(1)}px;--sy:${pt.y.toFixed(1)}px">
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="16" class="chisel-shockwave"/>
        <g transform="translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})">
          <line x1="-18" y1="-22" x2="-2" y2="-2" class="chisel-beam"/>
          <polygon points="-14,-24 -8,-28 2,-4 -4,0" class="chisel-blade"/>
          <line x1="-12" y1="6" x2="-22" y2="12" class="chisel-spark"/>
          <line x1="8" y1="-10" x2="20" y2="-16" class="chisel-spark"/>
          <line x1="10" y1="8" x2="22" y2="14" class="chisel-spark"/>
          <line x1="-4" y1="12" x2="-6" y2="24" class="chisel-spark"/>
        </g>
      </g>
    `;
  } else if (lastChangedIdx >= 0 && lastAction === 'rebound') {
    const pt = getChiselTargetPoint(lastChangedIdx, states.length);
    strikeFxSvg = `
      <g class="chisel-rebound-fx">
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="11" class="chisel-rebound-ring"/>
        <path d="M${(pt.x - 7).toFixed(1)} ${(pt.y - 7).toFixed(1)} L${(pt.x + 7).toFixed(1)} ${(pt.y + 7).toFixed(1)} M${(pt.x + 7).toFixed(1)} ${(pt.y - 7).toFixed(1)} L${(pt.x - 7).toFixed(1)} ${(pt.y + 7).toFixed(1)}" class="chisel-rebound-cross"/>
      </g>
    `;
  }

  return `
    <svg class="boss-grand-seal-svg boss-break-svg boss-break-svg--${cfg.breakStageType}${isComplete ? ' is-unsealed' : ''}${lastAction === 'strike' ? ' is-chiseled' : ''}${lastAction === 'rebound' ? ' is-rebounded' : ''}" viewBox="0 0 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      ${buildRealisticDefsSvg()}
      <ellipse cx="60" cy="112" rx="44" ry="6" fill="url(#sealContactShadow)" class="seal-contact-shadow"/>
      <circle cx="60" cy="60" r="57" class="grand-seal-aura-ring"/>
      ${buildRoughStoneShellSvg(cfg.breakStageType)}
      <g class="grand-seal-stone-pores" aria-hidden="true">
        <circle cx="24" cy="34" r="1.1" class="stone-pore"/>
        <circle cx="94" cy="30" r="1.4" class="stone-pore"/>
        <circle cx="20" cy="78" r="1.2" class="stone-pore"/>
        <circle cx="98" cy="82" r="1.1" class="stone-pore"/>
        <path d="M16 48 Q22 44 27 50" class="stone-vein"/>
        <path d="M92 64 Q99 68 104 62" class="stone-vein"/>
      </g>
      <g class="break-amulet-underlay" style="opacity:${revealOpacity}">
        ${getAmuletArtworkSvg(cfg.breakStageType)}
      </g>
      <g class="break-obstacle-layer">
        ${buildObstaclePiecesMarkup(cfg.breakStageType, states, lastChangedIdx)}
      </g>
      ${strikeFxSvg}
    </svg>
  `;
}

export function renderBossBreakStageSvg(chapterId, fragmentStates = [], options = {}) {
  return renderGrandSealSvg(chapterId, fragmentStates, options);
}

export function renderRelicSvg(chapterId, fragmentStates = [], options = {}) {
  const tier = options.tier || 'live';
  if (tier === 'live') {
    return renderGrandSealSvg(chapterId, fragmentStates, options);
  }
  return renderAmuletSvg(chapterId, { tier });
}

export function renderBossIntroEmblemSvg(chapterId) {
  const cfg = getBossArenaConfig(chapterId);
  return `
    <svg class="boss-intro-emblem-svg boss-amulet-svg--gold" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="60" cy="60" r="53" stroke-opacity="0.34" stroke-dasharray="3 5"/>
      ${getAmuletArtworkSvg(cfg.breakStageType)}
    </svg>
  `;
}
