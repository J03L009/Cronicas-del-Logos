/**
 * Crónicas del Logos — Jefes Finales: Piedra 100% Opaca, Polvo/Esquirlas al Tallar y Reliquias 3D (60 FPS)
 * - Piedra superior 100% opaca (cero transparencia, cero rendijas) que oculta el amuleto hasta cincelar cada tramo.
 * - Textura mineral con biseles de luz direccional, vetas, poros, polvo pétreo y esquirlas al acertar.
 * - Grietas profundas oscuras + ceniza cayendo en fallos y estado sepultado/fracturado en derrota.
 * - IDs de gradientes únicos por instancia SVG para evitar colisiones entre nodos ocultos.
 * - Exclusivamente `transform`, `opacity` y `stroke-dashoffset` (0 feGaussianBlur, 0 drop-shadow animado).
 */

let svgUidSeq = 0;
function nextSvgUid() {
  svgUidSeq += 1;
  return `lg${svgUidSeq}`;
}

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
    obstacleName: 'Losa de Piedra Caliza Solar',
    breakVerb: 'Losa cincelada',
    breakStageType: 'coastal_limestone',
    menuThemeId: 'menu_tales',
    dustColor: '#C5B99E',
    shardColor: '#8B826E',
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
    obstacleName: 'Corteza Basáltica de Escoria',
    breakVerb: 'Basalto cincelado',
    breakStageType: 'igneous_slag',
    menuThemeId: 'menu_heraclito',
    dustColor: '#9C7B6E',
    shardColor: '#4A3634',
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
    obstacleName: 'Muro de Mármol de Apariencia',
    breakVerb: 'Mármol cincelado',
    breakStageType: 'marble_illusion',
    menuThemeId: 'menu_parmenides',
    dustColor: '#CFD6E4',
    shardColor: '#8B94AA',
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
    obstacleName: 'Anillos de Piedra Astronómica',
    breakVerb: 'Anillo cincelado',
    breakStageType: 'celestial_rings',
    menuThemeId: 'menu_anaximandro',
    dustColor: '#A9A1C9',
    shardColor: '#564E75',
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
    obstacleName: 'Estratos de Roca del Acantilado',
    breakVerb: 'Estrato tallado',
    breakStageType: 'wind_rock',
    menuThemeId: 'menu_anaximenes',
    dustColor: '#AEC2CF',
    shardColor: '#5B7284',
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
    obstacleName: 'Losa Travertina Disonante',
    breakVerb: 'Tramo afinado',
    breakStageType: 'harmonic_lattice',
    menuThemeId: 'menu_pitagoras',
    dustColor: '#CBB891',
    shardColor: '#7C6842',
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
    obstacleName: 'Traba Monolítica Elemental',
    breakVerb: 'Traba cincelada',
    breakStageType: 'four_root_locks',
    menuThemeId: 'menu_empedocles',
    dustColor: '#C29D8B',
    shardColor: '#6D483C',
    accent: '#DF8262',
    particleKind: 'sicily',
    geometry: 'fourroots',
    masterySealId: 'dominio_100_agrigento'
  },
  fil_08_anaxagoras: {
    chapterId: 'fil_08_anaxagoras',
    philosopher: 'Anaxágoras de Clazomenai',
    kicker: 'PRUEBA FINAL · CAPÍTULO VIII',
    trialTitle: 'EL JUICIO DE ATENAS',
    subtitle: 'Patio de Atenas · Anaxágoras de Clazomenai',
    sealTitle: 'Sello del Nous',
    relicName: 'Amuleto del Nous y la Semilla',
    amuletId: 'amuleto_anaxagoras_nous_semilla',
    amuletName: 'Amuleto del Nous y la Semilla',
    amuletIdea: 'En cada cosa habita una semilla de todo, pero solo el Nous puro impulsa y ordena el cosmos.',
    obstacleName: 'Meteorito de Piedra Ateniense',
    breakVerb: 'Roca cincelada',
    breakStageType: 'nous_meteor',
    menuThemeId: 'menu_anaxagoras',
    dustColor: '#B5C2D6',
    shardColor: '#4E5C75',
    accent: '#7CA3EB',
    particleKind: 'glints',
    geometry: 'nous',
    masterySealId: 'dominio_100_atenas'
  },
  fil_09_democrito: {
    chapterId: 'fil_09_democrito',
    philosopher: 'Demócrito de Abdera',
    kicker: 'PRUEBA FINAL · CAPÍTULO IX',
    trialTitle: 'EL JUICIO DE ABDERA',
    subtitle: 'Taller Costero de Abdera · Demócrito de Abdera',
    sealTitle: 'Sello del Átomo',
    relicName: 'Amuleto del Átomo y el Vacío',
    amuletId: 'amuleto_democrito_atomo_vacio',
    amuletName: 'Amuleto del Átomo y el Vacío',
    amuletIdea: 'Solo existen átomos indivisibles y vacío; su orden y movimiento sostienen la naturaleza entera.',
    obstacleName: 'Bloque de Mármol Costero de Abdera',
    breakVerb: 'Mármol cincelado',
    breakStageType: 'atom_marble',
    menuThemeId: 'menu_democrito',
    dustColor: '#B8DCE3',
    shardColor: '#3C6E7C',
    accent: '#42A8B8',
    particleKind: 'glints',
    geometry: 'atom',
    masterySealId: 'dominio_100_abdera'
  },
  fil_10_protagoras: {
    chapterId: 'fil_10_protagoras',
    philosopher: 'Protágoras de Abdera',
    kicker: 'PRUEBA FINAL · CAPÍTULO X',
    trialTitle: 'EL JUICIO DEL PÓRTICO',
    subtitle: 'Pórtico de Atenas · Protágoras de Abdera',
    sealTitle: 'Sello de la Balanza',
    relicName: 'Amuleto de la Balanza y el Pórtico',
    amuletId: 'amuleto_protagoras_balanza_portico',
    amuletName: 'Amuleto de la Balanza y el Pórtico',
    amuletIdea: 'Cada perspectiva es real, pero el diálogo cuidadoso sopesa las razones para elegir lo más justo.',
    obstacleName: 'Estela de Terracota y Mármol Ateniense',
    breakVerb: 'Estela cincelada',
    breakStageType: 'portico_scale',
    menuThemeId: 'menu_protagoras',
    dustColor: '#E5BEA6',
    shardColor: '#8B4D35',
    accent: '#D47C52',
    particleKind: 'glints',
    geometry: 'scale',
    masterySealId: 'dominio_100_portico'
  },
  fil_11_socrates: {
    chapterId: 'fil_11_socrates',
    philosopher: 'Sócrates',
    kicker: 'PRUEBA FINAL · CAPÍTULO XI',
    trialTitle: 'EL JUICIO DEL ÁGORA',
    subtitle: 'Ágora de Atenas · Sócrates',
    sealTitle: 'Sello del Ágora',
    relicName: 'Amuleto de la Brújula del Ágora',
    amuletId: 'amuleto_socrates_brujula_agora',
    amuletName: 'Amuleto de la Brújula del Ágora',
    amuletIdea: 'Reconocer lo que no sabemos y examinar nuestras creencias guía el cuidado del alma.',
    obstacleName: 'Losa de Caliza del Ágora',
    breakVerb: 'Losa cincelada',
    breakStageType: 'agora_compass',
    menuThemeId: 'menu_socrates',
    dustColor: '#E6D6AE',
    shardColor: '#7A6842',
    accent: '#C9A449',
    particleKind: 'glints',
    geometry: 'compass',
    masterySealId: 'dominio_100_agora'
  },
  fil_12_platon: {
    chapterId: 'fil_12_platon',
    philosopher: 'Platón',
    kicker: 'PRUEBA FINAL · CAPÍTULO XII',
    trialTitle: 'EL JUICIO DE LA ACADEMIA',
    subtitle: 'Jardines de la Academia · Platón',
    sealTitle: 'Sello de la Idea',
    relicName: 'Amuleto del Compás y la Idea',
    amuletId: 'amuleto_platon_compas_idea',
    amuletName: 'Amuleto del Compás y la Idea',
    amuletIdea: 'Las Ideas estables orientan el pensamiento más allá de las sombras y armonizan el alma justa.',
    obstacleName: 'Mármol Pentélico de la Academia',
    breakVerb: 'Mármol cincelado',
    breakStageType: 'academy_marble',
    menuThemeId: 'menu_platon',
    dustColor: '#C4D0EB',
    shardColor: '#4E5F94',
    accent: '#768AD6',
    particleKind: 'glints',
    geometry: 'idea',
    masterySealId: 'dominio_100_academia'
  },
  fil_13_aristoteles: {
    chapterId: 'fil_13_aristoteles',
    philosopher: 'Aristóteles de Estagira',
    kicker: 'PRUEBA FINAL · CAPÍTULO XIII',
    trialTitle: 'EL JUICIO DEL LICEO',
    subtitle: 'Columnatas del Liceo · Aristóteles de Estagira',
    sealTitle: 'Sello del Justo Medio',
    relicName: 'Amuleto del Eje y el Justo Medio',
    amuletId: 'amuleto_aristoteles_eje_medio',
    amuletName: 'Amuleto del Eje y el Justo Medio',
    amuletIdea: 'La observación paciente, los hábitos constantes y el justo medio prudente sostienen la excelencia.',
    obstacleName: 'Piedra Áurea del Liceo',
    breakVerb: 'Piedra cincelada',
    breakStageType: 'lyceum_axis',
    menuThemeId: 'menu_aristoteles',
    dustColor: '#E5CFA8',
    shardColor: '#8B6234',
    accent: '#CE924A',
    particleKind: 'glints',
    geometry: 'axis',
    masterySealId: 'dominio_100_liceo'
  },
  fil_14_epicuro: {
    chapterId: 'fil_14_epicuro',
    philosopher: 'Epicuro',
    kicker: 'PRUEBA FINAL · CAPÍTULO XIV',
    trialTitle: 'EL JUICIO DEL JARDÍN',
    subtitle: 'El Jardín de Atenas · Epicuro',
    sealTitle: 'Sello de la Calma',
    relicName: 'Amuleto del Jardín y la Calma',
    amuletId: 'amuleto_epicuro_jardin_calma',
    amuletName: 'Amuleto del Jardín y la Calma',
    amuletIdea: 'La sencillez en los deseos, la amistad sincera y la ausencia de miedos vanos fundan la paz interior.',
    obstacleName: 'Caliza Serena del Jardín',
    breakVerb: 'Caliza cincelada',
    breakStageType: 'garden_limestone',
    menuThemeId: 'menu_epicuro',
    dustColor: '#C0DEC6',
    shardColor: '#487A54',
    accent: '#6AA878',
    particleKind: 'glints',
    geometry: 'garden',
    masterySealId: 'dominio_100_jardin'
  },
  fil_15_zenon: {
    chapterId: 'fil_15_zenon',
    philosopher: 'Zenón de Citio',
    kicker: 'PRUEBA FINAL · CAPÍTULO XV',
    trialTitle: 'EL JUICIO DE LA STOA',
    subtitle: 'Stoa Poikile de Atenas · Zenón de Citio',
    sealTitle: 'Sello del Pórtico',
    relicName: 'Amuleto del Pórtico y el Freno',
    amuletId: 'amuleto_zenon_portico_freno',
    amuletName: 'Amuleto del Pórtico y el Freno',
    amuletIdea: 'Distinguir lo que depende de nosotros y sostener el freno racional otorga firmeza serena.',
    obstacleName: 'Granito Firme de la Stoa',
    breakVerb: 'Granito cincelado',
    breakStageType: 'stoa_granite',
    menuThemeId: 'menu_zenon',
    dustColor: '#DFC0B6',
    shardColor: '#7A453B',
    accent: '#B26858',
    particleKind: 'glints',
    geometry: 'stoa',
    masterySealId: 'dominio_100_stoa'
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
    dustColor: '#C5B99E',
    shardColor: '#786F5C',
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
    menuThemeId: null,
    dustColor: '#C5B99E',
    shardColor: '#7D7461',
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

/* ==================== GRADIENTES 100% OPACOS DE PIEDRA Y METALES ENVEJECIDOS ==================== */

function buildRealisticDefsSvg(uid) {
  return `
    <defs>
      <radialGradient id="${uid}_shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#040509" stop-opacity="0.78"/>
        <stop offset="62%" stop-color="#040509" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#040509" stop-opacity="0"/>
      </radialGradient>

      <linearGradient id="${uid}_bronze" x1="12%" y1="8%" x2="88%" y2="92%">
        <stop offset="0%" stop-color="#F6D897"/>
        <stop offset="30%" stop-color="#CD954E"/>
        <stop offset="68%" stop-color="#8A5B25"/>
        <stop offset="100%" stop-color="#4A2D10"/>
      </linearGradient>
      <linearGradient id="${uid}_gold" x1="10%" y1="6%" x2="90%" y2="94%">
        <stop offset="0%" stop-color="#FFF7D4"/>
        <stop offset="28%" stop-color="#F2C85B"/>
        <stop offset="68%" stop-color="#B88424"/>
        <stop offset="100%" stop-color="#61420D"/>
      </linearGradient>
      <linearGradient id="${uid}_pure" x1="8%" y1="4%" x2="92%" y2="96%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="24%" stop-color="#FFE993"/>
        <stop offset="60%" stop-color="#DAA534"/>
        <stop offset="100%" stop-color="#765110"/>
      </linearGradient>
      <linearGradient id="${uid}_silver" x1="14%" y1="8%" x2="86%" y2="92%">
        <stop offset="0%" stop-color="#F6FAFF"/>
        <stop offset="40%" stop-color="#B8C7DB"/>
        <stop offset="76%" stop-color="#6D7C93"/>
        <stop offset="100%" stop-color="#394352"/>
      </linearGradient>
      <radialGradient id="${uid}_bezel" cx="36%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#2F3342"/>
        <stop offset="56%" stop-color="#151926"/>
        <stop offset="100%" stop-color="#080A10"/>
      </radialGradient>

      <!-- 7 Piedras minerales 100% OPACAS (stop-opacity="1" estricto) -->
      <linearGradient id="${uid}_limestone" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#B9B09A" stop-opacity="1"/>
        <stop offset="42%" stop-color="#8C836E" stop-opacity="1"/>
        <stop offset="78%" stop-color="#5E5748" stop-opacity="1"/>
        <stop offset="100%" stop-color="#3A352C" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_slag" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#594545" stop-opacity="1"/>
        <stop offset="44%" stop-color="#392B2C" stop-opacity="1"/>
        <stop offset="80%" stop-color="#241B1D" stop-opacity="1"/>
        <stop offset="100%" stop-color="#140F11" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_marble" x1="12%" y1="8%" x2="88%" y2="92%">
        <stop offset="0%" stop-color="#D7DCE8" stop-opacity="1"/>
        <stop offset="44%" stop-color="#A6AEBF" stop-opacity="1"/>
        <stop offset="78%" stop-color="#6F778B" stop-opacity="1"/>
        <stop offset="100%" stop-color="#454C5E" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_celestial" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#766F96" stop-opacity="1"/>
        <stop offset="46%" stop-color="#4E4869" stop-opacity="1"/>
        <stop offset="82%" stop-color="#302B44" stop-opacity="1"/>
        <stop offset="100%" stop-color="#1D1A2C" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_wind" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#9CB3C4" stop-opacity="1"/>
        <stop offset="46%" stop-color="#6A8194" stop-opacity="1"/>
        <stop offset="80%" stop-color="#415566" stop-opacity="1"/>
        <stop offset="100%" stop-color="#263440" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_lattice" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#AC9365" stop-opacity="1"/>
        <stop offset="46%" stop-color="#7D6843" stop-opacity="1"/>
        <stop offset="80%" stop-color="#524329" stop-opacity="1"/>
        <stop offset="100%" stop-color="#312717" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_roots" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#9A6F5E" stop-opacity="1"/>
        <stop offset="46%" stop-color="#6E4B3E" stop-opacity="1"/>
        <stop offset="80%" stop-color="#482F27" stop-opacity="1"/>
        <stop offset="100%" stop-color="#291A15" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_meteor" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#8A99B5" stop-opacity="1"/>
        <stop offset="46%" stop-color="#566580" stop-opacity="1"/>
        <stop offset="80%" stop-color="#333E52" stop-opacity="1"/>
        <stop offset="100%" stop-color="#1C2330" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_atom" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#88B7C2" stop-opacity="1"/>
        <stop offset="46%" stop-color="#4B7B88" stop-opacity="1"/>
        <stop offset="80%" stop-color="#2A4C57" stop-opacity="1"/>
        <stop offset="100%" stop-color="#172B33" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_portico" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#BA8E74" stop-opacity="1"/>
        <stop offset="46%" stop-color="#875943" stop-opacity="1"/>
        <stop offset="80%" stop-color="#543326" stop-opacity="1"/>
        <stop offset="100%" stop-color="#2E1B14" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_agora" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#B5A683" stop-opacity="1"/>
        <stop offset="46%" stop-color="#807152" stop-opacity="1"/>
        <stop offset="80%" stop-color="#4F4531" stop-opacity="1"/>
        <stop offset="100%" stop-color="#2B251A" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_academy" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#9BA7C7" stop-opacity="1"/>
        <stop offset="46%" stop-color="#61709C" stop-opacity="1"/>
        <stop offset="80%" stop-color="#3A4463" stop-opacity="1"/>
        <stop offset="100%" stop-color="#20263A" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_lyceum" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#C4A478" stop-opacity="1"/>
        <stop offset="46%" stop-color="#8F6E45" stop-opacity="1"/>
        <stop offset="80%" stop-color="#594227" stop-opacity="1"/>
        <stop offset="100%" stop-color="#302315" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_garden" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#8CB596" stop-opacity="1"/>
        <stop offset="46%" stop-color="#537D5E" stop-opacity="1"/>
        <stop offset="80%" stop-color="#314F3A" stop-opacity="1"/>
        <stop offset="100%" stop-color="#1A2C20" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="${uid}_stoa" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#B3897E" stop-opacity="1"/>
        <stop offset="46%" stop-color="#7D5248" stop-opacity="1"/>
        <stop offset="80%" stop-color="#4D302A" stop-opacity="1"/>
        <stop offset="100%" stop-color="#291916" stop-opacity="1"/>
      </linearGradient>
      <!-- Piedra fría / fracturada para tramos fallados o derrota (100% opaca) -->
      <linearGradient id="${uid}_cracked" x1="14%" y1="10%" x2="86%" y2="90%">
        <stop offset="0%" stop-color="#5E5B62" stop-opacity="1"/>
        <stop offset="50%" stop-color="#3D3B42" stop-opacity="1"/>
        <stop offset="100%" stop-color="#222127" stop-opacity="1"/>
      </linearGradient>

      <!-- Barrido de brillo metálico -->
      <linearGradient id="${uid}_glint" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFF9DC" stop-opacity="0"/>
        <stop offset="42%" stop-color="#FFF5C8" stop-opacity="0.72"/>
        <stop offset="58%" stop-color="#FFFFFF" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="#FFF9DC" stop-opacity="0"/>
      </linearGradient>

      <clipPath id="${uid}_clipCircle">
        <circle cx="60" cy="60" r="51"/>
      </clipPath>
    </defs>
  `;
}

function getStoneGradKey(breakStageType) {
  switch (breakStageType) {
    case 'igneous_slag': return 'slag';
    case 'marble_illusion': return 'marble';
    case 'celestial_rings': return 'celestial';
    case 'wind_rock': return 'wind';
    case 'harmonic_lattice': return 'lattice';
    case 'four_root_locks': return 'roots';
    case 'nous_meteor': return 'meteor';
    case 'atom_marble': return 'atom';
    case 'portico_scale': return 'portico';
    case 'agora_compass': return 'agora';
    case 'academy_marble': return 'academy';
    case 'lyceum_axis': return 'lyceum';
    case 'garden_limestone': return 'garden';
    case 'stoa_granite': return 'stoa';
    case 'coastal_limestone':
    default: return 'limestone';
  }
}

/* ==================== 7 RELIQUIAS / AMULETOS SVG ÚNICOS ==================== */

function getAmuletArtworkSvg(breakStageType, uid) {
  const silverStroke = uid ? `stroke="url(#${uid}_silver)"` : '';
  switch (breakStageType) {
    case 'coastal_limestone':
      // 1. Tales — Reliquia de la Brújula Solar y la Gota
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
      // 2. Heráclito — Reliquia de la Llama Espiral
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <path d="M22 62 C35 45, 48 77, 60 60 C72 43, 85 75, 98 58" class="amulet-accent-line"/>
        <path d="M60 21 C74 36, 83 48, 83 64 A23 23 0 0 1 37 64 C37 51, 45 43, 52 36 C51 45, 56 50, 61 50 C59 40, 58 30, 60 21 Z" class="amulet-core-fill"/>
        <path d="M60 43 C69 43, 74 52, 72 61 C70 69, 61 74, 53 71 C46 68, 44 59, 49 54 C54 49, 62 51, 63 57 C64 62, 59 65, 56 62" class="amulet-core-stroke"/>
        <circle cx="60" cy="60" r="3.4" class="amulet-gem"/>
      `;
    case 'marble_illusion':
      // 3. Parménides — Reliquia de la Esfera del Ser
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
      // 4. Anaximandro — Reliquia del Anillo Cósmico
      return `
        <circle cx="60" cy="60" r="45" class="amulet-rim"/>
        <circle cx="60" cy="60" r="35" class="amulet-silver-band" ${silverStroke} stroke-dasharray="6 3"/>
        <ellipse cx="60" cy="60" rx="42" ry="16" transform="rotate(-24 60 60)" class="amulet-accent-line"/>
        <ellipse cx="60" cy="60" rx="42" ry="16" transform="rotate(24 60 60)" class="amulet-silver-band" ${silverStroke}/>
        <circle cx="60" cy="60" r="13" class="amulet-void-core"/>
        <circle cx="31" cy="39" r="3.2" class="amulet-gem"/>
        <circle cx="89" cy="81" r="3.2" class="amulet-gem"/>
        <circle cx="88" cy="39" r="2.2" class="amulet-gem"/>
      `;
    case 'wind_rock':
      // 5. Anaxímenes — Reliquia de la Espiral del Viento
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <path d="M23 48 C40 36, 62 40, 72 52 C78 60, 72 72, 61 72 C52 72, 48 64, 53 58 C57 53, 64 56, 63 61" class="amulet-core-stroke"/>
        <path d="M21 66 C42 58, 66 64, 86 52 C92 48, 94 40, 88 36 C82 32, 74 36, 76 43" class="amulet-accent-line"/>
        <path d="M29 81 C48 76, 68 85, 93 74" class="amulet-silver-band" ${silverStroke}/>
        <polygon points="60,48 70,60 60,72 50,60" class="amulet-core-fill"/>
        <circle cx="60" cy="60" r="3.4" class="amulet-gem"/>
      `;
    case 'harmonic_lattice':
      // 6. Pitágoras — Reliquia de la Proporción Áurea
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <polygon points="60,21 94,82 26,82" class="amulet-core-fill"/>
        <polygon points="60,97 91,40 29,40" class="amulet-silver-band" ${silverStroke}/>
        <line x1="48" y1="36" x2="48" y2="83" class="amulet-accent-line"/>
        <line x1="60" y1="23" x2="60" y2="89" class="amulet-accent-line"/>
        <line x1="72" y1="36" x2="72" y2="83" class="amulet-accent-line"/>
        <circle cx="60" cy="40" r="2.7" class="amulet-gem"/>
        <circle cx="52" cy="56" r="2.7" class="amulet-gem"/>
        <circle cx="68" cy="56" r="2.7" class="amulet-gem"/>
        <circle cx="60" cy="71" r="3.5" class="amulet-gem"/>
      `;
    case 'nous_meteor':
      // 8. Anaxágoras — Amuleto del Nous y la Semilla (anillo celeste ordenador + semilla central + 6 semillas orbitales)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <circle cx="60" cy="60" r="35" class="amulet-silver-band" ${silverStroke} stroke-dasharray="5 3"/>
        <ellipse cx="60" cy="60" rx="40" ry="18" transform="rotate(-30 60 60)" class="amulet-accent-line"/>
        <ellipse cx="60" cy="60" rx="40" ry="18" transform="rotate(30 60 60)" class="amulet-silver-band" ${silverStroke}/>
        <path d="M60 31 C72 45, 72 75, 60 89 C48 75, 48 45, 60 31 Z" class="amulet-core-fill"/>
        <line x1="60" y1="36" x2="60" y2="84" class="amulet-core-stroke"/>
        <circle cx="60" cy="24" r="3.1" class="amulet-gem"/>
        <circle cx="91" cy="42" r="2.8" class="amulet-gem"/>
        <circle cx="91" cy="78" r="2.8" class="amulet-gem"/>
        <circle cx="60" cy="96" r="3.1" class="amulet-gem"/>
        <circle cx="29" cy="78" r="2.8" class="amulet-gem"/>
        <circle cx="29" cy="42" r="2.8" class="amulet-gem"/>
        <circle cx="60" cy="60" r="4.5" class="amulet-gem"/>
      `;
    case 'atom_marble':
      // 9. Demócrito — Amuleto del Átomo y el Vacío (núcleo hexagonal + 3 órbitas atómicas + esferas en vacío)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <ellipse cx="60" cy="60" rx="40" ry="17" transform="rotate(-35 60 60)" class="amulet-silver-band" ${silverStroke}/>
        <ellipse cx="60" cy="60" rx="40" ry="17" transform="rotate(35 60 60)" class="amulet-accent-line"/>
        <ellipse cx="60" cy="60" rx="17" ry="40" class="amulet-silver-band" ${silverStroke} stroke-dasharray="4 3"/>
        <polygon points="60,40 77,50 77,70 60,80 43,70 43,50" class="amulet-core-fill"/>
        <circle cx="60" cy="60" r="7" class="amulet-core-stroke"/>
        <circle cx="60" cy="20" r="3.4" class="amulet-gem"/>
        <circle cx="94" cy="42" r="3.4" class="amulet-gem"/>
        <circle cx="26" cy="78" r="3.4" class="amulet-gem"/>
        <circle cx="60" cy="60" r="3.6" class="amulet-gem"/>
      `;
    case 'portico_scale':
      // 10. Protágoras — Amuleto de la Balanza y el Pórtico (frontón clásico + balanza equilibrada)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <circle cx="60" cy="60" r="36" class="amulet-silver-band" ${silverStroke}/>
        <line x1="60" y1="26" x2="60" y2="90" class="amulet-core-stroke"/>
        <line x1="30" y1="42" x2="90" y2="42" class="amulet-core-stroke"/>
        <path d="M30 42 L22 65 H38 Z" class="amulet-accent-line"/>
        <path d="M90 42 L82 65 H98 Z" class="amulet-accent-line"/>
        <path d="M21 65 Q30 74 39 65 Z" class="amulet-core-fill"/>
        <path d="M81 65 Q90 74 99 65 Z" class="amulet-core-fill"/>
        <path d="M44 90 L76 90 L70 83 L50 83 Z" class="amulet-core-fill"/>
        <circle cx="60" cy="24" r="4" class="amulet-gem"/>
        <circle cx="60" cy="42" r="3.4" class="amulet-gem"/>
      `;
    case 'agora_compass':
      // 11. Sócrates — Amuleto de la Brújula del Ágora (estrella cardinal de 8 puntas + anillo del examen)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <circle cx="60" cy="60" r="34" class="amulet-silver-band" ${silverStroke} stroke-dasharray="6 3"/>
        <polygon points="60,18 67,51 102,60 67,69 60,102 53,69 18,60 53,51" class="amulet-core-fill"/>
        <polygon points="60,30 65,55 90,60 65,65 60,90 55,65 30,60 55,55" class="amulet-accent-line"/>
        <circle cx="60" cy="60" r="9" class="amulet-core-stroke"/>
        <circle cx="60" cy="60" r="4.2" class="amulet-gem"/>
        <circle cx="60" cy="18" r="2.8" class="amulet-gem"/>
        <circle cx="102" cy="60" r="2.8" class="amulet-gem"/>
        <circle cx="60" cy="102" r="2.8" class="amulet-gem"/>
        <circle cx="18" cy="60" r="2.8" class="amulet-gem"/>
      `;
    case 'academy_marble':
      // 12. Platón — Amuleto del Compás y la Idea (triángulo equilátero + círculo perfecto + compás)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <circle cx="60" cy="60" r="35" class="amulet-silver-band" ${silverStroke}/>
        <polygon points="60,22 93,80 27,80" class="amulet-core-fill"/>
        <circle cx="60" cy="61" r="17" class="amulet-accent-line"/>
        <line x1="60" y1="22" x2="42" y2="86" class="amulet-core-stroke"/>
        <line x1="60" y1="22" x2="78" y2="86" class="amulet-core-stroke"/>
        <circle cx="60" cy="22" r="3.6" class="amulet-gem"/>
        <circle cx="60" cy="61" r="4.2" class="amulet-gem"/>
      `;
    case 'lyceum_axis':
      // 13. Aristóteles — Amuleto del Eje y el Justo Medio (ejes cardinales + disco central equilibrado)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <circle cx="60" cy="60" r="35" class="amulet-silver-band" ${silverStroke} stroke-dasharray="6 3"/>
        <line x1="22" y1="60" x2="98" y2="60" class="amulet-core-stroke"/>
        <line x1="60" y1="22" x2="60" y2="98" class="amulet-core-stroke"/>
        <circle cx="60" cy="60" r="18" class="amulet-core-fill"/>
        <circle cx="60" cy="60" r="26" class="amulet-accent-line"/>
        <circle cx="26" cy="60" r="3.2" class="amulet-gem"/>
        <circle cx="94" cy="60" r="3.2" class="amulet-gem"/>
        <circle cx="60" cy="60" r="4.4" class="amulet-gem"/>
      `;
    case 'garden_limestone':
      // 14. Epicuro — Amuleto del Jardín y la Calma (corona serena de hojas de olivo + gota de calma)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <circle cx="60" cy="60" r="35" class="amulet-silver-band" ${silverStroke}/>
        <path d="M60 28 C78 44, 78 76, 60 92 C42 76, 42 44, 60 28 Z" class="amulet-core-fill"/>
        <path d="M28 60 C44 42, 76 42, 92 60 C76 78, 44 78, 28 60 Z" class="amulet-accent-line"/>
        <line x1="60" y1="30" x2="60" y2="90" class="amulet-core-stroke"/>
        <circle cx="60" cy="60" r="4.6" class="amulet-gem"/>
        <circle cx="60" cy="24" r="2.8" class="amulet-gem"/>
        <circle cx="60" cy="96" r="2.8" class="amulet-gem"/>
      `;
    case 'stoa_granite':
      // 15. Zenón — Amuleto del Pórtico y el Freno (escudo cuadrado + rombo racional + timón central)
      return `
        <circle cx="60" cy="60" r="44" class="amulet-rim"/>
        <rect x="30" y="30" width="60" height="60" rx="4" class="amulet-silver-band" ${silverStroke}/>
        <polygon points="60,20 100,60 60,100 20,60" class="amulet-core-fill"/>
        <circle cx="60" cy="60" r="16" class="amulet-accent-line"/>
        <line x1="60" y1="38" x2="60" y2="82" class="amulet-core-stroke"/>
        <line x1="38" y1="60" x2="82" y2="60" class="amulet-core-stroke"/>
        <circle cx="60" cy="60" r="4.4" class="amulet-gem"/>
      `;
    case 'four_root_locks':
    default:
      // 7. Empédocles — Reliquia del Crisol de las Raíces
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

export function renderAmuletSvg(chapterId, { tier = 'gold', shimmer = false } = {}) {
  const cfg = getBossArenaConfig(chapterId);
  const uid = nextSvgUid();
  const metalRef = tier === 'bronze'
    ? `url(#${uid}_bronze)`
    : tier === 'silver'
      ? `url(#${uid}_silver)`
      : (tier === 'pure-gold' ? `url(#${uid}_pure)` : `url(#${uid}_gold)`);
  const bezelStroke = tier === 'locked' ? '' : `stroke="${metalRef}"`;
  return `
    <svg class="boss-amulet-svg boss-amulet-svg--${tier}" viewBox="0 0 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      ${buildRealisticDefsSvg(uid)}
      <ellipse cx="60" cy="112" rx="39" ry="5.6" fill="url(#${uid}_shadow)" class="seal-contact-shadow"/>
      <circle cx="60" cy="60" r="54" class="amulet-outer-halo"/>
      <circle cx="60" cy="60" r="50" fill="url(#${uid}_bezel)" ${bezelStroke} class="amulet-bezel"/>
      <circle cx="60" cy="60" r="47.2" class="amulet-bevel-highlight"/>
      ${getAmuletArtworkSvg(cfg.breakStageType, uid)}
      <path d="M25 36 A43 43 0 0 1 87 25" class="amulet-specular-arc"/>
      ${shimmer ? `
        <g clip-path="url(#${uid}_clipCircle)" class="reveal-metal-sweep">
          <polygon points="-24,18 14,-20 42,8 4,46" fill="url(#${uid}_glint)"/>
        </g>
      ` : ''}
    </svg>
  `;
}

/**
 * Evalúa la calidad final del amuleto combinando aciertos totales y el resultado
 * de la Pregunta Final Decisiva (Contraste del Logos):
 * - 7 aciertos (sin fallo final) -> Oro (100% / calidad máxima)
 * - 4 a 6 aciertos -> Plata (salvo penalización por 2+ fallos normales + fallo en pregunta final -> Bronce)
 * - 0 a 3 aciertos -> Bronce
 */
export function evaluateBossAmuletOutcome({
  normalCorrect = 0,
  normalTotal = 6,
  finalWon = false,
  hasFinalQuestion = true
} = {}) {
  const safeNormalTotal = Math.max(1, Number(normalTotal) || 6);
  const safeNormalCorrect = Math.max(0, Math.min(safeNormalTotal, Number(normalCorrect) || 0));
  const hasFinal = Boolean(hasFinalQuestion);
  const wonFinal = Boolean(hasFinal && finalWon);
  const finalFailed = Boolean(hasFinal && !wonFinal);

  const totalChallenges = safeNormalTotal + (hasFinal ? 1 : 0);
  const totalCorrect = safeNormalCorrect + (wonFinal ? 1 : 0);
  const normalWrong = Math.max(0, safeNormalTotal - safeNormalCorrect);
  const totalWrong = Math.max(0, totalChallenges - totalCorrect);
  const percent = totalChallenges > 0 ? Math.round((totalCorrect / totalChallenges) * 100) : 0;

  let tier = 'bronze';
  let penalizedByFinal = false;

  if (totalChallenges === 7) {
    if (totalCorrect >= 7 && !finalFailed) {
      tier = 'gold';
    } else if (totalCorrect >= 4) {
      if (finalFailed && normalWrong >= 2) {
        // 2 fallos normales + fallo en la pregunta final (3 fallos totales -> 4 aciertos):
        // penalizado a Bronce; no sube a Plata.
        tier = 'bronze';
        penalizedByFinal = true;
      } else {
        tier = 'silver';
      }
    } else {
      tier = 'bronze';
      if (finalFailed) penalizedByFinal = true;
    }
  } else {
    // Misma regla coherente en Lectura corta (3) y Lectura media (5)
    if (totalCorrect === totalChallenges && !finalFailed) {
      tier = 'gold';
    } else if (finalFailed && (normalWrong >= 2 || totalCorrect <= Math.floor(totalChallenges * 0.55))) {
      tier = 'bronze';
      penalizedByFinal = true;
    } else if (totalCorrect >= Math.ceil(totalChallenges * 0.55)) {
      tier = 'silver';
    } else {
      tier = 'bronze';
      if (finalFailed) penalizedByFinal = true;
    }
  }

  const isPerfect100 = tier === 'gold' && totalCorrect === totalChallenges && !finalFailed;
  const passed = tier === 'gold' || tier === 'silver';

  return {
    tier,
    isPerfect100,
    passed,
    penalizedByFinal,
    totalCorrect,
    totalChallenges,
    normalCorrect: safeNormalCorrect,
    normalTotal: safeNormalTotal,
    normalWrong,
    totalWrong,
    finalWon: wonFinal,
    finalFailed,
    percent
  };
}

/* ==================== GRAN SELLO CENTRAL: PIEDRA 100% OPACA + POLVO Y ESQUIRLAS ==================== */

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildSectorPath(cx, cy, r, a0Deg, a1Deg) {
  const p1 = polarToCartesian(cx, cy, r, a0Deg);
  const p2 = polarToCartesian(cx, cy, r, a1Deg);
  const largeArc = (a1Deg - a0Deg) > 180 ? 1 : 0;
  return `M${cx} ${cy} L${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A${r} ${r} 0 ${largeArc} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} Z`;
}

function buildAnnulusPath(cx, cy, rOuter, rInner) {
  const oTop = `${cx} ${(cy - rOuter).toFixed(1)}`;
  const oBot = `${cx} ${(cy + rOuter).toFixed(1)}`;
  if (rInner <= 0.5) {
    return `M${oTop} A${rOuter} ${rOuter} 0 1 0 ${oBot} A${rOuter} ${rOuter} 0 1 0 ${oTop} Z`;
  }
  const iTop = `${cx} ${(cy - rInner).toFixed(1)}`;
  const iBot = `${cx} ${(cy + rInner).toFixed(1)}`;
  return `M${oTop} A${rOuter} ${rOuter} 0 1 0 ${oBot} A${rOuter} ${rOuter} 0 1 0 ${oTop} Z M${iTop} A${rInner} ${rInner} 0 1 1 ${iBot} A${rInner} ${rInner} 0 1 1 ${iTop} Z`;
}

/**
 * Devuelve la coordenada normalizada (x, y en viewBox 0..120) donde impacta el cincel
 * para cada fragmento `idx` de `total`.
 */
export function getChiselTargetPoint(idx, total, breakStageType = 'coastal_limestone') {
  const n = Math.max(2, total || 6);
  if (breakStageType === 'marble_illusion') {
    const rows = Math.ceil(n / 2);
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bh = 104 / rows;
    return { x: col === 0 ? 34 : 86, y: 8 + (row + 0.5) * bh };
  }
  if (breakStageType === 'wind_rock') {
    const sh = 104 / n;
    return { x: idx % 2 === 0 ? 66 : 54, y: 8 + (idx + 0.5) * sh };
  }
  if (breakStageType === 'celestial_rings') {
    const step = 54 / n;
    const rMid = (idx + 0.5) * step;
    return polarToCartesian(60, 60, Math.max(10, rMid), 45 + idx * 52);
  }
  const angleDeg = ((idx + 0.5) / n) * 360;
  return polarToCartesian(60, 60, 31, angleDeg);
}

function buildRoughStoneShellSvg(breakStageType, uid) {
  const roughSilhouettes = {
    coastal_limestone: 'M60 4 L87 10 L108 28 L115 58 L107 90 L85 110 L56 115 L26 105 L9 81 L6 51 L18 22 L40 8 Z',
    igneous_slag: 'M58 3 L80 13 L104 19 L116 47 L111 80 L93 107 L62 116 L30 108 L11 86 L4 56 L16 25 L37 10 Z',
    marble_illusion: 'M10 10 L110 10 L112 60 L108 110 L12 110 L8 60 Z',
    celestial_rings: 'M60 5 L93 15 L113 44 L113 76 L93 105 L60 115 L27 105 L7 76 L7 44 L27 15 Z',
    wind_rock: 'M14 12 L104 9 L114 42 L108 79 L97 109 L22 111 L7 80 L10 42 Z',
    harmonic_lattice: 'M60 5 L110 33 L110 87 L60 115 L10 87 L10 33 Z',
    four_root_locks: 'M60 4 L99 21 L116 60 L99 99 L60 116 L21 99 L4 60 L21 21 Z',
    nous_meteor: 'M60 4 L94 16 L114 48 L110 84 L82 112 L42 114 L12 88 L6 52 L26 18 Z',
    atom_marble: 'M60 5 L103 24 L115 62 L98 102 L58 115 L18 98 L6 58 L24 20 Z',
    portico_scale: 'M18 10 L102 10 L114 44 L108 86 L92 112 L28 112 L12 86 L6 44 Z',
    agora_compass: 'M60 4 L98 18 L115 58 L100 98 L60 116 L20 98 L5 58 L22 18 Z',
    academy_marble: 'M60 4 L106 28 L112 82 L60 116 L8 82 L14 28 Z',
    lyceum_axis: 'M24 8 L96 8 L115 48 L102 102 L60 116 L18 102 L5 48 Z',
    garden_limestone: 'M60 6 L96 18 L114 54 L104 94 L60 114 L16 94 L6 54 L24 18 Z',
    stoa_granite: 'M14 12 L106 12 L114 60 L104 108 L16 108 L6 60 Z'
  };
  const d = roughSilhouettes[breakStageType] || roughSilhouettes.coastal_limestone;
  const gradKey = getStoneGradKey(breakStageType);
  return `
    <path d="${d}" fill="url(#${uid}_${gradKey})" style="fill:url(#${uid}_${gradKey});fill-opacity:1;" fill-opacity="1" class="grand-seal-raw-bed grand-seal-raw-bed--${breakStageType}"/>
    <path d="${d}" fill="none" class="grand-seal-raw-rim"/>
  `;
}

function buildDeepCrackSvg(cx, cy, r = 14) {
  return `
    <g class="bpiece-deep-crack-group">
      <path d="M${(cx - r * 0.72).toFixed(1)} ${(cy - r * 0.58).toFixed(1)} L${(cx - r * 0.16).toFixed(1)} ${(cy - r * 0.08).toFixed(1)} L${(cx + r * 0.24).toFixed(1)} ${(cy - r * 0.22).toFixed(1)} L${(cx + r * 0.78).toFixed(1)} ${(cy + r * 0.52).toFixed(1)}" class="bpiece-deep-crack"/>
      <path d="M${(cx - r * 0.16).toFixed(1)} ${(cy - r * 0.08).toFixed(1)} L${(cx - r * 0.36).toFixed(1)} ${(cy + r * 0.62).toFixed(1)}" class="bpiece-deep-crack"/>
      <path d="M${(cx - r * 0.68).toFixed(1)} ${(cy - r * 0.52).toFixed(1)} L${(cx - r * 0.12).toFixed(1)} ${(cy - r * 0.02).toFixed(1)} L${(cx + r * 0.26).toFixed(1)} ${(cy - r * 0.16).toFixed(1)}" class="bpiece-crack-highlight"/>
    </g>
  `;
}

/**
 * Construye las placas de piedra 100% OPACAS que cubren por completo el amuleto
 * hasta que cada fragmento es cincelado (forged).
 */
function buildObstaclePiecesMarkup(breakStageType, states, lastChangedIdx, uid) {
  const n = Math.max(2, states.length || 6);
  const gradKey = getStoneGradKey(breakStageType);

  return states.map((st, idx) => {
    const isPartial = st === 'cracked';
    const isFresh = idx === lastChangedIdx;
    const fillUrl = isPartial ? `url(#${uid}_cracked)` : `url(#${uid}_${gradKey})`;
    const fillAttr = `fill="${fillUrl}" style="fill:${fillUrl};fill-opacity:1;"`;
    const cls = `bpiece bpiece--opaque bpiece--${breakStageType} bpiece--${st}${isFresh ? ' is-just-hit' : ''}`;

    const ang = ((idx + 0.5) / n) * Math.PI * 2 - Math.PI / 2;
    const dx = Math.round(Math.cos(ang) * 26);
    const dy = Math.round(Math.sin(ang) * 20 + 24); // Tendencia descendente por gravedad
    const rot = ((idx % 2 === 0 ? 1 : -1) * (18 + idx * 4));
    const vars = `--dx:${dx}px;--dy:${dy}px;--drot:${rot}deg;`;

    // 1. Tales (coastal_limestone): cuñas calizas cerradas de r=0..54 con solape de 0.9° (0 rendijas)
    if (breakStageType === 'coastal_limestone') {
      const a0 = (idx * 360) / n;
      const a1 = ((idx + 1) * 360) / n;
      const d = buildSectorPath(60, 60, 54.5, a0 - 0.6, a1 + 0.6);
      const midA = (a0 + a1) / 2;
      const pm = polarToCartesian(60, 60, 31, midA);
      const pEdge1 = polarToCartesian(60, 60, 53, a0 + 1);
      const pVein1 = polarToCartesian(60, 60, 20, midA - 12);
      const pVein2 = polarToCartesian(60, 60, 42, midA + 10);
      return `
        <g class="${cls}" style="${vars}">
          <path d="${d}" ${fillAttr} fill-opacity="1" class="bpiece-stone bpiece-stone--limestone"/>
          <line x1="60" y1="60" x2="${pEdge1.x.toFixed(1)}" y2="${pEdge1.y.toFixed(1)}" class="bpiece-bevel-light"/>
          <path d="M${pVein1.x.toFixed(1)} ${pVein1.y.toFixed(1)} Q${pm.x.toFixed(1)} ${pm.y.toFixed(1)} ${pVein2.x.toFixed(1)} ${pVein2.y.toFixed(1)}" class="bpiece-mineral-vein"/>
          <circle cx="${(pm.x - 4).toFixed(1)}" cy="${(pm.y + 3).toFixed(1)}" r="1.2" class="stone-pore"/>
          ${isPartial ? buildDeepCrackSvg(pm.x, pm.y, 13) : ''}
        </g>`;
    }

    // 2. Heráclito (igneous_slag): bloques basálticos irregulares cerrados desde (60,60) hasta r=55
    if (breakStageType === 'igneous_slag') {
      const a0 = (idx * 360) / n;
      const a1 = ((idx + 1) * 360) / n;
      const midA = (a0 + a1) / 2;
      const o1 = polarToCartesian(60, 60, 55.5, a0 - 0.8);
      const o2 = polarToCartesian(60, 60, 51.5, a0 + (a1 - a0) * 0.32);
      const o3 = polarToCartesian(60, 60, 56, a0 + (a1 - a0) * 0.68);
      const o4 = polarToCartesian(60, 60, 55.5, a1 + 0.8);
      const pm = polarToCartesian(60, 60, 31, midA);
      return `
        <g class="${cls}" style="${vars}">
          <polygon points="60,60 ${o1.x.toFixed(1)},${o1.y.toFixed(1)} ${o2.x.toFixed(1)},${o2.y.toFixed(1)} ${o3.x.toFixed(1)},${o3.y.toFixed(1)} ${o4.x.toFixed(1)},${o4.y.toFixed(1)}" ${fillAttr} fill-opacity="1" class="bpiece-stone bpiece-stone--slag"/>
          <path d="M60 60 L${pm.x.toFixed(1)} ${pm.y.toFixed(1)} L${o2.x.toFixed(1)} ${o2.y.toFixed(1)}" class="${isPartial ? 'bpiece-deep-crack' : 'bpiece-magma-seam'}"/>
          <circle cx="${(pm.x + 3).toFixed(1)}" cy="${(pm.y - 3).toFixed(1)}" r="1.3" class="stone-pore"/>
          ${isPartial ? buildDeepCrackSvg(pm.x, pm.y, 13) : ''}
        </g>`;
    }

    // 3. Parménides (marble_illusion): sillares de mármol macizo contiguos sin huecos (x=6..114, y=6..114)
    if (breakStageType === 'marble_illusion') {
      const cols = 2;
      const rows = Math.ceil(n / cols);
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const bw = 55;
      const bh = 108 / rows + 1;
      const bx = col === 0 ? 6 : 59.5;
      const by = 6 + row * (108 / rows);
      const dropVars = `--dx:${col === 0 ? -18 : 18}px;--dy:38px;--drot:${col === 0 ? -15 : 15}deg;`;
      return `
        <g class="${cls}" style="${dropVars}">
          <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="1.5" ${fillAttr} fill-opacity="1" class="bpiece-stone bpiece-stone--marble"/>
          <line x1="${(bx + 2).toFixed(1)}" y1="${(by + 1.5).toFixed(1)}" x2="${(bx + bw - 2).toFixed(1)}" y2="${(by + 1.5).toFixed(1)}" class="bpiece-bevel-light"/>
          <path d="M${(bx + 7).toFixed(1)} ${(by + 5).toFixed(1)} Q${(bx + bw * 0.5).toFixed(1)} ${(by + bh * 0.45).toFixed(1)} ${(bx + bw - 7).toFixed(1)} ${(by + bh - 5).toFixed(1)}" class="bpiece-mineral-vein"/>
          ${isPartial ? buildDeepCrackSvg(bx + bw / 2, by + bh / 2, 13) : ''}
        </g>`;
    }

    // 4. Anaximandro (celestial_rings): anillos concéntricos MACIZOS (evenodd) cubriendo r=0..55 sin huecos
    if (breakStageType === 'celestial_rings') {
      const step = 54.5 / n;
      const rInner = idx === 0 ? 0 : idx * step - 0.8;
      const rOuter = (idx + 1) * step + 0.8;
      const d = buildAnnulusPath(60, 60, rOuter, rInner);
      const pt = getChiselTargetPoint(idx, n, breakStageType);
      const ringVars = `--dx:${idx % 2 === 0 ? 14 : -14}px;--dy:26px;--drot:${idx % 2 === 0 ? 28 : -28}deg;`;
      return `
        <g class="${cls}" style="${ringVars}">
          <path d="${d}" fill-rule="evenodd" ${fillAttr} fill-opacity="1" class="bpiece-stone bpiece-stone--celestial"/>
          <circle cx="60" cy="60" r="${(rOuter - 1.2).toFixed(1)}" class="bpiece-bevel-light" fill="none"/>
          <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="1.2" class="stone-pore"/>
          ${isPartial ? buildDeepCrackSvg(pt.x, pt.y, 10) : ''}
        </g>`;
    }

    // 5. Anaxímenes (wind_rock): estratos horizontales contiguos de roca sedimentaria (0 huecos)
    if (breakStageType === 'wind_rock') {
      const sh = 108 / n;
      const sy = 6 + idx * sh;
      const windVars = `--dx:${idx % 2 === 0 ? 36 : -36}px;--dy:16px;--drot:${idx % 2 === 0 ? 9 : -9}deg;`;
      return `
        <g class="${cls}" style="${windVars}">
          <path d="M6 ${sy.toFixed(1)} L114 ${(sy - 0.6).toFixed(1)} L114 ${(sy + sh + 1.2).toFixed(1)} L6 ${(sy + sh + 0.8).toFixed(1)} Z" ${fillAttr} fill-opacity="1" class="bpiece-stone bpiece-stone--wind"/>
          <line x1="9" y1="${(sy + 1.5).toFixed(1)}" x2="111" y2="${(sy + 1.2).toFixed(1)}" class="bpiece-bevel-light"/>
          <path d="M16 ${(sy + sh * 0.55).toFixed(1)} Q60 ${(sy + sh * 0.35).toFixed(1)} 104 ${(sy + sh * 0.58).toFixed(1)}" class="bpiece-wind-cut"/>
          ${isPartial ? buildDeepCrackSvg(60, sy + sh / 2, 12) : ''}
        </g>`;
    }

    // 6. Pitágoras (harmonic_lattice): cuñas poligonales travertinas cerradas de r=0..55 (0 huecos)
    if (breakStageType === 'harmonic_lattice') {
      const a0 = (idx * 360) / n - 30;
      const a1 = ((idx + 1) * 360) / n - 30;
      const midA = (a0 + a1) / 2;
      const p1 = polarToCartesian(60, 60, 56, a0 - 0.7);
      const pMid = polarToCartesian(60, 60, 56, midA);
      const p2 = polarToCartesian(60, 60, 56, a1 + 0.7);
      const pm = polarToCartesian(60, 60, 31, midA);
      return `
        <g class="${cls}" style="${vars}">
          <polygon points="60,60 ${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${pMid.x.toFixed(1)},${pMid.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}" ${fillAttr} fill-opacity="1" class="bpiece-stone bpiece-stone--lattice"/>
          <line x1="60" y1="60" x2="${p1.x.toFixed(1)}" y2="${p1.y.toFixed(1)}" class="bpiece-bevel-light"/>
          <line x1="${(pm.x - 9).toFixed(1)}" y1="${pm.y.toFixed(1)}" x2="${(pm.x + 9).toFixed(1)}" y2="${pm.y.toFixed(1)}" class="bpiece-mineral-vein"/>
          ${isPartial ? buildDeepCrackSvg(pm.x, pm.y, 13) : ''}
        </g>`;
    }

    // 7. Empédocles (four_root_locks): bloques monolíticos cerrados hasta el centro (0 huecos)
    const a0 = (idx * 360) / n - 45;
    const a1 = ((idx + 1) * 360) / n - 45;
    const midA = (a0 + a1) / 2;
    const d = buildSectorPath(60, 60, 55, a0 - 0.7, a1 + 0.7);
    const pm = polarToCartesian(60, 60, 31, midA);
    const pEdge = polarToCartesian(60, 60, 54, a0);
    return `
      <g class="${cls}" style="${vars}">
        <path d="${d}" ${fillAttr} fill-opacity="1" class="bpiece-stone bpiece-stone--roots"/>
        <line x1="60" y1="60" x2="${pEdge.x.toFixed(1)}" y2="${pEdge.y.toFixed(1)}" class="bpiece-bevel-light"/>
        <circle cx="${pm.x.toFixed(1)}" cy="${pm.y.toFixed(1)}" r="2.2" class="stone-pore"/>
        ${isPartial ? buildDeepCrackSvg(pm.x, pm.y, 13) : ''}
      </g>`;
  }).join('');
}

function buildStoneDustBurstSvg(pt, cfg) {
  const dustColor = cfg.dustColor || '#C5B99E';
  const shardColor = cfg.shardColor || '#7D7461';
  // Ráfaga radial desde el punto exacto de impacto (pt.x, pt.y) con asentamiento descendente por gravedad
  const puffs = [
    { dx: -16, dy: 14, r: 4.8, delay: 0 },
    { dx: 15, dy: 12, r: 5.4, delay: 15 },
    { dx: -20, dy: 24, r: 4.2, delay: 30 },
    { dx: 18, dy: 26, r: 4.6, delay: 20 },
    { dx: -6, dy: 18, r: 4.0, delay: 10 },
    { dx: 7, dy: 28, r: 5.0, delay: 35 }
  ];
  const shards = [
    { dx: -22, dy: 34, rot: -125, pts: '-2,-1.5 2.5,-1 1,2.5 -2.5,1.5' },
    { dx: 24, dy: 32, rot: 132, pts: '-2.5,-1 2,-2 2.5,1.5 -1,2.5' },
    { dx: -12, dy: 40, rot: -92, pts: '-1.8,-1.5 1.8,-1 1,2 -1.8,1' },
    { dx: 13, dy: 42, rot: 98, pts: '-1.8,-1 2.2,-1.5 1.8,2 -1.8,1.8' },
    { dx: -26, dy: 26, rot: -148, pts: '-2,-1.5 1.8,0 0,2 -1.8,1' },
    { dx: 22, dy: 24, rot: 118, pts: '-1,-1.8 2,-1 1,2 -1.8,0' }
  ];
  return `
    <g class="stone-dust-burst" transform="translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})">
      ${puffs.map((p) => `<circle cx="0" cy="0" r="${p.r}" fill="${dustColor}" class="dust-puff" style="--pdx:${p.dx}px;--pdy:${p.dy}px;animation-delay:${p.delay}ms"/>`).join('')}
      ${shards.map((s) => `<polygon points="${s.pts}" fill="${shardColor}" stroke="#1E1B16" stroke-width="0.6" class="stone-shard" style="--sdx:${s.dx}px;--sdy:${s.dy}px;--srot:${s.rot}deg"/>`).join('')}
    </g>
  `;
}

function buildAshFallFxSvg(pt) {
  const specks = [
    { dx: -10, dy: 24, r: 2.2, delay: 0 },
    { dx: -4, dy: 30, r: 1.8, delay: 35 },
    { dx: 3, dy: 27, r: 2.4, delay: 15 },
    { dx: 9, dy: 22, r: 1.9, delay: 45 },
    { dx: -7, dy: 18, r: 1.6, delay: 25 },
    { dx: 6, dy: 33, r: 2.0, delay: 60 }
  ];
  return `
    <g class="ash-fall-fx" transform="translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})">
      ${specks.map((s) => `<circle cx="0" cy="0" r="${s.r}" fill="#8B8D96" class="ash-speck" style="--adx:${s.dx}px;--ady:${s.dy}px;animation-delay:${s.delay}ms"/>`).join('')}
    </g>
  `;
}

/**
 * Renderiza el GRAN SELLO CENTRAL con piedra 100% opaca que descubre gradualmente
 * el amuleto real en bronce/oro conforme caen las placas con polvo y esquirlas.
 */
export function renderGrandSealSvg(chapterId, fragmentStates = [], options = {}) {
  const cfg = getBossArenaConfig(chapterId);
  const uid = nextSvgUid();
  const lastChangedIdx = typeof options.lastChangedIdx === 'number' ? options.lastChangedIdx : -1;
  const lastAction = options.lastAction || 'none'; // 'strike' | 'rebound' | 'none'
  const total = Math.max(2, fragmentStates.length || 6);
  const states = fragmentStates.length > 0 ? fragmentStates : new Array(total).fill('pending');
  const forgedCount = states.filter((s) => s === 'forged').length;
  const isComplete = forgedCount === states.length;

  let strikeFxSvg = '';
  if (lastChangedIdx >= 0 && lastAction === 'strike') {
    const pt = getChiselTargetPoint(lastChangedIdx, states.length, cfg.breakStageType);
    strikeFxSvg = `
      ${buildStoneDustBurstSvg(pt, cfg)}
      <g class="chisel-strike-fx" style="--sx:${pt.x.toFixed(1)}px;--sy:${pt.y.toFixed(1)}px">
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="15" class="chisel-shockwave"/>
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
    const pt = getChiselTargetPoint(lastChangedIdx, states.length, cfg.breakStageType);
    strikeFxSvg = `
      ${buildAshFallFxSvg(pt)}
      <g class="chisel-rebound-fx">
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="11" class="chisel-rebound-ring"/>
        <path d="M${(pt.x - 7).toFixed(1)} ${(pt.y - 7).toFixed(1)} L${(pt.x + 7).toFixed(1)} ${(pt.y + 7).toFixed(1)} M${(pt.x + 7).toFixed(1)} ${(pt.y - 7).toFixed(1)} L${(pt.x - 7).toFixed(1)} ${(pt.y + 7).toFixed(1)}" class="chisel-rebound-cross"/>
      </g>
    `;
  }

  return `
    <svg class="boss-grand-seal-svg boss-break-svg boss-break-svg--${cfg.breakStageType}${isComplete ? ' is-unsealed' : ''}${lastAction === 'strike' ? ' is-chiseled' : ''}${lastAction === 'rebound' ? ' is-rebounded' : ''}" viewBox="0 0 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      ${buildRealisticDefsSvg(uid)}
      <ellipse cx="60" cy="113" rx="45" ry="6" fill="url(#${uid}_shadow)" class="seal-contact-shadow"/>
      ${forgedCount > 0 ? '<circle cx="60" cy="60" r="57" class="grand-seal-aura-ring"/>' : ''}
      ${buildRoughStoneShellSvg(cfg.breakStageType, uid)}

      <!-- Amuleto real en bronce/oro envejecido (100% oculto hasta cincelar la primera placa; cero filtraciones) -->
      <g class="break-amulet-underlay" opacity="${forgedCount > 0 ? '1' : '0'}" style="${forgedCount > 0 ? '' : 'visibility:hidden;'}">
        <circle cx="60" cy="60" r="50" fill="url(#${uid}_bezel)" stroke="url(#${uid}_gold)" stroke-width="2.4" class="amulet-bezel"/>
        <circle cx="60" cy="60" r="47.2" class="amulet-bevel-highlight"/>
        ${getAmuletArtworkSvg(cfg.breakStageType, uid)}
        <path d="M25 36 A43 43 0 0 1 87 25" class="amulet-specular-arc"/>
        ${lastAction === 'strike' ? `
          <g clip-path="url(#${uid}_clipCircle)" class="metal-glint-sweep">
            <polygon points="-24,18 14,-20 42,8 4,46" fill="url(#${uid}_glint)"/>
          </g>
        ` : ''}
      </g>

      <!-- Capa de piedra 100% OPACA recortada al contorno mineral -->
      <g class="break-obstacle-layer" clip-path="url(#${uid}_clipCircle)">
        ${buildObstaclePiecesMarkup(cfg.breakStageType, states, lastChangedIdx, uid)}
      </g>

      ${strikeFxSvg}
    </svg>
  `;
}

/**
 * Renderiza el estado de derrota: el amuleto incompleto, agrietado y sepultado
 * bajo roca fría fracturada y polvo ceniza.
 */
export function renderDefeatBuriedSealSvg(chapterId, fragmentStates = []) {
  const states = (fragmentStates && fragmentStates.length > 0)
    ? fragmentStates.map((st) => (st === 'forged' ? 'forged' : 'cracked'))
    : ['cracked', 'cracked', 'cracked', 'cracked'];
  return `
    <div class="boss-defeat-seal-wrap">
      ${renderGrandSealSvg(chapterId, states, { lastChangedIdx: -1, lastAction: 'none' })}
    </div>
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
  return renderAmuletSvg(chapterId, { tier, shimmer: Boolean(options.shimmer) });
}

export function renderBossIntroEmblemSvg(chapterId) {
  const cfg = getBossArenaConfig(chapterId);
  const uid = nextSvgUid();
  return `
    <svg class="boss-intro-emblem-svg boss-amulet-svg--gold" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      ${buildRealisticDefsSvg(uid)}
      <circle cx="60" cy="60" r="53" stroke-opacity="0.34" stroke-dasharray="3 5"/>
      ${getAmuletArtworkSvg(cfg.breakStageType, uid)}
    </svg>
  `;
}
