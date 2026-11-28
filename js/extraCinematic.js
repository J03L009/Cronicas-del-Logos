/**
 * Crónicas del Logos — Cortometrajes Cinematográficos de Escenas Extra (15 Capítulos de Filosofía)
 * Cada cortometraje representa 1 a 1 el acontecimiento, recuerdo, lugar y metáfora
 * ya escritos en `escena_extra` de su `.csv` y en su ilustración de recompensa de Galería.
 *
 * Reglas estrictas:
 *  - Solo habla la voz del filósofo (sin Narrador ni caja de novela visual).
 *  - Animaciones GPU ligeras (`transform` y `opacity`, 60 FPS, cero `<feGaussianBlur>`).
 *  - Cierre en pergamino clásico con la frase sabia canónica de la escena extra.
 */

export const EXTRA_CINEMATIC_SCRIPTS = {
  filosofia_cap01_tales: {
    id: 'filosofia_cap01_tales',
    roman: 'I',
    title: 'El Eclipse del 585 a. C.',
    locationEra: 'Río Halis · 585 a. C.',
    philosopher: 'Tales de Mileto',
    speakerRole: 'tales',
    era: 'Mileto · Siglo VI a. C.',
    sealMark: 'I · HALIS',
    accent: '#4E9BB8',
    motif: 'eclipse_585',
    bgSrc: 'assets/menu_themes/menu_tales.jpg',
    fallbackBg: 'assets/backgrounds/cap1_tales.jpg',
    finalQuote: 'Lo más sabio es el tiempo, pues todo lo revela.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--dusk',
        durationMs: 6400,
        text: 'Antes de despedirnos, {nombre}, guarda este recuerdo. En el año 585 a. C., medos y lidios combatían sin tregua junto al río Halis.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--eclipse',
        durationMs: 7200,
        text: 'De pronto, en pleno mediodía, la Luna cubrió al Sol. El cielo se oscureció, una corona de oro brilló sobre el río y ambos ejércitos bajaron sus armas.'
      },
      {
        camera: 'kb-drift-up',
        moodClass: 'cinema-mood--corona',
        durationMs: 6800,
        text: 'Lo habían temido como presagio, pero la observación paciente de los ciclos celestes me había permitido anunciar aquel año. El cielo no obra por capricho, sino con orden.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6200,
        text: 'Cuando el silencio regresó al río Halis, comprendí que observar con calma puede traer paz donde antes reinaba el miedo.'
      }
    ]
  },

  fil_02_heraclito: {
    id: 'fil_02_heraclito',
    roman: 'II',
    title: 'El Río de Fuego Vivo',
    locationEra: 'Éfeso · Noche junto al río',
    philosopher: 'Heráclito de Éfeso',
    speakerRole: 'heraclito',
    era: 'Éfeso · c. 535–475 a. C.',
    sealMark: 'II · ÉFESO',
    accent: '#E06D2B',
    motif: 'efeso_embers',
    bgSrc: 'assets/menu_themes/menu_heraclito.jpg',
    fallbackBg: 'assets/backgrounds/cap2_heraclito.jpg',
    finalQuote: 'La naturaleza ama ocultarse.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--ember',
        durationMs: 6200,
        text: 'Cae la noche sobre Éfeso, {nombre}. Observa cómo las brasas vivas recortan una luz serena frente a la corriente oscura del río.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--flame',
        durationMs: 7000,
        text: 'El arco y la lira solo suenan porque sus extremos tiran en sentido opuesto. Lo mismo sostiene al mundo: una tensión medida que nunca se apaga.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6600,
        text: 'La corriente cambia a cada latido, pero su cauce y su proporción permanecen. Quien escucha el Logos descubre armonía donde otros solo ven fuego y cambio.'
      }
    ]
  },

  fil_03_parmenides: {
    id: 'fil_03_parmenides',
    roman: 'III',
    title: 'La Esfera del Ser',
    locationEra: 'Elea · Pórtico al ocaso',
    philosopher: 'Parménides de Elea',
    speakerRole: 'parmenides',
    era: 'Elea · c. 515–450 a. C.',
    sealMark: 'III · ELEA',
    accent: '#6D7BB8',
    motif: 'elea_sphere',
    bgSrc: 'assets/menu_themes/menu_parmenides.jpg',
    fallbackBg: 'assets/backgrounds/cap3_parmenides.jpg',
    finalQuote: 'No dejes que la costumbre de múltiples experiencias te obligue a dirigir por este camino una mirada sin rumbo.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--twilight',
        durationMs: 6400,
        text: 'Desde el pórtico de Elea, el sol toca la línea del mar y la luz clara reposa sobre las columnas de piedra.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'Más allá de las nubes cambiantes de la doxa, la vía de la verdad se alza como una esfera perfecta: entera, continua e inmóvil en su coherencia.'
      },
      {
        camera: 'kb-drift-up',
        moodClass: 'cinema-mood--calm',
        durationMs: 6600,
        text: 'Has aprendido a mirar con rigor, {nombre}. Conserva esta claridad cada vez que la costumbre te invite a confundir apariencia con fundamento.'
      }
    ]
  },

  fil_04_anaximandro: {
    id: 'fil_04_anaximandro',
    roman: 'IV',
    title: 'La Tierra en lo Ápeiron',
    locationEra: 'Mileto · Primeras estrellas',
    philosopher: 'Anaximandro de Mileto',
    speakerRole: 'anaximandro',
    era: 'Mileto · c. 610–546 a. C.',
    sealMark: 'IV · ÁPEIRON',
    accent: '#3A9D8F',
    motif: 'apeiron_earth',
    bgSrc: 'assets/menu_themes/menu_anaximandro.jpg',
    fallbackBg: 'assets/backgrounds/cap4_anaximandro.jpg',
    finalQuote: 'Las cosas se pagan unas a otras culpa y reparación por su injusticia según el orden del tiempo.',
    beats: [
      {
        camera: 'kb-drift-up',
        moodClass: 'cinema-mood--starlight',
        durationMs: 6400,
        text: 'Al encenderse las primeras estrellas sobre la costa de Mileto, levanta la vista, {nombre}, y deja atrás los pilares imaginarios.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--cosmos',
        durationMs: 7000,
        text: 'La Tierra descansa suspendida en el centro libre de lo ápeiron: equidistante de todo, sostenida no por un muro, sino por su propia simetría.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6600,
        text: 'De lo ilimitado nacen los contrarios y a él regresan con medida. Comprender ese equilibrio es descubrir la justicia silenciosa del tiempo.'
      }
    ]
  },

  fil_05_anaximenes: {
    id: 'fil_05_anaximenes',
    roman: 'V',
    title: 'Aliento y Metamorfosis',
    locationEra: 'Mileto · Espigón al anochecer',
    philosopher: 'Anaxímenes de Mileto',
    speakerRole: 'anaximenes',
    era: 'Mileto · c. 585–528 a. C.',
    sealMark: 'V · AIRE',
    accent: '#5FA8D3',
    motif: 'mileto_wind',
    bgSrc: 'assets/menu_themes/menu_anaximenes.jpg',
    fallbackBg: 'assets/backgrounds/cap5_anaximenes.jpg',
    finalQuote: 'La condensación y la rarefacción producen los contrarios.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--breeze',
        durationMs: 6400,
        text: 'Las barcas descansan amarradas en el espigón de Mileto mientras una corriente limpia de aire cruza el puerto al anochecer.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'Ese mismo aliento invisible, cuando se dilata, arde en luz sutil; cuando se condensa, se vuelve nube, lluvia serena y piedra firme.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'No hace falta inventar rupturas para explicar la variedad del mundo, {nombre}: basta observar cómo una sola naturaleza cambia de grado.'
      }
    ]
  },

  fil_06_pitagoras: {
    id: 'fil_06_pitagoras',
    roman: 'VI',
    title: 'La Armonía de las Esferas',
    locationEra: 'Crotona · Patio con antorchas',
    philosopher: 'Pitágoras de Samos',
    speakerRole: 'pitagoras',
    era: 'Samos y Crotona · c. 570–495 a. C.',
    sealMark: 'VI · CROTONA',
    accent: '#C99A2E',
    motif: 'crotona_chords',
    bgSrc: 'assets/menu_themes/menu_pitagoras.jpg',
    fallbackBg: 'assets/backgrounds/cap6_pitagoras.jpg',
    finalQuote: 'Educa a los niños y no será necesario castigar a los hombres.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--amber',
        durationMs: 6400,
        text: 'La noche desciende sobre Crotona y las antorchas del patio dibujan reflejos serenos sobre el mármol.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'Escucha las cuerdas vibrantes: la octava, la quinta y la cuarta nacen de proporciones exactas que también ordenan el giro del firmamento.'
      },
      {
        camera: 'kb-drift-up',
        moodClass: 'cinema-mood--calm',
        durationMs: 6600,
        text: 'Cuando el número y el límite templan el pensamiento, {nombre}, la música de las esferas deja de ser lejana y habita en nuestra propia medida.'
      }
    ]
  },

  fil_07_empedocles: {
    id: 'fil_07_empedocles',
    roman: 'VII',
    title: 'Concordia de las Cuatro Raíces',
    locationEra: 'Agrigento · Cielo de cobre sobre el mar',
    philosopher: 'Empédocles de Agrigento',
    speakerRole: 'empedocles',
    era: 'Agrigento · c. 495–435 a. C.',
    sealMark: 'VII · AGRIGENTO',
    accent: '#C86D51',
    motif: 'sicily_roots',
    bgSrc: 'assets/menu_themes/menu_empedocles.jpg',
    fallbackBg: 'assets/backgrounds/cap7_empedocles.jpg',
    finalQuote: 'Doble es la verdad que diré: unas veces crece para ser uno solo a partir de lo múltiple, y otras se separa para ser múltiple a partir de lo uno.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--copper',
        durationMs: 6400,
        text: 'Frente al mar de Sicilia, el cielo de Agrigento arde en un cobre sereno mientras la brisa enlaza la costa y el horizonte.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7200,
        text: 'Fuego, aire, agua y tierra nunca nacen de la nada ni se pierden: solo se reúnen bajo el Amor y se distinguen bajo el Odio en una danza eterna.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6600,
        text: 'Has reconciliado permanencia y cambio, {nombre}. Guarda esta concordia como llave para leer la riqueza del mundo sin temer su pluralidad.'
      }
    ]
  },

  fil_08_anaxagoras: {
    id: 'fil_08_anaxagoras',
    roman: 'VIII',
    title: 'Claridad del Nous sobre Atenas',
    locationEra: 'Atenas · Cielo abierto',
    philosopher: 'Anaxágoras de Clazomenai',
    speakerRole: 'anaxagoras',
    era: 'Clazomenai y Atenas · c. 500–428 a. C.',
    sealMark: 'VIII · NOUS',
    accent: '#5B7FC7',
    motif: 'athens_nous',
    bgSrc: 'assets/menu_themes/menu_anaxagoras.jpg',
    fallbackBg: 'assets/backgrounds/cap8_anaxagoras.jpg',
    finalQuote: 'Lo que aparece ante nuestros ojos es una ventana hacia lo invisible.',
    beats: [
      {
        camera: 'kb-drift-up',
        moodClass: 'cinema-mood--azure',
        durationMs: 6400,
        text: 'Bajo el cielo abierto de Atenas, la luz cae con nitidez sobre la piedra y sobre una diminuta semilla que descansa en la palma.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'En cada fragmento visible habitan semillas incontables, y sobre todas ellas gira el Nous: mente pura y separada que despierta el orden sin confundirse con la masa.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'Mira siempre más allá de la superficie, {nombre}: cada fenómeno cercano es una ventana limpia hacia las leyes invisibles del cosmos.'
      }
    ]
  },

  fil_09_democrito: {
    id: 'fil_09_democrito',
    roman: 'IX',
    title: 'Claridad de Abdera en el Vacío',
    locationEra: 'Abdera · Luz del mediodía',
    philosopher: 'Demócrito de Abdera',
    speakerRole: 'democrito',
    era: 'Abdera · c. 460–370 a. C.',
    sealMark: 'IX · ABDERA',
    accent: '#42A8B8',
    motif: 'abdera_atoms',
    bgSrc: 'assets/menu_themes/menu_democrito.jpg',
    fallbackBg: 'assets/backgrounds/cap9_democrito.jpg',
    finalQuote: 'La alegría de vivir nace de la medida y de la serenidad del ánimo.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--sunbeam',
        durationMs: 6400,
        text: 'Un haz de sol cruza entre las columnas de Abdera mientras el mar Egeo brilla sereno al fondo.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'Observa esas motas doradas danzando en la luz: así se desplazan en el vacío los átomos indivisibles, enlazándose sin azar ciego ni temor.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'Cuando comprendes cómo se compone la realidad, {nombre}, el ánimo se serena y brota la alegría sobria de quien vive con medida.'
      }
    ]
  },

  fil_10_protagoras: {
    id: 'fil_10_protagoras',
    roman: 'X',
    title: 'Medida y Palabra en el Pórtico',
    locationEra: 'Atenas · Pórtico bajo luz dorada',
    philosopher: 'Protágoras de Abdera',
    speakerRole: 'protagoras',
    era: 'Abdera y Atenas · c. 490–420 a. C.',
    sealMark: 'X · PÓRTICO',
    accent: '#D47C52',
    motif: 'portico_balance',
    bgSrc: 'assets/menu_themes/menu_protagoras.jpg',
    fallbackBg: 'assets/backgrounds/cap10_protagoras.jpg',
    finalQuote: 'Sobre todo asunto existen dos razones contrapuestas que conviene sopesar con cuidado.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--amber',
        durationMs: 6400,
        text: 'Desde el borde del pórtico, la plaza de Atenas resplandece bajo la luz dorada donde las voces ciudadanas se encuentran.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'En cada asunto humano se alzan dos razones contrapuestas. Sopesar ambas con precisión en la balanza del diálogo es el arte que hace justa a la ciudad.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'No temas contrastar perspectivas, {nombre}: la palabra examinada con rigor convierte la disputa en entendimiento.'
      }
    ]
  },

  fil_11_socrates: {
    id: 'fil_11_socrates',
    roman: 'XI',
    title: 'Lucidez del Ágora de Atenas',
    locationEra: 'Atenas · Columnas del Ágora',
    philosopher: 'Sócrates de Atenas',
    speakerRole: 'socrates',
    era: 'Atenas · 470–399 a. C.',
    sealMark: 'XI · ÁGORA',
    accent: '#C9A449',
    motif: 'agora_compass',
    bgSrc: 'assets/menu_themes/menu_socrates.jpg',
    fallbackBg: 'assets/backgrounds/cap11_socrates.jpg',
    finalQuote: 'Solo sé que nada sé, y por eso nunca dejo de examinar y aprender.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--amber',
        durationMs: 6400,
        text: 'El camino se abre entre las columnas del Ágora hacia la plaza bañada por una luz clara y tranquila.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'Reconocer los límites de lo que creemos saber no es pobreza, {nombre}: es la brújula honesta que mantiene viva toda pregunta verdadera.'
      },
      {
        camera: 'kb-drift-up',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'Mientras sigas examinando tus propias certezas con humildad y valentía, el diálogo nunca se cerrará ante ti.'
      }
    ]
  },

  fil_12_platon: {
    id: 'fil_12_platon',
    roman: 'XII',
    title: 'Claridad de la Academia',
    locationEra: 'Atenas · Olivos de la Academia',
    philosopher: 'Platón de Atenas',
    speakerRole: 'platon',
    era: 'Atenas · 427–347 a. C.',
    sealMark: 'XII · ACADEMIA',
    accent: '#768AD6',
    motif: 'academy_circle',
    bgSrc: 'assets/menu_themes/menu_platon.jpg',
    fallbackBg: 'assets/backgrounds/cap12_platon.jpg',
    finalQuote: 'La justicia es la armonía que nace cuando cada parte cumple su medida bajo la guía de la razón.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--azure',
        durationMs: 6400,
        text: 'Bajo los olivos serenos de la Academia, un círculo perfecto queda trazado con compás sobre la arena iluminada.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'El trazo en la arena puede borrarse con la brisa, pero la forma inteligible que contempla la razón permanece estable, clara y luminosa.'
      },
      {
        camera: 'kb-drift-up',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'Eleva tu mirada hacia esa armonía, {nombre}: cuando cada parte del alma guarda su medida, la justicia resplandece sin esfuerzo.'
      }
    ]
  },

  fil_13_aristoteles: {
    id: 'fil_13_aristoteles',
    roman: 'XIII',
    title: 'Equilibrio del Liceo',
    locationEra: 'Atenas · Columnata del Liceo',
    philosopher: 'Aristóteles de Estagira',
    speakerRole: 'aristoteles',
    era: 'Estagira y Atenas · 384–322 a. C.',
    sealMark: 'XIII · LICEO',
    accent: '#CE924A',
    motif: 'lyceum_axis',
    bgSrc: 'assets/menu_themes/menu_aristoteles.jpg',
    fallbackBg: 'assets/backgrounds/cap13_aristoteles.jpg',
    finalQuote: 'La virtud es el punto de equilibrio entre dos extremos, guiado por la prudencia en cada acción.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--amber',
        durationMs: 6400,
        text: 'Al término de nuestro paseo por la columnata del Liceo, una hoja de olivo desciende suave sobre el sendero de piedra.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'Ni el exceso que desborda ni el defecto que paraliza: la excelencia nace en el punto exacto que la prudencia discierne en cada circunstancia.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'Cultiva ese equilibrio en hábitos concretos, {nombre}, y el pensamiento se volverá carácter firme.'
      }
    ]
  },

  fil_14_epicuro: {
    id: 'fil_14_epicuro',
    roman: 'XIV',
    title: 'Paz Serena del Jardín',
    locationEra: 'Atenas · El Jardín al atardecer',
    philosopher: 'Epicuro de Samos',
    speakerRole: 'epicuro',
    era: 'Samos y Atenas · 341–270 a. C.',
    sealMark: 'XIV · JARDÍN',
    accent: '#6AA878',
    motif: 'garden_calm',
    bgSrc: 'assets/menu_themes/menu_epicuro.jpg',
    fallbackBg: 'assets/backgrounds/cap14_epicuro.jpg',
    finalQuote: 'De todos los bienes que ofrece la sabiduría para una vida dichosa, el mayor es la amistad.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--garden',
        durationMs: 6400,
        text: 'Al caer la tarde en el Jardín, el agua fresca llena dos copas de barro sencillo mientras la luz dorada envuelve las ramas de olivo.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'Basta muy poco para vivir con ataraxia cuando el alma se libera de temores vanos y deseos sin término.'
      },
      {
        camera: 'kb-pan-left',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'Comparte el silencio y la conversación honesta, {nombre}: entre todos los bienes de la sabiduría, ninguno resguarda el corazón como la amistad.'
      }
    ]
  },

  fil_15_zenon: {
    id: 'fil_15_zenon',
    roman: 'XV',
    title: 'Firmeza de la Stoa Poikile',
    locationEra: 'Atenas · Escalinata del Pórtico Pintado',
    philosopher: 'Zenón de Citio',
    speakerRole: 'zenon',
    era: 'Citio y Atenas · 334–262 a. C.',
    sealMark: 'XV · STOA',
    accent: '#B26858',
    motif: 'stoa_helm',
    bgSrc: 'assets/menu_themes/menu_zenon.jpg',
    fallbackBg: 'assets/backgrounds/cap15_zenon.jpg',
    finalQuote: 'Hice un viaje próspero el día en que naufragué, pues aprendí a gobernar mi propio timón.',
    beats: [
      {
        camera: 'kb-pan-right',
        moodClass: 'cinema-mood--copper',
        durationMs: 6400,
        text: 'Desde la escalinata de la Stoa Poikile, el horizonte marino se despeja al atardecer con una serenidad conquistada.'
      },
      {
        camera: 'kb-zoom-in',
        moodClass: 'cinema-mood--luminous',
        durationMs: 7000,
        text: 'Ningún viento obedece a nuestros deseos, pero el timón interior sí responde a la razón que distingue lo que depende de nosotros.'
      },
      {
        camera: 'kb-drift-up',
        moodClass: 'cinema-mood--calm',
        durationMs: 6400,
        text: 'Incluso el naufragio se vuelve viaje próspero, {nombre}, cuando aprendes a mantener firme tu propio rumbo.'
      }
    ]
  }
};

