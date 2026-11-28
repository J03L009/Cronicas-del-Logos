/**
 * Crónicas del Logos — Retratos Ilustrados con Acabado Pictórico Cálido (SVG Puro)
 * + Presentaciones Únicas y Atmósferas Cálidas por Capítulo
 *
 * Dirección de arte:
 * - Trazos finos y cálidos en sepia/siena (sin contornos negros duros ni recuadros)
 * - Proporciones anatómicas individualizadas por pensador (pómulos, mandíbula, cuello y hombros)
 * - Volumen pictórico con sombreado suave difuminado (feGaussianBlur), calidez subcutánea (SSS),
 *   iluminación cálida de llave dorada y luz de borde envolvente
 * - Ojos expresivos con iris radial luminoso, brillo doble y párpados animables (.rig-eyelids)
 * - Sincronización labial nativa (.rig-mouth--half | open | wide) y 5 expresiones (data-expr)
 */

export const VALID_EXPRESSIONS = ['serio', 'reflexivo', 'divertido', 'desafiante', 'solemne'];

export function normalizeExpression(raw) {
  const key = String(raw || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (VALID_EXPRESSIONS.includes(key)) return key;
  if (key.includes('desaf') || key.includes('enoj') || key.includes('firme')) return 'desafiante';
  if (key.includes('divert') || key.includes('sonri') || key.includes('alegr')) return 'divertido';
  if (key.includes('reflex') || key.includes('pensa') || key.includes('duda')) return 'reflexivo';
  if (key.includes('solemn') || key.includes('grave') || key.includes('sabi')) return 'solemne';
  return 'serio';
}

export const CHAPTER_VISUAL_THEMES = {
  filosofia_cap01_tales: {
    id: 'tales',
    epigraph: 'Mileto, Jonia · Siglo VI a. C.',
    kicker: 'CAPÍTULO I · AGUA, SOMBRA Y RAZÓN',
    title: 'Tales de Mileto',
    tagline: 'El hombre que miró el agua y midió el cielo',
    accent: '#6CC4DF',
    secondary: '#F5D076',
    surfaceDeep: '#10202E',
    surfaceMid: '#1C3649',
    stageTint: 'radial-gradient(ellipse at 28% 22%, rgba(255, 212, 134, 0.28), rgba(108, 196, 223, 0.16) 46%, transparent 78%), linear-gradient(180deg, rgba(245, 198, 108, 0.08) 0%, transparent 55%)',
    introGrad: 'linear-gradient(155deg, #0D2234 0%, #1B4A63 42%, #47686D 72%, #9A7138 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mtTalesSun" cx="30%" cy="24%" r="58%">
            <stop offset="0%" stop-color="#FFE29A" stop-opacity="0.46"/>
            <stop offset="52%" stop-color="#6CC4DF" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#0D2234" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="430" height="844" fill="url(#mtTalesSun)"/>
        <g fill="none" stroke-linecap="round">
          <circle cx="215" cy="276" r="176" stroke="#A6E4F7" stroke-opacity="0.22" stroke-width="1.1" stroke-dasharray="5 8"/>
          <circle cx="215" cy="276" r="130" stroke="#F5D076" stroke-opacity="0.34" stroke-width="1.3"/>
          <polygon points="215,128 338,342 92,342" stroke="#F5D076" stroke-opacity="0.26" stroke-width="1.2"/>
          <path d="M-10 632 Q108 592 215 628 Q322 664 440 620" stroke="#98DCF0" stroke-width="1.8" stroke-opacity="0.38"/>
          <path d="M-10 672 Q108 636 215 668 Q322 700 440 660" stroke="#F5D076" stroke-width="1.4" stroke-opacity="0.34"/>
        </g>
      </svg>`
  },
  fil_02_heraclito: {
    id: 'heraclito',
    epigraph: 'Éfeso, Jonia · c. 535 – 475 a. C.',
    kicker: 'CAPÍTULO II · FUEGO, DEVENIR Y LOGOS',
    title: 'Heráclito de Éfeso',
    tagline: 'La armonía oculta dentro de la tensión viva',
    accent: '#F28B49',
    secondary: '#FFD07A',
    surfaceDeep: '#241311',
    surfaceMid: '#3C1E19',
    stageTint: 'radial-gradient(ellipse at 32% 24%, rgba(255, 186, 98, 0.30), rgba(242, 139, 73, 0.18) 48%, transparent 78%), linear-gradient(180deg, rgba(255, 162, 76, 0.09) 0%, transparent 58%)',
    introGrad: 'linear-gradient(155deg, #210D0E 0%, #5B2217 42%, #9E4322 75%, #D9843B 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mtHeraGlow" cx="50%" cy="32%" r="58%">
            <stop offset="0%" stop-color="#FFD27D" stop-opacity="0.44"/>
            <stop offset="55%" stop-color="#E56F2E" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#210D0E" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="430" height="844" fill="url(#mtHeraGlow)"/>
        <g fill="none" stroke-linecap="round">
          <path d="M40 286 Q215 162 390 286" stroke="#FFD07A" stroke-opacity="0.36" stroke-width="2"/>
          <line x1="40" y1="286" x2="390" y2="286" stroke="#F28B49" stroke-opacity="0.3" stroke-width="1.1" stroke-dasharray="6 5"/>
          <path d="M-20 622 Q110 562 220 620 Q330 678 450 606" stroke="#F28B49" stroke-opacity="0.42" stroke-width="2.2"/>
          <path d="M-20 666 Q120 608 230 662 Q340 716 450 654" stroke="#FFD07A" stroke-opacity="0.32" stroke-width="1.5"/>
        </g>
        <g fill="#FFD48A" opacity="0.62">
          <circle cx="94" cy="210" r="2.2"/><circle cx="332" cy="184" r="2.8"/><circle cx="290" cy="390" r="2.1"/>
          <circle cx="118" cy="430" r="2.4"/><circle cx="352" cy="510" r="1.9"/><circle cx="72" cy="540" r="2.2"/>
        </g>
      </svg>`
  },
  fil_03_parmenides: {
    id: 'parmenides',
    epigraph: 'Elea, Magna Grecia · c. 515 – 450 a. C.',
    kicker: 'CAPÍTULO III · EL SER Y LA VERDAD',
    title: 'Parménides de Elea',
    tagline: 'La vía firme de la razón frente a las apariencias',
    accent: '#9EACF2',
    secondary: '#F5DFAA',
    surfaceDeep: '#16192E',
    surfaceMid: '#262B4D',
    stageTint: 'radial-gradient(ellipse at 36% 22%, rgba(250, 224, 168, 0.28), rgba(158, 172, 242, 0.16) 50%, transparent 78%), linear-gradient(180deg, rgba(245, 220, 168, 0.08) 0%, transparent 56%)',
    introGrad: 'linear-gradient(155deg, #141834 0%, #2B3466 44%, #57598A 74%, #A98E67 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mtParmGlow" cx="50%" cy="28%" r="56%">
            <stop offset="0%" stop-color="#FFF0C4" stop-opacity="0.42"/>
            <stop offset="56%" stop-color="#9EACF2" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#141834" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="430" height="844" fill="url(#mtParmGlow)"/>
        <g fill="none" stroke="#EAE4D8" stroke-opacity="0.26">
          <circle cx="215" cy="292" r="146" stroke-width="1.5"/>
          <ellipse cx="215" cy="292" rx="146" ry="48" stroke="#F5DFAA" stroke-opacity="0.38" stroke-width="1.2"/>
          <ellipse cx="215" cy="292" rx="48" ry="146" stroke-opacity="0.22" stroke-width="1"/>
          <polygon points="40,602 215,548 390,602" stroke="#F5DFAA" stroke-opacity="0.34" stroke-width="1.3"/>
        </g>
      </svg>`
  },
  fil_04_anaximandro: {
    id: 'anaximandro',
    epigraph: 'Mileto, Jonia · c. 610 – 546 a. C.',
    kicker: 'CAPÍTULO IV · LO ÁPEIRON Y EL TIEMPO',
    title: 'Anaximandro de Mileto',
    tagline: 'El horizonte sin límites y el equilibrio del cosmos',
    accent: '#58D2BE',
    secondary: '#F2D384',
    surfaceDeep: '#0E2324',
    surfaceMid: '#183C3B',
    stageTint: 'radial-gradient(ellipse at 32% 24%, rgba(242, 211, 132, 0.26), rgba(88, 210, 190, 0.16) 50%, transparent 78%), linear-gradient(180deg, rgba(242, 211, 132, 0.08) 0%, transparent 56%)',
    introGrad: 'linear-gradient(155deg, #0B2022 0%, #174B4A 44%, #35766C 74%, #9E8245 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mtAnaxGlow" cx="50%" cy="28%" r="58%">
            <stop offset="0%" stop-color="#FFE6A8" stop-opacity="0.4"/>
            <stop offset="56%" stop-color="#58D2BE" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#0B2022" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="430" height="844" fill="url(#mtAnaxGlow)"/>
        <g fill="none">
          <circle cx="215" cy="300" r="196" stroke="#8CF0DF" stroke-opacity="0.22" stroke-width="1.1" stroke-dasharray="4 8"/>
          <circle cx="215" cy="300" r="138" stroke="#F2D384" stroke-opacity="0.34" stroke-width="1.3"/>
          <ellipse cx="215" cy="300" rx="186" ry="56" transform="rotate(-22 215 300)" stroke="#8CF0DF" stroke-opacity="0.28" stroke-width="1.2"/>
          <ellipse cx="215" cy="300" rx="186" ry="56" transform="rotate(22 215 300)" stroke="#F2D384" stroke-opacity="0.26" stroke-width="1.1"/>
        </g>
      </svg>`
  },
  fil_05_anaximenes: {
    id: 'anaximenes',
    epigraph: 'Mileto, Jonia · c. 585 – 525 a. C.',
    kicker: 'CAPÍTULO V · AIRE Y METAMORFOSIS',
    title: 'Anaxímenes de Mileto',
    tagline: 'Rarefacción, condensación y el aliento del mundo',
    accent: '#7ACAF2',
    secondary: '#FFE2A8',
    surfaceDeep: '#112234',
    surfaceMid: '#1E3C59',
    stageTint: 'radial-gradient(ellipse at 30% 20%, rgba(255, 224, 166, 0.28), rgba(122, 202, 242, 0.16) 50%, transparent 78%), linear-gradient(180deg, rgba(255, 224, 166, 0.08) 0%, transparent 56%)',
    introGrad: 'linear-gradient(155deg, #0E2238 0%, #1F5178 44%, #4D88A8 74%, #BA9662 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mtAirGlow" cx="38%" cy="24%" r="58%">
            <stop offset="0%" stop-color="#FFF0C4" stop-opacity="0.45"/>
            <stop offset="56%" stop-color="#7ACAF2" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0E2238" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="430" height="844" fill="url(#mtAirGlow)"/>
        <g fill="none" stroke-linecap="round">
          <path d="M-20 220 Q110 140 230 212 Q335 272 450 184" stroke="#E0F4FF" stroke-opacity="0.34" stroke-width="2.1"/>
          <path d="M-20 296 Q130 220 250 288 Q355 344 450 264" stroke="#7ACAF2" stroke-opacity="0.34" stroke-width="1.6"/>
          <path d="M-20 620 Q120 554 240 618 Q350 676 450 598" stroke="#FFE2A8" stroke-opacity="0.34" stroke-width="1.5"/>
        </g>
      </svg>`
  },
  fil_06_pitagoras: {
    id: 'pitagoras',
    epigraph: 'De Samos a Crotona · c. 570 – 495 a. C.',
    kicker: 'CAPÍTULO VI · NÚMERO Y ARMONÍA',
    title: 'Pitágoras de Samos',
    tagline: 'La proporción musical que ordena el universo',
    accent: '#EBBF4B',
    secondary: '#F9E19B',
    surfaceDeep: '#211529',
    surfaceMid: '#372344',
    stageTint: 'radial-gradient(ellipse at 36% 24%, rgba(255, 218, 122, 0.30), rgba(197, 146, 232, 0.14) 52%, transparent 78%), linear-gradient(180deg, rgba(255, 212, 114, 0.09) 0%, transparent 56%)',
    introGrad: 'linear-gradient(155deg, #1E1128 0%, #4A285B 42%, #824F62 74%, #CC9634 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mtPitaGlow" cx="50%" cy="28%" r="58%">
            <stop offset="0%" stop-color="#FFE69A" stop-opacity="0.46"/>
            <stop offset="56%" stop-color="#C592E8" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#1E1128" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="430" height="844" fill="url(#mtPitaGlow)"/>
        <g fill="none" stroke="#F8DE8A" stroke-opacity="0.34">
          <polygon points="215,152 344,376 86,376" stroke-width="1.6"/>
          <circle cx="215" cy="300" r="148" stroke-width="1.1" stroke-dasharray="4 6"/>
          <path d="M0 612 Q108 584 215 612 Q322 640 430 612" stroke-width="1.6"/>
          <path d="M0 652 Q215 610 430 652" stroke="#E2BAFA" stroke-opacity="0.34" stroke-width="1.4"/>
        </g>
      </svg>`
  },
  fil_07_empedocles: {
    id: 'empedocles',
    epigraph: 'Agrigento, Sicilia · c. 495 – 435 a. C.',
    kicker: 'CAPÍTULO VII · LAS CUATRO RAÍCES',
    title: 'Empédocles de Agrigento',
    tagline: 'Fuego, aire, tierra y agua unidos por Amor y Odio',
    accent: '#EC8964',
    secondary: '#FAD37C',
    surfaceDeep: '#281417',
    surfaceMid: '#432125',
    stageTint: 'radial-gradient(ellipse at 34% 24%, rgba(255, 206, 124, 0.30), rgba(236, 137, 100, 0.18) 50%, transparent 78%), linear-gradient(180deg, rgba(255, 186, 110, 0.09) 0%, transparent 56%)',
    introGrad: 'linear-gradient(155deg, #271015 0%, #682826 42%, #AA4F34 74%, #DC904A 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mtEmpGlow" cx="50%" cy="28%" r="58%">
            <stop offset="0%" stop-color="#FFE09E" stop-opacity="0.46"/>
            <stop offset="56%" stop-color="#EC8964" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#271015" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="430" height="844" fill="url(#mtEmpGlow)"/>
        <g fill="none">
          <circle cx="215" cy="300" r="154" stroke="#FAD37C" stroke-opacity="0.34" stroke-width="1.4"/>
          <circle cx="215" cy="300" r="112" stroke="#EC8964" stroke-opacity="0.36" stroke-width="1.1" stroke-dasharray="6 5"/>
          <circle cx="215" cy="146" r="17" fill="#E87434" fill-opacity="0.34" stroke="#FAD37C"/>
          <circle cx="369" cy="300" r="17" fill="#6BB6DF" fill-opacity="0.34" stroke="#D2EEFC"/>
          <circle cx="215" cy="454" r="17" fill="#52B088" fill-opacity="0.34" stroke="#BCF2DA"/>
          <circle cx="61" cy="300" r="17" fill="#CF944A" fill-opacity="0.34" stroke="#F6DBA6"/>
        </g>
      </svg>`
  },
  fil_08_anaxagoras: {
    id: 'anaxagoras',
    epigraph: 'Atenas · Siglo V a. C. (Origen: Clazomenai)',
    kicker: 'CAPÍTULO VIII · LAS SEMILLAS Y EL NOUS',
    title: 'Anaxágoras de Clazomenai',
    tagline: 'Todo está en todo y el Nous ordena el cosmos',
    accent: '#7CA3EB',
    secondary: '#F5DA8A',
    surfaceDeep: '#101B2E',
    surfaceMid: '#1E3150',
    stageTint: 'radial-gradient(ellipse at 32% 22%, rgba(250, 224, 152, 0.28), rgba(124, 163, 235, 0.16) 50%, transparent 78%), linear-gradient(180deg, rgba(245, 218, 138, 0.08) 0%, transparent 56%)',
    introGrad: 'linear-gradient(155deg, #0E1B33 0%, #24406E 46%, #5C6B85 76%, #BD9B56 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mtAnaxgGlow" cx="50%" cy="28%" r="58%">
            <stop offset="0%" stop-color="#FFE7A2" stop-opacity="0.44"/>
            <stop offset="56%" stop-color="#7CA3EB" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0E1B33" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="430" height="844" fill="url(#mtAnaxgGlow)"/>
        <g fill="none">
          <circle cx="215" cy="294" r="154" stroke="#7CA3EB" stroke-opacity="0.34" stroke-width="1.3" stroke-dasharray="6 6"/>
          <circle cx="215" cy="294" r="96" stroke="#F5DA8A" stroke-opacity="0.4" stroke-width="1.5"/>
          <path d="M215 224 C245 256, 245 332, 215 364 C185 332, 185 256, 215 224 Z" fill="#F5DA8A" fill-opacity="0.16" stroke="#FFF2C4" stroke-width="1.4"/>
        </g>
      </svg>`
  },
  fil_09_democrito: {
    id: 'democrito',
    epigraph: 'Abdera · Siglo V a. C. (Costa del Egeo)',
    kicker: 'CAPÍTULO IX · ÁTOMOS Y VACÍO',
    title: 'Demócrito de Abdera',
    tagline: 'Átomos indivisibles en el vacío y serenidad del ánimo',
    accent: '#42A8B8',
    secondary: '#F5DA8A',
    surfaceDeep: '#0B1E2B',
    surfaceMid: '#183C4F',
    stageTint: 'radial-gradient(ellipse at 36% 24%, rgba(124, 222, 238, 0.24), rgba(245, 218, 138, 0.14) 52%, transparent 78%)',
    introGrad: 'linear-gradient(155deg, #0A2030 0%, #1C4F64 48%, #4F7D85 78%, #C4A258 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none">
          <ellipse cx="215" cy="294" rx="146" ry="58" transform="rotate(-28 215 294)" stroke="#5EC8DA" stroke-opacity="0.34" stroke-width="1.4"/>
          <ellipse cx="215" cy="294" rx="146" ry="58" transform="rotate(28 215 294)" stroke="#F5DA8A" stroke-opacity="0.36" stroke-width="1.4"/>
          <circle cx="215" cy="294" r="24" fill="#42A8B8" fill-opacity="0.18" stroke="#FFF0BE" stroke-width="1.4"/>
        </g>
      </svg>`
  },
  fil_10_protagoras: {
    id: 'protagoras',
    epigraph: 'Atenas · Siglo V a. C. (Origen: Abdera)',
    kicker: 'CAPÍTULO X · LA MEDIDA HUMANA',
    title: 'Protágoras de Abdera',
    tagline: 'Perspectiva humana, palabra y deliberación en el pórtico',
    accent: '#D47C52',
    secondary: '#F5DA8A',
    surfaceDeep: '#21131A',
    surfaceMid: '#4A2823',
    stageTint: 'radial-gradient(ellipse at 34% 24%, rgba(242, 168, 118, 0.24), rgba(232, 201, 98, 0.14) 52%, transparent 78%)',
    introGrad: 'linear-gradient(155deg, #24131B 0%, #5B2E26 48%, #8F5B3C 78%, #D6A868 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none" stroke="#F5DA8A" stroke-opacity="0.34">
          <circle cx="215" cy="294" r="142" stroke-width="1.2" stroke-dasharray="6 6"/>
          <line x1="215" y1="184" x2="215" y2="396" stroke-width="1.6"/>
          <line x1="115" y1="240" x2="315" y2="240" stroke-width="1.6"/>
        </g>
      </svg>`
  },
  fil_11_socrates: {
    id: 'socrates',
    epigraph: 'Atenas · Siglo V a. C. (Ágora clásica)',
    kicker: 'CAPÍTULO XI · LA BRÚJULA DEL ÁGORA',
    title: 'Sócrates',
    tagline: 'El examen honesto, la mayéutica y el cuidado del alma',
    accent: '#C9A449',
    secondary: '#9AC284',
    surfaceDeep: '#121C1D',
    surfaceMid: '#26382E',
    stageTint: 'radial-gradient(ellipse at 36% 24%, rgba(245, 218, 138, 0.26), rgba(146, 188, 124, 0.14) 52%, transparent 78%)',
    introGrad: 'linear-gradient(155deg, #121D1E 0%, #2C4234 48%, #5D6A44 78%, #C9A449 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none">
          <circle cx="215" cy="294" r="148" stroke="#C9A449" stroke-opacity="0.34" stroke-width="1.3" stroke-dasharray="6 5"/>
          <polygon points="215,174 236,272 335,294 236,316 215,414 194,316 95,294 194,272" fill="#E8C962" fill-opacity="0.14" stroke="#FFF2C4" stroke-opacity="0.4" stroke-width="1.4"/>
        </g>
      </svg>`
  },
  fil_12_platon: {
    id: 'platon',
    epigraph: 'Atenas · Siglo IV a. C. (Academia)',
    kicker: 'CAPÍTULO XII · EL COMPÁS Y LA IDEA',
    title: 'Platón',
    tagline: 'Ideas estables, diálogo racional y armonía del alma',
    accent: '#768AD6',
    secondary: '#F5DA8A',
    surfaceDeep: '#101830',
    surfaceMid: '#23345E',
    stageTint: 'radial-gradient(ellipse at 36% 24%, rgba(164, 188, 252, 0.24), rgba(245, 218, 138, 0.14) 52%, transparent 78%)',
    introGrad: 'linear-gradient(155deg, #0D1730 0%, #243866 48%, #54668E 78%, #C4A862 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none">
          <circle cx="215" cy="294" r="146" stroke="#768AD6" stroke-opacity="0.34" stroke-width="1.3"/>
          <polygon points="215,176 318,354 112,354" fill="#768AD6" fill-opacity="0.14" stroke="#FFF0BE" stroke-opacity="0.4" stroke-width="1.4"/>
        </g>
      </svg>`
  },
  fil_13_aristoteles: {
    id: 'aristoteles',
    epigraph: 'Atenas · Siglo IV a. C. (Liceo · Origen: Estagira)',
    kicker: 'CAPÍTULO XIII · EL EJE Y EL JUSTO MEDIO',
    title: 'Aristóteles de Estagira',
    tagline: 'Observación de la naturaleza, causas reales y hábitos de virtud',
    accent: '#CE924A',
    secondary: '#F5DA8A',
    surfaceDeep: '#22170E',
    surfaceMid: '#4C331A',
    stageTint: 'radial-gradient(ellipse at 36% 24%, rgba(242, 190, 118, 0.24), rgba(245, 218, 138, 0.14) 52%, transparent 78%)',
    introGrad: 'linear-gradient(155deg, #24180D 0%, #5B3C1E 48%, #88653A 78%, #D6AE68 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none" stroke="#F5DA8A" stroke-opacity="0.34">
          <circle cx="215" cy="294" r="144" stroke-width="1.3"/>
          <line x1="86" y1="294" x2="344" y2="294" stroke-width="1.6"/>
          <line x1="215" y1="166" x2="215" y2="422" stroke-width="1.4"/>
        </g>
      </svg>`
  },
  fil_14_epicuro: {
    id: 'epicuro',
    epigraph: 'Atenas · Siglos IV–III a. C. (El Jardín · Origen: Samos)',
    kicker: 'CAPÍTULO XIV · EL JARDÍN Y LA CALMA',
    title: 'Epicuro',
    tagline: 'Deseos naturales, amistad y serenidad del ánimo',
    accent: '#6AA878',
    secondary: '#F5DA8A',
    surfaceDeep: '#0E2017',
    surfaceMid: '#214933',
    stageTint: 'radial-gradient(ellipse at 36% 24%, rgba(146, 212, 162, 0.24), rgba(245, 218, 138, 0.14) 52%, transparent 78%)',
    introGrad: 'linear-gradient(155deg, #0E2218 0%, #245238 48%, #4F7D56 78%, #C4B464 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none">
          <circle cx="215" cy="294" r="146" stroke="#6AA878" stroke-opacity="0.34" stroke-width="1.3"/>
          <path d="M215 186 C268 238, 268 350, 215 402 C162 350, 162 238, 215 186 Z" fill="#6AA878" fill-opacity="0.16" stroke="#FFF0BE" stroke-opacity="0.38" stroke-width="1.4"/>
        </g>
      </svg>`
  },
  fil_15_zenon: {
    id: 'zenon',
    epigraph: 'Atenas · Siglos IV–III a. C. (Stoa Poikile · Origen: Citio)',
    kicker: 'CAPÍTULO XV · EL PÓRTICO Y EL FRENO',
    title: 'Zenón de Citio',
    tagline: 'Razón, dominio del juicio y firmeza serena en la Stoa',
    accent: '#B26858',
    secondary: '#F5DA8A',
    surfaceDeep: '#221214',
    surfaceMid: '#4C2623',
    stageTint: 'radial-gradient(ellipse at 36% 24%, rgba(226, 148, 124, 0.24), rgba(245, 218, 138, 0.14) 52%, transparent 78%)',
    introGrad: 'linear-gradient(155deg, #241214 0%, #592A26 48%, #854E42 78%, #C99D62 100%)',
    renderMotif: () => `
      <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none">
          <rect x="105" y="184" width="220" height="220" stroke="#B26858" stroke-opacity="0.34" stroke-width="1.4"/>
          <polygon points="215,164 345,294 215,424 85,294" fill="#B26858" fill-opacity="0.14" stroke="#FFF0BE" stroke-opacity="0.38" stroke-width="1.4"/>
        </g>
      </svg>`
  }
};

/* ==================== PALETAS PICTÓRICAS CÁLIDAS E INDIVIDUALIZACIÓN ANATÓMICA ==================== */

const PAINTERLY_THINKER_SPECS = {
  tales: {
    label: 'Tales de Mileto',
    accent: '#6CC4DF',
    keyLight: '#FFF0C4',
    rimLight: '#FFE09E',
    rimCool: '#9CE4FA',
    ink: '#3C271E',
    lashInk: '#261812',
    skinBright: '#FBE1C5',
    skinLight: '#F2C9A4',
    skinMid: '#DDA982',
    skinShade: '#AE7656',
    skinDeep: '#84523A',
    skinLid: '#CFA07E',
    sssWarm: '#DE7F60',
    irisDark: '#26495C',
    irisMid: '#4C89A3',
    irisGlow: '#AEE3F2',
    hairLight: '#F7F3EA',
    hairMid: '#D5CFC3',
    hairDark: '#968F84',
    hairDeep: '#6B655D',
    beardLight: '#F3EFE6',
    beardMid: '#CBC5B8',
    beardDark: '#8E887E',
    lipTop: '#9E614C',
    lipBot: '#BA7860',
    tunicLight: '#285278',
    tunicMain: '#193856',
    tunicShade: '#0E2236',
    mantleLight: '#F6EDE0',
    mantleMid: '#DACCB6',
    mantleShade: '#9B8C76',
    trimColor: '#EAB94C',
    faceContour: 'M112 108 C111 72 131 54 160 54 C189 54 209 72 208 108 C208 124 211 136 207 152 C202 174 191 193 176 205 C169 211 164 214 160 214 C156 214 151 211 144 205 C129 193 118 174 113 152 C109 136 112 124 112 108 Z',
    hairStyle: 'swept_sage',
    beardStyle: 'flowing_forked',
    headAccessory: 'none',
    broochStyle: 'astrolabe',
    propStyle: 'scroll_geo',
    ageLines: true
  },
  heraclito: {
    label: 'Heráclito de Éfeso',
    accent: '#F28B49',
    keyLight: '#FFE4A8',
    rimLight: '#FFB566',
    rimCool: '#FFCE85',
    ink: '#381E17',
    lashInk: '#21110D',
    skinBright: '#F7D4B4',
    skinLight: '#EBC09A',
    skinMid: '#D49E76',
    skinShade: '#A26B4B',
    skinDeep: '#7A4A32',
    skinLid: '#C4906C',
    sssWarm: '#D9724E',
    irisDark: '#4D2010',
    irisMid: '#B55722',
    irisGlow: '#FFC466',
    hairLight: '#5C504E',
    hairMid: '#372E2E',
    hairDark: '#1E1819',
    hairDeep: '#120E10',
    beardLight: '#4A403F',
    beardMid: '#2D2526',
    beardDark: '#191416',
    lipTop: '#8F513D',
    lipBot: '#AE6952',
    tunicLight: '#382B2E',
    tunicMain: '#241C21',
    tunicShade: '#151014',
    mantleLight: '#D46038',
    mantleMid: '#A64222',
    mantleShade: '#662413',
    trimColor: '#F0BE5C',
    faceContour: 'M114 109 C112 73 132 55 160 55 C188 55 208 73 206 109 C206 126 208 138 203 155 C197 177 185 196 172 208 C166 213 163 215 160 215 C157 215 154 213 148 208 C135 196 123 177 117 155 C112 138 114 126 114 109 Z',
    hairStyle: 'wild_streaked',
    beardStyle: 'pointed_intense',
    headAccessory: 'none',
    broochStyle: 'ember_clasp',
    propStyle: 'none',
    ageLines: true
  },
  parmenides: {
    label: 'Parménides de Elea',
    accent: '#9EACF2',
    keyLight: '#FFF2CC',
    rimLight: '#FFE6B0',
    rimCool: '#BDCBFF',
    ink: '#382722',
    lashInk: '#221818',
    skinBright: '#FCE5CE',
    skinLight: '#F3D2B6',
    skinMid: '#DCAD8E',
    skinShade: '#AE7C61',
    skinDeep: '#835843',
    skinLid: '#CFA488',
    sssWarm: '#DA8066',
    irisDark: '#26325C',
    irisMid: '#566EB8',
    irisGlow: '#C4D4FF',
    hairLight: '#EFF1F7',
    hairMid: '#C4CAD8',
    hairDark: '#868EA3',
    hairDeep: '#5C6378',
    beardLight: '#EAEFF6',
    beardMid: '#BCC3D1',
    beardDark: '#7F879A',
    lipTop: '#9A6352',
    lipBot: '#B87B68',
    tunicLight: '#364182',
    tunicMain: '#242D61',
    tunicShade: '#151B3E',
    mantleLight: '#FAF5EB',
    mantleMid: '#DED6C8',
    mantleShade: '#9F9689',
    trimColor: '#E5BD52',
    faceContour: 'M113 108 C111 72 131 54 160 54 C189 54 209 72 207 108 C206 126 208 139 203 156 C197 177 187 195 174 206 C168 211 164 214 160 214 C156 214 152 211 146 206 C133 195 123 177 117 156 C112 139 114 126 113 108 Z',
    hairStyle: 'regal_fillet',
    beardStyle: 'trimmed_aristocrat',
    headAccessory: 'indigo_fillet',
    broochStyle: 'sphere_brooch',
    propStyle: 'bronze_stylus',
    ageLines: true
  },
  anaximandro: {
    label: 'Anaximandro de Mileto',
    accent: '#58D2BE',
    keyLight: '#FFF0C2',
    rimLight: '#FFE39C',
    rimCool: '#8EF2E0',
    ink: '#36241C',
    lashInk: '#201511',
    skinBright: '#F9DAC0',
    skinLight: '#EEC4A1',
    skinMid: '#D7A37E',
    skinShade: '#A67252',
    skinDeep: '#7C4F38',
    skinLid: '#C89876',
    sssWarm: '#DA7A5A',
    irisDark: '#1A4B49',
    irisMid: '#379187',
    irisGlow: '#A0F2E4',
    hairLight: '#8E8275',
    hairMid: '#63584F',
    hairDark: '#3D3530',
    hairDeep: '#26201D',
    beardLight: '#85796D',
    beardMid: '#5B5149',
    beardDark: '#362F2B',
    lipTop: '#965E4A',
    lipBot: '#B4765F',
    tunicLight: '#2D414D',
    tunicMain: '#1E2E38',
    tunicShade: '#111C24',
    mantleLight: '#499E95',
    mantleMid: '#2D736C',
    mantleShade: '#194643',
    trimColor: '#EBC45E',
    faceContour: 'M111 108 C110 71 130 54 160 54 C190 54 210 71 209 108 C209 125 211 138 206 154 C200 176 189 194 175 206 C168 212 164 214 160 214 C156 214 152 212 145 206 C131 194 120 176 114 154 C109 138 111 125 111 108 Z',
    hairStyle: 'wavy_scholar',
    beardStyle: 'full_scholar',
    headAccessory: 'none',
    broochStyle: 'armillary_ring',
    propStyle: 'bronze_map',
    ageLines: false
  },
  anaximenes: {
    label: 'Anaxímenes de Mileto',
    accent: '#7ACAF2',
    keyLight: '#FFF2C9',
    rimLight: '#FFE6AD',
    rimCool: '#B8E8FF',
    ink: '#3C261D',
    lashInk: '#241610',
    skinBright: '#FDE3CB',
    skinLight: '#F4CDA9',
    skinMid: '#DDAC87',
    skinShade: '#AE7A5B',
    skinDeep: '#83563F',
    skinLid: '#CFA281',
    sssWarm: '#E28467',
    irisDark: '#1C4B75',
    irisMid: '#4693C9',
    irisGlow: '#BFEAFF',
    hairLight: '#A87B58',
    hairMid: '#78523A',
    hairDark: '#4A3122',
    hairDeep: '#2D1D14',
    beardLight: '#946B4E',
    beardMid: '#6A4A35',
    beardDark: '#412C1F',
    lipTop: '#9D614D',
    lipBot: '#BC7A62',
    tunicLight: '#284A73',
    tunicMain: '#193252',
    tunicShade: '#0E1F36',
    mantleLight: '#66B4E3',
    mantleMid: '#3C85B5',
    mantleShade: '#205278',
    trimColor: '#F0CA66',
    faceContour: 'M114 109 C113 74 132 56 160 56 C188 56 207 74 206 109 C205 126 207 139 201 155 C195 175 184 193 171 205 C166 210 163 212 160 212 C157 212 154 210 149 205 C136 193 125 175 119 155 C113 139 115 126 114 109 Z',
    hairStyle: 'windswept_bangs',
    beardStyle: 'short_trim',
    headAccessory: 'none',
    broochStyle: 'wind_spiral',
    propStyle: 'none',
    ageLines: false
  },
  pitagoras: {
    label: 'Pitágoras de Samos',
    accent: '#EBBF4B',
    keyLight: '#FFF0BF',
    rimLight: '#FFE084',
    rimCool: '#E5BEFF',
    ink: '#3A231C',
    lashInk: '#221410',
    skinBright: '#FBDCC0',
    skinLight: '#F0C7A1',
    skinMid: '#D8A47E',
    skinShade: '#A77353',
    skinDeep: '#7D5139',
    skinLid: '#CB9B78',
    sssWarm: '#DE7C5E',
    irisDark: '#593B12',
    irisMid: '#B88424',
    irisGlow: '#FFE38A',
    hairLight: '#82634A',
    hairMid: '#573F2F',
    hairDark: '#33231A',
    hairDeep: '#1E1410',
    beardLight: '#755842',
    beardMid: '#4E382A',
    beardDark: '#2E2018',
    lipTop: '#965E49',
    lipBot: '#B5765E',
    tunicLight: '#4F2E63',
    tunicMain: '#381E47',
    tunicShade: '#20102A',
    mantleLight: '#E3B44B',
    mantleMid: '#B5862A',
    mantleShade: '#6E4D15',
    trimColor: '#FAE296',
    faceContour: 'M112 108 C111 72 131 54 160 54 C189 54 209 72 208 108 C207 126 209 138 204 155 C198 176 187 194 174 206 C168 211 164 214 160 214 C156 214 152 211 146 206 C133 194 122 176 116 155 C111 138 113 126 112 108 Z',
    hairStyle: 'long_harmonic',
    beardStyle: 'symmetrical_full',
    headAccessory: 'gold_taenia',
    broochStyle: 'tetraktys',
    propStyle: 'lyre',
    ageLines: false
  },
  empedocles: {
    label: 'Empédocles de Agrigento',
    accent: '#EC8964',
    keyLight: '#FFEAC0',
    rimLight: '#FFC285',
    rimCool: '#FFE194',
    ink: '#3D211A',
    lashInk: '#24120E',
    skinBright: '#FAD8BA',
    skinLight: '#EFC29E',
    skinMid: '#D69E79',
    skinShade: '#A46E4E',
    skinDeep: '#7A4D35',
    skinLid: '#C89472',
    sssWarm: '#DF7458',
    irisDark: '#5E2E16',
    irisMid: '#B8662E',
    irisGlow: '#FFD485',
    hairLight: '#A65D41',
    hairMid: '#733A27',
    hairDark: '#441E15',
    hairDeep: '#29110C',
    beardLight: '#915039',
    beardMid: '#643222',
    beardDark: '#3A1A13',
    lipTop: '#965A46',
    lipBot: '#B4715A',
    tunicLight: '#54283A',
    tunicMain: '#3B1B28',
    tunicShade: '#220E17',
    mantleLight: '#DF7450',
    mantleMid: '#B04D32',
    mantleShade: '#6B2A1A',
    trimColor: '#F4CB66',
    faceContour: 'M113 108 C111 72 131 54 160 54 C189 54 209 72 207 108 C207 125 209 138 204 155 C198 176 187 194 174 206 C167 211 164 214 160 214 C156 214 153 211 146 206 C133 194 122 176 116 155 C111 138 113 125 113 108 Z',
    hairStyle: 'auburn_waves',
    beardStyle: 'sculpted_poet',
    headAccessory: 'laurel_wreath',
    broochStyle: 'four_roots',
    propStyle: 'poem_scroll',
    ageLines: false
  },
  anaxagoras: {
    label: 'Anaxágoras de Clazomenai',
    accent: '#7CA3EB',
    keyLight: '#FFF0C6',
    rimLight: '#BFD8FF',
    rimCool: '#8FB4F2',
    ink: '#2D221B',
    lashInk: '#1F1612',
    skinBright: '#F9DFC2',
    skinLight: '#EFC6A0',
    skinMid: '#D8A47C',
    skinShade: '#A97353',
    skinDeep: '#7C4E37',
    skinLid: '#C89876',
    sssWarm: '#DC7A5E',
    irisDark: '#2E3B52',
    irisMid: '#59749E',
    irisGlow: '#DCE9FF',
    hairLight: '#A8ABB2',
    hairMid: '#6E737D',
    hairDark: '#444850',
    hairDeep: '#262930',
    beardLight: '#9FA4AC',
    beardMid: '#666B75',
    beardDark: '#3E424A',
    lipTop: '#905B47',
    lipBot: '#AE725C',
    tunicLight: '#EFE6D2',
    tunicMain: '#D8CCB4',
    tunicShade: '#A79982',
    mantleLight: '#586D96',
    mantleMid: '#3B4D70',
    mantleShade: '#212D45',
    trimColor: '#E5BD59',
    faceContour: 'M113 108 C111 72 131 54 160 54 C189 54 209 72 207 108 C207 125 209 138 204 155 C198 176 187 194 174 206 C167 211 164 214 160 214 C156 214 153 211 146 206 C133 194 122 176 116 155 C111 138 113 125 113 108 Z',
    hairStyle: 'swept_sage',
    beardStyle: 'sculpted_poet',
    headAccessory: 'none',
    broochStyle: 'four_roots',
    propStyle: 'poem_scroll',
    ageLines: true
  }
};

/* ==================== CAPAS ORGÁNICAS DE CABELLO (SIN PICOS GEOMÉTRICOS) ==================== */

function buildBackHair(spec, uid) {
  switch (spec.hairStyle) {
    case 'swept_sage':
      return `
        <path d="M84 146 C77 88 106 40 160 36 C214 40 243 88 236 146 C240 184 224 212 204 224 L116 224 C96 212 80 184 84 146 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.44" stroke-width="1.25"/>
        <path d="M86 142 C76 164 80 192 98 208 C92 186 95 166 104 150 Z" fill="${spec.hairDark}" opacity="0.72"/>
        <path d="M234 142 C244 164 240 192 222 208 C228 186 225 166 216 150 Z" fill="${spec.hairDeep}" opacity="0.72"/>`;
    case 'wild_streaked':
      return `
        <path d="M84 146 C76 88 106 40 160 36 C214 40 244 88 236 146 C244 176 238 204 218 220 C210 210 214 196 208 218 L112 218 C106 196 110 210 102 220 C82 204 76 176 84 146 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.45" stroke-width="1.25"/>
        <path d="M88 134 C72 154 70 176 84 196 C82 178 88 164 98 152 Z" fill="${spec.hairMid}" opacity="0.88"/>
        <path d="M232 134 C248 154 250 176 236 196 C238 178 232 164 222 152 Z" fill="${spec.hairDark}" opacity="0.88"/>`;
    case 'long_harmonic':
      return `
        <path d="M84 138 C76 82 106 40 160 36 C214 40 244 82 236 138 C246 184 238 234 218 258 C206 244 206 226 198 242 L122 242 C114 226 114 244 102 258 C82 234 74 184 84 138 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.44" stroke-width="1.2"/>
        <path d="M90 162 C82 198 86 226 100 248 M230 162 C238 198 234 226 220 248" stroke="${spec.hairLight}" stroke-width="1.6" stroke-opacity="0.42" fill="none" stroke-linecap="round"/>`;
    case 'windswept_bangs':
      return `
        <path d="M88 134 C82 80 108 40 162 37 C216 40 240 80 232 134 C238 160 226 184 206 200 L114 200 C94 184 84 160 88 134 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.44" stroke-width="1.2"/>
        <path d="M220 98 C238 88 248 96 244 110 C234 114 226 116 218 122 Z" fill="${spec.hairMid}" opacity="0.85"/>`;
    default:
      return `
        <path d="M86 138 C80 82 108 40 160 36 C212 40 240 82 234 138 C238 174 224 204 204 218 L116 218 C96 204 82 174 86 138 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.44" stroke-width="1.2"/>`;
  }
}

function buildFrontHair(spec, uid) {
  const crownGlow = `
    <path d="M108 82 C128 54 166 48 202 68" fill="none" stroke="${spec.rimLight}" stroke-width="3.6" stroke-opacity="0.42" stroke-linecap="round" filter="url(#${uid}BlurSm)"/>
    <path d="M112 74 C134 54 170 50 198 66" fill="none" stroke="${spec.hairLight}" stroke-width="1.8" stroke-opacity="0.62" stroke-linecap="round"/>`;

  switch (spec.hairStyle) {
    case 'swept_sage':
      return `
        <!-- Cabello fluido en ondas suaves hacia las sienes -->
        <path d="M98 126 C95 74 120 42 160 38 C200 42 225 74 222 126 C214 98 198 76 176 70 C158 66 136 72 118 88 C108 98 102 112 98 126 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.42" stroke-width="1.15"/>
        <path d="M108 92 C126 74 152 68 176 72 C156 78 134 86 118 102 Z" fill="${spec.hairLight}" opacity="0.58"/>
        <path d="M104 98 C98 112 100 128 106 142 C108 126 110 112 114 102 Z" fill="${spec.hairMid}"/>
        <path d="M216 98 C222 112 220 128 214 142 C212 126 210 112 206 102 Z" fill="${spec.hairDark}"/>
        ${crownGlow}`;
    case 'wild_streaked':
      return `
        <!-- Cabello ondulado orgánico con mechones sueltos y canas plateadas en las sienes -->
        <path d="M96 128 C93 74 118 40 160 36 C202 40 227 74 224 128 C215 100 202 80 184 73 C178 86 172 95 164 100 C166 86 164 76 156 71 C146 84 138 94 128 100 C130 88 131 80 128 75 C114 84 104 104 96 128 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.46" stroke-width="1.2"/>
        <!-- Sombra proyectada por los mechones sobre la frente -->
        <path d="M114 96 C132 82 152 80 166 96 C176 82 194 82 206 98" fill="none" stroke="${spec.skinDeep}" stroke-width="3.2" stroke-opacity="0.22" filter="url(#${uid}BlurSm)"/>
        <!-- Mechones plateados suaves en las sienes -->
        <path d="M102 96 C108 108 108 122 104 134 C99 124 98 110 102 96 Z" fill="#D5D0C8" opacity="0.72"/>
        <path d="M218 96 C212 108 212 122 216 134 C221 124 222 110 218 96 Z" fill="#C4BEB6" opacity="0.68"/>
        <path d="M116 74 C138 58 164 56 188 68 M130 82 C146 70 164 68 178 76" fill="none" stroke="${spec.hairLight}" stroke-width="1.5" stroke-opacity="0.55" stroke-linecap="round"/>
        ${crownGlow}`;
    case 'windswept_bangs':
      return `
        <path d="M98 124 C95 72 120 40 162 36 C204 40 226 72 222 124 C214 96 198 78 180 74 C174 88 166 98 156 104 C160 90 158 78 152 74 C140 86 130 96 118 102 C108 108 102 116 98 124 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.42" stroke-width="1.15"/>
        <path d="M124 78 C148 64 176 62 202 76" fill="none" stroke="${spec.hairLight}" stroke-width="2.2" stroke-opacity="0.55" stroke-linecap="round"/>
        ${crownGlow}`;
    case 'auburn_waves':
      return `
        <path d="M96 126 C94 74 118 40 160 36 C202 40 226 74 224 126 C214 96 196 76 174 72 C166 84 160 92 152 96 C152 84 150 76 144 73 C126 78 108 98 96 126 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.44" stroke-width="1.15"/>
        <path d="M112 78 C134 60 168 58 202 74" fill="none" stroke="#D98B68" stroke-width="2.2" stroke-opacity="0.62" stroke-linecap="round"/>
        ${crownGlow}`;
    default:
      return `
        <path d="M98 124 C96 74 120 42 160 38 C200 42 224 74 222 124 C212 96 194 74 160 70 C126 74 108 96 98 124 Z" fill="url(#${uid}Hair)" stroke="${spec.ink}" stroke-opacity="0.42" stroke-width="1.15"/>
        <path d="M114 78 C138 62 166 60 198 74" fill="none" stroke="${spec.hairLight}" stroke-width="2" stroke-opacity="0.55" stroke-linecap="round"/>
        ${crownGlow}`;
  }
}

function buildHeadAccessory(spec) {
  if (spec.headAccessory === 'indigo_fillet') {
    return `
      <path d="M105 93 Q160 74 215 93 L213 100 Q160 82 107 100 Z" fill="#2A3678" stroke="#F0CC68" stroke-width="1.2"/>
      <path d="M112 95 Q160 78 208 95" fill="none" stroke="#FAE296" stroke-width="1" stroke-dasharray="6 4"/>`;
  }
  if (spec.headAccessory === 'gold_taenia') {
    return `
      <path d="M105 91 Q160 73 215 91 L214 97 Q160 79 106 97 Z" fill="#E8BA46" stroke="${spec.ink}" stroke-opacity="0.45" stroke-width="1"/>
      <circle cx="160" cy="83.5" r="3.2" fill="#FFF4C8" stroke="${spec.ink}" stroke-opacity="0.5" stroke-width="0.9"/>`;
  }
  if (spec.headAccessory === 'laurel_wreath') {
    return `
      <g stroke="${spec.ink}" stroke-opacity="0.45" stroke-width="0.9">
        <path d="M106 95 Q160 70 214 95" fill="none" stroke="#EAB94C" stroke-width="2"/>
        <ellipse cx="118" cy="87" rx="7" ry="2.8" fill="#F4CE62" transform="rotate(-24 118 87)"/>
        <ellipse cx="135" cy="79" rx="7.2" ry="3" fill="#E6B442" transform="rotate(-14 135 79)"/>
        <ellipse cx="151" cy="74.5" rx="6.8" ry="2.8" fill="#FAD978" transform="rotate(-5 151 74.5)"/>
        <ellipse cx="169" cy="74.5" rx="6.8" ry="2.8" fill="#FAD978" transform="rotate(5 169 74.5)"/>
        <ellipse cx="185" cy="79" rx="7.2" ry="3" fill="#E6B442" transform="rotate(14 185 79)"/>
        <ellipse cx="202" cy="87" rx="7" ry="2.8" fill="#F4CE62" transform="rotate(24 202 87)"/>
      </g>`;
  }
  return '';
}

/* ==================== BARBAS ESCULPIDAS POR CAPAS PICTÓRICAS ==================== */

function buildBeard(spec, uid) {
  const beardRim = `<path d="M114 156 C116 184 126 212 146 232" fill="none" stroke="${spec.rimLight}" stroke-width="2.2" stroke-opacity="0.34" stroke-linecap="round" filter="url(#${uid}BlurSm)"/>`;

  switch (spec.beardStyle) {
    case 'flowing_forked':
      return `
        <path d="M110 148 C108 188 122 232 146 254 C153 260 157 254 160 245 C163 254 167 260 174 254 C198 232 212 188 210 148 C202 165 190 172 178 172 C170 165 150 165 142 172 C130 172 118 165 110 148 Z" fill="url(#${uid}Beard)" stroke="${spec.ink}" stroke-opacity="0.4" stroke-width="1.2"/>
        <!-- Mechones esculpidos con luces y sombras suaves -->
        <path d="M118 168 C122 198 134 226 148 244 C140 218 136 196 134 176 Z" fill="${spec.beardLight}" opacity="0.48"/>
        <path d="M174 176 C178 202 174 226 168 246 C184 226 196 198 200 170 Z" fill="${spec.beardDark}" opacity="0.46"/>
        <path d="M126 184 Q134 218 148 244 M144 190 Q149 220 156 240 M176 190 Q171 220 164 240 M194 184 Q186 218 172 244" stroke="${spec.beardLight}" stroke-width="1.2" stroke-opacity="0.52" fill="none" stroke-linecap="round"/>
        ${beardRim}`;
    case 'pointed_intense':
      return `
        <path d="M112 150 C112 184 126 218 150 238 C156 243 164 243 170 238 C194 218 208 184 208 150 C200 165 189 172 178 172 C170 165 150 165 142 172 C131 172 120 165 112 150 Z" fill="url(#${uid}Beard)" stroke="${spec.ink}" stroke-opacity="0.44" stroke-width="1.2"/>
        <path d="M120 168 C124 194 136 216 152 232 C142 208 138 190 136 174 Z" fill="${spec.beardLight}" opacity="0.44"/>
        <path d="M176 174 C178 196 174 216 166 234 C182 216 194 192 198 168 Z" fill="${spec.beardDark}" opacity="0.52"/>
        <path d="M132 184 Q142 212 156 232 M188 184 Q178 212 164 232" stroke="${spec.beardLight}" stroke-width="1.15" stroke-opacity="0.45" fill="none" stroke-linecap="round"/>
        ${beardRim}`;
    case 'short_trim':
      return `
        <path d="M114 154 C115 182 129 206 150 218 C156 221 164 221 170 218 C191 206 205 182 206 154 C198 166 189 172 178 173 C170 166 150 166 142 173 C131 172 122 166 114 154 Z" fill="url(#${uid}Beard)" stroke="${spec.ink}" stroke-opacity="0.38" stroke-width="1.1"/>
        <path d="M122 170 C126 190 138 204 154 214 C144 198 140 186 138 175 Z" fill="${spec.beardLight}" opacity="0.4"/>
        <path d="M136 186 Q146 204 158 214 M184 186 Q174 204 162 214" stroke="${spec.beardLight}" stroke-width="1.1" stroke-opacity="0.44" fill="none" stroke-linecap="round"/>
        ${beardRim}`;
    default:
      return `
        <path d="M111 149 C111 186 125 222 146 238 C154 244 166 244 174 238 C195 222 209 186 209 149 C201 165 190 172 178 172 C170 165 150 165 142 172 C130 172 119 165 111 149 Z" fill="url(#${uid}Beard)" stroke="${spec.ink}" stroke-opacity="0.4" stroke-width="1.2"/>
        <path d="M119 168 C124 196 136 218 150 234 C142 210 138 192 136 175 Z" fill="${spec.beardLight}" opacity="0.45"/>
        <path d="M174 175 C176 198 172 218 166 234 C182 218 194 194 198 168 Z" fill="${spec.beardDark}" opacity="0.48"/>
        <path d="M130 186 Q138 214 152 232 M190 186 Q182 214 168 232 M160 190 V234" stroke="${spec.beardLight}" stroke-width="1.2" stroke-opacity="0.48" fill="none" stroke-linecap="round"/>
        ${beardRim}`;
  }
}

function buildBroochAndProp(spec, uid) {
  let brooch = '';
  if (spec.broochStyle === 'astrolabe') {
    brooch = `
      <g transform="translate(96, 250)">
        <circle r="12" fill="#183047" stroke="url(#${uid}GoldMetal)" stroke-width="2.1"/>
        <circle r="6" fill="none" stroke="#9EE8FF" stroke-width="1.15"/>
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#F4CE6A" stroke-width="1"/>
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#F4CE6A" stroke-width="1"/>
        <circle cx="-3.5" cy="-3.5" r="1.4" fill="#FFF7D4" opacity="0.9"/>
      </g>`;
  } else if (spec.broochStyle === 'ember_clasp') {
    brooch = `
      <g transform="translate(96, 250)">
        <polygon points="0,-13 11,0 0,13 -11,0" fill="#2E1411" stroke="url(#${uid}GoldMetal)" stroke-width="2"/>
        <polygon points="0,-6 5,0 0,6 -5,0" fill="#FFBE66"/>
        <circle cx="-1.5" cy="-2" r="1.3" fill="#FFF6D6"/>
      </g>`;
  } else if (spec.broochStyle === 'sphere_brooch') {
    brooch = `
      <g transform="translate(96, 250)">
        <circle r="11.5" fill="#1E2758" stroke="url(#${uid}GoldMetal)" stroke-width="2"/>
        <ellipse rx="9" ry="4" fill="none" stroke="#CAD6FF" stroke-width="1.15"/>
        <circle r="3" fill="#FFF4CC"/>
      </g>`;
  } else if (spec.broochStyle === 'armillary_ring') {
    brooch = `
      <g transform="translate(96, 250)">
        <circle r="12" fill="#123133" stroke="url(#${uid}GoldMetal)" stroke-width="2"/>
        <ellipse rx="10" ry="4.5" transform="rotate(-28)" fill="none" stroke="#8CF0DF" stroke-width="1.25"/>
        <circle r="2.6" fill="#F7DC88"/>
      </g>`;
  } else if (spec.broochStyle === 'wind_spiral') {
    brooch = `
      <g transform="translate(96, 250)">
        <circle r="11.5" fill="#173554" stroke="url(#${uid}GoldMetal)" stroke-width="2"/>
        <path d="M-6 2 Q-2 -6 4 -2 Q8 2 2 6 Q-2 7 -4 4" fill="none" stroke="#C8EEFF" stroke-width="1.5" stroke-linecap="round"/>
      </g>`;
  } else if (spec.broochStyle === 'tetraktys') {
    brooch = `
      <g transform="translate(96, 250)">
        <polygon points="0,-13 12,9 -12,9" fill="#2E193C" stroke="url(#${uid}GoldMetal)" stroke-width="1.9"/>
        <circle cx="0" cy="-4" r="1.6" fill="#FCE69E"/>
        <circle cx="-3.5" cy="2" r="1.6" fill="#FCE69E"/><circle cx="3.5" cy="2" r="1.6" fill="#FCE69E"/>
        <circle cx="-6.5" cy="6.5" r="1.5" fill="#FCE69E"/><circle cx="0" cy="6.5" r="1.5" fill="#FCE69E"/><circle cx="6.5" cy="6.5" r="1.5" fill="#FCE69E"/>
      </g>`;
  } else if (spec.broochStyle === 'four_roots') {
    brooch = `
      <g transform="translate(96, 250)">
        <circle r="12.5" fill="#28141C" stroke="url(#${uid}GoldMetal)" stroke-width="2"/>
        <circle cx="0" cy="-5.2" r="2.5" fill="#F28544"/>
        <circle cx="5.2" cy="0" r="2.5" fill="#7ACAF2"/>
        <circle cx="0" cy="5.2" r="2.5" fill="#54B68C"/>
        <circle cx="-5.2" cy="0" r="2.5" fill="#F0C454"/>
      </g>`;
  }

  let prop = '';
  if (spec.propStyle === 'scroll_geo') {
    prop = `
      <g transform="translate(216, 308) rotate(-14)">
        <rect x="0" y="10" width="66" height="19" rx="7" fill="#F6EBDA" stroke="${spec.ink}" stroke-opacity="0.52" stroke-width="1.3"/>
        <line x1="18" y1="10" x2="18" y2="29" stroke="#5EB8D6" stroke-width="2.4"/>
        <line x1="48" y1="10" x2="48" y2="29" stroke="#E5B94C" stroke-width="2.2"/>
        <ellipse cx="64" cy="19.5" rx="3.2" ry="8.5" fill="#D4C3A6" stroke="${spec.ink}" stroke-opacity="0.45" stroke-width="1.1"/>
      </g>`;
  } else if (spec.propStyle === 'bronze_stylus') {
    prop = `
      <g transform="translate(226, 286) rotate(-24)">
        <rect x="0" y="0" width="5.5" height="84" rx="2.5" fill="url(#${uid}GoldMetal)" stroke="${spec.ink}" stroke-opacity="0.48" stroke-width="1.1"/>
        <polygon points="0,0 5.5,0 2.75,-12" fill="#FFF3C8" stroke="${spec.ink}" stroke-opacity="0.45" stroke-width="1"/>
      </g>`;
  } else if (spec.propStyle === 'bronze_map') {
    prop = `
      <g transform="translate(238, 326)">
        <circle r="34" fill="#234C4B" stroke="url(#${uid}GoldMetal)" stroke-width="2.4"/>
        <circle r="24" fill="none" stroke="#8CF0DF" stroke-width="1.1" stroke-dasharray="3 3"/>
        <path d="M-18 -6 Q-4 -14 14 -4 Q8 12 -10 10 Z" fill="#52AD9F" opacity="0.72"/>
        <line x1="-30" y1="0" x2="30" y2="0" stroke="#F4CE6A" stroke-opacity="0.48" stroke-width="1"/>
        <line x1="0" y1="-30" x2="0" y2="30" stroke="#F4CE6A" stroke-opacity="0.48" stroke-width="1"/>
      </g>`;
  } else if (spec.propStyle === 'lyre') {
    prop = `
      <g transform="translate(222, 266)">
        <path d="M8 76 C-2 46 2 14 18 4 C24 2 24 12 18 18 C12 28 14 52 20 72" fill="none" stroke="url(#${uid}GoldMetal)" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M46 76 C56 46 52 14 36 4 C30 2 30 12 36 18 C42 28 40 52 34 72" fill="none" stroke="url(#${uid}GoldMetal)" stroke-width="5.2" stroke-linecap="round"/>
        <line x1="12" y1="14" x2="42" y2="14" stroke="#FAE296" stroke-width="3" stroke-linecap="round"/>
        <g stroke="#FFF4CE" stroke-width="1" stroke-opacity="0.82">
          <line x1="20" y1="15" x2="20" y2="74"/><line x1="27" y1="15" x2="27" y2="74"/><line x1="34" y1="15" x2="34" y2="74"/>
        </g>
        <ellipse cx="27" cy="82" rx="22" ry="15" fill="#8A552C" stroke="url(#${uid}GoldMetal)" stroke-width="1.8"/>
      </g>`;
  } else if (spec.propStyle === 'poem_scroll') {
    prop = `
      <g transform="translate(216, 306) rotate(-12)">
        <rect x="0" y="10" width="66" height="19" rx="7" fill="#F8EBDA" stroke="${spec.ink}" stroke-opacity="0.5" stroke-width="1.3"/>
        <line x1="20" y1="10" x2="20" y2="29" stroke="#D46646" stroke-width="2.8"/>
        <line x1="46" y1="10" x2="46" y2="29" stroke="#F0C45A" stroke-width="2.2"/>
      </g>`;
  }

  return brooch + prop;
}

/* ==================== OJOS Y CEJAS PICTÓRICOS CON BRILLO VIVO ==================== */

function buildPainterlyEye(cx, cy, spec, uid, { side = 'left', gazeX = 0, gazeY = 0, lidSquint = 0, bright = false } = {}) {
  const isLeft = side === 'left';
  const topY = cy - 5.8 + lidSquint;
  const botY = cy + 5.6 - lidSquint * 0.4;
  const ix = cx + gazeX;
  const iy = cy + 0.4 + gazeY;
  const innerX = isLeft ? cx + 13.5 : cx - 13.5;
  const outerX = isLeft ? cx - 14.5 : cx + 14.5;

  return `
    <!-- Sombra suave de la cuenca orbital superior -->
    <path d="M${cx - 15} ${topY - 3} Q${cx} ${topY - 9} ${cx + 15} ${topY - 3} Q${cx} ${topY} ${cx - 15} ${topY - 3} Z" fill="${spec.skinShade}" opacity="0.32" filter="url(#${uid}BlurXs)"/>
    <!-- Esclerótica cálida marfil con sombreado del párpado superior -->
    <path d="M${outerX} ${cy + 0.3} Q${cx} ${topY - 2.6} ${innerX} ${cy + 0.9} Q${cx} ${botY + 1.8} ${outerX} ${cy + 0.3} Z" fill="#FCF7EE"/>
    <path d="M${outerX} ${cy + 0.1} Q${cx} ${topY - 2.2} ${innerX} ${cy + 0.6} Q${cx} ${cy - 1.5} ${outerX} ${cy + 0.1} Z" fill="#C4B6A8" opacity="0.45"/>
    <!-- Lagrimal cálido sutil -->
    <circle cx="${innerX + (isLeft ? -1.4 : 1.4)}" cy="${cy + 0.8}" r="1.35" fill="${spec.sssWarm}" opacity="0.48"/>
    <!-- Iris radial luminoso con anillo limbal y media luna de luz inferior -->
    <circle cx="${ix}" cy="${iy}" r="${bright ? 5.15 : 4.8}" fill="url(#${uid}Iris)" stroke="${spec.lashInk}" stroke-opacity="0.72" stroke-width="0.9"/>
    <path d="M${ix - 3.3} ${iy + 1.6} Q${ix} ${iy + 4.3} ${ix + 3.3} ${iy + 1.6} Q${ix} ${iy + 2.9} ${ix - 3.3} ${iy + 1.6} Z" fill="${spec.irisGlow}" opacity="0.78"/>
    <circle cx="${ix}" cy="${iy + 0.25}" r="2.2" fill="#18100E"/>
    <!-- Doble brillo especular (luz cálida principal + reflejo) -->
    <circle cx="${ix - 1.9}" cy="${iy - 1.85}" r="${bright ? 1.8 : 1.55}" fill="#FFFDF6"/>
    <circle cx="${ix + 2.0}" cy="${iy + 1.65}" r="0.85" fill="${spec.keyLight}" opacity="0.92"/>
    <!-- Línea de pestañas ahusada (más fina y cálida que un trazo negro duro) -->
    <path d="M${outerX + (isLeft ? -1.4 : 1.4)} ${cy + 0.2} Q${cx} ${topY - 3.5} ${innerX} ${cy + 0.9}" stroke="${spec.lashInk}" stroke-width="2.45" fill="none" stroke-linecap="round"/>
    <!-- Pliegue supratarsal delicado -->
    <path d="M${cx - 11.5} ${topY - 4.4} Q${cx} ${topY - 7.1} ${cx + 11.5} ${topY - 4.2}" stroke="${spec.skinDeep}" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.58"/>
    <!-- Borde del párpado inferior con luz rebotada -->
    <path d="M${cx - 9.5} ${botY + 0.9} Q${cx} ${botY + 2.2} ${cx + 9.5} ${botY + 0.9}" stroke="${spec.skinShade}" stroke-width="1" stroke-opacity="0.56" fill="none" stroke-linecap="round"/>`;
}

function buildPainterlyBrow(pathD, spec) {
  return `
    <path d="${pathD}" stroke="${spec.hairDeep}" stroke-width="3.4" stroke-opacity="0.84" fill="none" stroke-linecap="round"/>
    <path d="${pathD}" stroke="${spec.hairLight}" stroke-width="1.05" stroke-opacity="0.34" fill="none" stroke-linecap="round" transform="translate(0, -0.8)"/>`;
}

function buildExpressionsBlock(spec, uid, activeExpr) {
  const cls = (name) => `expr-layer${activeExpr === name ? ' is-active' : ''}`;
  const mustache = (dy = 0) => `
    <path d="M134 ${170.5 + dy} C144 ${160.5 + dy} 154 ${160.5 + dy} 160 ${164.5 + dy} C166 ${160.5 + dy} 176 ${160.5 + dy} 186 ${170.5 + dy} C176 ${174 + dy} 167 ${171.5 + dy} 160 ${169.8 + dy} C153 ${171.5 + dy} 144 ${174 + dy} 134 ${170.5 + dy} Z" fill="url(#${uid}Beard)" stroke="${spec.ink}" stroke-opacity="0.38" stroke-width="1"/>`;
  const closedLips = (pathTop, pathBot) => `
    <path d="${pathTop}" stroke="${spec.lipTop}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="${pathBot}" stroke="${spec.lipBot}" stroke-width="1.2" stroke-opacity="0.68" fill="none" stroke-linecap="round"/>`;

  return `
      <!-- SERIO -->
      <g class="${cls('serio')}" data-expr="serio">
        ${buildPainterlyBrow('M120 114.5 Q136 110.2 151 114.5', spec)}
        ${buildPainterlyBrow('M169 114.5 Q184 110.2 200 114.5', spec)}
        ${buildPainterlyEye(137, 129, spec, uid, { side: 'left', lidSquint: 0.4 })}
        ${buildPainterlyEye(183, 129, spec, uid, { side: 'right', lidSquint: 0.4 })}
        ${mustache(0)}
        ${closedLips('M148 176 Q160 176.8 172 176', 'M153 178.4 Q160 179.4 167 178.4')}
      </g>

      <!-- REFLEXIVO -->
      <g class="${cls('reflexivo')}" data-expr="reflexivo">
        ${buildPainterlyBrow('M120 116.8 Q136 109.5 151 113.6', spec)}
        ${buildPainterlyBrow('M169 113.6 Q184 109.5 200 116.8', spec)}
        ${buildPainterlyEye(137, 129.5, spec, uid, { side: 'left', gazeX: 2.1, gazeY: -0.9, lidSquint: 0.9 })}
        ${buildPainterlyEye(183, 129.5, spec, uid, { side: 'right', gazeX: 2.1, gazeY: -0.9, lidSquint: 0.9 })}
        ${mustache(0.5)}
        ${closedLips('M150 177 Q160 175 170 177', 'M154 179.2 Q160 180 166 179.2')}
      </g>

      <!-- DIVERTIDO / APROBACIÓN CÁLIDA -->
      <g class="${cls('divertido')}" data-expr="divertido">
        ${buildPainterlyBrow('M120 112.5 Q136 106 151 112.5', spec)}
        ${buildPainterlyBrow('M169 112.5 Q184 106 200 112.5', spec)}
        ${buildPainterlyEye(137, 128.5, spec, uid, { side: 'left', lidSquint: 1.0, bright: true })}
        ${buildPainterlyEye(183, 128.5, spec, uid, { side: 'right', lidSquint: 1.0, bright: true })}
        ${mustache(-1)}
        ${closedLips('M145 173.8 Q160 182.2 175 173.8', 'M152 179.4 Q160 182.8 168 179.4')}
      </g>

      <!-- DESAFIANTE -->
      <g class="${cls('desafiante')}" data-expr="desafiante">
        ${buildPainterlyBrow('M120 112 Q136 112 153 119.2', spec)}
        ${buildPainterlyBrow('M167 118.2 Q184 107.6 200 111.5', spec)}
        ${buildPainterlyEye(137, 129.5, spec, uid, { side: 'left', lidSquint: 1.3, bright: true })}
        ${buildPainterlyEye(183, 129.2, spec, uid, { side: 'right', lidSquint: 0.6, bright: true })}
        ${mustache(-0.5)}
        ${closedLips('M147 177 Q161 178 175 173', 'M153 179.2 Q161 179.8 169 177.2')}
      </g>

      <!-- SOLEMNE -->
      <g class="${cls('solemne')}" data-expr="solemne">
        ${buildPainterlyBrow('M120 113 Q136 108.5 151 113', spec)}
        ${buildPainterlyBrow('M169 113 Q184 108.5 200 113', spec)}
        ${buildPainterlyEye(137, 129, spec, uid, { side: 'left', bright: true })}
        ${buildPainterlyEye(183, 129, spec, uid, { side: 'right', bright: true })}
        ${mustache(0)}
        ${closedLips('M147 176 Q160 179.2 173 176', 'M153 178.8 Q160 180.6 167 178.8')}
      </g>`;
}

/* ==================== CONSTRUCTOR PRINCIPAL DEL RETRATO PICTÓRICO ==================== */

export function buildAnimeThinkerSvg(characterId, activeExpression = 'serio') {
  const spec = PAINTERLY_THINKER_SPECS[characterId] || PAINTERLY_THINKER_SPECS.tales;
  const expr = VALID_EXPRESSIONS.includes(activeExpression) ? activeExpression : 'serio';
  const uid = `pn_${characterId}_`;

  return `
    <svg class="portrait-idle portrait-anime-svg" viewBox="0 0 320 395" xmlns="http://www.w3.org/2000/svg" data-character="${characterId}" role="img" aria-label="Retrato ilustrado de ${spec.label}">
      <defs>
        <filter id="${uid}BlurXs" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.6"/>
        </filter>
        <filter id="${uid}BlurSm" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2"/>
        </filter>
        <filter id="${uid}BlurMd" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="5.6"/>
        </filter>

        <radialGradient id="${uid}Skin" cx="34%" cy="30%" r="68%">
          <stop offset="0%" stop-color="${spec.skinBright}"/>
          <stop offset="44%" stop-color="${spec.skinLight}"/>
          <stop offset="76%" stop-color="${spec.skinMid}"/>
          <stop offset="100%" stop-color="${spec.skinShade}"/>
        </radialGradient>
        <linearGradient id="${uid}NeckSkin" x1="0.18" y1="0" x2="0.86" y2="1">
          <stop offset="0%" stop-color="${spec.skinLight}"/>
          <stop offset="56%" stop-color="${spec.skinMid}"/>
          <stop offset="100%" stop-color="${spec.skinShade}"/>
        </linearGradient>
        <linearGradient id="${uid}Hair" x1="0.14" y1="0.04" x2="0.86" y2="0.96">
          <stop offset="0%" stop-color="${spec.hairLight}"/>
          <stop offset="44%" stop-color="${spec.hairMid}"/>
          <stop offset="84%" stop-color="${spec.hairDark}"/>
          <stop offset="100%" stop-color="${spec.hairDeep}"/>
        </linearGradient>
        <linearGradient id="${uid}Beard" x1="0.18" y1="0" x2="0.84" y2="1">
          <stop offset="0%" stop-color="${spec.beardLight}"/>
          <stop offset="52%" stop-color="${spec.beardMid}"/>
          <stop offset="100%" stop-color="${spec.beardDark}"/>
        </linearGradient>
        <radialGradient id="${uid}Iris" cx="46%" cy="38%" r="62%">
          <stop offset="0%" stop-color="${spec.irisDark}"/>
          <stop offset="58%" stop-color="${spec.irisMid}"/>
          <stop offset="100%" stop-color="${spec.irisDark}"/>
        </radialGradient>
        <linearGradient id="${uid}Tunic" x1="0.12" y1="0.06" x2="0.92" y2="0.96">
          <stop offset="0%" stop-color="${spec.tunicLight}"/>
          <stop offset="46%" stop-color="${spec.tunicMain}"/>
          <stop offset="100%" stop-color="${spec.tunicShade}"/>
        </linearGradient>
        <linearGradient id="${uid}Mantle" x1="0.1" y1="0.05" x2="0.88" y2="0.95">
          <stop offset="0%" stop-color="${spec.mantleLight}"/>
          <stop offset="52%" stop-color="${spec.mantleMid}"/>
          <stop offset="100%" stop-color="${spec.mantleShade}"/>
        </linearGradient>
        <linearGradient id="${uid}GoldMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF2BE"/>
          <stop offset="46%" stop-color="${spec.trimColor}"/>
          <stop offset="100%" stop-color="#9A6D1C"/>
        </linearGradient>
        <radialGradient id="${uid}WarmKey" cx="22%" cy="22%" r="68%">
          <stop offset="0%" stop-color="${spec.keyLight}" stop-opacity="0.34"/>
          <stop offset="52%" stop-color="${spec.rimLight}" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#1E0E0A" stop-opacity="0.16"/>
        </radialGradient>
        <clipPath id="${uid}FaceClip">
          <path d="${spec.faceContour}"/>
        </clipPath>
      </defs>

      <!-- ===== TORSO Y VESTIMENTA CLÁSICA CON VOLUMEN SUAVE Y LUZ CÁLIDA ===== -->
      <g class="rig-torso">
        <!-- Túnica interior (chiton) con caída natural de hombros y trapecios -->
        <path d="M24 395 C30 330 38 282 54 256 C68 232 98 216 130 210 L190 210 C222 216 252 232 266 256 C282 282 290 330 296 395 Z" fill="url(#${uid}Tunic)" stroke="${spec.ink}" stroke-opacity="0.46" stroke-width="1.35" stroke-linejoin="round"/>
        <!-- Pliegues blandos en túnica -->
        <path d="M168 242 C188 308 198 354 206 395 L184 395 C178 352 168 306 154 252 Z" fill="${spec.tunicShade}" opacity="0.56" filter="url(#${uid}BlurSm)"/>
        <path d="M214 236 C242 294 258 346 270 395 L246 395 C234 346 218 296 198 244 Z" fill="${spec.tunicShade}" opacity="0.5" filter="url(#${uid}BlurSm)"/>
        <path d="M180 250 C196 306 206 350 214 392" stroke="${spec.rimLight}" stroke-width="1.4" stroke-opacity="0.22" fill="none" stroke-linecap="round"/>
        <!-- Escote clásico ribeteado -->
        <path d="M126 216 Q160 258 194 216" fill="none" stroke="url(#${uid}GoldMetal)" stroke-width="2.4" stroke-opacity="0.9"/>

        <!-- Manto griego cruzado (himation) con caída orgánica y sombreado pictórico -->
        <path d="M22 395 C28 326 38 282 54 256 C68 234 98 217 134 213 C162 266 196 318 248 370 L224 395 Z" fill="url(#${uid}Mantle)" stroke="${spec.ink}" stroke-opacity="0.46" stroke-width="1.35" stroke-linejoin="round"/>
        <!-- Sombras suaves de volumen entre pliegues -->
        <path d="M62 248 C94 298 128 344 176 395 L140 395 C100 344 70 300 46 268 Z" fill="${spec.mantleShade}" opacity="0.58" filter="url(#${uid}BlurSm)"/>
        <path d="M40 304 C66 338 92 368 118 395 L82 395 C62 370 46 342 32 316 Z" fill="${spec.mantleShade}" opacity="0.48" filter="url(#${uid}BlurSm)"/>
        <!-- Crestas iluminadas del manto -->
        <path d="M98 230 C146 294 188 340 226 376" fill="none" stroke="${spec.keyLight}" stroke-width="4.2" stroke-opacity="0.32" stroke-linecap="round" filter="url(#${uid}BlurSm)"/>
        <path d="M72 252 C110 306 144 352 178 392" fill="none" stroke="${spec.keyLight}" stroke-width="2.4" stroke-opacity="0.28" stroke-linecap="round" filter="url(#${uid}BlurXs)"/>
        <path d="M84 244 Q134 308 198 378 M54 292 Q94 344 134 394" stroke="${spec.ink}" stroke-width="1.2" fill="none" stroke-opacity="0.34" stroke-linecap="round"/>

        <!-- Cenefa dorada metalizada -->
        <path d="M130 216 C158 267 192 318 244 370" stroke="url(#${uid}GoldMetal)" stroke-width="3.4" fill="none" stroke-opacity="0.92"/>
        <path d="M123 220 C151 271 184 322 236 374" stroke="${spec.ink}" stroke-width="0.95" fill="none" stroke-opacity="0.34"/>

        <!-- Luz cálida de borde sobre el hombro izquierdo -->
        <path d="M52 260 C66 234 96 218 130 214" fill="none" stroke="${spec.keyLight}" stroke-width="3" stroke-opacity="0.58" stroke-linecap="round" filter="url(#${uid}BlurXs)"/>

        ${buildBroochAndProp(spec, uid)}
      </g>

      <!-- ===== CUELLO ANATÓMICO CON TENDONES, CLAVÍCULAS Y SOMBRA PROYECTADA ===== -->
      <path d="M131 188 L189 188 L196 244 Q160 264 124 244 Z" fill="url(#${uid}NeckSkin)" stroke="${spec.ink}" stroke-opacity="0.4" stroke-width="1.2"/>
      <path d="M132 192 Q160 232 188 192 L191 226 Q160 246 129 226 Z" fill="${spec.skinDeep}" opacity="0.44" filter="url(#${uid}BlurSm)"/>
      <!-- Fosa yugular y tendones suaves -->
      <path d="M140 208 Q151 228 156 242 M180 208 Q169 228 164 242" fill="none" stroke="${spec.skinShade}" stroke-width="1.2" stroke-opacity="0.42" stroke-linecap="round"/>
      <path d="M146 242 Q160 248 174 242" fill="none" stroke="${spec.keyLight}" stroke-width="1.3" stroke-opacity="0.32" stroke-linecap="round"/>

      <!-- ===== CABELLO TRASERO ===== -->
      ${buildBackHair(spec, uid)}

      <!-- ===== OREJAS ANATÓMICAS CON CALIDEZ SUBCUTÁNEA ===== -->
      <g>
        <path d="M111 126 C99 127 98 156 112 160" fill="${spec.skinLight}" stroke="${spec.ink}" stroke-opacity="0.44" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M107 134 C102 139 103 149 108 153" fill="none" stroke="${spec.sssWarm}" stroke-width="2" stroke-opacity="0.44" stroke-linecap="round"/>
        <path d="M209 126 C221 127 222 156 208 160" fill="${spec.skinShade}" stroke="${spec.ink}" stroke-opacity="0.44" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M213 134 C218 139 217 149 212 153" fill="none" stroke="${spec.skinDeep}" stroke-width="1.5" stroke-opacity="0.42" stroke-linecap="round"/>
      </g>

      <!-- ===== ROSTRO PICTÓRICO CON VOLUMEN SUAVE, SSS Y LUZ DE BORDE ===== -->
      <path d="${spec.faceContour}" fill="url(#${uid}Skin)" stroke="${spec.ink}" stroke-opacity="0.46" stroke-width="1.3"/>
      <g clip-path="url(#${uid}FaceClip)">
        <!-- Glaseado general de luz cálida de llave -->
        <rect x="100" y="48" width="120" height="176" fill="url(#${uid}WarmKey)"/>
        <!-- Sombra volumétrica suave en el lado derecho del rostro -->
        <path d="M174 54 C202 64 214 90 214 132 C214 164 202 190 184 214 L166 214 C178 192 184 166 186 138 C188 106 184 78 174 54 Z" fill="${spec.skinShade}" opacity="0.44" filter="url(#${uid}BlurMd)"/>
        <!-- Banda cálida subcutánea (SSS) en pómulos y borde de sombra -->
        <ellipse cx="128" cy="147" rx="14" ry="7.5" fill="${spec.sssWarm}" opacity="0.24" filter="url(#${uid}BlurSm)"/>
        <ellipse cx="188" cy="147" rx="14" ry="7.5" fill="${spec.sssWarm}" opacity="0.22" filter="url(#${uid}BlurSm)"/>
        <ellipse cx="160" cy="150" rx="8.5" ry="4.5" fill="${spec.sssWarm}" opacity="0.16" filter="url(#${uid}BlurSm)"/>
        <!-- Luces de volumen en frente y pómulo izquierdo -->
        <ellipse cx="144" cy="92" rx="22" ry="12" fill="${spec.keyLight}" opacity="0.22" filter="url(#${uid}BlurMd)"/>
        <ellipse cx="130" cy="140" rx="12" ry="6" fill="${spec.keyLight}" opacity="0.26" filter="url(#${uid}BlurSm)"/>
        <!-- Luz de borde cálida en la sien y mejilla izquierda -->
        <path d="M113 94 C110 120 112 146 121 168" fill="none" stroke="${spec.rimLight}" stroke-width="3.2" stroke-opacity="0.48" stroke-linecap="round" filter="url(#${uid}BlurXs)"/>
      </g>

      ${spec.ageLines ? `
        <path d="M138 97.5 Q160 94 182 97.5 M145 103 Q160 100.5 175 103" fill="none" stroke="${spec.skinShade}" stroke-width="0.95" stroke-opacity="0.44" stroke-linecap="round"/>
        <path d="M126 141 Q136 144 146 142 M174 142 Q184 144 194 141" fill="none" stroke="${spec.skinShade}" stroke-width="0.85" stroke-opacity="0.34" stroke-linecap="round"/>
        <path d="M142 152 Q137 161 135 168 M178 152 Q183 161 185 168" fill="none" stroke="${spec.skinShade}" stroke-width="0.9" stroke-opacity="0.32" stroke-linecap="round"/>
      ` : `
        <path d="M128 142 Q137 144.5 146 142.5 M174 142.5 Q183 144.5 192 142" fill="none" stroke="${spec.skinShade}" stroke-width="0.75" stroke-opacity="0.24" stroke-linecap="round"/>
      `}

      <!-- Nariz anatómica con plano lateral sombreado, fosas sutiles y brillo cálido -->
      <g>
        <path d="M161 114 L169.5 147.5 Q164.5 154 157.5 152.5 Z" fill="${spec.skinShade}" opacity="0.34" filter="url(#${uid}BlurXs)"/>
        <path d="M159 115 L156.2 147.5 Q160 153.5 166.5 149.2" fill="none" stroke="${spec.ink}" stroke-width="1.35" stroke-opacity="0.58" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M154.5 149.5 Q156.8 151.6 158.8 150.5 M162.5 150.8 Q165 151.8 167 149.6" fill="none" stroke="${spec.skinDeep}" stroke-width="1.1" stroke-opacity="0.55" stroke-linecap="round"/>
        <path d="M157.8 119 L156.6 144" stroke="${spec.keyLight}" stroke-width="1.6" stroke-opacity="0.52" stroke-linecap="round"/>
        <circle cx="158.6" cy="147.5" r="2.1" fill="${spec.keyLight}" opacity="0.36" filter="url(#${uid}BlurXs)"/>
      </g>

      <!-- ===== BARBA ESCULPIDA POR CAPAS ===== -->
      ${buildBeard(spec, uid)}

      <!-- ===== CABELLO FRONTAL + ACCESORIO ===== -->
      ${buildFrontHair(spec, uid)}
      ${buildHeadAccessory(spec)}

      <!-- ===== 5 CAPAS DE EXPRESIÓN CON data-expr ===== -->
      ${buildExpressionsBlock(spec, uid, expr)}

      <!-- ===== PÁRPADOS NATIVOS PARA PARPADEO IRREGULAR ===== -->
      <g class="rig-eyelids" aria-hidden="true">
        <path d="M121 129 Q137 120 153 129 Q137 137 121 129 Z" fill="${spec.skinLid}"/>
        <path d="M122 129.5 Q137 134 152 129.5" stroke="${spec.lashInk}" stroke-width="2.1" fill="none" stroke-linecap="round"/>
        <path d="M167 129 Q183 120 199 129 Q183 137 167 129 Z" fill="${spec.skinLid}"/>
        <path d="M168 129.5 Q183 134 198 129.5" stroke="${spec.lashInk}" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <!-- ===== BOCA ARTICULADA SINCRONIZADA (LIP-SYNC: closed | half | open | wide) ===== -->
      <g class="rig-mouth-layer" aria-hidden="true">
        <g class="rig-mouth rig-mouth--half">
          <path d="M144 170.5 Q160 168.5 176 170.5 L175 182.5 Q160 185.5 145 182.5 Z" fill="${spec.beardMid}"/>
          <ellipse cx="160" cy="176.2" rx="8.6" ry="2.7" fill="#321414" stroke="${spec.lipTop}" stroke-width="1.25"/>
          <path d="M153.5 175.2 Q160 174.2 166.5 175.2" stroke="#FAF2E8" stroke-width="0.95" stroke-opacity="0.72" fill="none" stroke-linecap="round"/>
          <path d="M134 170.5 C144 160.5 154 160.5 160 164.5 C166 160.5 176 160.5 186 170.5 C176 174 167 171.5 160 169.8 C153 171.5 144 174 134 170.5 Z" fill="url(#${uid}Beard)" stroke="${spec.ink}" stroke-opacity="0.38" stroke-width="1"/>
        </g>

        <g class="rig-mouth rig-mouth--open">
          <path d="M143 170.5 Q160 168.5 177 170.5 L176 187 Q160 191 144 187 Z" fill="${spec.beardMid}"/>
          <path d="M149 174.4 Q160 171.6 171 174.4 Q170 182.6 160 183.6 Q150 182.6 149 174.4 Z" fill="#2E1212" stroke="${spec.lipTop}" stroke-width="1.35"/>
          <path d="M152.5 175 Q160 173.6 167.5 175" stroke="#FDF5EC" stroke-width="1.5" stroke-opacity="0.82" fill="none" stroke-linecap="round"/>
          <path d="M154.5 181.4 Q160 180 165.5 181.4" stroke="#9B4D42" stroke-width="1.5" stroke-opacity="0.78" fill="none" stroke-linecap="round"/>
          <path d="M134 170 C144 160 154 160 160 164 C166 160 176 160 186 170 C176 173.5 167 171 160 169.3 C153 171 144 173.5 134 170 Z" fill="url(#${uid}Beard)" stroke="${spec.ink}" stroke-opacity="0.38" stroke-width="1"/>
        </g>

        <g class="rig-mouth rig-mouth--wide">
          <path d="M142 170 Q160 168 178 170 L177 190 Q160 194.5 143 190 Z" fill="${spec.beardMid}"/>
          <path d="M147.5 173.8 Q160 170.6 172.5 173.8 Q171.5 185 160 186.6 Q148.5 185 147.5 173.8 Z" fill="#290F10" stroke="${spec.lipTop}" stroke-width="1.4"/>
          <path d="M151.5 174.6 Q160 173 168.5 174.6" stroke="#FFFDF8" stroke-width="1.8" stroke-opacity="0.86" fill="none" stroke-linecap="round"/>
          <ellipse cx="160" cy="183.2" rx="5.6" ry="2.1" fill="#9B4D42" opacity="0.76"/>
          <path d="M134 169.5 C144 159.5 154 159.5 160 163.5 C166 159.5 176 159.5 186 169.5 C176 173 167 170.5 160 168.8 C153 170.5 144 173 134 169.5 Z" fill="url(#${uid}Beard)" stroke="${spec.ink}" stroke-opacity="0.38" stroke-width="1"/>
        </g>
      </g>
    </svg>`;
}

export function getAnimeThinkerAccent(characterId) {
  return (PAINTERLY_THINKER_SPECS[characterId] && PAINTERLY_THINKER_SPECS[characterId].accent) || '#D4AF37';
}

export const CHARACTER_SPRITE_META = {
  tales: { src: 'assets/characters/tales.png', label: 'Tales de Mileto', thumbPos: '50% 10%' },
  heraclito: { src: 'assets/characters/heraclito.png', label: 'Heráclito de Éfeso', thumbPos: '50% 10%' },
  parmenides: { src: 'assets/characters/parmenides.png', label: 'Parménides de Elea', thumbPos: '50% 8%' },
  anaximandro: { src: 'assets/characters/anaximandro.png', label: 'Anaximandro de Mileto', thumbPos: '50% 10%' },
  anaximenes: { src: 'assets/characters/anaximenes.png', label: 'Anaxímenes de Mileto', thumbPos: '50% 10%' },
  pitagoras: { src: 'assets/characters/pitagoras.png', label: 'Pitágoras de Samos', thumbPos: '50% 9%' },
  empedocles: { src: 'assets/characters/empedocles.png', label: 'Empédocles de Agrigento', thumbPos: '50% 9%' },
  anaxagoras: { src: 'assets/characters/anaxagoras.png', label: 'Anaxágoras de Clazomenai', thumbPos: '50% 9%' },
  democrito: { src: 'assets/characters/democrito.png', label: 'Demócrito de Abdera', thumbPos: '50% 6%' },
  protagoras: { src: 'assets/characters/protagoras.png', label: 'Protágoras de Abdera', thumbPos: '50% 6%' },
  socrates: { src: 'assets/characters/socrates.png', label: 'Sócrates', thumbPos: '50% 6%' },
  platon: { src: 'assets/characters/platon.png', label: 'Platón', thumbPos: '50% 6%' },
  aristoteles: { src: 'assets/characters/aristoteles.png', label: 'Aristóteles de Estagira', thumbPos: '50% 6%' },
  epicuro: { src: 'assets/characters/epicuro.png', label: 'Epicuro', thumbPos: '50% 6%' },
  zenon: { src: 'assets/characters/zenon.png', label: 'Zenón de Citio', thumbPos: '50% 6%' }
};

const PRELOADED_CHARACTERS = new Map();

export function getCharacterExpressionSrc(characterId, expression = 'serio') {
  const id = CHARACTER_SPRITE_META[characterId] ? characterId : 'tales';
  const expr = normalizeExpression(expression);
  return `assets/characters/${id}/${expr}.png`;
}

export function getCharacterLayerUrls(characterId) {
  const id = CHARACTER_SPRITE_META[characterId] ? characterId : 'tales';
  const base = `assets/characters/${id}`;
  return [
    `${base}/serio.png`,
    `${base}/reflexivo.png`,
    `${base}/desafiante.png`,
    `${base}/solemne.png`,
    `${base}/divertido.png`,
    `${base}/mouth_half.png`,
    `${base}/mouth_open.png`,
    `${base}/mouth_wide.png`,
    `${base}/blink.png`
  ];
}

export function preloadCharacterExpressions(characterId) {
  if (!characterId || typeof Image === 'undefined') return;
  const id = CHARACTER_SPRITE_META[characterId] ? characterId : 'tales';
  if (PRELOADED_CHARACTERS.has(id)) return;
  const imgs = getCharacterLayerUrls(id).map((url) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    return img;
  });
  PRELOADED_CHARACTERS.set(id, imgs);
}

export function buildCharacterSpriteMarkup(characterId, { isThumb = false, expression = 'serio' } = {}) {
  const id = CHARACTER_SPRITE_META[characterId] ? characterId : 'tales';
  const meta = CHARACTER_SPRITE_META[id];
  const normExpr = normalizeExpression(expression);

  if (isThumb) {
    const posStyle = ` style="object-position: ${meta.thumbPos};"`;
    return `<img class="portrait-sprite-img portrait-sprite-img--thumb" src="assets/characters/${id}/serio.png" alt="Retrato de ${meta.label}" draggable="false" decoding="async" data-character="${id}"${posStyle}/>`;
  }

  preloadCharacterExpressions(id);
  const base = `assets/characters/${id}`;
  const exprLayers = VALID_EXPRESSIONS.map((expr) => {
    const isSizing = expr === 'serio';
    const cls = isSizing
      ? 'portrait-sprite-img portrait-expr-layer portrait-expr-layer--base'
      : 'portrait-sprite-img portrait-expr-layer';
    return `<img class="${cls}" src="${base}/${expr}.png" alt="${isSizing ? `Retrato de ${meta.label}` : ''}" aria-hidden="${isSizing ? 'false' : 'true'}" draggable="false" decoding="async" data-character="${id}" data-expr-layer="${expr}"/>`;
  }).join('');

  return `
    <div class="portrait-sprite-stack" data-character="${id}" data-active-expr="${normExpr}">
      ${exprLayers}
      <img class="portrait-sprite-img portrait-mouth-layer" src="${base}/mouth_half.png" alt="" aria-hidden="true" draggable="false" decoding="async" data-mouth-layer="half"/>
      <img class="portrait-sprite-img portrait-mouth-layer" src="${base}/mouth_open.png" alt="" aria-hidden="true" draggable="false" decoding="async" data-mouth-layer="open"/>
      <img class="portrait-sprite-img portrait-mouth-layer" src="${base}/mouth_wide.png" alt="" aria-hidden="true" draggable="false" decoding="async" data-mouth-layer="wide"/>
      <img class="portrait-sprite-img portrait-blink-layer" src="${base}/blink.png" alt="" aria-hidden="true" draggable="false" decoding="async"/>
    </div>`;
}
