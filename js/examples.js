/**
 * Crónicas del Logos — Ejemplos Visuales Ilustrados e Integrados al Escenario
 *
 * Composición diegética con zona segura central:
 * - Los motivos ilustrados (causa y efecto) ocupan los flancos laterales y el horizonte
 *   sin cubrir jamás el rostro ni la boca del filósofo (móvil vertical 390x844).
 * - Iluminación, sombras suaves y paleta armónica con cada capítulo.
 * - Animaciones ligeras a 60 FPS usando únicamente `transform` y `opacity`.
 */

const DIEGETIC_EXAMPLES = {
  /* Cap 1 — Tales: Rayo de sol paralelo proyectando sombras proporcionales (muro/pirámide vs bastón) */
  teorema_tales: (step = 4) => {
    const s = Math.max(1, Math.min(4, Number(step) || 4));
    const vis = (min) => (s >= min ? 'diagram-step is-visible' : 'diagram-step');
    return `
      <svg class="diegetic-svg diegetic-svg--tales" viewBox="0 0 280 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rayos solares proyectando sombras proporcionales de una pirámide y un bastón">
        <defs>
          <radialGradient id="dgTalesSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF4C2" stop-opacity="0.72"/>
            <stop offset="45%" stop-color="#EBB44A" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#EBB44A" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="dgPyrLit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F6D48A" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#B0813E" stop-opacity="0.78"/>
          </linearGradient>
          <linearGradient id="dgPyrShd" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#6F512E" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#2D231B" stop-opacity="0.88"/>
          </linearGradient>
          <linearGradient id="dgSandGround" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#9A7647" stop-opacity="0"/>
            <stop offset="22%" stop-color="#9A7647" stop-opacity="0.26"/>
            <stop offset="82%" stop-color="#9A7647" stop-opacity="0.26"/>
            <stop offset="100%" stop-color="#9A7647" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <circle cx="38" cy="34" r="68" fill="url(#dgTalesSun)"/>
        <!-- Plano cálido de arena/losas difuminado en bordes -->
        <rect x="12" y="166" width="256" height="24" fill="url(#dgSandGround)"/>
        <line x1="20" y1="166" x2="262" y2="166" stroke="#F6D88C" stroke-opacity="0.56" stroke-width="1.3"/>

        <!-- Paso 1: Sol poniente y rayos paralelos -->
        <g class="${vis(1)}">
          <circle class="dg-pulse" cx="38" cy="34" r="15" fill="#FFE69B" opacity="0.94"/>
          <circle cx="38" cy="34" r="24" fill="#F5C358" opacity="0.22"/>
          <g class="dg-beam-shift" stroke="#FFE8A6" stroke-width="1.4" stroke-dasharray="5 4" stroke-opacity="0.84">
            <line x1="50" y1="36" x2="178" y2="166"/>
            <line x1="138" y1="74" x2="256" y2="166"/>
          </g>
        </g>

        <!-- Paso 2: Bastón erguido (h) y su sombra medible (s) -->
        <g class="${vis(2)}">
          <polygon points="204,166 256,166 248,171 204,171" fill="#0B131E" opacity="0.62"/>
          <line x1="204" y1="122" x2="204" y2="166" stroke="#8CE8C8" stroke-width="3" stroke-linecap="round"/>
          <line x1="204" y1="166" x2="256" y2="166" stroke="#8CE8C8" stroke-width="2.8" stroke-linecap="round"/>
          <text x="196" y="146" text-anchor="end" fill="#C4F8E4" font-family="Georgia, serif" font-size="11.5" font-weight="700">h</text>
          <text x="230" y="182" text-anchor="middle" fill="#C4F8E4" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600">sombra s</text>
        </g>

        <!-- Paso 3: Muro / Pirámide con cara iluminada, cara en sombra y sombra proyectada (S) -->
        <g class="${vis(3)}">
          <polygon points="94,166 178,166 168,173 94,173" fill="#0A121D" opacity="0.68"/>
          <polygon points="48,166 94,76 112,166" fill="url(#dgPyrLit)" stroke="#FFE4A0" stroke-opacity="0.55" stroke-width="1"/>
          <polygon points="94,76 138,166 112,166" fill="url(#dgPyrShd)" stroke="#3D2E1E" stroke-opacity="0.6" stroke-width="0.9"/>
          <line x1="94" y1="76" x2="94" y2="166" stroke="#FFF2C4" stroke-width="1.3" stroke-dasharray="3 3"/>
          <line x1="94" y1="166" x2="178" y2="166" stroke="#F8D87C" stroke-width="2.8" stroke-linecap="round"/>
          <text x="94" y="67" text-anchor="middle" fill="#FFF3C6" font-family="Georgia, serif" font-size="12" font-weight="700">H</text>
          <text x="136" y="182" text-anchor="middle" fill="#F8D87C" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600">sombra S</text>
        </g>

        <!-- Paso 4: Relación proporcional -->
        <g class="${vis(4)}">
          <rect x="172" y="16" width="96" height="24" rx="12" fill="#0D1A28" fill-opacity="0.78" stroke="#F5D076" stroke-opacity="0.55" stroke-width="1"/>
          <text x="220" y="32" text-anchor="middle" fill="#FFF3C8" font-family="Georgia, serif" font-size="12" font-style="italic">H / S = h / s</text>
        </g>
      </svg>`;
  },

  /* Cap 1 — Tales: Hielo, lluvia y vapor sobre calor en flancos laterales (zona central 100% libre) */
  tales_ciclo_agua: () => `
    <svg class="diegetic-svg diegetic-svg--water" viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Transformación del agua en hielo, lluvia y vapor">
      <defs>
        <linearGradient id="dgIceFacet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E4FAFF" stop-opacity="0.86"/>
          <stop offset="100%" stop-color="#5EB6D8" stop-opacity="0.44"/>
        </linearGradient>
        <linearGradient id="dgPotBrass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#DFB164" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#6A4520" stop-opacity="0.85"/>
        </linearGradient>
        <radialGradient id="dgHearthMini" cx="50%" cy="65%" r="55%">
          <stop offset="0%" stop-color="#FFC76B" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#E06D2B" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- FLANCO IZQUIERDO: Hielo cristalino y lluvia cayendo al mar -->
      <g transform="translate(14, 24)">
        <!-- Nube cálida iluminada por el atardecer -->
        <path class="dg-float" d="M12 36 Q22 18 44 24 Q60 12 80 24 Q96 26 94 40 Q74 46 24 44 Q10 43 12 36 Z" fill="#FBE8C2" fill-opacity="0.28" stroke="#A6E4F8" stroke-opacity="0.58" stroke-width="1.2"/>
        <!-- Gotas de lluvia cayendo -->
        <g class="dg-fall" stroke="#94E4FC" stroke-width="1.7" stroke-linecap="round">
          <line x1="34" y1="50" x2="31" y2="66"/>
          <line x1="56" y1="54" x2="53" y2="70"/>
          <line x1="76" y1="48" x2="73" y2="64"/>
        </g>
        <!-- Bloque de hielo tallado con facetas luminosas -->
        <g class="dg-pulse" transform="translate(22, 92)">
          <polygon points="24,0 44,11 44,33 24,44 4,33 4,11" fill="url(#dgIceFacet)" stroke="#E8FBFF" stroke-opacity="0.8" stroke-width="1.2"/>
          <polygon points="24,0 44,11 24,22 4,11" fill="#FFFFFF" fill-opacity="0.26"/>
          <line x1="24" y1="22" x2="24" y2="44" stroke="#2D6A87" stroke-opacity="0.55" stroke-width="1.1"/>
        </g>
      </g>

      <!-- FLANCO DERECHO: Vasija sobre brasas elevando vapor dorado -->
      <g transform="translate(312, 34)">
        <!-- Plumas de vapor subiendo -->
        <g class="dg-rise" fill="none" stroke="#FDEBC0" stroke-width="1.8" stroke-linecap="round">
          <path d="M40 94 Q30 70 44 48 Q54 30 42 12" stroke-opacity="0.72"/>
          <path d="M58 96 Q50 74 62 54 Q70 36 62 18" stroke-opacity="0.54"/>
          <path d="M74 92 Q68 74 78 58" stroke-opacity="0.42"/>
        </g>
        <!-- Resplandor de fuego bajo la vasija -->
        <circle class="dg-pulse" cx="56" cy="134" r="28" fill="url(#dgHearthMini)"/>
        <path class="dg-flame" d="M56 116 C64 126 64 136 56 142 C48 136 48 126 56 116 Z" fill="#F29442" fill-opacity="0.86"/>
        <!-- Vasija de bronce calentando agua -->
        <path d="M30 100 Q30 124 56 124 Q82 124 82 100 Z" fill="url(#dgPotBrass)" stroke="#FFE4A6" stroke-opacity="0.62" stroke-width="1.1"/>
        <ellipse cx="56" cy="100" rx="26" ry="5.5" fill="#7CD4EE" fill-opacity="0.72" stroke="#FFE4A6" stroke-width="1"/>
      </g>

      <!-- HORIZONTE INFERIOR: Ondas conectando ambos estados en una misma agua -->
      <g class="dg-wave" fill="none" stroke-linecap="round" opacity="0.68">
        <path d="M22 192 Q118 180 215 192 Q312 204 408 190" stroke="#8EE2FA" stroke-width="1.9"/>
        <path d="M48 202 Q140 192 232 202 Q324 212 396 200" stroke="#F5D076" stroke-width="1.2" stroke-opacity="0.65"/>
      </g>
    </svg>`,

  /* Cap 2 — Heráclito: Fogata viva quemando leña nueva (izquierda) y corriente sin reposo (derecha) */
  heraclito_rio_fuego: () => `
    <svg class="diegetic-svg diegetic-svg--fire" viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fogata viva renovándose y corriente de agua en movimiento perpetuo">
      <defs>
        <radialGradient id="dgCampGlow" cx="50%" cy="62%" r="54%">
          <stop offset="0%" stop-color="#FFD982" stop-opacity="0.72"/>
          <stop offset="48%" stop-color="#E66424" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#24100E" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="dgRiverRibbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#F6B064" stop-opacity="0.76"/>
          <stop offset="50%" stop-color="#76BFD8" stop-opacity="0.68"/>
          <stop offset="100%" stop-color="#FFD48A" stop-opacity="0.45"/>
        </linearGradient>
      </defs>

      <!-- FLANCO IZQUIERDO: Fogata / brasero consumiendo madera nueva -->
      <g transform="translate(12, 40)">
        <circle class="dg-pulse" cx="56" cy="96" r="56" fill="url(#dgCampGlow)"/>
        <!-- Leños cruzados con brasa encendida -->
        <g stroke-linecap="round">
          <line x1="22" y1="126" x2="90" y2="112" stroke="#5A3321" stroke-width="7"/>
          <line x1="24" y1="112" x2="88" y2="126" stroke="#7A4428" stroke-width="6.5"/>
          <line x1="36" y1="119" x2="76" y2="119" stroke="#FF9B42" stroke-width="2.4" opacity="0.85"/>
        </g>
        <!-- Llama multicapa viva -->
        <g class="dg-flame" style="transform-origin: 56px 114px;">
          <path d="M56 36 C82 68 82 104 56 118 C30 104 30 68 56 36 Z" fill="#E96B28" fill-opacity="0.78" stroke="#FFD684" stroke-opacity="0.72" stroke-width="1.2"/>
          <path d="M56 58 C72 78 72 102 56 112 C40 102 40 78 56 58 Z" fill="#FFBE56" fill-opacity="0.88"/>
          <path d="M56 78 C64 90 64 102 56 108 C48 102 48 90 56 78 Z" fill="#FFF4C8" fill-opacity="0.94"/>
        </g>
        <!-- Pavesas subiendo -->
        <g class="dg-rise" fill="#FFE09C">
          <circle cx="38" cy="64" r="2.1"/><circle cx="72" cy="54" r="2.4"/><circle cx="52" cy="28" r="1.8"/>
        </g>
      </g>

      <!-- FLANCO DERECHO: Corriente viva de agua deslizándose sobre piedras -->
      <g transform="translate(302, 56)">
        <ellipse cx="58" cy="116" rx="44" ry="12" fill="#181214" opacity="0.58"/>
        <ellipse cx="44" cy="112" rx="18" ry="8" fill="#463735" stroke="#D8925A" stroke-opacity="0.38" stroke-width="1"/>
        <ellipse cx="76" cy="115" rx="14" ry="6.5" fill="#3B2E2D" stroke="#D8925A" stroke-opacity="0.34" stroke-width="1"/>
        <g class="dg-stream" fill="none" stroke="url(#dgRiverRibbon)" stroke-linecap="round">
          <path d="M4 58 Q36 42 66 58 Q94 72 116 56" stroke-width="2.4"/>
          <path d="M0 78 Q34 64 68 78 Q98 92 120 76" stroke-width="2.0" stroke-opacity="0.85"/>
          <path d="M8 96 Q42 86 76 96 Q102 104 118 94" stroke-width="1.6" stroke-opacity="0.72"/>
        </g>
        <g class="dg-wave" fill="#FFE6AE" opacity="0.78">
          <circle cx="32" cy="58" r="2"/><circle cx="82" cy="76" r="2.2"/><circle cx="54" cy="94" r="1.7"/>
        </g>
      </g>
    </svg>`,

  /* Cap 3 — Parménides: Vara recta aparentando quebrarse en el agua (doxa) vs Esfera estable del Ser (verdad) */
  parmenides_esfera_ser: () => `
    <svg class="diegetic-svg diegetic-svg--being" viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vara recta que parece quebrarse en el agua frente a la esfera firme del Ser">
      <defs>
        <linearGradient id="dgWaterBasin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#88BCE8" stop-opacity="0.46"/>
          <stop offset="100%" stop-color="#22365E" stop-opacity="0.62"/>
        </linearGradient>
        <radialGradient id="dgMarbleSphere" cx="34%" cy="32%" r="66%">
          <stop offset="0%" stop-color="#FFF9E6" stop-opacity="0.96"/>
          <stop offset="48%" stop-color="#D8CFAF" stop-opacity="0.72"/>
          <stop offset="85%" stop-color="#6975A8" stop-opacity="0.58"/>
          <stop offset="100%" stop-color="#222848" stop-opacity="0.32"/>
        </radialGradient>
      </defs>

      <!-- FLANCO IZQUIERDO: Engaño visual (vara recta sumergida que aparenta quebrarse) -->
      <g transform="translate(14, 34)">
        <!-- Superficie y profundidad del agua -->
        <rect x="10" y="84" width="102" height="58" rx="10" fill="url(#dgWaterBasin)" stroke="#B6D8FA" stroke-opacity="0.55" stroke-width="1.1"/>
        <path class="dg-wave" d="M14 84 Q40 80 62 84 Q86 88 108 84" fill="none" stroke="#E0F2FF" stroke-opacity="0.82" stroke-width="1.5"/>
        <!-- Parte superior real de la vara sobre el agua -->
        <line x1="42" y1="20" x2="62" y2="84" stroke="#F0CA82" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="42" y1="20" x2="62" y2="84" stroke="#6E4924" stroke-width="1" stroke-linecap="round"/>
        <!-- Continuación real recta (punteada sutil) -->
        <line x1="62" y1="84" x2="78" y2="134" stroke="#FFEAB4" stroke-opacity="0.48" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round"/>
        <!-- Apariencia quebrada que engaña a la vista (doxa) -->
        <line class="dg-drift-fade" x1="62" y1="84" x2="46" y2="132" stroke="#BCE0FF" stroke-width="4" stroke-linecap="round"/>
      </g>

      <!-- FLANCO DERECHO: Esfera perfecta e inmóvil del Ser (Razón) -->
      <g transform="translate(310, 40)">
        <circle cx="56" cy="68" r="46" fill="url(#dgMarbleSphere)" stroke="#FFF3CC" stroke-opacity="0.88" stroke-width="1.6"/>
        <ellipse cx="56" cy="68" rx="46" ry="14" fill="none" stroke="#FFF3CC" stroke-opacity="0.52" stroke-width="1.1"/>
        <ellipse cx="56" cy="68" rx="14" ry="46" fill="none" stroke="#FFF3CC" stroke-opacity="0.46" stroke-width="1.1"/>
        <circle class="dg-pulse" cx="42" cy="52" r="7" fill="#FFFFFF" opacity="0.52"/>
      </g>
    </svg>`,

  /* Cap 4 — Anaximandro: Relevo equilibrado entre Día/Verano (izquierda) y Noche/Invierno (derecha) */
  anaximandro_apeiron: () => `
    <svg class="diegetic-svg diegetic-svg--apeiron" viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Equilibrio cíclico entre el día y la noche, verano e invierno">
      <defs>
        <radialGradient id="dgDayWarm" cx="50%" cy="50%" r="52%">
          <stop offset="0%" stop-color="#FFF0B4" stop-opacity="0.88"/>
          <stop offset="45%" stop-color="#E5B44D" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#0E2324" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="dgNightCool" cx="50%" cy="50%" r="52%">
          <stop offset="0%" stop-color="#A8F5EC" stop-opacity="0.62"/>
          <stop offset="48%" stop-color="#3A9D8F" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#0E2324" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Arcos orbitales conectando el horizonte sin cubrir el rostro -->
      <path d="M62 174 Q215 198 368 174" fill="none" stroke="#8CF0DF" stroke-opacity="0.42" stroke-width="1.3" stroke-dasharray="5 6"/>

      <!-- FLANCO IZQUIERDO: Sol dorado del día y el verano -->
      <g transform="translate(14, 34)">
        <circle class="dg-pulse" cx="56" cy="68" r="52" fill="url(#dgDayWarm)"/>
        <g class="dg-orbit-slow" style="transform-origin: 56px 68px;" stroke="#FFE49C" stroke-width="1.6" stroke-linecap="round" opacity="0.8">
          <line x1="56" y1="30" x2="56" y2="40"/><line x1="56" y1="96" x2="56" y2="106"/>
          <line x1="18" y1="68" x2="28" y2="68"/><line x1="84" y1="68" x2="94" y2="68"/>
          <line x1="29" y1="41" x2="36" y2="48"/><line x1="76" y1="88" x2="83" y2="95"/>
          <line x1="83" y1="41" x2="76" y2="48"/><line x1="36" y1="88" x2="29" y2="95"/>
        </g>
        <circle cx="56" cy="68" r="20" fill="#F8D274" stroke="#FFF6D2" stroke-width="1.4"/>
      </g>

      <!-- FLANCO DERECHO: Luna y estrellas de la noche y el invierno -->
      <g transform="translate(304, 34)">
        <circle class="dg-pulse" cx="58" cy="68" r="52" fill="url(#dgNightCool)"/>
        <path class="dg-float" d="M68 46 A23 23 0 1 0 68 90 A17.5 17.5 0 1 1 68 46 Z" fill="#A2F2E6" stroke="#E4FFFA" stroke-width="1.2"/>
        <g class="dg-pulse" fill="#FFF2C4">
          <circle cx="82" cy="44" r="2.2"/><circle cx="94" cy="68" r="1.8"/><circle cx="80" cy="94" r="2"/>
        </g>
      </g>
    </svg>`,

  /* Cap 5 — Anaxímenes: Soplo tibio abierto expandiéndose (izquierda) vs chorro frío denso condensándose (derecha) */
  anaximenes_aire: () => `
    <svg class="diegetic-svg diegetic-svg--air" viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aire tibio y ligero expandiéndose frente a aire frío y denso condensándose">
      <defs>
        <linearGradient id="dgWarmBreath" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FFE4A4" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#F6A254" stop-opacity="0.22"/>
        </linearGradient>
        <linearGradient id="dgColdStream" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#B8ECFF" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#5898C4" stop-opacity="0.34"/>
        </linearGradient>
      </defs>

      <!-- FLANCO IZQUIERDO: Rarefacción — aire tibio y ancho expandiéndose suavemente -->
      <g transform="translate(12, 34)">
        <circle class="dg-pulse" cx="54" cy="76" r="44" fill="#FFD480" opacity="0.16"/>
        <g class="dg-stream" fill="none" stroke="url(#dgWarmBreath)" stroke-linecap="round">
          <path d="M6 52 Q36 30 68 48 Q90 60 108 42" stroke-width="3.2"/>
          <path d="M4 78 Q38 62 72 78 Q94 88 112 72" stroke-width="2.6" stroke-opacity="0.86"/>
          <path d="M10 104 Q44 92 78 104 Q98 112 110 100" stroke-width="2.0" stroke-opacity="0.7"/>
        </g>
        <g class="dg-rise" fill="#FFF0BE">
          <circle cx="34" cy="48" r="2.4"/><circle cx="72" cy="64" r="2.1"/><circle cx="52" cy="96" r="2.3"/>
        </g>
      </g>

      <!-- FLANCO DERECHO: Condensación — chorro estrecho y frío compactándose en gotas y piedra -->
      <g transform="translate(302, 34)">
        <g class="dg-stream" fill="none" stroke="url(#dgColdStream)" stroke-linecap="round">
          <path d="M4 66 L76 66" stroke-width="2.8"/>
          <path d="M8 74 L78 74" stroke-width="2.2" stroke-opacity="0.85"/>
          <path d="M12 82 L74 82" stroke-width="1.8" stroke-opacity="0.72"/>
        </g>
        <!-- Gotas compactas y prisma mineral condensado -->
        <g class="dg-fall" fill="#B2E8FF">
          <circle cx="88" cy="64" r="4.2"/><circle cx="100" cy="72" r="4.8"/><circle cx="88" cy="82" r="4"/>
        </g>
        <polygon points="78,108 106,108 114,132 70,132" fill="#5F8CA8" fill-opacity="0.82" stroke="#D8F4FF" stroke-opacity="0.65" stroke-width="1.1"/>
      </g>
    </svg>`,

  /* Cap 6 — Pitágoras: Cuerdas vibrantes afinadas por proporción exacta (1:2, 2:3, 3:4) y pulso rítmico */
  pitagoras_armonia: () => `
    <svg class="diegetic-svg diegetic-svg--harmony" viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuerdas de monocordio vibrando en proporciones 1:2, 2:3 y 3:4">
      <defs>
        <linearGradient id="dgBridgeWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D8A95C" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#6B4820" stop-opacity="0.85"/>
        </linearGradient>
      </defs>

      <!-- Puentes del monocordio en los extremos izquierdo y derecho -->
      <rect x="14" y="42" width="8" height="126" rx="3" fill="url(#dgBridgeWood)" stroke="#FFE6A4" stroke-opacity="0.55" stroke-width="1"/>
      <rect x="408" y="42" width="8" height="126" rx="3" fill="url(#dgBridgeWood)" stroke="#FFE6A4" stroke-opacity="0.55" stroke-width="1"/>

      <!-- FLANCO IZQUIERDO: Segmentos vibrantes limpios (sin tapar centro-rostro) -->
      <g fill="none" stroke-linecap="round">
        <path class="dg-vibrate" style="transform-origin: 68px 66px;" d="M22 66 Q68 44 114 66" stroke="#F8DE8A" stroke-width="2.4"/>
        <path class="dg-vibrate dg-vibrate--b" style="transform-origin: 68px 106px;" d="M22 106 Q52 88 82 106 Q98 116 114 106" stroke="#E5B8FF" stroke-width="2.2"/>
        <path class="dg-vibrate dg-vibrate--c" style="transform-origin: 68px 146px;" d="M22 146 Q45 132 68 146 Q91 160 114 146" stroke="#F8DE8A" stroke-width="1.9"/>
      </g>

      <!-- FLANCO DERECHO: Ondas reflejadas + proporciones numéricas + pulso -->
      <g fill="none" stroke-linecap="round">
        <path class="dg-vibrate" style="transform-origin: 362px 66px;" d="M316 66 Q362 88 408 66" stroke="#F8DE8A" stroke-width="2.4"/>
        <path class="dg-vibrate dg-vibrate--b" style="transform-origin: 362px 106px;" d="M316 106 Q346 124 376 106 Q392 96 408 106" stroke="#E5B8FF" stroke-width="2.2"/>
        <path class="dg-vibrate dg-vibrate--c" style="transform-origin: 362px 146px;" d="M316 146 Q339 160 362 146 Q385 132 408 146" stroke="#F8DE8A" stroke-width="1.9"/>
      </g>
      <g fill="#FFF2C4" font-family="Georgia, serif" font-size="11" font-weight="700">
        <text x="36" y="54">1:2</text>
        <text x="36" y="96">2:3</text>
        <text x="36" y="136">3:4</text>
      </g>
      <g class="dg-pulse" fill="#FFE69A">
        <circle cx="362" cy="66" r="3.2"/><circle cx="346" cy="106" r="2.8"/><circle cx="384" cy="146" r="2.6"/>
      </g>
    </svg>`,

  /* Cap 7 — Empédocles: Cuatro pigmentos/raíces (izquierda) combinándose en un paisaje pintado (derecha) */
  empedocles_raices: () => `
    <svg class="diegetic-svg diegetic-svg--roots" viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuatro pigmentos y raíces combinándose por Amor y Odio para formar el mundo">
      <defs>
        <radialGradient id="dgMixHalo" cx="50%" cy="50%" r="54%">
          <stop offset="0%" stop-color="#FFE29E" stop-opacity="0.46"/>
          <stop offset="100%" stop-color="#281417" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- FLANCO IZQUIERDO: Los 4 pigmentos / raíces orbitando en Amor y Odio -->
      <g transform="translate(12, 34)">
        <circle cx="58" cy="76" r="46" fill="url(#dgMixHalo)"/>
        <circle cx="58" cy="76" r="38" fill="none" stroke="#FAD37C" stroke-opacity="0.42" stroke-width="1.2" stroke-dasharray="4 5"/>
        <g class="dg-orbit-slow" style="transform-origin: 58px 76px;">
          <circle cx="58" cy="38" r="12" fill="#E86E34" stroke="#FFE5A8" stroke-width="1.4"/>
          <circle cx="96" cy="76" r="12" fill="#7ACAF2" stroke="#E0F6FF" stroke-width="1.4"/>
          <circle cx="58" cy="114" r="12" fill="#3E9E86" stroke="#C8F7E6" stroke-width="1.4"/>
          <circle cx="20" cy="76" r="12" fill="#CFA04E" stroke="#FCE5B0" stroke-width="1.4"/>
        </g>
        <circle class="dg-pulse" cx="58" cy="76" r="8" fill="#FFF0C4" fill-opacity="0.72"/>
      </g>

      <!-- FLANCO DERECHO: Tabla pintada con mar, ciprés y acantilado nacidos de esos mismos 4 pigmentos -->
      <g transform="translate(310, 42)">
        <rect x="8" y="14" width="96" height="114" rx="12" fill="#1B1316" fill-opacity="0.72" stroke="#FAD37C" stroke-opacity="0.58" stroke-width="1.3"/>
        <!-- Cielo (aire + fuego) -->
        <rect x="14" y="20" width="84" height="44" rx="6" fill="#E88D4F" fill-opacity="0.56"/>
        <circle class="dg-pulse" cx="76" cy="38" r="10" fill="#FFE6A0" fill-opacity="0.88"/>
        <!-- Mar (agua) -->
        <rect x="14" y="64" width="84" height="28" fill="#3E9E86" fill-opacity="0.64"/>
        <path class="dg-wave" d="M18 76 Q42 71 64 76 Q82 80 94 76" fill="none" stroke="#B6F4E4" stroke-width="1.3"/>
        <!-- Tierra y ciprés -->
        <path d="M14 92 L98 92 L98 118 Q98 122 92 122 L20 122 Q14 122 14 118 Z" fill="#B5823B" fill-opacity="0.82"/>
        <path d="M36 96 Q42 54 48 96 Z" fill="#2A5E4A" stroke="#C8F2DF" stroke-opacity="0.4" stroke-width="0.9"/>
      </g>
    </svg>`
};

