/**
 * Crónicas del Logos — Tutorial Interactivo Guiado con Spotlight (7 Pasos)
 * Incluye:
 *  - Foco visual real (spotlight) sobre elementos de la interfaz
 *  - Botón siempre visible de "Saltar tutorial" en cada paso
 *  - Demostración interactiva real de palabra resaltada en naranja (<span class="term">)
 *  - Barra graduada clara de Sintonía y umbrales exactos de los 3 finales (coherente con el motor)
 */

const TUTORIAL_STEPS = [
  {
    id: 'purpose',
    targetSelector: '#jonia-feature-card',
    kicker: 'PASO 1 DE 7 · TU RECORRIDO',
    title: 'Conversa con los pensadores',
    body: 'En Crónicas del Logos dialogas cara a cara con figuras clave de la historia para reconstruir el hilo de sus ideas y desbloquear sus archivos.'
  },
  {
    id: 'navigation',
    targetSelector: '#btn-enter-selector',
    kicker: 'PASO 2 DE 7 · NAVEGACIÓN Y ENTRADA',
    title: 'Desliza y toca el fondo para entrar',
    body: 'En los carruseles de materias y capítulos puedes deslizar a izquierda y derecha (con dedo, ratón o flechas). Una vez centrado el capítulo, entra con su botón o tocando cualquier zona libre del fondo.'
  },
  {
    id: 'dialogue',
    targetSelector: '#btn-title-map',
    kicker: 'PASO 3 DE 7 · DECISIONES Y TURNO',
    title: 'Cuatro argumentos y tu turno silencioso',
    body: 'Ante cada pregunta elegirás entre cuatro opciones (A, B, C o D). Primero aparece tu respuesta como {nombre} en silencio, y después el pensador reacciona a tu argumento.'
  },
  {
    id: 'orange_words',
    targetSelector: null,
    kicker: 'PASO 4 DE 7 · CONOCIMIENTO AL INSTANTE',
    title: 'Toca las palabras en naranja',
    body: 'Toca las palabras en naranja para ver su significado al instante sin salir de la escena. Pruébalo ahora mismo tocando cualquiera de estos términos:',
    interactiveDemo: true
  },
  {
    id: 'hud_tools',
    targetSelector: '#btn-title-codice',
    kicker: 'PASO 5 DE 7 · HERRAMIENTAS DE ESCENA',
    title: 'Cada botón tiene un propósito',
    body: 'Durante el diálogo dispones de:',
    bullets: [
      'Códice del Logos: consulta conceptos y frases célebres con su autor.',
      'Anterior: retrocede pasos en la conversación sin arruinar tu Sintonía.',
      'Reiniciar nivel: vuelve al inicio del capítulo para buscar otro desenlace.',
      'Audio y Voces: alterna Voces Indie o Voz Narrada, reproduce/pausa/repite o activa Auto.',
      'Mapa y Ajustes: revisa conexiones, cambia tu nombre, confort visual y copia de respaldo.'
    ]
  },
  {
    id: 'sintonia_endings',
    targetSelector: null,
    kicker: 'PASO 6 DE 7 · SINTONÍA Y FINALES',
    title: 'Cómo se calculan los 3 finales',
    body: 'Inicias cada capítulo en 50% de Sintonía. Tus respuestas precisas te llevan hasta el 100% exacto:',
    showEndingsScale: true
  },
  {
    id: 'ready',
    targetSelector: '#btn-title-settings-tile',
    kicker: 'PASO 7 DE 7 · TODO LISTO',
    title: 'Cuando quieras, vuelve a esta guía',
    body: 'Puedes abrir este tutorial en cualquier momento desde el botón de Guía en el menú o en Ajustes. Ahora el Archivo del Logos queda en tus manos.'
  }
];

export const DEMO_TERM_DEFINITIONS = {
  arje: {
    termino: 'Arjé',
    etimologia: 'Griego: ἀρχή (principio, origen)',
    autor: 'Tradición de Mileto · Tales, Anaximandro y Anaxímenes',
    definicion: 'El principio fundamental y permanente del que surge toda la realidad natural y que explica su orden sin recurrir al capricho mítico.',
    descripcionCorta: 'El principio fundamental y permanente del que surge toda la realidad natural y que explica su orden sin recurrir al capricho mítico.',
    explicacionDetallada: 'Buscaba responder cómo un mundo lleno de seres tan distintos puede formar un solo universo comprensible. Igual que una misma arcilla adopta forma de ánfora o teja sin dejar de ser barro, el arjé es la raíz común que permanece debajo de los cambios.'
  },
  logos: {
    termino: 'Logos',
    etimologia: 'Griego: λόγος (razón, medida, palabra)',
    autor: 'Heráclito de Éfeso y filosofía clásica',
    definicion: 'La ley o proporción racional que gobierna el mundo y permite comprender sus cambios mediante el pensamiento claro.',
    descripcionCorta: 'La ley o proporción racional que gobierna el mundo y permite comprender sus cambios mediante el pensamiento claro.',
    explicacionDetallada: 'Marcó el paso de aceptar relatos incuestionables a buscar causas constantes que cualquier mente atenta puede examinar. Aunque las estaciones, las mareas o una llama cambien sin pausa, el Logos es la medida que impide que todo se deshaga en caos.'
  }
};

