/**
 * Crónicas del Logos — Archivo del Logos:
 * 1) Puentes narrativos y micro-ramificaciones reactivas por capítulo.
 * 2) Contraste del Logos (desafío jugable invocando conceptos del Códice).
 * 3) Mapa Visual del Logos (constelación SVG interactiva de pensadores y materias).
 * 4) Galería del Archivo con 7 Escenas Recompensa (CGs SVG a pantalla completa).
 */

export const CHAPTER_NARRATIVE_THREADS = {
  filosofia_cap01_tales: {
    bridgeIn: 'El Archivo del Logos despierta en Mileto: aquí se enciende el primer trazo que separa la explicación racional del relato mítico.',
    bridgeOut: 'La pregunta de Tales sobre un principio común abre el camino hacia el cambio constante de Heráclito y la respuesta de sus discípulos en Mileto.',
    rebuttalPartial: 'No desestimes ese matiz: mirar solo la superficie deja intacto el hábito de aceptar respuestas sin examinar su causa.',
    rebuttalWrong: 'Detente y revisa tu punto de partida: si regresamos a explicaciones sin prueba observable, volvemos al mito del que intentamos salir.',
    contraste: {
      paradoja: 'Un navegante de Mileto objeta: «Si todo proviene de un principio natural único y sin dioses que empujen los cuerpos, ¿cómo explicas que la piedra de Magnesia atraiga el hierro sin tocarlo?»',
      conceptoCorrectoId: 'hilozoismo',
      conceptoCorrectoLabel: 'Hilozoísmo',
      explicacionOk: 'Invocaste el hilozoísmo con precisión: la materia posee fuerzas internas activas sin necesidad de intervención sobrenatural.',
      explicacionErr: 'El concepto exacto para responder a la atracción del imán en Tales es el hilozoísmo: la materia lleva en sí misma su principio de movimiento.'
    }
  },
  fil_02_heraclito: {
    bridgeIn: 'El agua serena de Mileto deja lugar en Éfeso a una pregunta más aguda: si todo fluye sin descanso, ¿qué ley impide que el mundo se deshaga?',
    bridgeOut: 'La tensión perpetua del fuego en Heráclito provocará pronto la réplica severa de Parménides en Elea.',
    rebuttalPartial: 'Atiende con mayor rigor: reconocer el cambio a medias sin ver la ley que lo mide equivale a oír el río sin comprender su cauce.',
    rebuttalWrong: 'Esa respuesta busca comodidad en la quietud. Quien niega la tensión de los opuestos cierra los ojos ante el pulso vivo de la realidad.',
    contraste: {
      paradoja: 'Un ciudadano de Éfeso replica: «Si todo cambia a cada instante y los contrarios chocan sin cesar, entonces el universo no es más que un caos arbitrario donde nada tiene orden».',
      conceptoCorrectoId: 'logos',
      conceptoCorrectoLabel: 'Logos',
      explicacionOk: 'Precisión exacta: el Logos es la ley y proporción común que regula la transformación y sostiene la armonía entre contrarios.',
      explicacionErr: 'Frente a la acusación de caos, Heráclito responde con el Logos: la medida común que gobierna todo cambio.'
    }
  },
  fil_03_parmenides: {
    bridgeIn: 'Frente al río incesante de Heráclito, el Archivo cruza hacia Elea, donde la razón exige distinguir lo que verdaderamente es de lo que solo parece cambiar.',
    bridgeOut: 'El rigor lógico de Parménides plantea un reto decisivo que obligará a pensadores posteriores como Empédocles a conciliar permanencia y pluralidad.',
    rebuttalPartial: 'Examínalo de nuevo: conceder validez a la apariencia sin someterla a la necesidad lógica reabre la contradicción.',
    rebuttalWrong: 'Revisa el fundamento: afirmar a un tiempo que algo es y no es destruye la coherencia misma del pensamiento.',
    contraste: {
      paradoja: 'Un viajero insiste: «Nuestros ojos ven nacer las plantas y deshacerse las nubes; por tanto, los sentidos bastan para conocer la verdad última del ser».',
      conceptoCorrectoId: 'via_de_la_verdad',
      conceptoCorrectoLabel: 'Vía de la verdad',
      explicacionOk: 'Has sostenido la vía de la verdad: solo el examen racional consistente discierne el ser frente a las apariencias variables de la doxa.',
      explicacionErr: 'Para refutar la confianza ciega en las apariencias, Parménides opone la vía de la verdad —guiada por la razón— frente a la doxa.'
    }
  },
  fil_04_anaximandro: {
    bridgeIn: 'De vuelta en la escuela de Mileto, el Archivo recupera el paso audaz de Anaximandro: cuestionar el agua de su maestro Tales para pensar un origen sin límites.',
    bridgeOut: 'La apuesta por lo indeterminado impulsará a Anaxímenes a buscar un principio tangible que también explique cómo se transforman los estados.',
    rebuttalPartial: 'Amplía la escala: si encerramos el origen en una cualidad particular, volvemos a dejar sin explicar cómo nacen sus contrarios.',
    rebuttalWrong: 'Piensa más allá de los objetos aislados: añadir límites o soportes físicos no resuelve el problema del fundamento universal.',
    contraste: {
      paradoja: 'Un crítico pregunta: «Si el principio de todo fuera un elemento particular como el agua, ¿no terminaría lo húmedo absorbiendo y destruyendo por completo a lo seco y al fuego?»',
      conceptoCorrectoId: 'apeiron',
      conceptoCorrectoLabel: 'Ápeiron',
      explicacionOk: 'Exacto: lo ápeiron, al ser indeterminado e ilimitado, origina todos los contrarios sin quedar reducido a ninguno de ellos.',
      explicacionErr: 'Anaximandro responde a esa objeción con lo ápeiron: un principio ilimitado e indeterminado del que brotan todos los contrarios.'
    }
  },
  fil_05_anaximenes: {
    bridgeIn: 'Entre el agua concreta de Tales y lo ápeiron invisible de Anaximandro, el Archivo recoge la síntesis física de Anaxímenes: el aire y sus grados de densidad.',
    bridgeOut: 'Al introducir grados medibles de rarefacción y condensación, Mileto prepara el terreno para el pensamiento de la medida y la proporción.',
    rebuttalPartial: 'Vuelve al mecanismo físico: nombrar el aire sin atender a cómo se dilata o concentra deja incompleta la explicación del cambio.',
    rebuttalWrong: 'Comprueba la experiencia del aliento: el cambio natural no es magia ni inmovilidad, sino variación continua de densidad.',
    contraste: {
      paradoja: 'Un aprendiz cuestiona: «¿Cómo puede una sustancia tan sutil e invisible como el aire transformarse en nubes, lluvia e incluso piedra sólida sin cambiar de naturaleza?»',
      conceptoCorrectoId: 'condensacion',
      conceptoCorrectoLabel: 'Condensación y rarefacción',
      explicacionOk: 'Acertaste el mecanismo exacto: mediante condensación y rarefacción, un mismo aire adquiere estados más densos o más sutiles.',
      explicacionErr: 'La clave física de Anaxímenes reside en la rarefacción y la condensación: grados progresivos de densidad de un mismo principio.'
    }
  },
  fil_06_pitagoras: {
    bridgeIn: 'Tras las sustancias de Jonia, el Archivo viaja a Samos y Crotona: aquí el principio ya no es solo materia, sino la proporción numérica que armoniza el cosmos.',
    bridgeOut: 'La búsqueda de armonía, límite y proporción deja una huella perdurable que resonará tanto en la cosmología como en las matemáticas.',
    rebuttalPartial: 'Afina el criterio: observar las figuras o los sonidos sin descubrir la proporción que los vincula deja oculta la armonía.',
    rebuttalWrong: 'Sin medida ni límite no hay orden inteligible. Vuelve a pensar cómo una razón numérica concierta elementos dispares.',
    contraste: {
      paradoja: 'Un escéptico murmura: «Decir que todas las cosas son números suena absurdo, pues nadie encuentra cifras escritas dentro de una cuerda o una estrella».',
      conceptoCorrectoId: 'armonia',
      conceptoCorrectoLabel: 'Armonía y proporción',
      explicacionOk: 'Respuesta cabal: el lema pitagórico refiere a la proporción y armonía estructural que ordena los sonidos y el cosmos.',
      explicacionErr: 'Frente a esa lectura literal, la tradición pitagórica invoca la proporción y la armonía como estructura relacional del cosmos.'
    }
  },
  fil_07_empedocles: {
    bridgeIn: 'El Archivo llega a Agrigento para reconciliar dos mundos: la permanencia exigida por Parménides y el cambio vivo defendido por Heráclito.',
    bridgeOut: 'Con las cuatro raíces y las dos fuerzas cósmicas, queda restaurada la primera constelación presocrática del Archivo del Logos.',
    rebuttalPartial: 'Mira ambas caras a la vez: explicar la pluralidad exige distinguir tanto lo que permanece como las fuerzas que lo combinan.',
    rebuttalWrong: 'No confundas mezcla con creación desde la nada: las raíces no perecen, solo cambian de unión y orden bajo Amor y Odio.',
    contraste: {
      paradoja: 'Un discípulo de Elea objeta: «Si nada puede nacer de la nada ni perecer por completo, entonces la variedad de seres vivos que vemos nacer y morir sería imposible».',
      conceptoCorrectoId: 'cuatro_raices',
      conceptoCorrectoLabel: 'Las cuatro raíces (y Amor/Odio)',
      explicacionOk: 'Conciliación precisa: las cuatro raíces permanecen eternas, mientras Amor y Odio explican la variedad mediante mezcla y separación.',
      explicacionErr: 'Empédocles concilia permanencia y cambio mediante las cuatro raíces imperecederas combinadas y separadas por Amor y Odio.'
    }
  },
  fil_08_anaxagoras: {
    bridgeIn: 'El pensamiento jonio viaja desde Clazomenai hasta Atenas: tras las cuatro raíces de Empédocles, Anaxágoras introduce las semillas presentes en todo y el Nous ordenador.',
    bridgeOut: 'Con el Nous y las semillas de Anaxágoras, la filosofía natural llega al corazón de Atenas y abre paso a una nueva era del pensamiento clásico.',
    rebuttalPartial: 'Atiende a ambos polos: las semillas explican la mezcla material, pero solo el Nous separado aporta el orden y el impulso inicial.',
    rebuttalWrong: 'No confundas las semillas con una creación desde la nada ni mezcles el Nous con la materia que gobierna.',
    contraste: {
      paradoja: 'Un ciudadano en el patio de Atenas pregunta: «Si todo está mezclado con todo en diminutas semillas, ¿qué impide que el universo sea una masa confusa e inmóvil y quién pone orden en el giro del cielo?».',
      conceptoCorrectoId: 'nous',
      conceptoCorrectoLabel: 'Nous (Mente Ordenadora)',
      explicacionOk: 'Respuesta precisa: el Nous es la inteligencia pura y separada que inicia el movimiento y ordena las semillas sin mezclarse con ellas.',
      explicacionErr: 'En Anaxágoras, el principio que inicia el giro y ordena las semillas sin mezclarse con la materia es el Nous (Mente Ordenadora).'
    }
  }
};

