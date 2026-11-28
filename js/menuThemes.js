/**
 * Crónicas del Logos — Colección Escalable de Fondos Animados del Menú Principal (60 FPS)
 * - Estructura lista para crecer a 50–100 pensadores agrupados por disciplina (`subjectId`).
 * - 1 fondo clásico base + 7 composiciones pictóricas vivas únicas por filósofo.
 * - Todas las animaciones utilizan exclusivamente `transform` y `opacity`, se pausan con
 *   `.is-tab-hidden` y ofrecen una versión fija igual de limpia con `[data-reduced-motion="true"]`.
 */

export const MENU_THEMES = [
  {
    id: 'archivo_clasico',
    subjectId: 'archivo',
    chapterId: null,
    philosopher: 'Archivo del Logos',
    title: 'Archivo Clásico',
    subtitle: 'Galería de bronce, papiro y luz serena',
    unlockHint: 'Disponible desde el inicio',
    src: 'assets/covers/title_hero.jpg',
    effectType: 'classic',
    accent: '#D4AF37',
    defaultUnlocked: true
  },
  {
    id: 'menu_tales',
    subjectId: 'filosofia',
    chapterId: 'filosofia_cap01_tales',
    philosopher: 'Tales de Mileto',
    title: 'Acantilados Luminosos del Egeo',
    subtitle: 'Mar turquesa radiante, olivos al sol y brisa dorada',
    unlockHint: 'Forja el amuleto de Tales o completa el Cap. I con buena Sintonía',
    src: 'assets/menu_themes/menu_tales.jpg',
    effectType: 'tales_sea',
    accent: '#59B5D6',
    defaultUnlocked: false
  },
  {
    id: 'menu_heraclito',
    subjectId: 'filosofia',
    chapterId: 'fil_02_heraclito',
    philosopher: 'Heráclito de Éfeso',
    title: 'Valle Dorado del Río de Éfeso',
    subtitle: 'Corriente turquesa-ámbar, braseros vivos y cielo encendido',
    unlockHint: 'Forja el amuleto de Heráclito o completa el Cap. II con buena Sintonía',
    src: 'assets/menu_themes/menu_heraclito.jpg',
    effectType: 'heraclito_fire',
    accent: '#E88346',
    defaultUnlocked: false
  },
  {
    id: 'menu_parmenides',
    subjectId: 'filosofia',
    chapterId: 'fil_03_parmenides',
    philosopher: 'Parménides de Elea',
    title: 'Acrópolis Celestial de Elea',
    subtitle: 'Mármol al sol sobre nubes perladas y haces cenitales',
    unlockHint: 'Forja el amuleto de Parménides o completa el Cap. III con buena Sintonía',
    src: 'assets/menu_themes/menu_parmenides.jpg',
    effectType: 'parmenides_zenith',
    accent: '#8C9BE0',
    defaultUnlocked: false
  },
  {
    id: 'menu_anaximandro',
    subjectId: 'filosofia',
    chapterId: 'fil_04_anaximandro',
    philosopher: 'Anaximandro de Mileto',
    title: 'Horizonte Estelar del Ápeiron',
    subtitle: 'Crepúsculo oro-violeta, bóveda luminosa y esfera armilar',
    unlockHint: 'Forja el amuleto de Anaximandro o completa el Cap. IV con buena Sintonía',
    src: 'assets/menu_themes/menu_anaximandro.jpg',
    effectType: 'anaximandro_cosmos',
    accent: '#9E82E8',
    defaultUnlocked: false
  },
  {
    id: 'menu_anaximenes',
    subjectId: 'filosofia',
    chapterId: 'fil_05_anaximenes',
    philosopher: 'Anaxímenes de Mileto',
    title: 'Promontorio Radiante del Aliento',
    subtitle: 'Cielo turquesa, nubes blancas y corrientes vivas de brisa',
    unlockHint: 'Forja el amuleto de Anaxímenes o completa el Cap. V con buena Sintonía',
    src: 'assets/menu_themes/menu_anaximenes.jpg',
    effectType: 'anaximenes_wind',
    accent: '#7BC4D4',
    defaultUnlocked: false
  },
  {
    id: 'menu_pitagoras',
    subjectId: 'filosofia',
    chapterId: 'fil_06_pitagoras',
    philosopher: 'Pitágoras de Samos',
    title: 'Santuario Dorado de Samos',
    subtitle: 'Terrazas al sol, cipreses esmeralda y rayos armónicos',
    unlockHint: 'Forja el amuleto de Pitágoras o completa el Cap. VI con buena Sintonía',
    src: 'assets/menu_themes/menu_pitagoras.jpg',
    effectType: 'pitagoras_golden',
    accent: '#E5BD59',
    defaultUnlocked: false
  },
  {
    id: 'menu_empedocles',
    subjectId: 'filosofia',
    chapterId: 'fil_07_empedocles',
    philosopher: 'Empédocles de Agrigento',
    title: 'Praderas de Sicilia frente al Etna',
    subtitle: 'Almendros en flor, mar turquesa y cumbre coral del Etna',
    unlockHint: 'Forja el amuleto de Empédocles o completa el Cap. VII con buena Sintonía',
    src: 'assets/menu_themes/menu_empedocles.jpg',
    effectType: 'empedocles_etna',
    accent: '#DF8262',
    defaultUnlocked: false
  },
  {
    id: 'menu_anaxagoras',
    subjectId: 'filosofia',
    chapterId: 'fil_08_anaxagoras',
    philosopher: 'Anaxágoras de Clazomenai',
    title: 'Amanecer Dorado sobre Atenas',
    subtitle: 'Acrópolis al alba, rayos solares y semillas de luz',
    unlockHint: 'Forja el amuleto de Anaxágoras o completa el Cap. VIII con buena Sintonía',
    src: 'assets/menu_themes/menu_anaxagoras.jpg',
    effectType: 'anaxagoras_dawn',
    accent: '#7CA3EB',
    defaultUnlocked: false
  },
  {
    id: 'menu_democrito',
    subjectId: 'filosofia',
    chapterId: 'fil_09_democrito',
    philosopher: 'Demócrito de Abdera',
    title: 'Costa Luminosa de Abdera',
    subtitle: 'Mar turquesa del Egeo norte, acantilados al sol y motas de luz',
    unlockHint: 'Forja el amuleto de Demócrito o completa el Cap. IX con buena Sintonía',
    src: 'assets/menu_themes/menu_democrito.jpg',
    effectType: 'democrito_abdera',
    accent: '#42A8B8',
    defaultUnlocked: false
  },
  {
    id: 'menu_protagoras',
    subjectId: 'filosofia',
    chapterId: 'fil_10_protagoras',
    philosopher: 'Protágoras de Abdera',
    title: 'Terraza Dorada de Atenas',
    subtitle: 'Mirador soleado de mármol, tejados coral y brisa ateniense',
    unlockHint: 'Forja el amuleto de Protágoras o completa el Cap. X con buena Sintonía',
    src: 'assets/menu_themes/menu_protagoras.jpg',
    effectType: 'protagoras_terrace',
    accent: '#D47C52',
    defaultUnlocked: false
  },
  {
    id: 'menu_socrates',
    subjectId: 'filosofia',
    chapterId: 'fil_11_socrates',
    philosopher: 'Sócrates',
    title: 'Olivar Luminoso al Alba',
    subtitle: 'Colinas del Ática en flor, rayos matinales y paz sobre Atenas',
    unlockHint: 'Forja el amuleto de Sócrates o completa el Cap. XI con buena Sintonía',
    src: 'assets/menu_themes/menu_socrates.jpg',
    effectType: 'socrates_grove',
    accent: '#C9A449',
    defaultUnlocked: false
  },
  {
    id: 'menu_platon',
    subjectId: 'filosofia',
    chapterId: 'fil_12_platon',
    philosopher: 'Platón',
    title: 'Acrópolis Celestial de la Academia',
    subtitle: 'Cielo zafiro luminoso, nubes doradas y geometría serena',
    unlockHint: 'Forja el amuleto de Platón o completa el Cap. XII con buena Sintonía',
    src: 'assets/menu_themes/menu_platon.jpg',
    effectType: 'platon_academy',
    accent: '#768AD6',
    defaultUnlocked: false
  },
  {
    id: 'menu_aristoteles',
    subjectId: 'filosofia',
    chapterId: 'fil_13_aristoteles',
    philosopher: 'Aristóteles de Estagira',
    title: 'Valle Soleado del Liceo',
    subtitle: 'Colinas doradas, senderos de mármol y luz mediterránea clara',
    unlockHint: 'Forja el amuleto de Aristóteles o completa el Cap. XIII con buena Sintonía',
    src: 'assets/menu_themes/menu_aristoteles.jpg',
    effectType: 'aristoteles_lyceum',
    accent: '#CE924A',
    defaultUnlocked: false
  },
  {
    id: 'menu_epicuro',
    subjectId: 'filosofia',
    chapterId: 'fil_14_epicuro',
    philosopher: 'Epicuro',
    title: 'Jardín en Flor de Primavera',
    subtitle: 'Pradera luminosa, flores silvestres y brisa serena de Samos',
    unlockHint: 'Forja el amuleto de Epicuro o completa el Cap. XIV con buena Sintonía',
    src: 'assets/menu_themes/menu_epicuro.jpg',
    effectType: 'epicuro_garden',
    accent: '#6AA878',
    defaultUnlocked: false
  },
  {
    id: 'menu_zenon',
    subjectId: 'filosofia',
    chapterId: 'fil_15_zenon',
    philosopher: 'Zenón de Citio',
    title: 'Horizonte Dorado de la Stoa',
    subtitle: 'Columnas al sol, mar despejado de Chipre y calma firme',
    unlockHint: 'Forja el amuleto de Zenón o completa el Cap. XV con buena Sintonía',
    src: 'assets/menu_themes/menu_zenon.jpg',
    effectType: 'zenon_stoa',
    accent: '#B26858',
    defaultUnlocked: false
  },
  // ==================== FONDOS MAESTROS ANIMADOS POR MATERIA (8 DISCIPLINAS) ====================
  {
    id: 'master_filosofia',
    subjectId: 'filosofia',
    chapterId: null,
    isMasterTheme: true,
    philosopher: 'Fondo Maestro · Filosofía',
    title: 'El Partenón Eterno del Logos',
    subtitle: 'Senda de los Sabios: Acrópolis dorada sobre nubes, rayos solares y mar Egeo',
    unlockHint: 'Completa todos los capítulos de Filosofía (15/15 en cualquier desenlace)',
    src: 'assets/menu_themes/master_filosofia.jpg',
    effectType: 'master_filosofia',
    accent: '#FFE082',
    defaultUnlocked: false
  },
  {
    id: 'master_historia',
    subjectId: 'historia_mexico',
    chapterId: null,
    isMasterTheme: true,
    philosopher: 'Fondo Maestro · Historia y Civismo',
    title: 'Salón de los Siglos',
    subtitle: 'Calzadas doradas, arquitectura monumental y memoria viva de las épocas',
    unlockHint: 'Completa todos los capítulos de Historia y Civismo',
    src: 'assets/covers/title_hero.jpg',
    effectType: 'master_filosofia',
    accent: '#D99455',
    defaultUnlocked: false
  },
  {
    id: 'master_literatura',
    subjectId: 'literatura',
    chapterId: null,
    isMasterTheme: true,
    philosopher: 'Fondo Maestro · Literatura',
    title: 'Biblioteca de las Musas',
    subtitle: 'Pergaminos al alba, luz cálida entre columnas y versos eternos',
    unlockHint: 'Completa todos los capítulos de Literatura',
    src: 'assets/covers/title_hero.jpg',
    effectType: 'master_filosofia',
    accent: '#C48ED6',
    defaultUnlocked: false
  },
  {
    id: 'master_matematicas',
    subjectId: 'matematicas',
    chapterId: null,
    isMasterTheme: true,
    philosopher: 'Fondo Maestro · Matemáticas',
    title: 'Cúpula de la Proporción Áurea',
    subtitle: 'Geometría luminosa, espirales doradas y cielo cristalino',
    unlockHint: 'Completa todos los capítulos de Matemáticas',
    src: 'assets/covers/title_hero.jpg',
    effectType: 'master_filosofia',
    accent: '#E8C962',
    defaultUnlocked: false
  },
  {
    id: 'master_fisica',
    subjectId: 'fisica',
    chapterId: null,
    isMasterTheme: true,
    philosopher: 'Fondo Maestro · Física',
    title: 'Observatorio de las Esferas',
    subtitle: 'Bóveda celeste luminosa, trayectorias planetarias y luz prismática',
    unlockHint: 'Completa todos los capítulos de Física',
    src: 'assets/covers/title_hero.jpg',
    effectType: 'master_filosofia',
    accent: '#8EA2EA',
    defaultUnlocked: false
  },
  {
    id: 'master_quimica',
    subjectId: 'quimica',
    chapterId: null,
    isMasterTheme: true,
    philosopher: 'Fondo Maestro · Química',
    title: 'Crisol Luminoso de los Elementos',
    subtitle: 'Matraces dorados, luz turquesa y destellos de transformación',
    unlockHint: 'Completa todos los capítulos de Química',
    src: 'assets/covers/title_hero.jpg',
    effectType: 'master_filosofia',
    accent: '#6CC0D9',
    defaultUnlocked: false
  },
  {
    id: 'master_biologia',
    subjectId: 'biologia',
    chapterId: null,
    isMasterTheme: true,
    philosopher: 'Fondo Maestro · Biología',
    title: 'Jardín del Árbol de la Vida',
    subtitle: 'Bosque luminoso, corrientes claras y biodiversidad radiante',
    unlockHint: 'Completa todos los capítulos de Biología',
    src: 'assets/covers/title_hero.jpg',
    effectType: 'master_filosofia',
    accent: '#63C498',
    defaultUnlocked: false
  },
  {
    id: 'master_geografia',
    subjectId: 'ciencias_sociales',
    chapterId: null,
    isMasterTheme: true,
    philosopher: 'Fondo Maestro · Geografía y Sociedad',
    title: 'Rosa de los Vientos del Mundo Antiguo',
    subtitle: 'Cartografía dorada, mares luminosos y rutas del horizonte',
    unlockHint: 'Completa todos los capítulos de Geografía y Sociedad',
    src: 'assets/covers/title_hero.jpg',
    effectType: 'master_filosofia',
    accent: '#D9A25F',
    defaultUnlocked: false
  }
];