export class TutorialController {
  constructor({ overlayEl, onTermDemoClick, onComplete, interpolateFn, playSfx }) {
    this.overlay = overlayEl;
    this.onTermDemoClick = onTermDemoClick;
    this.onComplete = onComplete;
    this.interpolate = interpolateFn || ((t) => t);
    this.playSfx = playSfx || (() => {});

    this.spotlight = overlayEl ? overlayEl.querySelector('#tutorial-spotlight') : null;
    this.cardEl = overlayEl ? overlayEl.querySelector('.tutorial-card') : null;
    this.kickerEl = overlayEl ? overlayEl.querySelector('#tutorial-kicker') : null;
    this.titleEl = overlayEl ? overlayEl.querySelector('#tutorial-title') : null;
    this.bodyEl = overlayEl ? overlayEl.querySelector('#tutorial-body') : null;
    this.extraEl = overlayEl ? overlayEl.querySelector('#tutorial-extra') : null;
    this.progressEl = overlayEl ? overlayEl.querySelector('#tutorial-progress') : null;
    this.btnPrev = overlayEl ? overlayEl.querySelector('#btn-tutorial-prev') : null;
    this.btnNext = overlayEl ? overlayEl.querySelector('#btn-tutorial-next') : null;
    this.btnSkip = overlayEl ? overlayEl.querySelector('#btn-tutorial-skip') : null;

    this.stepIndex = 0;
    this.isOpen = false;
    this.isMandatory = false;
    this._bind();
  }