/* ==================== 7 ESCENAS RECOMPENSA (CGs SVG A PANTALLA COMPLETA) ==================== */

export const CHAPTER_CG_META = {
  filosofia_cap01_tales: {
    id: 'cg_tales',
    title: 'El Eclipse del 585 a. C.',
    subtitle: 'Tales de Mileto · Final Real',
    caption: 'Cuando el mediodía se cerró sobre el río Halis, la observación paciente reveló un cielo ordenado por leyes, no por caprichos.',
    accent: '#4E9BB8',
    renderSvg: () => `
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: El eclipse solar del 585 a. C. sobre el río Halis">
        <defs>
          <linearGradient id="cgTalesSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#050914"/>
            <stop offset="48%" stop-color="#111F38"/>
            <stop offset="82%" stop-color="#304868"/>
            <stop offset="100%" stop-color="#162131"/>
          </linearGradient>
          <radialGradient id="cgCorona" cx="50%" cy="32%" r="34%">
            <stop offset="0%" stop-color="#FFF4C8" stop-opacity="0.95"/>
            <stop offset="35%" stop-color="#D4AF37" stop-opacity="0.55"/>
            <stop offset="70%" stop-color="#4E9BB8" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#050914" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill="url(#cgTalesSky)"/>
        <rect width="360" height="460" fill="url(#cgCorona)"/>
        <g fill="#F4E5BC" opacity="0.75">
          <circle cx="48" cy="64" r="1.4"/><circle cx="110" cy="42" r="1.1"/>
          <circle cx="268" cy="52" r="1.5"/><circle cx="318" cy="96" r="1.2"/>
          <circle cx="72" cy="144" r="1.1"/><circle cx="294" cy="170" r="1.3"/>
        </g>
        <!-- Corona solar y disco eclipsado -->
        <circle cx="180" cy="148" r="76" fill="none" stroke="#E8C962" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="4 6"/>
        <circle cx="180" cy="148" r="52" fill="#F2CF70" opacity="0.24"/>
        <circle cx="180" cy="148" r="41" fill="#FFF3C4" opacity="0.88"/>
        <circle cx="180" cy="148" r="38" fill="#070B14"/>
        <!-- Rayos geométricos de Tales -->
        <g stroke="#4E9BB8" stroke-opacity="0.34" stroke-width="0.9" stroke-dasharray="3 4">
          <line x1="180" y1="148" x2="62" y2="338"/>
          <line x1="180" y1="148" x2="298" y2="338"/>
          <line x1="180" y1="148" x2="180" y2="352"/>
        </g>
        <!-- Montes y río Halis reflejando la corona -->
        <path d="M0 320 Q82 284 168 308 Q256 278 360 310 L360 460 L0 460 Z" fill="#0C1320"/>
        <path d="M128 320 Q180 356 232 320 L276 460 L84 460 Z" fill="#13263E" opacity="0.92"/>
        <g fill="#E8C962" opacity="0.52">
          <rect x="152" y="346" width="56" height="2.4" rx="1.2"/>
          <rect x="140" y="368" width="80" height="2" rx="1"/>
          <rect x="158" y="392" width="44" height="1.8" rx="1"/>
          <rect x="132" y="418" width="96" height="1.6" rx="1" opacity="0.6"/>
        </g>
        <!-- Siluetas de lanzas depuestas en señal de paz -->
        <g stroke="#D4AF37" stroke-opacity="0.55" stroke-width="1.8" stroke-linecap="round">
          <line x1="34" y1="398" x2="96" y2="366"/>
          <line x1="56" y1="414" x2="112" y2="386"/>
          <line x1="326" y1="398" x2="264" y2="366"/>
          <line x1="304" y1="414" x2="248" y2="386"/>
        </g>
      </svg>`
  },
  fil_02_heraclito: {
    id: 'cg_heraclito',
    title: 'El Río de Fuego Vivo',
    subtitle: 'Heráclito de Éfeso · Final Real',
    caption: 'Entre brasas y corriente, la tensión del arco y la lira sostiene la armonía oculta del devenir.',
    accent: '#E06D2B',
    renderSvg: () => `
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: El río de fuego vivo en Éfeso">
        <defs>
          <linearGradient id="cgHeraBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0C090D"/>
            <stop offset="50%" stop-color="#261614"/>
            <stop offset="100%" stop-color="#0E131D"/>
          </linearGradient>
          <radialGradient id="cgEmber" cx="50%" cy="42%" r="48%">
            <stop offset="0%" stop-color="#FFAE52" stop-opacity="0.65"/>
            <stop offset="45%" stop-color="#E06D2B" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#0C090D" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill="url(#cgHeraBg)"/>
        <rect width="360" height="460" fill="url(#cgEmber)"/>
        <!-- Arco y cuerda tensada (símbolo de armonía de opuestos) -->
        <path d="M84 114 Q180 56 276 114" fill="none" stroke="#E8C962" stroke-width="3" stroke-linecap="round"/>
        <line x1="84" y1="114" x2="276" y2="114" stroke="#F4D3A1" stroke-width="1.2" stroke-dasharray="4 3"/>
        <circle cx="180" cy="114" r="24" fill="none" stroke="#E06D2B" stroke-width="1.4" stroke-opacity="0.65"/>
        <!-- Llama viva central -->
        <path d="M180 132 C214 176 232 214 214 252 C202 276 158 276 146 252 C128 214 146 176 180 132 Z" fill="#E06D2B" opacity="0.82"/>
        <path d="M180 162 C200 192 208 216 196 242 C188 258 172 258 164 242 C152 216 160 192 180 162 Z" fill="#F6C86B" opacity="0.9"/>
        <!-- Corriente del río de Éfeso -->
        <path d="M0 300 Q90 282 180 304 Q270 326 360 296 L360 460 L0 460 Z" fill="#111A2B"/>
        <g fill="none" stroke="#E06D2B" stroke-linecap="round" opacity="0.72">
          <path d="M18 336 Q110 318 192 340 Q276 362 342 332" stroke-width="2.4"/>
          <path d="M36 372 Q128 354 210 378 Q284 398 336 374" stroke-width="1.8" stroke="#E8C962"/>
          <path d="M22 412 Q122 396 220 416 Q292 430 344 408" stroke-width="1.5"/>
        </g>
      </svg>`
  },
  fil_03_parmenides: {
    id: 'cg_parmenides',
    title: 'La Esfera del Ser',
    subtitle: 'Parménides de Elea · Final Real',
    caption: 'Más allá de las nubes cambiantes de la doxa, la vía de la verdad se sostiene entera, coherente e inmóvil.',
    accent: '#6D7BB8',
    renderSvg: () => `
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: La esfera del Ser sobre el pórtico de Elea">
        <defs>
          <linearGradient id="cgParmBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#080B18"/>
            <stop offset="55%" stop-color="#1A2242"/>
            <stop offset="100%" stop-color="#0D111E"/>
          </linearGradient>
          <radialGradient id="cgSphere" cx="38%" cy="34%" r="62%">
            <stop offset="0%" stop-color="#F6F2E8"/>
            <stop offset="45%" stop-color="#9BA9E0"/>
            <stop offset="100%" stop-color="#27325C"/>
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill="url(#cgParmBg)"/>
        <circle cx="180" cy="184" r="108" fill="none" stroke="#D4AF37" stroke-opacity="0.22" stroke-width="1"/>
        <circle cx="180" cy="184" r="88" fill="none" stroke="#8F9EDB" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="4 5"/>
        <circle cx="180" cy="184" r="66" fill="url(#cgSphere)"/>
        <ellipse cx="180" cy="184" rx="66" ry="22" fill="none" stroke="#F5EFE2" stroke-opacity="0.55" stroke-width="1.1"/>
        <ellipse cx="180" cy="184" rx="22" ry="66" fill="none" stroke="#F5EFE2" stroke-opacity="0.4" stroke-width="1.1"/>
        <!-- Pórtico simétrico de Elea -->
        <g fill="#192036" stroke="#D4AF37" stroke-opacity="0.45" stroke-width="1">
          <polygon points="48,318 180,278 312,318"/>
          <rect x="56" y="318" width="248" height="10"/>
          <rect x="74" y="328" width="16" height="96"/>
          <rect x="136" y="328" width="16" height="96"/>
          <rect x="208" y="328" width="16" height="96"/>
          <rect x="270" y="328" width="16" height="96"/>
          <rect x="44" y="424" width="272" height="14"/>
        </g>
      </svg>`
  },
  fil_04_anaximandro: {
    id: 'cg_anaximandro',
    title: 'La Tierra en lo Ápeiron',
    subtitle: 'Anaximandro de Mileto · Final Real',
    caption: 'Suspendida sin pilares ni bases materiales, la Tierra guarda reposo en el centro simétrico de lo ilimitado.',
    accent: '#3A9D8F',
    renderSvg: () => `
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: La Tierra suspendida en lo ápeiron">
        <defs>
          <radialGradient id="cgApeiron" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stop-color="#3A9D8F" stop-opacity="0.34"/>
            <stop offset="55%" stop-color="#10252C" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#060B12"/>
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill="url(#cgApeiron)"/>
        <g fill="none" stroke="#D4AF37" stroke-opacity="0.35">
          <circle cx="180" cy="220" r="142" stroke-width="1" stroke-dasharray="3 6"/>
          <circle cx="180" cy="220" r="106" stroke="#3A9D8F" stroke-width="1.5"/>
          <circle cx="180" cy="220" r="74" stroke-width="1.1"/>
          <ellipse cx="180" cy="220" rx="136" ry="44" transform="rotate(-24 180 220)" stroke-opacity="0.5"/>
          <ellipse cx="180" cy="220" rx="136" ry="44" transform="rotate(24 180 220)" stroke="#5EC7B7" stroke-opacity="0.45"/>
        </g>
        <!-- Cilindro terrestre en equilibrio libre -->
        <ellipse cx="180" cy="212" rx="44" ry="15" fill="#4BA898" stroke="#E8C962" stroke-width="1.4"/>
        <path d="M136 212 V236 A44 15 0 0 0 224 236 V212" fill="#1F4A4A" stroke="#E8C962" stroke-width="1.2"/>
        <circle cx="180" cy="78" r="6" fill="#F2D074"/>
        <circle cx="284" cy="220" r="4.5" fill="#7AE0CE"/>
        <circle cx="76" cy="220" r="4.5" fill="#7AE0CE"/>
        <circle cx="180" cy="362" r="5" fill="#E8C962"/>
      </svg>`
  },
  fil_05_anaximenes: {
    id: 'cg_anaximenes',
    title: 'Aliento y Metamorfosis',
    subtitle: 'Anaxímenes de Mileto · Final Real',
    caption: 'Del soplo más sutil a la nube, el agua y la piedra: un solo aire enlaza todos los estados de la naturaleza.',
    accent: '#5FA8D3',
    renderSvg: () => `
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: Rarefacción y condensación del aire en Mileto">
        <defs>
          <linearGradient id="cgAirBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0B1829"/>
            <stop offset="48%" stop-color="#17324E"/>
            <stop offset="100%" stop-color="#0B111B"/>
          </linearGradient>
        </defs>
        <rect width="360" height="460" fill="url(#cgAirBg)"/>
        <!-- Corrientes de rarefacción (arriba, luminosas) -->
        <g fill="none" stroke="#9AD5F5" stroke-linecap="round">
          <path d="M36 124 Q114 78 192 118 Q264 154 328 96" stroke-width="2.4" opacity="0.8"/>
          <path d="M24 166 Q126 122 214 164 Q276 192 336 144" stroke-width="1.8" stroke="#E8C962" opacity="0.65"/>
          <path d="M52 214 Q146 178 232 218 Q290 242 330 206" stroke-width="2" opacity="0.72"/>
        </g>
        <!-- Nube condensándose en lluvia y roca -->
        <path d="M78 286 Q96 248 144 256 Q178 228 226 254 Q268 252 282 288 Z" fill="#2A4D6E" stroke="#9AD5F5" stroke-opacity="0.45" stroke-width="1.2"/>
        <g stroke="#7AC2E8" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.68">
          <line x1="126" y1="296" x2="118" y2="352"/><line x1="162" y1="296" x2="154" y2="358"/>
          <line x1="198" y1="296" x2="190" y2="358"/><line x1="234" y1="296" x2="226" y2="352"/>
        </g>
        <path d="M0 374 Q94 352 180 368 Q266 382 360 360 L360 460 L0 460 Z" fill="#182230" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="1.2"/>
      </svg>`
  },
  fil_06_pitagoras: {
    id: 'cg_pitagoras',
    title: 'La Armonía de las Esferas',
    subtitle: 'Pitágoras de Samos · Final Real',
    caption: 'Las razones simples de la cuerda vibrante (1:2, 2:3, 3:4) resuenan también en la arquitectura celeste.',
    accent: '#C99A2E',
    renderSvg: () => `
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: La armonía de las esferas y el monocordio">
        <defs>
          <radialGradient id="cgPitGlow" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stop-color="#E8C962" stop-opacity="0.34"/>
            <stop offset="55%" stop-color="#1E1B24" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#090A10"/>
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill="url(#cgPitGlow)"/>
        <!-- Órbitas armónicas y triángulo sagrado (Tetraktys) -->
        <g fill="none" stroke="#D4AF37" stroke-opacity="0.45">
          <circle cx="180" cy="204" r="132" stroke-width="1.2"/>
          <circle cx="180" cy="204" r="98" stroke-width="1.4" stroke-dasharray="5 5"/>
          <circle cx="180" cy="204" r="64" stroke-width="1.5"/>
          <polygon points="180,104 266,254 94,254" stroke="#F0D175" stroke-width="1.8"/>
        </g>
        <!-- Puntos de la Tetraktys (1+2+3+4 = 10) -->
        <g fill="#F6DB85">
          <circle cx="180" cy="144" r="4.2"/>
          <circle cx="164" cy="172" r="4.2"/><circle cx="196" cy="172" r="4.2"/>
          <circle cx="148" cy="200" r="4.2"/><circle cx="180" cy="200" r="4.2"/><circle cx="212" cy="200" r="4.2"/>
          <circle cx="132" cy="228" r="4.2"/><circle cx="164" cy="228" r="4.2"/><circle cx="196" cy="228" r="4.2"/><circle cx="228" cy="228" r="4.2"/>
        </g>
        <!-- Cuerdas armónicas en la base -->
        <g stroke="#E8C962" stroke-opacity="0.65">
          <line x1="48" y1="352" x2="312" y2="352" stroke-width="1.5"/>
          <path d="M48 378 Q180 362 312 378" fill="none" stroke-width="1.5"/>
          <path d="M48 404 Q114 390 180 404 Q246 418 312 404" fill="none" stroke-width="1.5"/>
        </g>
      </svg>`
  },
  fil_07_empedocles: {
    id: 'cg_empedocles',
    title: 'Concordia de las Cuatro Raíces',
    subtitle: 'Empédocles de Agrigento · Final Real',
    caption: 'Fuego, aire, agua y tierra permanecen eternos mientras Amor y Odio tejen la variedad del cosmos.',
    accent: '#C86D51',
    renderSvg: () => `
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: Las cuatro raíces y Amor y Odio en Agrigento">
        <defs>
          <radialGradient id="cgEmpGlow" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#C86D51" stop-opacity="0.38"/>
            <stop offset="56%" stop-color="#1C1620" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#0A090F"/>
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill="url(#cgEmpGlow)"/>
        <!-- Espiral doble de Amor y Odio -->
        <circle cx="180" cy="214" r="118" fill="none" stroke="#D4AF37" stroke-opacity="0.32" stroke-width="1.4"/>
        <circle cx="180" cy="214" r="82" fill="none" stroke="#E8C962" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="6 4"/>
        <!-- Las Cuatro Raíces en cuadrantes simétricos -->
        <circle cx="180" cy="116" r="28" fill="#E06D2B" fill-opacity="0.78" stroke="#F8D69B" stroke-width="1.4"/>
        <circle cx="276" cy="214" r="28" fill="#5FA8D3" fill-opacity="0.74" stroke="#CBE9FA" stroke-width="1.4"/>
        <circle cx="180" cy="312" r="28" fill="#4DA67E" fill-opacity="0.74" stroke="#B6EDD2" stroke-width="1.4"/>
        <circle cx="84" cy="214" r="28" fill="#B88346" fill-opacity="0.78" stroke="#F0D2A2" stroke-width="1.4"/>
        <circle cx="180" cy="214" r="22" fill="#17131D" stroke="#E8C962" stroke-width="2"/>
        <circle cx="180" cy="214" r="7" fill="#F4D782"/>
        <!-- Silueta del acantilado y templo de Agrigento -->
        <path d="M0 398 Q120 378 240 394 Q306 402 360 390 L360 460 L0 460 Z" fill="#141118"/>
      </svg>`
  },
  fil_08_anaxagoras: {
    id: 'cg_anaxagoras',
    title: 'Claridad del Nous sobre Atenas',
    subtitle: 'Anaxágoras de Clazomenai · Final Real',
    quote: 'Lo que aparece ante nuestros ojos es una ventana hacia lo invisible.',
    caption: 'En todo hay una parte de todo, excepto del Nous: la inteligencia pura que ordena el movimiento del cielo.',
    accent: '#5B7FC7',
    renderSvg: () => `
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: El Nous y las semillas sobre Atenas">
        <defs>
          <radialGradient id="cgAnaxgGlow" cx="50%" cy="44%" r="58%">
            <stop offset="0%" stop-color="#7CA3EB" stop-opacity="0.42"/>
            <stop offset="56%" stop-color="#1B2A47" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#0A0E18"/>
          </radialGradient>
        </defs>
        <rect width="360" height="460" fill="url(#cgAnaxgGlow)"/>
        <circle cx="180" cy="206" r="118" fill="none" stroke="#7CA3EB" stroke-opacity="0.38" stroke-width="1.4" stroke-dasharray="6 5"/>
        <circle cx="180" cy="206" r="76" fill="none" stroke="#F5DA8A" stroke-opacity="0.62" stroke-width="1.8"/>
        <path d="M180 144 C208 176, 208 236, 180 268 C152 236, 152 176, 180 144 Z" fill="#F5DA8A" fill-opacity="0.22" stroke="#FFF2C4" stroke-width="1.8"/>
        <circle cx="180" cy="206" r="9" fill="#FFF7D6"/>
        <circle cx="180" cy="88" r="5" fill="#F5DA8A"/>
        <circle cx="298" cy="206" r="5" fill="#8CD6F2"/>
        <circle cx="180" cy="324" r="5" fill="#F5DA8A"/>
        <circle cx="62" cy="206" r="5" fill="#8CD6F2"/>
        <path d="M0 398 L72 384 L126 392 L234 382 L288 394 L360 386 L360 460 L0 460 Z" fill="#101522"/>
      </svg>`
  },
  fil_09_democrito: {
    id: 'cg_democrito',
    title: 'Claridad de Abdera en el Vacío',
    subtitle: 'Demócrito de Abdera · Final Real',
    quote: 'La alegría de vivir nace de la medida y de la serenidad del ánimo.',
    caption: 'Solo existen átomos indivisibles y vacío; comprender su orden transforma el temor en curiosidad serena.',
    accent: '#42A8B8',
    renderSvg: () => `
      <svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: Átomos y vacío en la costa de Abdera">
        <rect width="360" height="225" fill="#0D2230"/>
        <ellipse cx="180" cy="112" rx="112" ry="44" transform="rotate(-24 180 112)" fill="none" stroke="#5EC8DA" stroke-opacity="0.65" stroke-width="1.6"/>
        <ellipse cx="180" cy="112" rx="112" ry="44" transform="rotate(24 180 112)" fill="none" stroke="#F5DA8A" stroke-opacity="0.65" stroke-width="1.6"/>
        <circle cx="180" cy="112" r="22" fill="#42A8B8" fill-opacity="0.3" stroke="#FFF0BE" stroke-width="1.8"/>
      </svg>`
  },
  fil_10_protagoras: {
    id: 'cg_protagoras',
    title: 'Medida y Palabra en el Pórtico',
    subtitle: 'Protágoras de Abdera · Final Real',
    quote: 'Sobre todo asunto existen dos razones contrapuestas que conviene sopesar con cuidado.',
    caption: 'Escuchar ambas caras antes de decidir convierte la palabra cívica en puente de convivencia justa.',
    accent: '#D47C52',
    renderSvg: () => `
      <svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: La balanza y el pórtico de Atenas">
        <rect width="360" height="225" fill="#23141B"/>
        <line x1="180" y1="42" x2="180" y2="180" stroke="#F5DA8A" stroke-width="2.4"/>
        <line x1="92" y1="76" x2="268" y2="76" stroke="#FFF0BE" stroke-width="2.4"/>
        <path d="M92 76 L72 128 H112 Z M268 76 L248 128 H288 Z" fill="none" stroke="#E89D72" stroke-width="1.6"/>
      </svg>`
  },
  fil_11_socrates: {
    id: 'cg_socrates',
    title: 'Lucidez del Ágora de Atenas',
    subtitle: 'Sócrates · Final Real',
    quote: 'Solo sé que nada sé, y por eso nunca dejo de examinar y aprender.',
    caption: 'Reconocer los límites de nuestro saber abre el diálogo honesto y orienta el cuidado del alma.',
    accent: '#C9A449',
    renderSvg: () => `
      <svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: La brújula del Ágora">
        <rect width="360" height="225" fill="#131E1F"/>
        <circle cx="180" cy="112" r="78" fill="none" stroke="#C9A449" stroke-dasharray="5 5" stroke-width="1.4"/>
        <polygon points="180,38 194,98 254,112 194,126 180,186 166,126 106,112 166,98" fill="#E8C962" fill-opacity="0.24" stroke="#FFF2C4" stroke-width="1.6"/>
      </svg>`
  },
  fil_12_platon: {
    id: 'cg_platon',
    title: 'Claridad de la Academia',
    subtitle: 'Platón · Final Real',
    quote: 'La justicia es la armonía que nace cuando cada parte cumple su medida bajo la guía de la razón.',
    caption: 'Más allá de las sombras cambiantes, el diálogo educa la mirada hacia modelos estables y ordena el alma.',
    accent: '#768AD6',
    renderSvg: () => `
      <svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: El compás y la Idea en la Academia">
        <rect width="360" height="225" fill="#0F1830"/>
        <circle cx="180" cy="112" r="76" fill="none" stroke="#768AD6" stroke-width="1.6"/>
        <polygon points="180,44 242,152 118,152" fill="#768AD6" fill-opacity="0.24" stroke="#FFF0BE" stroke-width="1.8"/>
      </svg>`
  },
  fil_13_aristoteles: {
    id: 'cg_aristoteles',
    title: 'Equilibrio del Liceo',
    subtitle: 'Aristóteles de Estagira · Final Real',
    quote: 'La virtud es el punto de equilibrio entre dos extremos, guiado por la prudencia en cada acción.',
    caption: 'Observar con rigor la naturaleza y entrenar hábitos constantes sostienen una vida lograda.',
    accent: '#CE924A',
    renderSvg: () => `
      <svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: El eje y el justo medio en el Liceo">
        <rect width="360" height="225" fill="#24180E"/>
        <line x1="72" y1="112" x2="288" y2="112" stroke="#FFF0BE" stroke-width="2"/>
        <line x1="180" y1="36" x2="180" y2="188" stroke="#F5DA8A" stroke-width="1.6"/>
        <circle cx="180" cy="112" r="34" fill="#CE924A" fill-opacity="0.26" stroke="#FFF0BE" stroke-width="1.8"/>
      </svg>`
  },
  fil_14_epicuro: {
    id: 'cg_epicuro',
    title: 'Paz Serena del Jardín',
    subtitle: 'Epicuro · Final Real',
    quote: 'De todos los bienes que ofrece la sabiduría para una vida dichosa, el mayor es la amistad.',
    caption: 'Distinguir los deseos naturales de los vanos disipa los miedos infundados y abre paso a la calma.',
    accent: '#6AA878',
    renderSvg: () => `
      <svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: El Jardín y la calma de Epicuro">
        <rect width="360" height="225" fill="#0F2319"/>
        <circle cx="180" cy="112" r="76" fill="none" stroke="#6AA878" stroke-width="1.6"/>
        <path d="M180 48 C216 80, 216 144, 180 176 C144 144, 144 80, 180 48 Z" fill="#6AA878" fill-opacity="0.28" stroke="#FFF0BE" stroke-width="1.8"/>
      </svg>`
  },
  fil_15_zenon: {
    id: 'cg_zenon',
    title: 'Firmeza de la Stoa Poikile',
    subtitle: 'Zenón de Citio · Final Real',
    quote: 'Hice un viaje próspero el día en que naufragué, pues aprendí a gobernar mi propio timón.',
    caption: 'Distinguir lo que depende de nosotros y sostener el freno interior convierte la adversidad en fortaleza.',
    accent: '#B26858',
    renderSvg: () => `
      <svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración CG: El Pórtico Pintado y el freno">
        <rect width="360" height="225" fill="#241214"/>
        <rect x="116" y="48" width="128" height="128" fill="none" stroke="#B26858" stroke-width="1.8"/>
        <polygon points="180,32 260,112 180,192 100,112" fill="#B26858" fill-opacity="0.24" stroke="#FFF0BE" stroke-width="1.8"/>
      </svg>`
  }
};