export const CHAPTER_TO_MENU_THEME = Object.fromEntries(
  MENU_THEMES.filter((t) => t.chapterId).map((t) => [t.chapterId, t.id])
);

export const PROFILE_AVATARS = [
  { id: 'viajero_clasico', label: 'Emblema del Viajero', src: null },
  { id: 'tales', label: 'Tales de Mileto', src: 'assets/portraits/tales.jpg' },
  { id: 'heraclito', label: 'Heráclito de Éfeso', src: 'assets/portraits/heraclito.jpg' },
  { id: 'parmenides', label: 'Parménides de Elea', src: 'assets/portraits/parmenides.jpg' },
  { id: 'anaximandro', label: 'Anaximandro de Mileto', src: 'assets/portraits/anaximandro.jpg' },
  { id: 'anaximenes', label: 'Anaxímenes de Mileto', src: 'assets/portraits/anaximenes.jpg' },
  { id: 'pitagoras', label: 'Pitágoras de Samos', src: 'assets/portraits/pitagoras.jpg' },
  { id: 'empedocles', label: 'Empédocles de Agrigento', src: 'assets/portraits/empedocles.jpg' },
  { id: 'anaxagoras', label: 'Anaxágoras de Clazomenai', src: 'assets/portraits/anaxagoras.jpg' },
  { id: 'democrito', label: 'Demócrito de Abdera', src: 'assets/portraits/democrito.jpg' },
  { id: 'protagoras', label: 'Protágoras de Abdera', src: 'assets/portraits/protagoras.jpg' },
  { id: 'socrates', label: 'Sócrates', src: 'assets/portraits/socrates.jpg' },
  { id: 'platon', label: 'Platón', src: 'assets/portraits/platon.jpg' },
  { id: 'aristoteles', label: 'Aristóteles de Estagira', src: 'assets/portraits/aristoteles.jpg' },
  { id: 'epicuro', label: 'Epicuro', src: 'assets/portraits/epicuro.jpg' },
  { id: 'zenon', label: 'Zenón de Citio', src: 'assets/portraits/zenon.jpg' }
];