  _bind() {
    if (!this.overlay) return;
    // Impide cerrar el tutorial tocando el fondo por accidente y evita propagación hacia elementos detrás
    this.overlay.addEventListener('click', (ev) => {
      ev.stopPropagation();
    });
    if (this.btnSkip) {
      this.btnSkip.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.close(true);
      });
    }
    if (this.btnPrev) {
      this.btnPrev.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (this.stepIndex > 0) {
          this.stepIndex -= 1;
          this.playSfx('advance');
          this._render();
        }
      });
    }
    if (this.btnNext) {
      this.btnNext.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (this.stepIndex < TUTORIAL_STEPS.length - 1) {
          this.stepIndex += 1;
          this.playSfx('choice');
          this._render();
        } else {
          this.close(true);
        }
      });
    }
    if (this.extraEl) {
      const openDemo = (ev) => {
        const demoEl = ev.target.closest('[data-term-demo]');
        if (!demoEl) return;
        ev.stopPropagation();
        const key = demoEl.getAttribute('data-term-demo');
        if (typeof this.onTermDemoClick === 'function' && DEMO_TERM_DEFINITIONS[key]) {
          this.onTermDemoClick(DEMO_TERM_DEFINITIONS[key], demoEl);
        }
      };
      this.extraEl.addEventListener('click', openDemo);
      this.extraEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          const demoEl = ev.target.closest('[data-term-demo]');
          if (demoEl) {
            ev.preventDefault();
            openDemo(ev);
          }
        }
      });
    }
    window.addEventListener('resize', () => {
      if (this.isOpen) this._positionSpotlight();
    });
  }

  open(startIndex = 0, { mandatory = false } = {}) {
    if (!this.overlay) return;
    this.stepIndex = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, startIndex));
    this.isOpen = true;
    this.isMandatory = Boolean(mandatory);
    this.overlay.classList.toggle('is-mandatory', this.isMandatory);
    this.overlay.hidden = false;
    document.body.classList.add('is-tutorial-active');
    this._render();
    window.requestAnimationFrame(() => {
      if (this.isOpen) this._positionSpotlight();
    });
  }

  close(markCompleted = true) {
    if (!this.overlay || !this.isOpen) return;
    this.isOpen = false;
    this.isMandatory = false;
    this.overlay.classList.remove('is-mandatory');
    this.overlay.removeAttribute('data-card-pos');
    this.overlay.hidden = true;
    document.body.classList.remove('is-tutorial-active');
    this.playSfx('codice_close');
    if (markCompleted && typeof this.onComplete === 'function') {
      this.onComplete();
    }
  }

  _render() {
    const step = TUTORIAL_STEPS[this.stepIndex];
    if (!step) return;

    if (this.kickerEl) this.kickerEl.textContent = step.kicker;
    if (this.titleEl) this.titleEl.textContent = step.title;
    if (this.bodyEl) this.bodyEl.textContent = this.interpolate(step.body);
    if (this.progressEl) this.progressEl.textContent = `${this.stepIndex + 1} / ${TUTORIAL_STEPS.length}`;

    if (this.btnPrev) this.btnPrev.disabled = this.stepIndex === 0;
    if (this.btnNext) {
      this.btnNext.textContent = this.stepIndex === TUTORIAL_STEPS.length - 1 ? 'Comenzar' : 'Siguiente';
    }

    if (this.extraEl) {
      if (step.interactiveDemo) {
        this.extraEl.innerHTML = `
          <div class="tutorial-demo-box">
            <p class="tutorial-demo-line">
              «La pregunta por el <span class="term term--demo" role="button" tabindex="0" data-term-demo="arje">Arjé</span> dio paso a buscar el <span class="term term--demo" role="button" tabindex="0" data-term-demo="logos">Logos</span> detrás de lo visible.»
            </p>
            <span class="tutorial-demo-hint">Toca «Arjé» o «Logos» para probar la tarjeta emergente</span>
          </div>`;
        this.extraEl.hidden = false;
      } else if (Array.isArray(step.bullets)) {
        this.extraEl.innerHTML = `
          <ul class="tutorial-bullets">
            ${step.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>`;
        this.extraEl.hidden = false;
      } else if (step.showEndingsScale) {
        this.extraEl.innerHTML = `
          <div class="tutorial-endings-scale" aria-label="Rangos de Sintonía por final">
            <div class="endings-bar-visual">
              <div class="endings-bar-seg endings-bar-seg--bad" style="width:50%"><span>0% – 49%</span></div>
              <div class="endings-bar-seg endings-bar-seg--neutral" style="width:40%"><span>50% – 90%</span></div>
              <div class="endings-bar-seg endings-bar-seg--real" style="width:10%"><span>91%+</span></div>
            </div>
            <div class="endings-legend">
              <div class="endings-legend__row">
                <span class="endings-dot endings-dot--bad"></span>
                <div><strong>Final Malo (0% – 49%):</strong> Sintonía por debajo del 50%.</div>
              </div>
              <div class="endings-legend__row">
                <span class="endings-dot endings-dot--neutral"></span>
                <div><strong>Final Neutral (50% – 90%):</strong> O hasta 100% en Lectura corta y media.</div>
              </div>
              <div class="endings-legend__row">
                <span class="endings-dot endings-dot--real"></span>
                <div><strong>Final Real + Escena Extra (91% – 100%):</strong> Exclusivo de <em>Lectura profunda</em>.</div>
              </div>
            </div>
          </div>`;
        this.extraEl.hidden = false;
      } else {
        this.extraEl.innerHTML = '';
        this.extraEl.hidden = true;
      }
    }

    this._positionSpotlight();
  }

  _positionSpotlight() {
    if (!this.spotlight || !this.overlay) return;
    const step = TUTORIAL_STEPS[this.stepIndex];
    const targetEl = step && step.targetSelector ? document.querySelector(step.targetSelector) : null;
    const shellRect = this.overlay.getBoundingClientRect();

    if (!targetEl || targetEl.offsetParent === null || shellRect.height <= 0) {
      this.spotlight.hidden = true;
      this.overlay.setAttribute('data-card-pos', 'center');
      return;
    }

    const r = targetEl.getBoundingClientRect();
    const pad = 6;
    const relTop = Math.max(4, r.top - shellRect.top - pad);
    const relLeft = Math.max(4, r.left - shellRect.left - pad);
    const boxW = Math.min(shellRect.width - 8, r.width + pad * 2);
    const boxH = Math.min(shellRect.height - 8, r.height + pad * 2);

    this.spotlight.hidden = false;
    this.spotlight.style.left = `${relLeft}px`;
    this.spotlight.style.top = `${relTop}px`;
    this.spotlight.style.width = `${boxW}px`;
    this.spotlight.style.height = `${boxH}px`;

    // Posicionamiento inteligente: si el elemento destacado está en la mitad inferior,
    // la tarjeta explicativa se ubica arriba; si está en la mitad superior, se ubica abajo.
    const targetCenterY = (r.top - shellRect.top) + (r.height / 2);
    const placeTop = targetCenterY >= shellRect.height * 0.48;
    this.overlay.setAttribute('data-card-pos', placeTop ? 'top' : 'bottom');
  }
}