export const EXTRA_SCENE_QUOTES = {
  filosofia_cap01_tales: 'Conócete a ti mismo y observa el principio que une todo lo que cambia.',
  fil_02_heraclito: 'Nadie se baña dos veces en el mismo río, pues nuevas aguas corren siempre bajo una misma medida.',
  fil_03_parmenides: 'Lo mismo es pensar y ser: solo el examen firme distingue la verdad de la apariencia.',
  fil_04_anaximandro: 'Las cosas regresan al origen del que brotaron según la necesidad y el orden del tiempo.',
  fil_05_anaximenes: 'Así como nuestra alma, que es aire, nos sostiene, el aliento y el aire envuelven el cosmos entero.',
  fil_06_pitagoras: 'Educa la medida desde temprano y la armonía acompañará cada paso del camino.',
  fil_07_empedocles: 'Nada nace de la nada absoluta: solo hay mezcla y separación de lo que permanece.'
};

/* ==================== MAPA VISUAL DEL LOGOS (CONSTELACIÓN SVG INTERACTIVA) ==================== */

const MAP_NODES = [
  { id: 'filosofia_cap01_tales', short: 'Tales', x: 180, y: 44, accent: '#4E9BB8', era: 's. VI a. C.' },
  { id: 'fil_04_anaximandro', short: 'Anaximandro', x: 94, y: 102, accent: '#3A9D8F', era: 'c. 610 a. C.' },
  { id: 'fil_02_heraclito', short: 'Heráclito', x: 266, y: 108, accent: '#E06D2B', era: 'c. 535 a. C.' },
  { id: 'fil_05_anaximenes', short: 'Anaxímenes', x: 86, y: 174, accent: '#5FA8D3', era: 'c. 585 a. C.' },
  { id: 'fil_03_parmenides', short: 'Parménides', x: 272, y: 180, accent: '#6D7BB8', era: 'c. 515 a. C.' },
  { id: 'fil_06_pitagoras', short: 'Pitágoras', x: 108, y: 248, accent: '#C99A2E', era: 'c. 570 a. C.' },
  { id: 'fil_07_empedocles', short: 'Empédocles', x: 252, y: 254, accent: '#C86D51', era: 'c. 495 a. C.' },
  { id: 'fil_08_anaxagoras', short: 'Anaxágoras', x: 180, y: 306, accent: '#5B7FC7', era: 'c. 500 a. C.' },
  { id: 'fil_09_democrito', short: 'Demócrito', x: 96, y: 368, accent: '#42A8B8', era: 'c. 460 a. C.' },
  { id: 'fil_10_protagoras', short: 'Protágoras', x: 264, y: 372, accent: '#D47C52', era: 'c. 490 a. C.' },
  { id: 'fil_11_socrates', short: 'Sócrates', x: 180, y: 428, accent: '#C9A449', era: 'c. 470 a. C.' },
  { id: 'fil_12_platon', short: 'Platón', x: 102, y: 486, accent: '#768AD6', era: 'c. 427 a. C.' },
  { id: 'fil_13_aristoteles', short: 'Aristóteles', x: 258, y: 492, accent: '#CE924A', era: 'c. 384 a. C.' },
  { id: 'fil_14_epicuro', short: 'Epicuro', x: 102, y: 554, accent: '#6AA878', era: 'c. 341 a. C.' },
  { id: 'fil_15_zenon', short: 'Zenón', x: 258, y: 558, accent: '#B26858', era: 'c. 334 a. C.' }
];

