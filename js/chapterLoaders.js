/**
 * Crónicas del Logos — Pantallas de Carga / Entrada Temáticas por Capítulo (60 FPS)
 * - 7 composiciones únicas con paleta, portada dedicada, micro-frase evocadora y motivo SVG animado
 *   (solo transform, opacity y stroke-dashoffset; fallback estático con Reducir animaciones).
 * - Esperan confirmación explícita del jugador ("Toca o haz clic para iniciar") tras precargar recursos.
 */

export const CHAPTER_LOADER_THEMES = {
  filosofia_cap01_tales: {
    id: 'tales',
    kicker: 'CAPÍTULO I',
    title: 'Tales de Mileto',
    origin: 'Mileto · Jonia',
    phrase: 'El origen líquido y la medida',
    accent: '#59C3D8',
    grad: 'linear-gradient(155deg, #061822 0%, #0E3446 52%, #3D2E16 100%)',
    coverSrc: 'assets/covers/cap01_tales.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--tales" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <ellipse cx="90" cy="88" rx="64" ry="16" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.35" class="lm-ripple lm-ripple--1"/>
        <ellipse cx="90" cy="88" rx="44" ry="11" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.55" class="lm-ripple lm-ripple--2"/>
        <ellipse cx="90" cy="88" rx="22" ry="6" stroke="#F4D37B" stroke-width="1.6" class="lm-ripple lm-ripple--3"/>
        <circle cx="136" cy="24" r="6" fill="#F5D77A" class="lm-pulse"/>
        <line x1="130" y1="29" x2="88" y2="86" stroke="#F5D77A" stroke-width="1.6" stroke-dasharray="90" class="lm-draw-ray"/>
        <line x1="88" y1="36" x2="88" y2="88" stroke="#FAF3E2" stroke-width="2.4"/>
        <line x1="88" y1="88" x2="40" y2="88" stroke="#F5D77A" stroke-width="2" stroke-dasharray="56" class="lm-draw-shadow"/>
        <polygon points="88,36 88,88 40,88" fill="#59C3D8" fill-opacity="0.14"/>
      </svg>`
  },
  fil_02_heraclito: {
    id: 'heraclito',
    kicker: 'CAPÍTULO II',
    title: 'Heráclito de Éfeso',
    origin: 'Éfeso · Jonia',
    phrase: 'El río y el fuego eterno',
    accent: '#F08742',
    grad: 'linear-gradient(155deg, #111226 0%, #3A1D24 52%, #522914 100%)',
    coverSrc: 'assets/covers/cap02_heraclito.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--heraclito" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16 86 C42 72, 66 100, 92 86 C118 72, 142 100, 166 86" stroke="#6FA9D6" stroke-width="2" stroke-dasharray="14 8" class="lm-river-flow"/>
        <path d="M22 98 C48 86, 72 110, 98 98 C124 86, 146 108, 164 98" stroke="#6FA9D6" stroke-width="1.3" stroke-opacity="0.55" stroke-dasharray="12 10" class="lm-river-flow lm-river-flow--slow"/>
        <g class="lm-flame-group">
          <path d="M90 18 C102 36, 114 48, 114 64 C114 78, 103 88, 90 88 C77 88, 66 78, 66 64 C66 53, 73 45, 79 38 C79 48, 84 52, 88 52 C86 41, 87 30, 90 18 Z" fill="#F08742" fill-opacity="0.22" stroke="#F5A65B" stroke-width="2"/>
          <path d="M90 46 C96 54, 101 60, 101 67 C101 73, 96 78, 90 78 C84 78, 79 73, 79 67 C79 60, 84 54, 90 46 Z" fill="#FFE08A" fill-opacity="0.34" stroke="#FFE08A" stroke-width="1.5"/>
        </g>
      </svg>`
  },
  fil_03_parmenides: {
    id: 'parmenides',
    kicker: 'CAPÍTULO III',
    title: 'Parménides de Elea',
    origin: 'Elea · Magna Grecia',
    phrase: 'Lo que es y la apariencia',
    accent: '#A6B8F5',
    grad: 'linear-gradient(155deg, #0A1533 0%, #1C2E5E 54%, #3D382B 100%)',
    coverSrc: 'assets/covers/cap03_parmenides.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--parmenides" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 46 Q40 34 54 48" stroke="#A6B8F5" stroke-width="1.3" class="lm-fade-stroke lm-fade-stroke--1"/>
        <path d="M126 42 Q144 30 160 44" stroke="#A6B8F5" stroke-width="1.3" class="lm-fade-stroke lm-fade-stroke--2"/>
        <path d="M26 78 Q44 90 58 76" stroke="#A6B8F5" stroke-width="1.3" class="lm-fade-stroke lm-fade-stroke--2"/>
        <path d="M124 80 Q142 92 158 78" stroke="#A6B8F5" stroke-width="1.3" class="lm-fade-stroke lm-fade-stroke--1"/>
        <circle cx="90" cy="60" r="34" fill="#FAF3E2" fill-opacity="0.08" stroke="#F7E4B0" stroke-width="2.1"/>
        <ellipse cx="90" cy="60" rx="34" ry="12" stroke="#F7E4B0" stroke-width="1.2" stroke-opacity="0.55"/>
        <ellipse cx="90" cy="60" rx="12" ry="34" stroke="#F7E4B0" stroke-width="1.2" stroke-opacity="0.55"/>
        <circle cx="90" cy="60" r="3.2" fill="#FFF3C8"/>
      </svg>`
  },
  fil_04_anaximandro: {
    id: 'anaximandro',
    kicker: 'CAPÍTULO IV',
    title: 'Anaximandro de Mileto',
    origin: 'Mileto · Jonia',
    phrase: 'Lo ilimitado y el equilibrio',
    accent: '#B69AF2',
    grad: 'linear-gradient(155deg, #070B1E 0%, #1A224B 54%, #3B2B44 100%)',
    coverSrc: 'assets/covers/cap04_anaximandro.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--anaximandro" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="22" y1="60" x2="158" y2="60" stroke="#B69AF2" stroke-width="1.1" stroke-opacity="0.32" stroke-dasharray="3 4"/>
        <g class="lm-orbit-slow">
          <circle cx="90" cy="60" r="40" stroke="#B69AF2" stroke-width="1.4" stroke-dasharray="10 7" stroke-opacity="0.6"/>
          <circle cx="50" cy="60" r="5" fill="#F5CA72"/>
          <circle cx="130" cy="60" r="5" fill="#82B6F2"/>
        </g>
        <g class="lm-orbit-reverse">
          <circle cx="90" cy="60" r="24" stroke="#F5D786" stroke-width="1.5" stroke-dasharray="18 10" stroke-opacity="0.8"/>
        </g>
        <circle cx="90" cy="60" r="8" fill="#B69AF2" fill-opacity="0.24" stroke="#FFF2C2" stroke-width="1.6"/>
      </svg>`
  },
  fil_05_anaximenes: {
    id: 'anaximenes',
    kicker: 'CAPÍTULO V',
    title: 'Anaxímenes de Mileto',
    origin: 'Mileto · Jonia',
    phrase: 'El aliento que transforma',
    accent: '#8AD6E8',
    grad: 'linear-gradient(155deg, #0C2133 0%, #244761 54%, #4B4333 100%)',
    coverSrc: 'assets/covers/cap05_anaximenes.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--anaximenes" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 38 C46 28, 72 48, 102 46" stroke="#BCEAF5" stroke-width="1.5" stroke-dasharray="14 8" class="lm-wind-stream"/>
        <path d="M14 60 C46 52, 76 68, 108 60" stroke="#FAF2DE" stroke-width="2" stroke-dasharray="18 8" class="lm-wind-stream lm-wind-stream--mid"/>
        <path d="M20 82 C48 92, 74 72, 102 74" stroke="#BCEAF5" stroke-width="1.5" stroke-dasharray="14 8" class="lm-wind-stream"/>
        <polygon points="122,42 152,42 162,60 152,78 122,78 112,60" fill="#8AD6E8" fill-opacity="0.2" stroke="#F3E6C8" stroke-width="2" class="lm-condense-form"/>
        <polygon points="130,51 144,51 150,60 144,69 130,69 124,60" fill="#FAF2DE" fill-opacity="0.28" stroke="#8AD6E8" stroke-width="1.4"/>
      </svg>`
  },
  fil_06_pitagoras: {
    id: 'pitagoras',
    kicker: 'CAPÍTULO VI',
    title: 'Pitágoras de Samos',
    origin: 'De Samos a Crotona · Magna Grecia',
    phrase: 'Número, proporción y armonía',
    accent: '#ECC35E',
    grad: 'linear-gradient(155deg, #161F18 0%, #2E3B25 48%, #543F1B 100%)',
    coverSrc: 'assets/covers/cap06_pitagoras.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--pitagoras" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 44 Q90 30 160 44" stroke="#ECC35E" stroke-width="1.5" class="lm-string-vib lm-string-vib--1"/>
        <path d="M20 60 Q90 60 160 60" stroke="#FAF0CF" stroke-width="1.6" class="lm-string-vib lm-string-vib--2"/>
        <path d="M20 76 Q90 90 160 76" stroke="#9CC28B" stroke-width="1.5" class="lm-string-vib lm-string-vib--3"/>
        <polygon points="90,22 126,88 54,88" fill="#ECC35E" fill-opacity="0.12" stroke="#F6DC8C" stroke-width="1.8" stroke-dasharray="230" class="lm-draw-geo"/>
        <circle cx="90" cy="40" r="2.6" fill="#FFF0B8"/>
        <circle cx="81" cy="56" r="2.6" fill="#FFF0B8"/>
        <circle cx="99" cy="56" r="2.6" fill="#FFF0B8"/>
        <circle cx="72" cy="72" r="2.6" fill="#FFF0B8"/>
        <circle cx="90" cy="72" r="2.6" fill="#FFF0B8"/>
        <circle cx="108" cy="72" r="2.6" fill="#FFF0B8"/>
      </svg>`
  },
  fil_07_empedocles: {
    id: 'empedocles',
    kicker: 'CAPÍTULO VII',
    title: 'Empédocles de Agrigento',
    origin: 'Agrigento · Sicilia',
    phrase: 'Cuatro raíces, unión y discordia',
    accent: '#E68663',
    grad: 'linear-gradient(155deg, #0F252E 0%, #3E2620 52%, #59331B 100%)',
    coverSrc: 'assets/covers/cap07_empedocles.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--empedocles" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="90" cy="60" r="34" stroke="#F5C784" stroke-width="1.2" stroke-opacity="0.34" stroke-dasharray="4 4"/>
        <g class="lm-roots-cycle">
          <g class="lm-root-top"><circle cx="90" cy="26" r="7.5" fill="#F08742" fill-opacity="0.36" stroke="#FFB274" stroke-width="1.8"/></g>
          <g class="lm-root-right"><circle cx="124" cy="60" r="7.5" fill="#7ED3E6" fill-opacity="0.36" stroke="#BCEAF5" stroke-width="1.8"/></g>
          <g class="lm-root-bottom"><circle cx="90" cy="94" r="7.5" fill="#46B8C4" fill-opacity="0.36" stroke="#8CE4EE" stroke-width="1.8"/></g>
          <g class="lm-root-left"><circle cx="56" cy="60" r="7.5" fill="#C98A5B" fill-opacity="0.36" stroke="#ECC097" stroke-width="1.8"/></g>
        </g>
        <polygon points="90,48 102,60 90,72 78,60" fill="#F7D788" fill-opacity="0.24" stroke="#FFE7A6" stroke-width="1.6"/>
      </svg>`
  },
  fil_08_anaxagoras: {
    id: 'anaxagoras',
    kicker: 'CAPÍTULO VIII',
    title: 'Anaxágoras de Clazomenai',
    origin: 'Atenas · Siglo V a. C. (Origen: Clazomenai)',
    phrase: 'Las semillas y la mente ordenadora',
    accent: '#7CA3EB',
    grad: 'linear-gradient(155deg, #0B1930 0%, #1C355A 52%, #594420 100%)',
    coverSrc: 'assets/covers/cap08_anaxagoras.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--anaxagoras" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="lm-orbit-slow">
          <circle cx="90" cy="60" r="42" stroke="#7CA3EB" stroke-width="1.4" stroke-dasharray="10 7" stroke-opacity="0.65"/>
          <circle cx="90" cy="18" r="3.4" fill="#F7D788"/>
          <circle cx="132" cy="60" r="3.4" fill="#8CD6F2"/>
          <circle cx="90" cy="102" r="3.4" fill="#F7D788"/>
          <circle cx="48" cy="60" r="3.4" fill="#8CD6F2"/>
        </g>
        <circle cx="90" cy="60" r="24" fill="#7CA3EB" fill-opacity="0.14" stroke="#F7DF9A" stroke-width="1.8"/>
        <path d="M90 42 C99 52, 99 68, 90 78 C81 68, 81 52, 90 42 Z" fill="#FFE69A" fill-opacity="0.28" stroke="#FFF2C4" stroke-width="1.6"/>
        <circle cx="90" cy="60" r="3.2" fill="#FFFFFF"/>
      </svg>`
  },
  fil_09_democrito: {
    id: 'democrito',
    kicker: 'CAPÍTULO IX',
    title: 'Demócrito de Abdera',
    origin: 'Abdera · Siglo V a. C. (Costa norte del Egeo)',
    phrase: 'Átomos indivisibles en el vacío y serenidad',
    accent: '#42A8B8',
    grad: 'linear-gradient(155deg, #0A2030 0%, #194A5E 52%, #594828 100%)',
    coverSrc: 'assets/covers/cap09_democrito.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--democrito" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="lm-orbit-slow">
          <ellipse cx="90" cy="60" rx="44" ry="18" transform="rotate(-28 90 60)" stroke="#5EC8DA" stroke-width="1.4" stroke-opacity="0.72"/>
          <ellipse cx="90" cy="60" rx="44" ry="18" transform="rotate(28 90 60)" stroke="#F5DA8A" stroke-width="1.4" stroke-opacity="0.72"/>
          <circle cx="52" cy="40" r="3.2" fill="#F5DA8A"/>
          <circle cx="128" cy="80" r="3.2" fill="#5EC8DA"/>
        </g>
        <polygon points="90,42 106,51 106,69 90,78 74,69 74,51" fill="#42A8B8" fill-opacity="0.22" stroke="#FFF0BE" stroke-width="1.6"/>
        <circle cx="90" cy="60" r="3.4" fill="#FFFFFF"/>
      </svg>`
  },
  fil_10_protagoras: {
    id: 'protagoras',
    kicker: 'CAPÍTULO X',
    title: 'Protágoras de Abdera',
    origin: 'Atenas · Siglo V a. C. (Origen: Abdera)',
    phrase: 'La medida humana, la palabra y el pórtico',
    accent: '#D47C52',
    grad: 'linear-gradient(155deg, #24131B 0%, #5B2E26 52%, #7D5830 100%)',
    coverSrc: 'assets/covers/cap10_protagoras.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--protagoras" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="90" cy="60" r="42" stroke="#D47C52" stroke-width="1.2" stroke-dasharray="6 5" stroke-opacity="0.55"/>
        <line x1="90" y1="26" x2="90" y2="90" stroke="#F5DA8A" stroke-width="1.8"/>
        <line x1="54" y1="42" x2="126" y2="42" stroke="#FFF0BE" stroke-width="1.8"/>
        <path d="M54 42 L44 66 H64 Z M126 42 L116 66 H136 Z" stroke="#E89D72" stroke-width="1.3"/>
        <path d="M43 66 Q54 75 65 66 Z M115 66 Q126 75 137 66 Z" fill="#E89D72" fill-opacity="0.34" stroke="#FFF0BE" stroke-width="1.2"/>
        <line x1="72" y1="90" x2="108" y2="90" stroke="#F5DA8A" stroke-width="2"/>
      </svg>`
  },
  fil_11_socrates: {
    id: 'socrates',
    kicker: 'CAPÍTULO XI',
    title: 'Sócrates',
    origin: 'Atenas · Siglo V a. C. (Ágora clásica)',
    phrase: 'El examen honesto y el cuidado del alma',
    accent: '#C9A449',
    grad: 'linear-gradient(155deg, #121D1E 0%, #2C4234 52%, #6E5929 100%)',
    coverSrc: 'assets/covers/cap11_socrates.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--socrates" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="lm-orbit-slow">
          <circle cx="90" cy="60" r="42" stroke="#C9A449" stroke-width="1.3" stroke-dasharray="5 5" stroke-opacity="0.65"/>
        </g>
        <polygon points="90,22 97,52 128,60 97,68 90,98 83,68 52,60 83,52" fill="#E8C962" fill-opacity="0.22" stroke="#FFF2C4" stroke-width="1.5"/>
        <circle cx="90" cy="60" r="6" fill="#182420" stroke="#F5DA8A" stroke-width="1.6"/>
        <circle cx="90" cy="60" r="2.6" fill="#FFFFFF"/>
      </svg>`
  },
  fil_12_platon: {
    id: 'platon',
    kicker: 'CAPÍTULO XII',
    title: 'Platón',
    origin: 'Atenas · Siglo IV a. C. (Academia)',
    phrase: 'El compás, las Ideas y la armonía del alma',
    accent: '#768AD6',
    grad: 'linear-gradient(155deg, #0D1730 0%, #243866 52%, #594B2A 100%)',
    coverSrc: 'assets/covers/cap12_platon.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--platon" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="lm-orbit-slow">
          <circle cx="90" cy="60" r="42" stroke="#768AD6" stroke-width="1.3" stroke-dasharray="6 5" stroke-opacity="0.65"/>
        </g>
        <polygon points="90,22 124,82 56,82" fill="#768AD6" fill-opacity="0.2" stroke="#FFF0BE" stroke-width="1.6"/>
        <circle cx="90" cy="62" r="14" stroke="#F5DA8A" stroke-width="1.4"/>
        <circle cx="90" cy="62" r="3" fill="#FFFFFF"/>
      </svg>`
  },
  fil_13_aristoteles: {
    id: 'aristoteles',
    kicker: 'CAPÍTULO XIII',
    title: 'Aristóteles de Estagira',
    origin: 'Atenas · Siglo IV a. C. (Liceo · Origen: Estagira)',
    phrase: 'Observación, causas reales y el justo medio',
    accent: '#CE924A',
    grad: 'linear-gradient(155deg, #24180D 0%, #5B3C1E 52%, #7D6234 100%)',
    coverSrc: 'assets/covers/cap13_aristoteles.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--aristoteles" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="90" cy="60" r="40" stroke="#CE924A" stroke-width="1.3" stroke-dasharray="5 4" stroke-opacity="0.68"/>
        <line x1="48" y1="60" x2="132" y2="60" stroke="#FFF0BE" stroke-width="1.7"/>
        <line x1="90" y1="22" x2="90" y2="98" stroke="#F5DA8A" stroke-width="1.4"/>
        <circle cx="90" cy="60" r="16" fill="#CE924A" fill-opacity="0.22" stroke="#FFF0BE" stroke-width="1.6"/>
        <circle cx="90" cy="60" r="3.4" fill="#FFFFFF"/>
      </svg>`
  },
  fil_14_epicuro: {
    id: 'epicuro',
    kicker: 'CAPÍTULO XIV',
    title: 'Epicuro',
    origin: 'Atenas · Siglos IV–III a. C. (El Jardín · Origen: Samos)',
    phrase: 'El Jardín, la sencillez y la serenidad del ánimo',
    accent: '#6AA878',
    grad: 'linear-gradient(155deg, #0E2218 0%, #245238 52%, #5C6432 100%)',
    coverSrc: 'assets/covers/cap14_epicuro.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--epicuro" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="90" cy="60" r="42" stroke="#6AA878" stroke-width="1.3" stroke-opacity="0.6"/>
        <path d="M90 26 C110 44, 110 76, 90 94 C70 76, 70 44, 90 26 Z" fill="#6AA878" fill-opacity="0.24" stroke="#FFF0BE" stroke-width="1.5"/>
        <line x1="90" y1="30" x2="90" y2="90" stroke="#F5DA8A" stroke-width="1.4"/>
        <circle cx="90" cy="60" r="3.2" fill="#FFFFFF"/>
      </svg>`
  },
  fil_15_zenon: {
    id: 'zenon',
    kicker: 'CAPÍTULO XV',
    title: 'Zenón de Citio',
    origin: 'Atenas · Siglos IV–III a. C. (Stoa Poikile · Origen: Citio)',
    phrase: 'El Pórtico Pintado, la razón y la firmeza serena',
    accent: '#B26858',
    grad: 'linear-gradient(155deg, #241214 0%, #592A26 52%, #755632 100%)',
    coverSrc: 'assets/covers/cap15_zenon.jpg',
    motifSvg: `
      <svg class="loader-motif-svg loader-motif-svg--zenon" viewBox="0 0 180 120" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="56" y="26" width="68" height="68" stroke="#B26858" stroke-width="1.4" stroke-opacity="0.65"/>
        <polygon points="90,18 132,60 90,102 48,60" fill="#B26858" fill-opacity="0.22" stroke="#FFF0BE" stroke-width="1.6"/>
        <circle cx="90" cy="60" r="10" stroke="#F5DA8A" stroke-width="1.5"/>
        <circle cx="90" cy="60" r="3" fill="#FFFFFF"/>
      </svg>`
  }
};

export function getChapterLoaderTheme(chapterId, fallbackChapter = null) {
  if (chapterId && CHAPTER_LOADER_THEMES[chapterId]) {
    return CHAPTER_LOADER_THEMES[chapterId];
  }
  const title = (fallbackChapter && (fallbackChapter.autorNombre || fallbackChapter.titulo)) || 'Crónica del Logos';
  return {
    id: 'default',
    kicker: 'CAPÍTULO',
    title,
    origin: (fallbackChapter && fallbackChapter.epoca) || 'Antigüedad',
    phrase: 'El despertar de la razón',
    accent: '#D4AF37',
    grad: 'linear-gradient(155deg, #0D192B 0%, #1D3554 55%, #5C4924 100%)',
    coverSrc: 'assets/covers/title_hero.jpg',
    motifSvg: CHAPTER_LOADER_THEMES.filosofia_cap01_tales.motifSvg
  };
}