const CHAPTER_CONCEPT_TRIGGERS = {
  filosofia_cap01_tales: {
    id: 'tales_ciclo_agua',
    pattern: /(agua|evapora|vapor|nube|hielo|lluvia|arj[eé]|eclipse|humedad)/i
  },
  fil_02_heraclito: {
    id: 'heraclito_rio_fuego',
    pattern: /(fogata|vela|llama|madera|r[ií]o|fuego|devenir|manos|opuestos|corriente|logos)/i
  },
  fil_03_parmenides: {
    id: 'parmenides_esfera_ser',
    pattern: /(vara|quebr|espejismo|reflejo|camino|esfera|inm[oó]vil|v[ií]a de la verdad|el ser|doxa|apariencia|sentidos)/i
  },
  fil_04_anaximandro: {
    id: 'anaximandro_apeiron',
    pattern: /(d[ií]a|noche|verano|invierno|[aá]peiron|ilimitado|indeterminado|equilibrio|contrarios)/i
  },
  fil_05_anaximenes: {
    id: 'anaximenes_aire',
    pattern: /(palma|sopl|labios|boca|tibi|fr[ií]o|rarefacci[oó]n|condensaci[oó]n|aire|aliento|viento|neblina)/i
  },
  fil_06_pitagoras: {
    id: 'pitagoras_armonia',
    pattern: /(monocordio|cuerda|tensi[oó]n|pulso|ritmo|proporci[oó]n|armon[ií]a|octava|n[uú]mero)/i
  },
  fil_07_empedocles: {
    id: 'empedocles_raices',
    pattern: /(pintor|pigmento|cuatro ra[ií]ces|amor|odio|philia|neikos|mezcla|separaci[oó]n)/i
  }
};

export function renderDiegeticExample(exampleId, step = 4) {
  const fn = DIEGETIC_EXAMPLES[exampleId];
  return fn ? fn(step) : '';
}

export function resolveDiegeticExampleForNode(chapterId, node) {
  if (!node) return null;
  if (node.diagramaId || node.diagrama) {
    return {
      id: node.diagramaId || node.diagrama,
      step: node.diagramaPaso || null,
      explicit: true
    };
  }
  // Solo proyecta ejemplo diegético automático cuando habla el filósofo (no en preguntas de 4 opciones ni turno del jugador)
  if (!node.personaje || node.rol === 'narrador' || node.rol === 'jugador') return null;
  if (Array.isArray(node.opciones) && node.opciones.length > 0) return null;

  const trigger = CHAPTER_CONCEPT_TRIGGERS[chapterId];
  if (!trigger) return null;
  const plainText = String(node.texto || '').replace(/<[^>]+>/g, ' ');
  if (trigger.pattern.test(plainText)) {
    return { id: trigger.id, step: 4, explicit: false };
  }
  return null;
}
