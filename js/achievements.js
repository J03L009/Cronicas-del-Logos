/**
 * Crónicas del Logos — Sistema de Logros Únicos y Recompensas Tangibles ("Sellos del Archivo")
 * - 10 sellos coleccionables con emblema vectorial SVG exclusivo (cero íconos repetidos, cero emojis).
 * - Cada logro declara explícitamente su recompensa real:
 *     1) Títulos honoríficos equipables junto a {nombre}
 *     2) Pergaminos Secretos coleccionables con citas y comentarios filosóficos
 * - Helper reutilizable `renderParchmentQuoteHtml(...)` para el acabado de pergamino antiguo
 *   en escenas, Códice, Mapa del Logos, Pantalla de Finales y Sala de Sellos.
 */

export const ARCHIVE_SEALS = [
  {
    id: 'ojo_filologo',
    category: 'exploracion',
    categoryLabel: 'Exploración y Códice',
    title: 'Ojo del Filólogo',
    description: 'Consulta palabras en naranja o descubre al menos 5 conceptos en el Códice.',
    hint: 'Toca palabras resaltadas en naranja durante el diálogo o explora el Códice.',
    rewardType: 'title',
    rewardTitle: 'Lector de Raíces',
    rewardSummary: 'Título equipable: «Lector de Raíces»',
    accent: '#D8A24A',
    waxColor: '#8B3A2B',
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20" stroke-opacity="0.45" stroke-dasharray="2 3"/>
        <circle cx="24" cy="24" r="16.5" stroke-opacity="0.85"/>
        <path d="M10.5 24c3.4-5.4 8.2-8.2 13.5-8.2S34.1 18.6 37.5 24c-3.4 5.4-8.2 8.2-13.5 8.2S13.9 29.4 10.5 24z"/>
        <circle cx="24" cy="24" r="4.6"/>
        <circle cx="24" cy="24" r="1.6" fill="currentColor" stroke="none"/>
        <path d="M24 11v2.6M24 34.4V37" stroke-opacity="0.65"/>
      </svg>`,
    check: (ctx) => ctx.termsConsulted >= 1 || ctx.totalDiscoveredTerms >= 5
  },
  {
    id: 'cartografo_logos',
    category: 'exploracion',
    categoryLabel: 'Exploración y Códice',
    title: 'Cartógrafo del Logos',
    description: 'Abre el Mapa del Logos y consulta la constelación de pensadores.',
    hint: 'Entra al Mapa del Logos desde la portada o el selector de capítulos.',
    rewardType: 'title',
    rewardTitle: 'Cartógrafo del Logos',
    rewardSummary: 'Título equipable: «Cartógrafo del Logos»',
    accent: '#6FA9C9',
    waxColor: '#365872',
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="24,4 38,10 44,24 38,38 24,44 10,38 4,24 10,10" stroke-opacity="0.5"/>
        <circle cx="24" cy="24" r="13.5" stroke-opacity="0.82"/>
        <polygon points="24,11 27.6,21.4 37,24 27.6,26.6 24,37 20.4,26.6 11,24 20.4,21.4" fill="currentColor" fill-opacity="0.16"/>
        <circle cx="24" cy="24" r="2.2" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => Boolean(ctx.mapOpened)
  },
  {
    id: 'sombra_exacta',
    category: 'dominio',
    categoryLabel: 'Dominio de Capítulos',
    title: 'Sombra Exacta',
    description: 'Alcanza al menos 80% de Sintonía con Tales de Mileto o supera su Duelo Dialéctico.',
    hint: 'Debate con precisión en el muelle de Mileto (Capítulo I).',
    rewardType: 'title',
    rewardTitle: 'Buscador del Arjé',
    rewardSummary: 'Título equipable: «Buscador del Arjé»',
    accent: '#59B5D6',
    waxColor: '#2E5E73',
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="19" stroke-opacity="0.55"/>
        <polygon points="24,10 37,33 11,33" fill="currentColor" fill-opacity="0.12"/>
        <line x1="24" y1="10" x2="24" y2="33" stroke-dasharray="2 2.5"/>
        <path d="M12 37c4-2 8 2 12 0s8 2 12 0"/>
        <circle cx="34" cy="14" r="2.3" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => {
      const rec = ctx.getChapter('filosofia_cap01_tales');
      return rec.bestSintonia >= 80 || (rec.bossBestScore && rec.bossBestScore.percent >= 60);
    }
  },
  {
    id: 'pulso_fuego',
    category: 'dominio',
    categoryLabel: 'Dominio de Capítulos',
    title: 'Pulso del Fuego',
    description: 'Domina el encuentro con Heráclito alcanzando 85% de Sintonía o más en Éfeso.',
    hint: 'Comprende el devenir y el Logos sin ceder al caos (Capítulo II).',
    rewardType: 'title',
    rewardTitle: 'Testigo del Devenir',
    rewardSummary: 'Título equipable: «Testigo del Devenir»',
    accent: '#E88346',
    waxColor: '#8A331E',
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="19" stroke-opacity="0.55"/>
        <path d="M24 9c3.5 5.4 8.5 8.8 8.5 15.2a8.5 8.5 0 0 1-17 0c0-4.2 2.4-7.3 4.4-9.8 0 3.2 2.1 4.4 3.4 4.4-.5-3.4-.3-6.6.7-9.8z" fill="currentColor" fill-opacity="0.15"/>
        <path d="M24 22.5c1.8 2.4 3.2 4.2 3.2 6.4a3.2 3.2 0 1 1-6.4 0c0-2.2 1.4-4 3.2-6.4z"/>
        <path d="M13 36.5h22" stroke-opacity="0.6"/>
      </svg>`,
    check: (ctx) => {
      const rec = ctx.getChapter('fil_02_heraclito');
      return rec.bestSintonia >= 85 || rec.endingsUnlocked.real;
    }
  },
  {
    id: 'centinela_elea',
    category: 'dominio',
    categoryLabel: 'Dominio de Capítulos',
    title: 'Centinela de Elea',
    description: 'Culmina el diálogo con Parménides en la Acrópolis de Elea.',
    hint: 'Completa el Capítulo III siguiendo la vía racional del ser.',
    rewardType: 'parchment',
    rewardSummary: 'Pergamino Secreto: Frase comentada de Parménides',
    accent: '#8C9BE0',
    waxColor: '#3F4B80',
    parchment: {
      quote: 'Pues lo mismo es pensar y ser.',
      author: 'Parménides de Elea',
      era: 'Elea · Siglo V a. C.',
      sealMark: 'ELEA',
      commentary: 'En el poema de Parménides, la razón no inventa caprichos: reconoce aquello que resiste la contradicción. Pensar con claridad equivale a tocar lo que verdaderamente permanece.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="19" stroke-opacity="0.55"/>
        <circle cx="24" cy="24" r="12" fill="currentColor" fill-opacity="0.10"/>
        <path d="M16 33h16M18 16v17M24 14v19M30 16v17"/>
        <path d="M15 16l9-4.5L33 16"/>
      </svg>`,
    check: (ctx) => {
      const rec = ctx.getChapter('fil_03_parmenides');
      return rec.completedCount > 0 || rec.endingsUnlocked.real || rec.endingsUnlocked.neutral;
    }
  },
  {
    id: 'oido_monocordio',
    category: 'dominio',
    categoryLabel: 'Dominio de Capítulos',
    title: 'Oído del Monocordio',
    description: 'Completa el capítulo de Pitágoras o supera su Duelo sobre número y armonía.',
    hint: 'Recorre el peristilo de Samos y descubre las razones numéricas (Capítulo VI).',
    rewardType: 'title',
    rewardTitle: 'Arquitecto de la Armonía',
    rewardSummary: 'Título equipable: «Arquitecto de la Armonía»',
    accent: '#DFB654',
    waxColor: '#7E5E1F',
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="19" stroke-opacity="0.55"/>
        <path d="M16 14c-2.5 5-2.5 14 2.5 18.5h11c5-4.5 5-13.5 2.5-18.5"/>
        <line x1="15" y1="15" x2="33" y2="15"/>
        <line x1="20.5" y1="15" x2="20.5" y2="32.5"/>
        <line x1="24" y1="15" x2="24" y2="32.5"/>
        <line x1="27.5" y1="15" x2="27.5" y2="32.5"/>
        <line x1="17" y1="36" x2="31" y2="36"/>
      </svg>`,
    check: (ctx) => {
      const rec = ctx.getChapter('fil_06_pitagoras');
      return rec.completedCount > 0 || (rec.bossBestScore && rec.bossBestScore.percent >= 60);
    }
  },
  {
    id: 'cuatro_raices',
    category: 'dominio',
    categoryLabel: 'Dominio de Capítulos',
    title: 'Equilibrio de las Cuatro Raíces',
    description: 'Concilia con Empédocles en los acantilados de Agrigento completando su crónica.',
    hint: 'Acompaña a Empédocles entre Amor, Odio y los cuatro elementos (Capítulo VII).',
    rewardType: 'parchment',
    rewardSummary: 'Pergamino Secreto: Frase comentada de Empédocles',
    accent: '#DB8364',
    waxColor: '#803C2A',
    parchment: {
      quote: 'Nada nace de lo que no es, ni puede perecer lo que es; solo hay mezcla e intercambio de lo mezclado.',
      author: 'Empédocles de Agrigento',
      era: 'Agrigento · Siglo V a. C.',
      sealMark: 'SICILIA',
      commentary: 'Empédocles tendió un puente entre Parménides y Heráclito: las cuatro raíces permanecen incorruptibles, pero el mundo cambia sin cesar al combinarse bajo el ritmo de Amor y Odio.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="19" stroke-opacity="0.55"/>
        <circle cx="24" cy="14" r="3.4" fill="currentColor" fill-opacity="0.18"/>
        <circle cx="34" cy="24" r="3.4" fill="currentColor" fill-opacity="0.18"/>
        <circle cx="24" cy="34" r="3.4" fill="currentColor" fill-opacity="0.18"/>
        <circle cx="14" cy="24" r="3.4" fill="currentColor" fill-opacity="0.18"/>
        <polygon points="24,17.5 30.5,24 24,30.5 17.5,24"/>
      </svg>`,
    check: (ctx) => {
      const rec = ctx.getChapter('fil_07_empedocles');
      return rec.completedCount > 0 || rec.endingsUnlocked.real || rec.endingsUnlocked.neutral;
    }
  },
  {
    id: 'sintonia_absoluta',
    category: 'maestria',
    categoryLabel: 'Maestría Profunda',
    title: 'Sintonía Absoluta',
    description: 'Alcanza el 100% exacto de Sintonía al dialogar en cualquier capítulo.',
    hint: 'Responde con precisión cada pregunta filosófica hasta completar el 100%.',
    rewardType: 'parchment',
    rewardSummary: 'Pergamino Secreto: Frase comentada de Tales',
    accent: '#F0CF72',
    waxColor: '#7C581E',
    parchment: {
      quote: 'Lo más difícil es conocerse a sí mismo; lo más fácil, aconsejar a otro.',
      author: 'Tales de Mileto',
      era: 'Mileto · Siglo VI a. C.',
      sealMark: 'MILETO',
      commentary: 'Antes de medir pirámides o explicar eclipses, Tales advirtió que la lucidez comienza examinando las propias certezas. La Sintonía perfecta nace de escuchar sin prisa.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="19.5" stroke-opacity="0.48"/>
        <circle cx="24" cy="24" r="14" stroke-opacity="0.82"/>
        <path d="M24 8v5M24 35v5M8 24h5M35 24h5M13 13l3.5 3.5M31.5 31.5L35 35M35 13l-3.5 3.5M16.5 31.5L13 35"/>
        <circle cx="24" cy="24" r="5" fill="currentColor" fill-opacity="0.22"/>
      </svg>`,
    check: (ctx) => ctx.bestSintonia >= 100
  },
  {
    id: 'guardian_final_real',
    category: 'maestria',
    categoryLabel: 'Maestría Profunda',
    title: 'Guardián del Final Real',
    description: 'Desbloquea un Final Real jugando en modo Lectura profunda.',
    hint: 'Supera el 90% de Sintonía en Lectura profunda para revelar el Final Real.',
    rewardType: 'both',
    rewardTitle: 'Voz del Archivo',
    rewardSummary: 'Título «Voz del Archivo» + Pergamino de Heráclito',
    accent: '#E8C962',
    waxColor: '#7D2824',
    parchment: {
      quote: 'La armonía oculta es más fuerte que la manifiesta.',
      author: 'Heráclito de Éfeso',
      era: 'Éfeso · Siglo V a. C.',
      sealMark: 'LOGOS',
      commentary: 'Al completar una Lectura profunda descubres lo que escapa a la mirada apresurada: las tensiones que parecen opuestas sostienen en secreto el orden del cosmos.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="19.5" stroke-opacity="0.5"/>
        <path d="M12 31l2.8-13 5.7 6.2L24 14l3.5 10.2 5.7-6.2L36 31H12z" fill="currentColor" fill-opacity="0.18"/>
        <line x1="13" y1="35" x2="35" y2="35"/>
        <circle cx="24" cy="11.5" r="1.6" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => ctx.realEndingsCount >= 1
  },
  {
    id: 'lector_incansable',
    category: 'maestria',
    categoryLabel: 'Maestría Profunda',
    title: 'Lector Incansable',
    description: 'Completa los 7 capítulos de Filosofía de Tales a Empédocles.',
    hint: 'Culmina al menos una vez cada uno de los 7 capítulos activos de Filosofía.',
    rewardType: 'both',
    rewardTitle: 'Custodio del Logos',
    rewardSummary: 'Título «Custodio del Logos» + Pergamino de Anaximandro',
    accent: '#F5DB86',
    waxColor: '#6D2420',
    parchment: {
      quote: 'Las cosas se rinden mutuamente justicia y reparación según el orden del tiempo.',
      author: 'Anaximandro de Mileto',
      era: 'Mileto · Siglo VI a. C.',
      sealMark: 'APEIRON',
      commentary: 'El fragmento filosófico más antiguo conservado en Occidente recuerda que ningún elemento domina para siempre: el equilibrio del cosmos se escribe a lo largo del tiempo.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="19.5" stroke-opacity="0.55"/>
        <path d="M12 16.5A3.5 3.5 0 0 1 15.5 13H24v21h-8.5A3.5 3.5 0 0 0 12 37V16.5z" fill="currentColor" fill-opacity="0.12"/>
        <path d="M36 16.5A3.5 3.5 0 0 0 32.5 13H24v21h8.5a3.5 3.5 0 0 1 3.5 3V16.5z" fill="currentColor" fill-opacity="0.12"/>
        <circle cx="24" cy="8.5" r="2" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => ctx.completedPhilosophyChapters >= 7
  },

  /* ==================== LOGROS EXCLUSIVOS DE 100% POR JEFE FINAL ==================== */
  {
    id: 'dominio_100_mileto',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    chapterId: 'filosofia_cap01_tales',
    isBoss100: true,
    title: 'Dominio Absoluto: Mileto (100%)',
    description: 'Superaste la Prueba Final de Tales de Mileto con 100% de precisión, forjando el Astrolabio del Agua en oro puro.',
    hint: 'Supera el Juicio de Mileto sin fallar ninguna fase (100%) para forjar la Reliquia de Oro Puro.',
    rewardType: 'both',
    rewardTitle: 'Heredero de Mileto',
    rewardSummary: 'Reliquia Dorada en Cap. I + Título «Heredero de Mileto» + Pergamino Secreto',
    accent: '#F5D77A',
    waxColor: '#7C581E',
    parchment: {
      quote: 'El agua sostiene la semilla, pero solo la razón despierta mide la sombra de las pirámides.',
      author: 'Tales de Mileto',
      era: 'Mileto, Jonia · Maestría 100%',
      sealMark: 'MILETO 100%',
      commentary: 'Alcanzar el dominio absoluto ante Tales significa haber cruzado de verdad del mito al logos: observar sin prisa, formular hipótesis naturales y demostrarlas con claridad.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <circle cx="24" cy="24" r="16.5" stroke-dasharray="6 2.5"/>
        <polygon points="24,11 35,31 13,31" fill="currentColor" fill-opacity="0.22"/>
        <path d="M13 35.5c3.6-2 7.4 2 11 0s7.4 2 11 0"/>
        <circle cx="24" cy="7.5" r="1.8" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('filosofia_cap01_tales')
  },
  {
    id: 'dominio_100_efeso',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    chapterId: 'fil_02_heraclito',
    isBoss100: true,
    title: 'Dominio Absoluto: Éfeso (100%)',
    description: 'Superaste el Crisol de Éfeso ante Heráclito con 100% de precisión, forjando el Crisol del Fuego Vivo en oro puro.',
    hint: 'Supera el Crisol de Éfeso sin fallar ninguna fase (100%) para forjar la Reliquia de Oro Puro.',
    rewardType: 'both',
    rewardTitle: 'Señor del Fuego Vivo',
    rewardSummary: 'Reliquia Dorada en Cap. II + Título «Señor del Fuego Vivo» + Pergamino Secreto',
    accent: '#F59B56',
    waxColor: '#8B331C',
    parchment: {
      quote: 'El camino que sube y el camino que baja son uno y el mismo para quien contempla el Logos.',
      author: 'Heráclito de Éfeso',
      era: 'Éfeso, Jonia · Maestría 100%',
      sealMark: 'ÉFESO 100%',
      commentary: 'Quien atraviesa sin dudar el juicio de Heráclito comprende que el cambio incesante no es desorden: es una llama viva que arde y se apaga según medida exacta.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <circle cx="24" cy="24" r="16.5" stroke-dasharray="6 2.5"/>
        <path d="M24 10c3.6 5.2 8.2 8.8 8.2 14.8a8.2 8.2 0 0 1-16.4 0c0-4 2.2-6.8 4.2-9.2 0 3 2 4.2 3.3 4.2-.5-3.2-.3-6.4.7-9.8z" fill="currentColor" fill-opacity="0.22"/>
        <line x1="14" y1="36" x2="34" y2="36"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_02_heraclito')
  },
  {
    id: 'dominio_100_elea',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    chapterId: 'fil_03_parmenides',
    isBoss100: true,
    title: 'Dominio Absoluto: Elea (100%)',
    description: 'Superaste la Esfera de Elea ante Parménides con 100% de precisión, forjando la Esfera del Ser en oro puro.',
    hint: 'Supera la Esfera de Elea sin fallar ninguna fase (100%) para forjar la Reliquia de Oro Puro.',
    rewardType: 'both',
    rewardTitle: 'Guardián del Ser',
    rewardSummary: 'Reliquia Dorada en Cap. III + Título «Guardián del Ser» + Pergamino Secreto',
    accent: '#A9B6F2',
    waxColor: '#3E4B80',
    parchment: {
      quote: 'Semejante a la masa de una esfera bien redonda, equilibrada desde el centro en todas direcciones.',
      author: 'Parménides de Elea',
      era: 'Elea, Magna Grecia · Maestría 100%',
      sealMark: 'ELEA 100%',
      commentary: 'Sostener cada argumento ante Parménides sin contradicción demuestra fidelidad a la Vía de la Verdad: el pensamiento riguroso no cede ante la costumbre ni las apariencias.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <circle cx="24" cy="24" r="14" fill="currentColor" fill-opacity="0.18"/>
        <ellipse cx="24" cy="24" rx="14" ry="5.5"/>
        <ellipse cx="24" cy="24" rx="5.5" ry="14"/>
        <circle cx="24" cy="24" r="2.2" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_03_parmenides')
  },
  {
    id: 'dominio_100_apeiron',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    chapterId: 'fil_04_anaximandro',
    isBoss100: true,
    title: 'Dominio Absoluto: Ápeiron (100%)',
    description: 'Superaste el Abismo del Ápeiron ante Anaximandro con 100% de precisión, forjando el Orbe del Ápeiron en oro puro.',
    hint: 'Supera el Abismo del Ápeiron sin fallar ninguna fase (100%) para forjar la Reliquia de Oro Puro.',
    rewardType: 'both',
    rewardTitle: 'Navegante del Infinito',
    rewardSummary: 'Reliquia Dorada en Cap. IV + Título «Navegante del Infinito» + Pergamino Secreto',
    accent: '#BA9FF2',
    waxColor: '#4E397A',
    parchment: {
      quote: 'La Tierra permanece suspendida sin apoyo alguno porque guarda igual distancia respecto de todas las cosas.',
      author: 'Anaximandro de Mileto',
      era: 'Mileto, Jonia · Maestría 100%',
      sealMark: 'ÁPEIRON 100%',
      commentary: 'Comprender el ápeiron con precisión absoluta exige abandonar los apoyos visibles y confiar en la simetría racional del cosmos y su compensación en el tiempo.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <circle cx="24" cy="24" r="15" stroke-dasharray="3 3"/>
        <circle cx="24" cy="24" r="8.5" fill="currentColor" fill-opacity="0.22"/>
        <path d="M11 24c4-8 22-8 26 0-4 8-22 8-26 0z"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_04_anaximandro')
  },
  {
    id: 'dominio_100_vientos',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    chapterId: 'fil_05_anaximenes',
    isBoss100: true,
    title: 'Dominio Absoluto: Vientos (100%)',
    description: 'Superaste la Prueba de los Vientos ante Anaxímenes con 100% de precisión, forjando la Rosa del Aliento en oro puro.',
    hint: 'Supera la Prueba de los Vientos sin fallar ninguna fase (100%) para forjar la Reliquia de Oro Puro.',
    rewardType: 'both',
    rewardTitle: 'Intérprete del Aliento',
    rewardSummary: 'Reliquia Dorada en Cap. V + Título «Intérprete del Aliento» + Pergamino Secreto',
    accent: '#91D8E8',
    waxColor: '#2B5B6B',
    parchment: {
      quote: 'Todo cuanto existe brota de un mismo soplo que, al expandirse, se enciende y, al apretarse, se vuelve roca.',
      author: 'Anaxímenes de Mileto',
      era: 'Mileto, Jonia · Maestría 100%',
      sealMark: 'AIRE 100%',
      commentary: 'Superar sin tropiezos el juicio de Anaxímenes confirma tu dominio de la rarefacción y la condensación: el puente entre lo invisible y lo sólido mediante cambios medibles.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <polygon points="24,8 27.5,20.5 40,24 27.5,27.5 24,40 20.5,27.5 8,24 20.5,20.5" fill="currentColor" fill-opacity="0.22"/>
        <circle cx="24" cy="24" r="6.5"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_05_anaximenes')
  },
  {
    id: 'dominio_100_crotona',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    chapterId: 'fil_06_pitagoras',
    isBoss100: true,
    title: 'Dominio Absoluto: Crotona (100%)',
    description: 'Superaste el Compás de Crotona ante Pitágoras con 100% de precisión, forjando la Tetraktys de Oro puro.',
    hint: 'Supera el Compás de Crotona sin fallar ninguna fase (100%) para forjar la Reliquia de Oro Puro.',
    rewardType: 'both',
    rewardTitle: 'Maestro de la Proporción',
    rewardSummary: 'Reliquia Dorada en Cap. VI + Título «Maestro de la Proporción» + Pergamino Secreto',
    accent: '#F5D06A',
    waxColor: '#7D5C18',
    parchment: {
      quote: 'El número gobierna las formas y las ideas, y es la medida secreta que afina las cuerdas del cosmos.',
      author: 'Pitágoras de Samos',
      era: 'Crotona, Magna Grecia · Maestría 100%',
      sealMark: 'CROTONA 100%',
      commentary: 'Forjar la Tetraktys sin una sola disonancia significa reconocer que el mundo no solo tiene materia, sino proporción, intervalo y disciplina interior.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <polygon points="24,10 38,35 10,35" fill="currentColor" fill-opacity="0.2"/>
        <circle cx="24" cy="18" r="1.6" fill="currentColor" stroke="none"/>
        <circle cx="20.5" cy="24" r="1.6" fill="currentColor" stroke="none"/>
        <circle cx="27.5" cy="24" r="1.6" fill="currentColor" stroke="none"/>
        <circle cx="17" cy="30" r="1.6" fill="currentColor" stroke="none"/>
        <circle cx="24" cy="30" r="1.6" fill="currentColor" stroke="none"/>
        <circle cx="31" cy="30" r="1.6" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_06_pitagoras')
  },
  {
    id: 'dominio_100_agrigento',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    chapterId: 'fil_07_empedocles',
    isBoss100: true,
    title: 'Dominio Absoluto: Agrigento (100%)',
    description: 'Superaste el Círculo de Agrigento ante Empédocles con 100% de precisión, forjando el Sello de las Cuatro Raíces en oro puro.',
    hint: 'Supera el Círculo de Agrigento sin fallar ninguna fase (100%) para forjar la Reliquia de Oro Puro.',
    rewardType: 'both',
    rewardTitle: 'Conciliador de Raíces',
    rewardSummary: 'Reliquia Dorada en Cap. VII + Título «Conciliador de Raíces» + Pergamino Secreto',
    accent: '#F09A7A',
    waxColor: '#7F3925',
    parchment: {
      quote: 'Unas veces todo converge en unidad bajo el Amor; otras, cada raíz se separa bajo el impulso del Odio.',
      author: 'Empédocles de Agrigento',
      era: 'Agrigento, Sicilia · Maestría 100%',
      sealMark: 'SICILIA 100%',
      commentary: 'Responder sin fisuras en Agrigento culmina la travesía presocrática: las cuatro raíces no nacen de la nada ni perecen, sino que danzan en mezcla y separación.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <polygon points="24,13 35,24 24,35 13,24" fill="currentColor" fill-opacity="0.22"/>
        <circle cx="24" cy="10.5" r="2.6"/>
        <circle cx="37.5" cy="24" r="2.6"/>
        <circle cx="24" cy="37.5" r="2.6"/>
        <circle cx="10.5" cy="24" r="2.6"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_07_empedocles')
  },
  {
    id: 'dominio_100_atenas',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    isBoss100: true,
    chapterId: 'fil_08_anaxagoras',
    title: 'Dominio Absoluto: Atenas (100%)',
    description: 'Superaste el Juicio de Atenas ante Anaxágoras con 100% de precisión, forjando el Amuleto del Nous y la Semilla en Oro.',
    hint: 'Supera el Juicio de Atenas acertando los 7 desafíos y la pregunta final decisiva (Oro 100%).',
    rewardType: 'both',
    rewardTitle: 'Testigo del Nous',
    rewardSummary: 'Amuleto de Oro en Cap. VIII + Título «Testigo del Nous» + Pergamino Secreto',
    accent: '#7CA3EB',
    waxColor: '#2D487A',
    parchment: {
      quote: 'Lo que aparece ante nuestros ojos es una ventana hacia lo invisible.',
      author: 'Anaxágoras de Clazomenai',
      era: 'Atenas · Maestría 100%',
      sealMark: 'ATENAS 100%',
      commentary: 'Sostener sin fallos el duelo en Atenas confirma la claridad del Nous: la observación paciente de lo cotidiano revela el orden invisible de las semillas y del cielo.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <circle cx="24" cy="24" r="14" stroke-dasharray="3 2.5"/>
        <path d="M24 12 C30 18, 30 30, 24 36 C18 30, 18 18, 24 12 Z" fill="currentColor" fill-opacity="0.22"/>
        <circle cx="24" cy="24" r="2.4" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_08_anaxagoras')
  },
  {
    id: 'dominio_100_abdera',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    isBoss100: true,
    chapterId: 'fil_09_democrito',
    title: 'Dominio Absoluto: Abdera (100%)',
    description: 'Superaste el Juicio de Abdera ante Demócrito con 100% de precisión, forjando el Amuleto del Átomo y el Vacío en Oro.',
    hint: 'Supera el Juicio de Abdera acertando los 7 desafíos y la pregunta final decisiva (Oro 100%).',
    rewardType: 'both',
    rewardTitle: 'Vigía del Vacío',
    rewardSummary: 'Amuleto de Oro en Cap. IX + Título «Vigía del Vacío» + Pergamino Secreto',
    accent: '#42A8B8',
    waxColor: '#1E5B68',
    parchment: {
      quote: 'En realidad solo existen átomos y vacío.',
      author: 'Demócrito de Abdera',
      era: 'Abdera · Maestría 100%',
      sealMark: 'ABDERA 100%',
      commentary: 'Responder sin fisuras ante Demócrito confirma que la claridad sobre lo diminuto e indivisible disipa el temor y abre el camino a la serenidad.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <ellipse cx="24" cy="24" rx="15" ry="7" transform="rotate(-30 24 24)"/>
        <ellipse cx="24" cy="24" rx="15" ry="7" transform="rotate(30 24 24)"/>
        <circle cx="24" cy="24" r="3.4" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_09_democrito')
  },
  {
    id: 'dominio_100_portico',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    isBoss100: true,
    chapterId: 'fil_10_protagoras',
    title: 'Dominio Absoluto: El Pórtico (100%)',
    description: 'Superaste el Juicio del Pórtico ante Protágoras con 100% de precisión, forjando el Amuleto de la Balanza y el Pórtico en Oro.',
    hint: 'Supera el Juicio del Pórtico acertando los 7 desafíos y la pregunta final decisiva (Oro 100%).',
    rewardType: 'both',
    rewardTitle: 'Orador de la Medida',
    rewardSummary: 'Amuleto de Oro en Cap. X + Título «Orador de la Medida» + Pergamino Secreto',
    accent: '#D47C52',
    waxColor: '#7B3C22',
    parchment: {
      quote: 'Sobre todo asunto existen dos razones contrapuestas que conviene sopesar con cuidado.',
      author: 'Protágoras de Abdera',
      era: 'Atenas · Maestría 100%',
      sealMark: 'PÓRTICO 100%',
      commentary: 'Sostener el equilibrio entre perspectiva humana y responsabilidad cívica convierte la palabra en puente de justicia dentro de la ciudad.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <line x1="24" y1="12" x2="24" y2="35"/>
        <line x1="12" y1="18" x2="36" y2="18"/>
        <path d="M12 18 L9 27 H15 Z M36 18 L33 27 H39 Z"/>
        <line x1="17" y1="35" x2="31" y2="35"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_10_protagoras')
  },
  {
    id: 'dominio_100_agora',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    isBoss100: true,
    chapterId: 'fil_11_socrates',
    title: 'Dominio Absoluto: El Ágora (100%)',
    description: 'Superaste el Juicio del Ágora ante Sócrates con 100% de precisión, forjando el Amuleto de la Brújula del Ágora en Oro.',
    hint: 'Supera el Juicio del Ágora acertando los 7 desafíos y la pregunta final decisiva (Oro 100%).',
    rewardType: 'both',
    rewardTitle: 'Buscador del Ágora',
    rewardSummary: 'Amuleto de Oro en Cap. XI + Título «Buscador del Ágora» + Pergamino Secreto',
    accent: '#C9A449',
    waxColor: '#6D541B',
    parchment: {
      quote: 'Una vida sin examen no merece ser vivida.',
      author: 'Sócrates',
      era: 'Atenas · Maestría 100%',
      sealMark: 'ÁGORA 100%',
      commentary: 'Superar el examen socrático con honestidad y claridad demuestra que la verdadera brújula interior nace de preguntar sin soberbia y cuidar el alma.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <polygon points="24,10 27.5,20.5 38,24 27.5,27.5 24,38 20.5,27.5 10,24 20.5,20.5" fill="currentColor" fill-opacity="0.22"/>
        <circle cx="24" cy="24" r="2.6" fill="currentColor" stroke="none"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_11_socrates')
  },
  {
    id: 'dominio_100_academia',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    isBoss100: true,
    chapterId: 'fil_12_platon',
    title: 'Dominio Absoluto: La Academia (100%)',
    description: 'Superaste el Juicio de la Academia ante Platón con 100% de precisión, forjando el Amuleto del Compás y la Idea en Oro.',
    hint: 'Supera el Juicio de la Academia acertando los 7 desafíos y la pregunta final decisiva (Oro 100%).',
    rewardType: 'both',
    rewardTitle: 'Geómetra de la Idea',
    rewardSummary: 'Amuleto de Oro en Cap. XII + Título «Geómetra de la Idea» + Pergamino Secreto',
    accent: '#768AD6',
    waxColor: '#31427A',
    parchment: {
      quote: 'La justicia es la armonía que nace cuando cada parte cumple su medida bajo la guía de la razón.',
      author: 'Platón',
      era: 'Atenas · Maestría 100%',
      sealMark: 'ACADEMIA 100%',
      commentary: 'Responder sin fisuras en la Academia confirma que el pensamiento educado distingue las sombras pasajeras de los modelos estables.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <polygon points="24,11 36,33 12,33" fill="currentColor" fill-opacity="0.2"/>
        <circle cx="24" cy="25" r="5"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_12_platon')
  },
  {
    id: 'dominio_100_liceo',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    isBoss100: true,
    chapterId: 'fil_13_aristoteles',
    title: 'Dominio Absoluto: El Liceo (100%)',
    description: 'Superaste el Juicio del Liceo ante Aristóteles con 100% de precisión, forjando el Amuleto del Eje y el Justo Medio en Oro.',
    hint: 'Supera el Juicio del Liceo acertando los 7 desafíos y la pregunta final decisiva (Oro 100%).',
    rewardType: 'both',
    rewardTitle: 'Maestro del Justo Medio',
    rewardSummary: 'Amuleto de Oro en Cap. XIII + Título «Maestro del Justo Medio» + Pergamino Secreto',
    accent: '#CE924A',
    waxColor: '#7A4F1E',
    parchment: {
      quote: 'Somos lo que hacemos repetidamente; la excelencia no es un acto aislado, sino un hábito.',
      author: 'Aristóteles de Estagira',
      era: 'Liceo · Maestría 100%',
      sealMark: 'LICEO 100%',
      commentary: 'Unir observación rigurosa, prudencia práctica y hábitos constantes forja un criterio firme en la vida cotidiana.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <line x1="10" y1="24" x2="38" y2="24"/>
        <line x1="24" y1="10" x2="24" y2="38"/>
        <circle cx="24" cy="24" r="6" fill="currentColor" fill-opacity="0.22"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_13_aristoteles')
  },
  {
    id: 'dominio_100_jardin',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    isBoss100: true,
    chapterId: 'fil_14_epicuro',
    title: 'Dominio Absoluto: El Jardín (100%)',
    description: 'Superaste el Juicio del Jardín ante Epicuro con 100% de precisión, forjando el Amuleto del Jardín y la Calma en Oro.',
    hint: 'Supera el Juicio del Jardín acertando los 7 desafíos y la pregunta final decisiva (Oro 100%).',
    rewardType: 'both',
    rewardTitle: 'Amigo de la Calma',
    rewardSummary: 'Amuleto de Oro en Cap. XIV + Título «Amigo de la Calma» + Pergamino Secreto',
    accent: '#6AA878',
    waxColor: '#2B5E3A',
    parchment: {
      quote: 'De todos los bienes que ofrece la sabiduría para una vida dichosa, el mayor es la amistad.',
      author: 'Epicuro',
      era: 'El Jardín · Maestría 100%',
      sealMark: 'JARDÍN 100%',
      commentary: 'Distinguir lo necesario de lo vano y disipar el miedo infundado abre el refugio sereno de la ataraxia y la amistad.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <path d="M14 28 C18 16, 30 16, 34 28 C28 32, 20 32, 14 28 Z" fill="currentColor" fill-opacity="0.22"/>
        <line x1="24" y1="16" x2="24" y2="35"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_14_epicuro')
  },
  {
    id: 'dominio_100_stoa',
    category: 'jefes100',
    categoryLabel: 'Maestría 100% · Jefe Final',
    isBoss100: true,
    chapterId: 'fil_15_zenon',
    title: 'Dominio Absoluto: La Stoa (100%)',
    description: 'Superaste el Juicio de la Stoa ante Zenón de Citio con 100% de precisión, forjando el Amuleto del Pórtico y el Freno en Oro.',
    hint: 'Supera el Juicio de la Stoa acertando los 7 desafíos y la pregunta final decisiva (Oro 100%).',
    rewardType: 'both',
    rewardTitle: 'Timonel del Pórtico',
    rewardSummary: 'Amuleto de Oro en Cap. XV + Título «Timonel del Pórtico» + Pergamino Secreto',
    accent: '#B26858',
    waxColor: '#6B2F26',
    parchment: {
      quote: 'El bien no consiste en controlar la fortuna externa, sino en gobernar nuestros juicios y obrar con rectitud.',
      author: 'Zenón de Citio',
      era: 'Stoa Poikile · Maestría 100%',
      sealMark: 'STOA 100%',
      commentary: 'Mantener el freno interior y distinguir lo que depende de nosotros convierte incluso la adversidad en fortaleza serena.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" stroke-opacity="0.55"/>
        <rect x="14" y="14" width="20" height="20" fill="currentColor" fill-opacity="0.2"/>
        <circle cx="24" cy="24" r="4"/>
      </svg>`,
    check: (ctx) => ctx.isChapterBossMastered100('fil_15_zenon')
  },
  {
    id: 'soberano_filosofia',
    category: 'jefes100',
    categoryLabel: 'Logro Supremo · Filosofía',
    isSubjectSupreme: true,
    subjectId: 'filosofia',
    targetCount: 15,
    title: 'Soberano de la Filosofía',
    description: 'Forjaste los 15 Amuletos de Oro al superar todos los Jefes Finales de Filosofía al 100%.',
    hint: 'Alcanza el 100% en las 15 Pruebas Finales de Filosofía (de Mileto a la Stoa Poikile).',
    rewardType: 'both',
    rewardTitle: 'Soberano del Logos',
    rewardSummary: 'Título Supremo «Soberano del Logos» + Pergamino del Archivo Helénico',
    accent: '#FFE58F',
    waxColor: '#8B2323',
    parchment: {
      quote: 'Del agua de Mileto a la Stoa Poikile de Atenas, la pregunta humana encendió una luz que ningún siglo apaga.',
      author: 'Archivo del Logos',
      era: 'Crónica Completa · Filosofía 100%',
      sealMark: 'SOBERANO',
      commentary: 'Has demostrado dominio total ante los quince pilares de la filosofía antigua: de Jonia y Magna Grecia hasta la Academia, el Liceo, el Jardín y el Pórtico Pintado.'
    },
    svg: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="21" stroke-opacity="0.65"/>
        <circle cx="24" cy="24" r="17" stroke-opacity="0.4" stroke-dasharray="2 3"/>
        <path d="M11 30.5L14.5 16l6 6.8L24 12l3.5 10.8 6-6.8L37 30.5H11z" fill="currentColor" fill-opacity="0.26"/>
        <line x1="12" y1="34.5" x2="36" y2="34.5"/>
        <circle cx="24" cy="9" r="1.8" fill="currentColor" stroke="none"/>
        <circle cx="14.5" cy="13.2" r="1.4" fill="currentColor" stroke="none"/>
        <circle cx="33.5" cy="13.2" r="1.4" fill="currentColor" stroke="none"/>
      </svg>`,
    getProgress: (ctx) => ({ current: ctx.masteredPhilosophyBosses100, total: 15 }),
    check: (ctx) => ctx.masteredPhilosophyBosses100 >= 15
  }
];

export const PHILOSOPHY_CHAPTER_IDS = [
  'filosofia_cap01_tales',
  'fil_02_heraclito',
  'fil_03_parmenides',
  'fil_04_anaximandro',
  'fil_05_anaximenes',
  'fil_06_pitagoras',
  'fil_07_empedocles',
  'fil_08_anaxagoras',
  'fil_09_democrito',
  'fil_10_protagoras',
  'fil_11_socrates',
  'fil_12_platon',
  'fil_13_aristoteles',
  'fil_14_epicuro',
  'fil_15_zenon'
];

/**
 * Configuración escalable de las 8 Materias:
 * - 8 Títulos Épicos Supremos (exclusivos al 100% de Finales Reales de la materia)
 * - 8 Fondos Maestros Animados (al completar el 100% de capítulos en cualquier desenlace)
 * - 24 Logros de Ruta (3 por materia: Maestría Real, Senda del Lector Casual y Abismo de la Duda)
 */
export const SUBJECT_MASTERY_CONFIGS = [
  {
    subjectId: 'filosofia',
    name: 'Filosofía',
    supremeTitle: 'Soberano del Logos Eterno',
    casualTitle: 'Lector Casual de Filosofía',
    shadowTitle: 'Explorador de Sombras de Filosofía',
    masterThemeId: 'master_filosofia',
    accent: '#FFE082',
    waxColor: '#7A2323',
    defaultChapterIds: PHILOSOPHY_CHAPTER_IDS
  },
  {
    subjectId: 'historia_mexico',
    name: 'Historia y Civismo',
    supremeTitle: 'Guardián de la Memoria Inmortal',
    casualTitle: 'Caminante Equidistante de la Historia',
    shadowTitle: 'Cronista del Desvío Histórico',
    masterThemeId: 'master_historia',
    accent: '#D99455',
    waxColor: '#75411E',
    defaultChapterIds: []
  },
  {
    subjectId: 'literatura',
    name: 'Literatura',
    supremeTitle: 'Arquitecto de la Palabra Viva',
    casualTitle: 'Lector Casual de Literatura',
    shadowTitle: 'Explorador de Sombras Literarias',
    masterThemeId: 'master_literatura',
    accent: '#C48ED6',
    waxColor: '#5B326B',
    defaultChapterIds: []
  },
  {
    subjectId: 'matematicas',
    name: 'Matemáticas',
    supremeTitle: 'Señor del Orden y la Proporción',
    casualTitle: 'Caminante Equidistante del Número',
    shadowTitle: 'Cronista del Desvío Geométrico',
    masterThemeId: 'master_matematicas',
    accent: '#E8C962',
    waxColor: '#7A5F1A',
    defaultChapterIds: []
  },
  {
    subjectId: 'fisica',
    name: 'Física',
    supremeTitle: 'Intérprete del Cosmos y la Fuerza',
    casualTitle: 'Lector Casual de Física',
    shadowTitle: 'Explorador de Sombras del Cosmos',
    masterThemeId: 'master_fisica',
    accent: '#8EA2EA',
    waxColor: '#31427A',
    defaultChapterIds: []
  },
  {
    subjectId: 'quimica',
    name: 'Química',
    supremeTitle: 'Maestro de la Esencia y la Materia',
    casualTitle: 'Caminante Equidistante de la Materia',
    shadowTitle: 'Cronista del Desvío Alquímico',
    masterThemeId: 'master_quimica',
    accent: '#6CC0D9',
    waxColor: '#1E5B6B',
    defaultChapterIds: []
  },
  {
    subjectId: 'biologia',
    name: 'Biología',
    supremeTitle: 'Custodio del Hilo de la Vida',
    casualTitle: 'Lector Casual de Biología',
    shadowTitle: 'Explorador de Sombras de lo Vivo',
    masterThemeId: 'master_biologia',
    accent: '#63C498',
    waxColor: '#225E44',
    defaultChapterIds: []
  },
  {
    subjectId: 'ciencias_sociales',
    name: 'Geografía y Sociedad',
    supremeTitle: 'Cartógrafo del Mundo Antiguo',
    casualTitle: 'Caminante Equidistante del Mundo',
    shadowTitle: 'Cronista del Desvío Cívico',
    masterThemeId: 'master_geografia',
    accent: '#D9A25F',
    waxColor: '#6E491E',
    defaultChapterIds: []
  }
];

function buildRouteMasterySeals() {
  const generated = [];
  SUBJECT_MASTERY_CONFIGS.forEach((cfg) => {
    // 1. Maestría Real (100% Finales Reales -> Título Épico Supremo exclusivo)
    generated.push({
      id: `maestria_real_${cfg.subjectId}`,
      category: 'rutas_materia',
      categoryLabel: `Maestría Real · ${cfg.name}`,
      isRouteMastery: true,
      routeType: 'real',
      subjectId: cfg.subjectId,
      title: `Maestría Real: ${cfg.name}`,
      description: `Alcanza el Final Real en el 100% de los capítulos de ${cfg.name} para recibir el Título Épico Supremo «${cfg.supremeTitle}».`,
      hint: `Consigue el Final Real en todos los personajes activos de ${cfg.name}.`,
      rewardType: 'title',
      rewardTitle: cfg.supremeTitle,
      rewardSummary: `Título Épico Supremo: «${cfg.supremeTitle}»`,
      accent: cfg.accent,
      waxColor: cfg.waxColor,
      svg: `
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="24" cy="24" r="20.5" stroke-opacity="0.6"/>
          <path d="M12 31L15 17l5.5 6L24 13l3.5 10 5.5-6 3 14H12z" fill="currentColor" fill-opacity="0.24"/>
          <line x1="13" y1="35" x2="35" y2="35"/>
        </svg>`,
      getProgress: (ctx) => {
        const s = ctx.bySubject[cfg.subjectId] || { realCount: 0, total: cfg.defaultChapterIds.length };
        return { current: s.realCount, total: s.total };
      },
      check: (ctx) => {
        const s = ctx.bySubject[cfg.subjectId];
        return Boolean(s && s.total > 0 && s.realCount >= s.total);
      }
    });

    // 2. Senda del Lector Casual (100% Finales Neutrales)
    generated.push({
      id: `senda_casual_${cfg.subjectId}`,
      category: 'rutas_materia',
      categoryLabel: `Senda del Lector Casual · ${cfg.name}`,
      isRouteMastery: true,
      routeType: 'neutral',
      subjectId: cfg.subjectId,
      title: `Senda del Lector Casual: ${cfg.name}`,
      description: `Consigue el Final Neutral en todos los personajes de ${cfg.name} recorriendo el término medio del diálogo.`,
      hint: `Obtén el Final Neutral en el 100% de capítulos activos de ${cfg.name}.`,
      rewardType: 'title',
      rewardTitle: cfg.casualTitle,
      rewardSummary: `Título equipable: «${cfg.casualTitle}»`,
      accent: '#B5C4D8',
      waxColor: '#3D526E',
      svg: `
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="24" cy="24" r="20.5" stroke-opacity="0.5"/>
          <line x1="12" y1="24" x2="36" y2="24"/>
          <circle cx="24" cy="24" r="7" fill="currentColor" fill-opacity="0.18"/>
          <circle cx="24" cy="24" r="2.2" fill="currentColor" stroke="none"/>
        </svg>`,
      getProgress: (ctx) => {
        const s = ctx.bySubject[cfg.subjectId] || { neutralCount: 0, total: cfg.defaultChapterIds.length };
        return { current: s.neutralCount, total: s.total };
      },
      check: (ctx) => {
        const s = ctx.bySubject[cfg.subjectId];
        return Boolean(s && s.total > 0 && s.neutralCount >= s.total);
      }
    });

    // 3. Abismo de la Duda (100% Finales Malos)
    generated.push({
      id: `abismo_duda_${cfg.subjectId}`,
      category: 'rutas_materia',
      categoryLabel: `Abismo de la Duda · ${cfg.name}`,
      isRouteMastery: true,
      routeType: 'malo',
      subjectId: cfg.subjectId,
      title: `Abismo de la Duda: ${cfg.name}`,
      description: `Explora el Final Malo en todos los personajes de ${cfg.name} para conocer también los desvíos del razonamiento.`,
      hint: `Obtén el Final Malo en el 100% de capítulos activos de ${cfg.name}.`,
      rewardType: 'title',
      rewardTitle: cfg.shadowTitle,
      rewardSummary: `Título equipable: «${cfg.shadowTitle}»`,
      accent: '#C97B6E',
      waxColor: '#5C2424',
      svg: `
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="24" cy="24" r="20.5" stroke-opacity="0.5" stroke-dasharray="3 3"/>
          <path d="M16 16 L32 32 M32 16 L16 32" stroke-opacity="0.75"/>
          <polygon points="24,11 35,24 24,37 13,24" fill="currentColor" fill-opacity="0.14"/>
        </svg>`,
      getProgress: (ctx) => {
        const s = ctx.bySubject[cfg.subjectId] || { badCount: 0, total: cfg.defaultChapterIds.length };
        return { current: s.badCount, total: s.total };
      },
      check: (ctx) => {
        const s = ctx.bySubject[cfg.subjectId];
        return Boolean(s && s.total > 0 && s.badCount >= s.total);
      }
    });
  });
  return generated;
}

ARCHIVE_SEALS.push(...buildRouteMasterySeals());

/**
 * Fórmula exacta de Progreso de Maestría (0% a 150%):
 * - 0% -> 100%: (finalesRealesObtenidos / totalPersonajes) * 100
 * - 100% -> 150%: (jefesFinalesVencidos / totalPersonajes) * 50
 */
export function computeMastery150(storage, chapterIds = PHILOSOPHY_CHAPTER_IDS) {
  const ids = Array.isArray(chapterIds) ? chapterIds.filter(Boolean) : [];
  const total = ids.length;
  if (total === 0) {
    return {
      total: 0,
      realCount: 0,
      neutralCount: 0,
      badCount: 0,
      completedCount: 0,
      bossCount: 0,
      realPct: 0,
      bossPct: 0,
      totalPct: 0
    };
  }

  let realCount = 0;
  let neutralCount = 0;
  let badCount = 0;
  let completedCount = 0;
  let bossCount = 0;

  ids.forEach((id) => {
    const rec = storage.getChapter(id);
    if (rec.endingsUnlocked && rec.endingsUnlocked.real) realCount += 1;
    if (rec.endingsUnlocked && rec.endingsUnlocked.neutral) neutralCount += 1;
    if (rec.endingsUnlocked && rec.endingsUnlocked.malo) badCount += 1;
    if (
      (rec.completedCount || 0) > 0
      || (rec.endingsUnlocked && (rec.endingsUnlocked.real || rec.endingsUnlocked.neutral || rec.endingsUnlocked.malo))
    ) {
      completedCount += 1;
    }
    const bossWon = Boolean(
      rec.bossMastered100
      || (rec.relicTier && rec.relicTier !== 'none')
      || (rec.bossBestScore && rec.bossBestScore.total > 0 && rec.bossBestScore.score > 0)
    );
    if (bossWon) bossCount += 1;
  });

  const realPct = Math.round((realCount / total) * 100);
  const bossPct = Math.round((bossCount / total) * 50);
  const totalPct = Math.min(150, realPct + bossPct);

  return {
    total,
    realCount,
    neutralCount,
    badCount,
    completedCount,
    bossCount,
    realPct,
    bossPct,
    totalPct
  };
}

/**
 * Renderiza la Barra de Progreso de Maestría 0%–150% con marca visible en el 100%
 * (tramo dorado 0%–100% para Finales Reales + extensión luminosa 100%–150% para Jefes Finales).
 */
export function renderMastery150BarHtml(stats, { label = 'Maestría del Archivo', compact = false } = {}) {
  const s = stats || { total: 0, realCount: 0, bossCount: 0, realPct: 0, bossPct: 0, totalPct: 0 };
  const realWidthPct = ((Math.min(100, s.realPct) / 150) * 100).toFixed(2);
  const bossWidthPct = ((Math.min(50, s.bossPct) / 150) * 100).toFixed(2);
  const isOver100 = s.totalPct > 100;
  const isMax150 = s.totalPct >= 150;

  return `
    <div class="mastery150${compact ? ' mastery150--compact' : ''}${isOver100 ? ' is-overdrive' : ''}${isMax150 ? ' is-max' : ''}" aria-label="${label}: ${s.totalPct}% de 150%">
      <div class="mastery150__head">
        <span class="mastery150__label">${label}</span>
        <span class="mastery150__pct"><strong>${s.totalPct}%</strong> <span class="mastery150__cap">/ 150%</span></span>
      </div>
      <div class="mastery150__track" role="progressbar" aria-valuemin="0" aria-valuemax="150" aria-valuenow="${s.totalPct}">
        <div class="mastery150__fill-real" style="width:${realWidthPct}%"></div>
        <div class="mastery150__fill-boss" style="left:${realWidthPct}%;width:${bossWidthPct}%"></div>
        <span class="mastery150__mark100" title="100% · Finales Reales completos"></span>
      </div>
      <div class="mastery150__meta">
        <span>Finales Reales <strong>${s.realCount}/${s.total}</strong></span>
        <span>Jefes Finales <strong>${s.bossCount}/${s.total}</strong></span>
      </div>
    </div>
  `;
}

export function getSealById(sealId) {
  return ARCHIVE_SEALS.find((s) => s.id === sealId) || null;
}

export function getBossMasterySealForChapter(chapterId) {
  return ARCHIVE_SEALS.find((s) => s.isBoss100 && s.chapterId === chapterId) || null;
}

export function buildAchievementEvalContext(storage, subjectChapterMap = null) {
  const ach = storage.getAchievements();
  const stats = ach.stats || {};
  let totalDiscoveredTerms = 0;
  let bestSintonia = 0;
  let realEndingsCount = 0;
  let completedPhilosophyChapters = 0;
  let masteredPhilosophyBosses100 = 0;

  const isChapterBossMastered100 = (id) => {
    const rec = storage.getChapter(id);
    return Boolean(
      rec.bossMastered100
      || rec.relicTier === 'pure-gold'
      || (rec.bossBestScore && rec.bossBestScore.percent >= 100)
    );
  };

  PHILOSOPHY_CHAPTER_IDS.forEach((id) => {
    const rec = storage.getChapter(id);
    totalDiscoveredTerms += (rec.discoveredTerms || []).length;
    if ((rec.bestSintonia || 0) > bestSintonia) bestSintonia = rec.bestSintonia;
    if (rec.endingsUnlocked && rec.endingsUnlocked.real) realEndingsCount += 1;
    if ((rec.completedCount || 0) > 0) completedPhilosophyChapters += 1;
    if (isChapterBossMastered100(id)) masteredPhilosophyBosses100 += 1;
  });

  const bySubject = {};
  SUBJECT_MASTERY_CONFIGS.forEach((cfg) => {
    const ids = (subjectChapterMap && Array.isArray(subjectChapterMap[cfg.subjectId]) && subjectChapterMap[cfg.subjectId].length > 0)
      ? subjectChapterMap[cfg.subjectId]
      : cfg.defaultChapterIds;
    bySubject[cfg.subjectId] = computeMastery150(storage, ids);
  });

  return {
    getChapter: (id) => storage.getChapter(id),
    isChapterBossMastered100,
    bySubject,
    termsConsulted: Number(stats.termsConsulted || 0),
    mapOpened: Boolean(stats.mapOpened),
    totalDiscoveredTerms,
    bestSintonia,
    realEndingsCount,
    completedPhilosophyChapters,
    masteredPhilosophyBosses100
  };
}

/**
 * Evalúa todos los logros y desbloquea los recién cumplidos en storage v4.
 * También desbloquea automáticamente el Fondo Maestro Animado de cualquier materia completada al 100%.
 */
export function evaluateAndUnlockSeals(storage, subjectChapterMap = null) {
  const ctx = buildAchievementEvalContext(storage, subjectChapterMap);
  const current = storage.getAchievements();
  const unlockedMap = current.unlocked || {};
  const newlyUnlocked = [];

  for (const seal of ARCHIVE_SEALS) {
    if (unlockedMap[seal.id]) continue;
    try {
      if (seal.check(ctx)) {
        storage.unlockAchievement(seal.id);
        newlyUnlocked.push(seal);
      }
    } catch (_) {
      // Ignora fallo individual de condición
    }
  }

  // Desbloqueo automático de Fondos Maestros Animados por materia (100% de capítulos completados)
  SUBJECT_MASTERY_CONFIGS.forEach((cfg) => {
    const subStats = ctx.bySubject[cfg.subjectId];
    if (subStats && subStats.total > 0 && subStats.completedCount >= subStats.total) {
      storage.unlockMenuTheme(cfg.masterThemeId);
    }
  });

  return newlyUnlocked;
}

/**
 * Renderiza una cita célebre con acabado táctil de pergamino antiguo (tinta sepia WCAG AAA,
 * doble filete fino, remates de esquina y pequeño sello de lacre/tinta).
 */
export function renderParchmentQuoteHtml({
  quote = '',
  author = '',
  era = '',
  note = '',
  sealMark = 'LOGOS',
  compact = false,
  statusLabel = ''
} = {}) {
  const cleanQuote = String(quote || '').replace(/^[«"“]+|[»"”]+$/g, '').trim();
  const safeAuthor = author ? `— ${author}` : '';
  return `
    <figure class="parchment-quote${compact ? ' parchment-quote--compact' : ''}">
      <div class="parchment-quote__frame" aria-hidden="true"></div>
      <div class="parchment-quote__inner">
        ${statusLabel ? `<span class="parchment-quote__kicker">${statusLabel}</span>` : ''}
        <blockquote class="parchment-quote__text">«${cleanQuote}»</blockquote>
        <figcaption class="parchment-quote__footer">
          <div class="parchment-quote__sig">
            ${safeAuthor ? `<span class="parchment-quote__author">${safeAuthor}</span>` : ''}
            ${era ? `<span class="parchment-quote__era">${era}</span>` : ''}
          </div>
          <span class="parchment-quote__seal" aria-hidden="true">${sealMark}</span>
        </figcaption>
        ${note ? `<p class="parchment-quote__note">${note}</p>` : ''}
      </div>
    </figure>
  `;
}