export function getExtraCinematicScript(chapterId) {
  return EXTRA_CINEMATIC_SCRIPTS[chapterId] || null;
}

/**
 * Renderiza el motivo cinematográfico animado 60 FPS (SVG vectorial limpio,
 * solo `transform` y `opacity`, sin `<feGaussianBlur>`) fiel 1 a 1 a cada capítulo.
 */
export function renderExtraCinemaMotifSvg(script) {
  if (!script) return '';
  const accent = script.accent || '#D4AF37';

  switch (script.motif) {
    case 'eclipse_585':
      return `
        <svg class="cinema-motif cinema-motif--eclipse_585" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="cinEclipseCorona" cx="50%" cy="38%" r="36%">
              <stop offset="0%" stop-color="#FFF6D1" stop-opacity="0.96"/>
              <stop offset="28%" stop-color="#E8C252" stop-opacity="0.58"/>
              <stop offset="62%" stop-color="#4E9BB8" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#050914" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="cinHalysRiver" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0A1424" stop-opacity="0.1"/>
              <stop offset="52%" stop-color="#0C1B30" stop-opacity="0.62"/>
              <stop offset="100%" stop-color="#060B14" stop-opacity="0.88"/>
            </linearGradient>
          </defs>
          <!-- Oscurecimiento progresivo del cielo durante la totalidad -->
          <rect class="eclipse-sky-veil" width="800" height="450" fill="#040813"/>
          <!-- Estrellas reveladas en pleno mediodía -->
          <g class="eclipse-stars" fill="#F8EBC4">
            <circle cx="112" cy="64" r="1.7"/><circle cx="210" cy="48" r="1.4"/>
            <circle cx="628" cy="58" r="1.8"/><circle cx="712" cy="96" r="1.5"/>
            <circle cx="164" cy="138" r="1.3"/><circle cx="662" cy="146" r="1.4"/>
            <circle cx="310" cy="36" r="1.2"/><circle cx="520" cy="42" r="1.5"/>
          </g>
          <!-- Halo y corona solar dorada -->
          <g class="eclipse-corona-group">
            <rect width="800" height="450" fill="url(#cinEclipseCorona)"/>
            <circle class="eclipse-ring-outer" cx="400" cy="172" r="108" fill="none" stroke="#E8C962" stroke-opacity="0.34" stroke-width="1.2" stroke-dasharray="6 8"/>
            <circle class="eclipse-ring-inner" cx="400" cy="172" r="72" fill="#F4D276" opacity="0.28"/>
            <circle cx="400" cy="172" r="54" fill="#FFF3C4" opacity="0.92"/>
          </g>
          <!-- Disco lunar que avanza sobre el Sol -->
          <circle class="eclipse-moon-disc" cx="400" cy="172" r="50.5" fill="#060A13"/>
          <!-- Reflejo dorado del eclipse sobre el río Halis -->
          <rect x="0" y="295" width="800" height="155" fill="url(#cinHalysRiver)"/>
          <g class="eclipse-river-shimmer" fill="#F0CF72">
            <rect x="336" y="328" width="128" height="2.6" rx="1.3" opacity="0.56"/>
            <rect x="312" y="348" width="176" height="2.2" rx="1.1" opacity="0.46"/>
            <rect x="348" y="370" width="104" height="2" rx="1" opacity="0.42"/>
            <rect x="296" y="394" width="208" height="1.8" rx="0.9" opacity="0.32"/>
          </g>
          <!-- Siluetas discretas de lanzas depuestas en paz a ambos lados del Halis -->
          <g class="eclipse-peace-spears" stroke="#D4AF37" stroke-opacity="0.42" stroke-width="2" stroke-linecap="round">
            <line x1="74" y1="406" x2="178" y2="372"/>
            <line x1="108" y1="422" x2="198" y2="392"/>
            <line x1="726" y1="406" x2="622" y2="372"/>
            <line x1="692" y1="422" x2="602" y2="392"/>
          </g>
        </svg>`;

    case 'efeso_embers':
      return `
        <svg class="cinema-motif cinema-motif--efeso_embers" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="cinEmberGlow" cx="50%" cy="62%" r="45%">
              <stop offset="0%" stop-color="#FFAD4D" stop-opacity="0.48"/>
              <stop offset="55%" stop-color="#E06D2B" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="#0A080C" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#cinEmberGlow)"/>
          <!-- Arco y cuerda tensada de Heráclito -->
          <g class="motif-breathe" opacity="0.68">
            <path d="M236 154 Q400 84 564 154" fill="none" stroke="#F0C96A" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="236" y1="154" x2="564" y2="154" stroke="#FFE2B0" stroke-width="1.2" stroke-dasharray="6 4"/>
          </g>
          <!-- Corriente luminosa del río nocturno -->
          <g class="motif-flow" fill="none" stroke-linecap="round" opacity="0.58">
            <path d="M40 342 Q210 318 400 346 Q590 374 760 338" stroke="#E06D2B" stroke-width="2.6"/>
            <path d="M70 376 Q250 356 420 382 Q600 404 740 374" stroke="#F0C96A" stroke-width="1.8"/>
          </g>
          <!-- Brasas flotando hacia el cielo -->
          <g class="motif-embers" fill="#FFC977">
            <circle cx="290" cy="280" r="2.4"/><circle cx="360" cy="240" r="2"/>
            <circle cx="430" cy="264" r="2.6"/><circle cx="510" cy="230" r="1.9"/>
            <circle cx="390" cy="196" r="1.7"/><circle cx="470" cy="292" r="2.2"/>
          </g>
        </svg>`;

    case 'elea_sphere':
      return `
        <svg class="cinema-motif cinema-motif--elea_sphere" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="cinEleaSphere" cx="42%" cy="36%" r="58%">
              <stop offset="0%" stop-color="#FAF6EC" stop-opacity="0.88"/>
              <stop offset="48%" stop-color="#8FA0DB" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#1A2242" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <g class="motif-orbit-slow" style="transform-origin:400px 190px">
            <circle cx="400" cy="190" r="126" fill="none" stroke="#E8C962" stroke-opacity="0.28" stroke-width="1.1" stroke-dasharray="5 7"/>
            <circle cx="400" cy="190" r="96" fill="none" stroke="#9AAAE4" stroke-opacity="0.4" stroke-width="1.2"/>
          </g>
          <circle class="motif-breathe" cx="400" cy="190" r="78" fill="url(#cinEleaSphere)"/>
          <ellipse cx="400" cy="190" rx="78" ry="26" fill="none" stroke="#F6F1E4" stroke-opacity="0.45" stroke-width="1.1"/>
          <ellipse cx="400" cy="190" rx="26" ry="78" fill="none" stroke="#F6F1E4" stroke-opacity="0.32" stroke-width="1.1"/>
        </svg>`;

    case 'apeiron_earth':
      return `
        <svg class="cinema-motif cinema-motif--apeiron_earth" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="cinApeironHalo" cx="50%" cy="44%" r="44%">
              <stop offset="0%" stop-color="#5CD3C1" stop-opacity="0.32"/>
              <stop offset="60%" stop-color="#3A9D8F" stop-opacity="0.1"/>
              <stop offset="100%" stop-color="#060B14" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#cinApeironHalo)"/>
          <g class="motif-orbit-slow" style="transform-origin:400px 198px" fill="none" stroke="#7AE0CE">
            <circle cx="400" cy="198" r="144" stroke-opacity="0.24" stroke-width="1" stroke-dasharray="4 8"/>
            <circle cx="400" cy="198" r="102" stroke-opacity="0.38" stroke-width="1.2"/>
            <circle cx="400" cy="198" r="64" stroke-opacity="0.3" stroke-width="1" stroke-dasharray="6 5"/>
          </g>
          <!-- Tierra suspendida libremente en equilibrio -->
          <g class="motif-float">
            <ellipse cx="400" cy="198" rx="44" ry="18" fill="#18383A" stroke="#E8C962" stroke-opacity="0.72" stroke-width="1.6"/>
            <ellipse cx="400" cy="192" rx="40" ry="13" fill="#2A615E" opacity="0.88"/>
          </g>
        </svg>`;

    case 'mileto_wind':
      return `
        <svg class="cinema-motif cinema-motif--mileto_wind" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-flow" fill="none" stroke-linecap="round">
            <path d="M40 160 Q220 118 400 164 Q580 210 760 156" stroke="#8FD0F4" stroke-opacity="0.46" stroke-width="2.2"/>
            <path d="M60 210 Q250 174 420 216 Q610 258 750 206" stroke="#E8F4FC" stroke-opacity="0.38" stroke-width="1.6"/>
            <path d="M30 264 Q230 232 410 268 Q600 304 770 258" stroke="#5FA8D3" stroke-opacity="0.44" stroke-width="2"/>
          </g>
        </svg>`;

    case 'crotona_chords':
      return `
        <svg class="cinema-motif cinema-motif--crotona_chords" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- Cuerdas armónicas 1:2, 2:3, 3:4 y Tetraktys -->
          <g class="motif-breathe" stroke="#F0CF72" fill="none" opacity="0.54">
            <line x1="160" y1="140" x2="640" y2="140" stroke-width="1.2"/>
            <line x1="160" y1="176" x2="640" y2="176" stroke-width="1.5"/>
            <line x1="160" y1="212" x2="640" y2="212" stroke-width="1.8"/>
            <polygon points="400,96 476,228 324,228" stroke-opacity="0.48" stroke-width="1.4"/>
          </g>
          <g class="motif-embers" fill="#FCE59B">
            <circle cx="400" cy="118" r="4"/>
            <circle cx="382" cy="148" r="3.6"/><circle cx="418" cy="148" r="3.6"/>
            <circle cx="364" cy="178" r="3.4"/><circle cx="400" cy="178" r="3.4"/><circle cx="436" cy="178" r="3.4"/>
            <circle cx="346" cy="208" r="3.2"/><circle cx="382" cy="208" r="3.2"/><circle cx="418" cy="208" r="3.2"/><circle cx="454" cy="208" r="3.2"/>
          </g>
        </svg>`;

    case 'sicily_roots':
      return `
        <svg class="cinema-motif cinema-motif--sicily_roots" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-orbit-slow" style="transform-origin:400px 192px">
            <circle cx="400" cy="192" r="108" fill="none" stroke="#E8C962" stroke-opacity="0.34" stroke-width="1.2" stroke-dasharray="6 6"/>
            <!-- Cuatro raíces: Fuego, Aire, Agua, Tierra -->
            <circle cx="400" cy="84" r="12" fill="#E8723E" opacity="0.82"/>
            <circle cx="508" cy="192" r="12" fill="#7AC3E8" opacity="0.82"/>
            <circle cx="400" cy="300" r="12" fill="#4692B8" opacity="0.82"/>
            <circle cx="292" cy="192" r="12" fill="#9E8254" opacity="0.82"/>
          </g>
          <circle class="motif-breathe" cx="400" cy="192" r="36" fill="none" stroke="#FFF0BE" stroke-opacity="0.52" stroke-width="1.5"/>
        </svg>`;

    case 'athens_nous':
      return `
        <svg class="cinema-motif cinema-motif--athens_nous" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-orbit-slow" style="transform-origin:400px 190px" fill="none" stroke="#8FB4F2">
            <circle cx="400" cy="190" r="128" stroke-opacity="0.28" stroke-width="1.1" stroke-dasharray="7 6"/>
            <circle cx="400" cy="190" r="88" stroke-opacity="0.42" stroke-width="1.3"/>
            <circle cx="400" cy="190" r="46" stroke-opacity="0.52" stroke-width="1.4" stroke-dasharray="4 4"/>
          </g>
          <circle class="motif-breathe" cx="400" cy="190" r="10" fill="#FFF3C6" opacity="0.9"/>
        </svg>`;

    case 'abdera_atoms':
      return `
        <svg class="cinema-motif cinema-motif--abdera_atoms" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="cinSunbeam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FFE9A3" stop-opacity="0.28"/>
              <stop offset="60%" stop-color="#42A8B8" stop-opacity="0.08"/>
              <stop offset="100%" stop-color="#050811" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <polygon points="140,0 410,0 640,450 280,450" fill="url(#cinSunbeam)"/>
          <g class="motif-embers" fill="#FFEAB3">
            <circle cx="280" cy="120" r="3"/><circle cx="344" cy="176" r="2.2"/>
            <circle cx="412" cy="152" r="3.4"/><circle cx="468" cy="236" r="2.6"/>
            <circle cx="372" cy="264" r="2.8"/><circle cx="516" cy="296" r="2.4"/>
            <circle cx="316" cy="216" r="2"/>
          </g>
        </svg>`;

    case 'portico_balance':
      return `
        <svg class="cinema-motif cinema-motif--portico_balance" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-float" stroke="#F0C674" fill="none" stroke-width="1.8" opacity="0.62">
            <line x1="400" y1="112" x2="400" y2="254"/>
            <line x1="278" y1="146" x2="522" y2="146"/>
            <path d="M250 206 Q278 232 306 206 Z" fill="#D47C52" fill-opacity="0.24"/>
            <path d="M494 206 Q522 232 550 206 Z" fill="#D47C52" fill-opacity="0.24"/>
            <line x1="278" y1="146" x2="254" y2="206"/><line x1="278" y1="146" x2="302" y2="206"/>
            <line x1="522" y1="146" x2="498" y2="206"/><line x1="522" y1="146" x2="546" y2="206"/>
          </g>
        </svg>`;

    case 'agora_compass':
      return `
        <svg class="cinema-motif cinema-motif--agora_compass" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-orbit-slow" style="transform-origin:400px 188px" fill="none" stroke="#E8C962">
            <circle cx="400" cy="188" r="106" stroke-opacity="0.34" stroke-width="1.2" stroke-dasharray="5 6"/>
            <polygon points="400,98 416,172 490,188 416,204 400,278 384,204 310,188 384,172" fill="#E8C962" fill-opacity="0.16" stroke-opacity="0.62" stroke-width="1.4"/>
          </g>
        </svg>`;

    case 'academy_circle':
      return `
        <svg class="cinema-motif cinema-motif--academy_circle" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-breathe" fill="none" stroke="#A6B7F2">
            <circle cx="400" cy="186" r="102" stroke-opacity="0.56" stroke-width="1.6"/>
            <polygon points="400,88 486,236 314,236" stroke="#E8C962" stroke-opacity="0.48" stroke-width="1.3"/>
            <circle cx="400" cy="186" r="48" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 5"/>
          </g>
        </svg>`;

    case 'lyceum_axis':
      return `
        <svg class="cinema-motif cinema-motif--lyceum_axis" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-float" fill="none" stroke="#E8B86B" opacity="0.58">
            <line x1="210" y1="196" x2="590" y2="196" stroke-width="1.6"/>
            <circle cx="246" cy="196" r="9" stroke-opacity="0.55"/>
            <circle cx="554" cy="196" r="9" stroke-opacity="0.55"/>
            <circle cx="400" cy="196" r="18" fill="#CE924A" fill-opacity="0.28" stroke="#FFF0BE" stroke-width="1.8"/>
            <line x1="400" y1="120" x2="400" y2="272" stroke-dasharray="4 5" stroke-opacity="0.45"/>
          </g>
        </svg>`;

    case 'garden_calm':
      return `
        <svg class="cinema-motif cinema-motif--garden_calm" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-breathe" fill="none" stroke="#9AD6A6">
            <circle cx="400" cy="196" r="118" stroke-opacity="0.26" stroke-width="1.1"/>
            <circle cx="400" cy="196" r="78" stroke-opacity="0.38" stroke-width="1.3"/>
            <path d="M350 226 Q400 156 450 226" stroke="#E8C962" stroke-opacity="0.54" stroke-width="1.5"/>
          </g>
          <g class="motif-embers" fill="#E8F5C8">
            <circle cx="312" cy="170" r="2.2"/><circle cx="478" cy="156" r="2.4"/>
            <circle cx="364" cy="248" r="2"/><circle cx="442" cy="238" r="2.2"/>
          </g>
        </svg>`;

    case 'stoa_helm':
    default:
      return `
        <svg class="cinema-motif cinema-motif--stoa_helm" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="motif-orbit-slow" style="transform-origin:400px 190px" fill="none" stroke="${accent}">
            <circle cx="400" cy="190" r="98" stroke-opacity="0.52" stroke-width="2"/>
            <circle cx="400" cy="190" r="28" stroke="#FFF0BE" stroke-opacity="0.68" stroke-width="1.8"/>
            <line x1="400" y1="74" x2="400" y2="306" stroke-opacity="0.52" stroke-width="1.6"/>
            <line x1="284" y1="190" x2="516" y2="190" stroke-opacity="0.52" stroke-width="1.6"/>
            <line x1="318" y1="108" x2="482" y2="272" stroke-opacity="0.38" stroke-width="1.3"/>
            <line x1="482" y1="108" x2="318" y2="272" stroke-opacity="0.38" stroke-width="1.3"/>
          </g>
        </svg>`;
  }
}