const MAP_LINKS = [
  ['filosofia_cap01_tales', 'fil_04_anaximandro'],
  ['filosofia_cap01_tales', 'fil_02_heraclito'],
  ['fil_04_anaximandro', 'fil_05_anaximenes'],
  ['fil_02_heraclito', 'fil_03_parmenides'],
  ['fil_05_anaximenes', 'fil_06_pitagoras'],
  ['fil_03_parmenides', 'fil_07_empedocles'],
  ['fil_02_heraclito', 'fil_07_empedocles'],
  ['fil_06_pitagoras', 'fil_07_empedocles'],
  ['fil_07_empedocles', 'fil_08_anaxagoras'],
  ['fil_05_anaximenes', 'fil_08_anaxagoras'],
  ['fil_08_anaxagoras', 'fil_09_democrito'],
  ['fil_08_anaxagoras', 'fil_10_protagoras'],
  ['fil_09_democrito', 'fil_11_socrates'],
  ['fil_10_protagoras', 'fil_11_socrates'],
  ['fil_11_socrates', 'fil_12_platon'],
  ['fil_12_platon', 'fil_13_aristoteles'],
  ['fil_09_democrito', 'fil_14_epicuro'],
  ['fil_12_platon', 'fil_14_epicuro'],
  ['fil_13_aristoteles', 'fil_15_zenon'],
  ['fil_11_socrates', 'fil_15_zenon']
];