export function getMenuThemeById(themeId) {
  return MENU_THEMES.find((t) => t.id === themeId) || MENU_THEMES[0];
}

export function getMenuThemeForChapter(chapterId) {
  if (!chapterId) return null;
  return MENU_THEMES.find((t) => t.chapterId === chapterId) || null;
}

export function getProfileAvatarById(avatarId) {
  return PROFILE_AVATARS.find((a) => a.id === avatarId) || PROFILE_AVATARS[0];
}

const MENU_MOTE_SEEDS = [
  { x: 8, y: 20, s: 5.2, d: 8.6, del: -1.1 },
  { x: 17, y: 74, s: 4.4, d: 9.8, del: -4.2 },
  { x: 26, y: 38, s: 3.8, d: 8.2, del: -2.4 },
  { x: 35, y: 82, s: 6.0, d: 10.6, del: -5.6 },
  { x: 44, y: 28, s: 4.8, d: 9.0, del: -3.0 },
  { x: 53, y: 66, s: 5.6, d: 9.4, del: -1.8 },
  { x: 62, y: 22, s: 4.2, d: 8.4, del: -4.9 },
  { x: 71, y: 76, s: 6.4, d: 10.2, del: -6.3 },
  { x: 80, y: 40, s: 4.6, d: 8.8, del: -2.9 },
  { x: 88, y: 68, s: 5.4, d: 9.6, del: -7.1 },
  { x: 94, y: 28, s: 4.0, d: 9.2, del: -3.7 },
  { x: 12, y: 52, s: 5.8, d: 10.4, del: -5.1 },
  { x: 48, y: 16, s: 4.6, d: 8.9, del: -0.9 },
  { x: 66, y: 50, s: 6.8, d: 11.0, del: -6.8 },
  { x: 30, y: 60, s: 4.2, d: 9.3, del: -4.4 }
];