export function renderLogosMapSvg(storageObj, selectedChapterId = 'filosofia_cap01_tales') {
  const nodeById = new Map(MAP_NODES.map((n) => [n.id, n]));

  const linksSvg = MAP_LINKS.map(([aId, bId], idx) => {
    const a = nodeById.get(aId);
    const b = nodeById.get(bId);
    if (!a || !b) return '';
    const recA = storageObj.getChapter(aId);
    const recB = storageObj.getChapter(bId);
    const lit = recA.completedCount > 0 && recB.completedCount > 0;
    const partial = recA.completedCount > 0 || recB.completedCount > 0;
    const touchesSel = aId === selectedChapterId || bId === selectedChapterId;

    const baseLine = `
      <line
        class="map-link-base${lit ? ' is-lit' : partial ? ' is-partial' : ''}"
        x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
        stroke="${lit ? '#D9B652' : partial ? 'rgba(212,175,55,0.46)' : 'rgba(164,176,198,0.22)'}"
        stroke-width="${lit ? '2.2' : touchesSel ? '1.6' : '1.2'}"
        ${lit ? '' : 'stroke-dasharray="4 4"'}
      />
    `;

    const energyLine = (lit || partial || touchesSel)
      ? `<line
          class="map-link-energy ${lit ? 'map-link-energy--lit' : 'map-link-energy--active'}"
          x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
          style="--link-delay:${(idx * -0.55).toFixed(2)}s"
        />`
      : '';

    return baseLine + energyLine;
  }).join('');

  const nodesSvg = MAP_NODES.map((n, idx) => {
    const rec = storageObj.getChapter(n.id);
    const completed = rec.completedCount > 0;
    const hasReal = Boolean(rec.endingsUnlocked && rec.endingsUnlocked.real);
    const hasRelic = Boolean(rec.relicTier && rec.relicTier !== 'none');
    const isSel = n.id === selectedChapterId;
    const stateLabel = completed ? 'Restaurado' : isSel ? 'Disponible' : 'Por explorar';

    return `
      <g
        class="map-node${completed ? ' is-lit' : ''}${isSel ? ' is-selected' : ''}${hasReal ? ' is-real' : ''}"
        data-map-chapter="${n.id}"
        role="button"
        tabindex="0"
        aria-label="${n.short} (${stateLabel})"
      >
        ${completed ? `
          <circle class="map-node__halo map-node__halo--restored" cx="${n.x}" cy="${n.y}" r="24" fill="${n.accent}" fill-opacity="0.22" style="--node-delay:${(idx * -0.45).toFixed(2)}s"/>
        ` : ''}
        ${isSel ? `
          <circle class="map-node__pulse" cx="${n.x}" cy="${n.y}" r="22" fill="none" stroke="#F5DA8A" stroke-width="1.4"/>
          <circle class="map-node__orbit" cx="${n.x}" cy="${n.y}" r="23.5" fill="none" stroke="#E8C962" stroke-width="1.15" stroke-dasharray="5 4 2 4"/>
        ` : ''}
        <circle
          class="map-node__disc"
          cx="${n.x}" cy="${n.y}" r="16.5"
          fill="${completed ? 'url(#mapNodeLitFill)' : isSel ? 'url(#mapNodeSelFill)' : '#0C121D'}"
          stroke="${isSel ? '#F5DA8A' : completed ? n.accent : 'rgba(172,184,206,0.34)'}"
          stroke-width="${isSel ? '2.5' : completed ? '2.1' : '1.3'}"
        />
        <circle
          cx="${n.x}" cy="${n.y}" r="12.5"
          fill="none"
          stroke="${completed || isSel ? 'rgba(245,218,138,0.28)' : 'rgba(164,176,198,0.12)'}"
          stroke-width="0.8"
        />
        ${hasReal || hasRelic ? `
          <polygon
            points="${n.x},${n.y - 7.2} ${n.x + 2.2},${n.y - 2.2} ${n.x + 7.2},${n.y} ${n.x + 2.2},${n.y + 2.2} ${n.x},${n.y + 7.2} ${n.x - 2.2},${n.y + 2.2} ${n.x - 7.2},${n.y} ${n.x - 2.2},${n.y - 2.2}"
            fill="#FCE8A6"
          />
        ` : `
          <circle
            cx="${n.x}" cy="${n.y}" r="${completed ? 5.2 : isSel ? 4.8 : 3.6}"
            fill="${completed ? n.accent : isSel ? '#F5DA8A' : 'rgba(164,176,198,0.44)'}"
          />
        `}
        <text x="${n.x}" y="${n.y + 30}" text-anchor="middle" fill="${completed || isSel ? '#F5EFE0' : '#958D7E'}" stroke="#090D16" stroke-width="4.2" paint-order="stroke" stroke-linejoin="round" font-family="Georgia, serif" font-size="11.2" font-weight="700">${n.short}</text>
        <text x="${n.x}" y="${n.y + 42}" text-anchor="middle" fill="${completed || isSel ? '#D4C39A' : '#857E70'}" stroke="#090D16" stroke-width="3.6" paint-order="stroke" stroke-linejoin="round" font-family="system-ui, sans-serif" font-size="8.6">${n.era}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="logos-map-svg" viewBox="0 0 360 618" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Constelación sagrada del Archivo del Logos">
      <defs>
        <radialGradient id="mapSanctuaryBg" cx="50%" cy="46%" r="64%">
          <stop offset="0%" stop-color="#1A2438"/>
          <stop offset="56%" stop-color="#0E1524"/>
          <stop offset="100%" stop-color="#080C14"/>
        </radialGradient>
        <radialGradient id="mapHalo" cx="50%" cy="48%" r="54%">
          <stop offset="0%" stop-color="#E8C962" stop-opacity="0.18"/>
          <stop offset="55%" stop-color="#8C6D2E" stop-opacity="0.07"/>
          <stop offset="100%" stop-color="#080C14" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="mapBronzeFrame" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E8C962" stop-opacity="0.58"/>
          <stop offset="50%" stop-color="#9A7B38" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#E8C962" stop-opacity="0.52"/>
        </linearGradient>
        <radialGradient id="mapNodeLitFill" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#293856"/>
          <stop offset="100%" stop-color="#121A2B"/>
        </radialGradient>
        <radialGradient id="mapNodeSelFill" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#352B18"/>
          <stop offset="100%" stop-color="#141824"/>
        </radialGradient>
      </defs>

      <!-- Fondo santuario obsidiana-bronce -->
      <rect width="360" height="618" rx="14" fill="url(#mapSanctuaryBg)"/>
      <rect width="360" height="618" rx="14" fill="url(#mapHalo)"/>

      <!-- Geometría sagrada y astrolabio griego -->
      <g class="map-astrolabe" fill="none" stroke="#D4AF37" opacity="0.22">
        <circle cx="180" cy="304" r="160" stroke-width="0.9" stroke-dasharray="3 6"/>
        <circle cx="180" cy="304" r="122" stroke-width="0.8"/>
        <circle cx="180" cy="304" r="84" stroke-width="0.7" stroke-dasharray="6 5"/>
        <circle cx="180" cy="304" r="42" stroke-width="0.7" opacity="0.7"/>
        <!-- Rosa de los vientos de 8 puntas -->
        <line x1="180" y1="22" x2="180" y2="594" stroke-width="0.65" opacity="0.6"/>
        <line x1="22" y1="304" x2="338" y2="304" stroke-width="0.65" opacity="0.6"/>
        <line x1="68" y1="192" x2="292" y2="416" stroke-width="0.55" opacity="0.45"/>
        <line x1="292" y1="192" x2="68" y2="416" stroke-width="0.55" opacity="0.45"/>
        <!-- Rombo sagrado interior -->
        <polygon points="180,182 302,304 180,426 58,304" stroke-width="0.65" opacity="0.45"/>
      </g>

      <!-- Marco ceremonial de bronce y filigranas de esquina -->
      <rect x="6" y="6" width="348" height="606" rx="11" fill="none" stroke="url(#mapBronzeFrame)" stroke-width="1"/>
      <g fill="none" stroke="#E8C962" stroke-width="1.2" opacity="0.52">
        <path d="M14 28 V14 H28"/>
        <path d="M332 14 H346 V28"/>
        <path d="M14 590 V604 H28"/>
        <path d="M332 604 H346 V590"/>
      </g>

      <!-- Estrellas tenues del firmamento -->
      <g fill="#F4E3B4">
        <circle class="map-star" cx="32" cy="40" r="1.2" style="--star-delay:0s"/>
        <circle class="map-star" cx="324" cy="52" r="1.3" style="--star-delay:-1.4s"/>
        <circle class="map-star" cx="40" cy="264" r="1.1" style="--star-delay:-2.8s"/>
        <circle class="map-star" cx="326" cy="272" r="1.2" style="--star-delay:-0.9s"/>
        <circle class="map-star" cx="180" cy="198" r="1.5" style="--star-delay:-2.1s"/>
        <circle class="map-star" cx="304" cy="358" r="1.1" style="--star-delay:-3.2s"/>
        <circle class="map-star" cx="56" cy="356" r="1.1" style="--star-delay:-1.7s"/>
        <circle class="map-star" cx="288" cy="34" r="1.0" style="--star-delay:-2.5s"/>
      </g>

      ${linksSvg}
      ${nodesSvg}
    </svg>
  `;
}