function buildMotes(kind) {
  return MENU_MOTE_SEEDS.map((m, idx) =>
    `<span class="menu-fx-mote menu-fx-mote--${kind}" style="--mx:${m.x}%;--my:${m.y}%;--ms:${m.s}px;--md:${m.d}s;--mdel:${m.del}s;--mi:${idx}"></span>`
  ).join('');
}

function buildEffectLayersHtml(effectType) {
  const ambientSweep = `
    <span class="menu-fx-luminous-aura"></span>
    <span class="menu-fx-sunbeam-sweep"></span>
  `;
  switch (effectType) {
    case 'tales_sea':
      return `
        <div class="menu-fx-layer menu-fx-layer--tales" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-sea-glint menu-fx-sea-glint--1"></span>
          <span class="menu-fx-sea-glint menu-fx-sea-glint--2"></span>
          <span class="menu-fx-sea-glint menu-fx-sea-glint--3"></span>
          <span class="menu-fx-breeze-ribbon menu-fx-breeze-ribbon--1"></span>
          ${buildMotes('gold')}
        </div>
      `;
    case 'heraclito_fire':
      return `
        <div class="menu-fx-layer menu-fx-layer--heraclito" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-brazier-glow menu-fx-brazier-glow--left"></span>
          <span class="menu-fx-brazier-glow menu-fx-brazier-glow--right"></span>
          <span class="menu-fx-river-shimmer"></span>
          ${buildMotes('ember')}
        </div>
      `;
    case 'parmenides_zenith':
      return `
        <div class="menu-fx-layer menu-fx-layer--parmenides" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--1"></span>
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--2"></span>
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--3"></span>
          <span class="menu-fx-cloud-drift menu-fx-cloud-drift--1"></span>
          <span class="menu-fx-cloud-drift menu-fx-cloud-drift--2"></span>
          ${buildMotes('silver')}
        </div>
      `;
    case 'anaximandro_cosmos':
      return `
        <div class="menu-fx-layer menu-fx-layer--anaximandro" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-horizon-glow"></span>
          <span class="menu-fx-celestial-halo"></span>
          ${buildMotes('star')}
        </div>
      `;
    case 'anaximenes_wind':
      return `
        <div class="menu-fx-layer menu-fx-layer--anaximenes" aria-hidden="true">
          ${ambientSweep}
          <svg class="menu-fx-wind-svg" viewBox="0 0 600 400" preserveAspectRatio="none" fill="none">
            <path d="M-80 110 Q140 74 340 118 T680 96" class="menu-fx-wind-stream menu-fx-wind-stream--1"/>
            <path d="M-100 185 Q180 152 390 198 T700 174" class="menu-fx-wind-stream menu-fx-wind-stream--2"/>
            <path d="M-60 258 Q190 228 410 266 T680 242" class="menu-fx-wind-stream menu-fx-wind-stream--3"/>
          </svg>
          <span class="menu-fx-cloud-drift menu-fx-cloud-drift--1"></span>
          <span class="menu-fx-cloud-drift menu-fx-cloud-drift--2"></span>
          ${buildMotes('breeze')}
        </div>
      `;
    case 'pitagoras_golden':
      return `
        <div class="menu-fx-layer menu-fx-layer--pitagoras" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--1"></span>
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--2"></span>
          <span class="menu-fx-cypress-sway menu-fx-cypress-sway--left"></span>
          <span class="menu-fx-cypress-sway menu-fx-cypress-sway--right"></span>
          ${buildMotes('gold')}
        </div>
      `;
    case 'empedocles_etna':
      return `
        <div class="menu-fx-layer menu-fx-layer--empedocles" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-etna-plume menu-fx-etna-plume--1"></span>
          <span class="menu-fx-etna-plume menu-fx-etna-plume--2"></span>
          <span class="menu-fx-etna-plume menu-fx-etna-plume--3"></span>
          <span class="menu-fx-sea-glint menu-fx-sea-glint--2"></span>
          ${buildMotes('sicily')}
        </div>
      `;
    case 'anaxagoras_dawn':
      return `
        <div class="menu-fx-layer menu-fx-layer--anaxagoras" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--1"></span>
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--2"></span>
          <span class="menu-fx-breeze-ribbon menu-fx-breeze-ribbon--1"></span>
          ${buildMotes('gold')}
        </div>
      `;
    case 'democrito_abdera':
      return `
        <div class="menu-fx-layer menu-fx-layer--democrito" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-sea-glint menu-fx-sea-glint--1"></span>
          <span class="menu-fx-sea-glint menu-fx-sea-glint--2"></span>
          <span class="menu-fx-breeze-ribbon menu-fx-breeze-ribbon--1"></span>
          ${buildMotes('breeze')}
        </div>
      `;
    case 'protagoras_terrace':
      return `
        <div class="menu-fx-layer menu-fx-layer--protagoras" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--1"></span>
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--2"></span>
          <span class="menu-fx-cloud-drift menu-fx-cloud-drift--1"></span>
          ${buildMotes('sicily')}
        </div>
      `;
    case 'socrates_grove':
      return `
        <div class="menu-fx-layer menu-fx-layer--socrates" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--1"></span>
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--2"></span>
          <span class="menu-fx-breeze-ribbon menu-fx-breeze-ribbon--1"></span>
          ${buildMotes('gold')}
        </div>
      `;
    case 'platon_academy':
      return `
        <div class="menu-fx-layer menu-fx-layer--platon" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--1"></span>
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--2"></span>
          <span class="menu-fx-cloud-drift menu-fx-cloud-drift--1"></span>
          ${buildMotes('silver')}
        </div>
      `;
    case 'aristoteles_lyceum':
      return `
        <div class="menu-fx-layer menu-fx-layer--aristoteles" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--1"></span>
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--2"></span>
          <span class="menu-fx-breeze-ribbon menu-fx-breeze-ribbon--1"></span>
          ${buildMotes('gold')}
        </div>
      `;
    case 'epicuro_garden':
      return `
        <div class="menu-fx-layer menu-fx-layer--epicuro" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-breeze-ribbon menu-fx-breeze-ribbon--1"></span>
          <span class="menu-fx-cloud-drift menu-fx-cloud-drift--1"></span>
          ${buildMotes('breeze')}
        </div>
      `;
    case 'zenon_stoa':
      return `
        <div class="menu-fx-layer menu-fx-layer--zenon" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-sea-glint menu-fx-sea-glint--1"></span>
          <span class="menu-fx-sea-glint menu-fx-sea-glint--2"></span>
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--1"></span>
          ${buildMotes('sicily')}
        </div>
      `;
    case 'master_filosofia':
      return `
        <div class="menu-fx-layer menu-fx-layer--master" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--1"></span>
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--2"></span>
          <span class="menu-fx-zenith-ray menu-fx-zenith-ray--3"></span>
          <span class="menu-fx-cloud-drift menu-fx-cloud-drift--1"></span>
          <span class="menu-fx-sea-glint menu-fx-sea-glint--1"></span>
          ${buildMotes('gold')}
        </div>
      `;
    case 'classic':
    default:
      return `
        <div class="menu-fx-layer menu-fx-layer--classic" aria-hidden="true">
          ${ambientSweep}
          <span class="menu-fx-oblique-beam menu-fx-oblique-beam--1"></span>
          <span class="menu-fx-breeze-ribbon menu-fx-breeze-ribbon--1"></span>
          ${buildMotes('gold')}
        </div>
      `;
  }
}

/**
 * Renderiza el fondo artístico animado completo para #title-bg-art según el tema equipado.
 */
export function renderAnimatedMenuThemeMarkup(themeId = 'archivo_clasico') {
  const theme = getMenuThemeById(themeId);
  const isReward = theme.id !== 'archivo_clasico';
  return `
    <div class="cover-editorial-stage cover-editorial-stage--${theme.effectType}${isReward ? ' cover-editorial-stage--luminous-reward' : ''}" data-menu-theme="${theme.id}" data-reward-theme="${isReward}" style="--menu-theme-accent:${theme.accent};">
      <img class="cover-editorial-stage__img cover-editorial-stage__img--living parallax-layer" data-parallax-depth="0.32" src="${theme.src}" alt="" decoding="async" fetchpriority="high" draggable="false"/>
      ${buildEffectLayersHtml(theme.effectType)}
      <div class="cover-editorial-stage__scrim cover-editorial-stage__scrim--${theme.effectType}"></div>
    </div>
  `;
}
