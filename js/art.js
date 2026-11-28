/**
 * Crónicas del Logos — Módulo de Arte Vectorial SVG
 * - Biblioteca de íconos limpios (cero emojis), incluyendo retroceso y 9 insignias de conceptos.
 * - 9 emblemas SVG sobrios y distintivos por materia.
 * - Escenarios SVG vivos con arquitectura, embarcaciones y NPCs animados.
 * - Retratos ilustrados estilo anime detallado (delegados a js/portraits.js) con 5 expresiones,
 *   parpadeo irregular natural y boca sincronizada (lip-sync).
 * - Diagrama progresivo paso a paso: teorema_tales (pasos 1 a 4).
 */

import {
  buildAnimeThinkerSvg,
  buildCharacterSpriteMarkup,
  getAnimeThinkerAccent,
  normalizeExpression,
  preloadCharacterExpressions,
  VALID_EXPRESSIONS
} from './portraits.js';
import {
  hasChapterBackground,
  renderBackgroundMarkup
} from './backgrounds.js';

export { normalizeExpression, preloadCharacterExpressions };

export const ICONS = {
  'logos-crest': `
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="24" cy="24" r="20" stroke-opacity="0.45"/>
      <polygon points="24,8 37,32 11,32" stroke-width="1.7"/>
      <circle cx="24" cy="24" r="7" stroke-opacity="0.9"/>
      <line x1="24" y1="4" x2="24" y2="11"/>
      <line x1="24" y1="37" x2="24" y2="44"/>
      <circle cx="24" cy="24" r="2.2" fill="currentColor" stroke="none"/>
    </svg>`,
  compass: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.5"/>
      <polygon points="15.8,8.2 13.7,13.7 8.2,15.8 10.3,10.3" fill="currentColor" fill-opacity="0.22"/>
    </svg>`,
  codice: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z"/>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <line x1="9" y1="8" x2="16" y2="8"/>
      <line x1="9" y1="11.5" x2="14.5" y2="11.5"/>
    </svg>`,
  'voice-on': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5"/>
      <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
      <path d="M18.8 5.5a9.5 9.5 0 0 1 0 13"/>
    </svg>`,
  'voice-off': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5"/>
      <line x1="21" y1="9" x2="15" y2="15"/>
      <line x1="15" y1="9" x2="21" y2="15"/>
    </svg>`,
  'music-on': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 18V5l11-2v13"/>
      <circle cx="6.5" cy="18" r="2.5"/>
      <circle cx="17.5" cy="16" r="2.5"/>
    </svg>`,
  'music-off': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 18V5l11-2v9"/>
      <circle cx="6.5" cy="18" r="2.5"/>
      <line x1="3" y1="3" x2="21" y2="21"/>
    </svg>`,
  'arrow-left': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"/>
      <polyline points="12 19 5 12 12 5"/>
    </svg>`,
  'chevron-left': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="15 6 9 12 15 18"/>
    </svg>`,
  'chevron-down': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"/>
    </svg>`,
  'chevron-right': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="9 6 15 12 9 18"/>
    </svg>`,
  rewind: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="11 17 6 12 11 7"/>
      <polyline points="18 17 13 12 18 7"/>
    </svg>`,
  spark: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/>
    </svg>`,
  shield: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3l8 3.5v5.2c0 4.9-3.4 9.1-8 10.3-4.6-1.2-8-5.4-8-10.3V6.5L12 3z"/>
      <path d="M9.5 12l1.8 1.8 3.7-3.8"/>
    </svg>`,
  crown: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18z"/>
      <line x1="4" y1="21" x2="20" y2="21"/>
    </svg>`,
  scale: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="3" x2="12" y2="20"/>
      <line x1="5" y1="7" x2="19" y2="7"/>
      <path d="M5 7l-2.5 6h5L5 7z"/>
      <path d="M19 7l-2.5 6h5L19 7z"/>
      <line x1="8" y1="20" x2="16" y2="20"/>
    </svg>`,
  alert: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3L2.8 19.5a1 1 0 0 0 .87 1.5h16.66a1 1 0 0 0 .87-1.5L12 3z"/>
      <line x1="12" y1="9.5" x2="12" y2="14"/>
      <circle cx="12" cy="17.2" r="0.8" fill="currentColor"/>
    </svg>`,
  refresh: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="23 4 23 10 17 10"/>
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </svg>`,
  list: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <line x1="8" y1="6" x2="20" y2="6"/>
      <line x1="8" y1="12" x2="20" y2="12"/>
      <line x1="8" y1="18" x2="20" y2="18"/>
      <circle cx="4.5" cy="6" r="1" fill="currentColor"/>
      <circle cx="4.5" cy="12" r="1" fill="currentColor"/>
      <circle cx="4.5" cy="18" r="1" fill="currentColor"/>
    </svg>`,
  close: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>`,
  check: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>`,
  lock: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2"/>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
    </svg>`,
  headphones: `
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 27v-3a15 15 0 0 1 30 0v3"/>
      <rect x="6" y="25" width="7" height="13" rx="3.5" fill="currentColor" fill-opacity="0.14"/>
      <rect x="35" y="25" width="7" height="13" rx="3.5" fill="currentColor" fill-opacity="0.14"/>
      <path d="M13 31h2M33 31h2" stroke-opacity="0.6"/>
    </svg>`,
  help: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.5"/>
      <path d="M9.4 9.3a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.2-2.6 3.7"/>
      <circle cx="12" cy="17.2" r="0.8" fill="currentColor"/>
    </svg>`,
  'mute-on': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5"/>
      <line x1="22" y1="9" x2="16" y2="15"/>
      <line x1="16" y1="9" x2="22" y2="15"/>
    </svg>`,
  'mute-off': `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5"/>
      <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
    </svg>`,
  play: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="7 4 20 12 7 20 7 4" fill="currentColor" fill-opacity="0.18"/>
    </svg>`,
  pause: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="8" y1="5" x2="8" y2="19"/>
      <line x1="16" y1="5" x2="16" y2="19"/>
    </svg>`,
  repeat: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="17 2 21 6 17 10"/>
      <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
      <polyline points="7 22 3 18 7 14"/>
      <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
    </svg>`,
  scroll: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1"/>
      <path d="M6 17h12"/>
      <path d="M6 4a2 2 0 0 0-2 2v11a2 2 0 0 1 4 0V6a2 2 0 0 0-2-2z"/>
    </svg>`,
  settings: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.08a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>`,
  user: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>`,
  edit: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20h9"/>
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>`,
  quote: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.5-1.5 4.2-4 5"/>
      <path d="M19 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.5-1.5 4.2-4 5"/>
    </svg>`,
  map: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="5" cy="18" r="2.2"/>
      <circle cx="12" cy="6" r="2.2"/>
      <circle cx="19" cy="16" r="2.2"/>
      <line x1="6.7" y1="16.3" x2="10.7" y2="7.9"/>
      <line x1="13.5" y1="7.8" x2="17.5" y2="14.2"/>
      <line x1="7.2" y1="17.8" x2="16.8" y2="16.3" stroke-dasharray="2 2"/>
    </svg>`,
  gallery: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2.5"/>
      <circle cx="8.5" cy="9.5" r="1.5"/>
      <path d="M21 16l-5-5-6 6-2.5-2.5L3 19"/>
    </svg>`,
  download: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>`,
  upload: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="17 8 12 3 7 8"/>
      <line x1="12" y1="3" x2="12" y2="15"/>
    </svg>`
};

/* ==================== INSIGNIAS VECTORIALES POR CONCEPTO (CÓDICE) ==================== */

const CONCEPT_ICONS = {
  logos_eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/></svg>`,
  portico: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 9 12 4 21 9"/><line x1="5" y1="10" x2="5" y2="19"/><line x1="10" y1="10" x2="10" y2="19"/><line x1="14" y1="10" x2="14" y2="19"/><line x1="19" y1="10" x2="19" y2="19"/><line x1="3" y1="20" x2="21" y2="20"/></svg>`,
  cosmos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-24 12 12)"/><circle cx="19" cy="8.5" r="1.2" fill="currentColor"/></svg>`,
  physis_leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V11"/><path d="M12 12C7 12 4 8.5 4 4c4.5 0 8 3 8 8z"/><path d="M12 15c5 0 8-3.5 8-8-4.5 0-8 3-8 8z"/></svg>`,
  origin_rings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" stroke-opacity="0.45"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>`,
  water_drop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2C12 3.2 6 10.2 6 14.5a6 6 0 0 0 12 0C18 10.2 12 3.2 12 3.2z"/><path d="M9.5 15.2a2.8 2.8 0 0 0 2.8 2.3"/></svg>`,
  magnet_vital: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7v5a6 6 0 0 0 12 0V7"/><line x1="6" y1="10" x2="9.5" y2="10"/><line x1="14.5" y1="10" x2="18" y2="10"/><path d="M12 3v2.5M8.5 4l1 1.8M15.5 4l-1 1.8"/></svg>`,
  triangles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 19 11 5 11 19"/><polygon points="14 19 20 11 20 19"/><line x1="11" y1="5" x2="21" y2="19" stroke-dasharray="2 2"/></svg>`,
  eclipse_sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"/><circle cx="13.8" cy="11.2" r="4.8" fill="currentColor" fill-opacity="0.22"/><line x1="12" y1="2.2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="21.8"/><line x1="2.2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="21.8" y2="12"/></svg>`
};

const CONCEPT_ICON_KEYS = Object.keys(CONCEPT_ICONS);

export function getConceptIcon(iconName, fallbackIndex = 0) {
  if (iconName && CONCEPT_ICONS[iconName]) {
    return CONCEPT_ICONS[iconName];
  }
  const key = CONCEPT_ICON_KEYS[Math.abs(fallbackIndex) % CONCEPT_ICON_KEYS.length];
  return CONCEPT_ICONS[key];
}

/* ==================== 9 EMBLEMAS SVG DISTINTIVOS POR MATERIA ==================== */

export const SUBJECT_LOGOS = {
  filosofia: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#151C2B" stroke="#D4AF37" stroke-opacity="0.45" stroke-width="1.3"/>
      <circle cx="24" cy="24" r="16.5" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.9" stroke-dasharray="2.5 2.5"/>
      <path d="M14 16 C12 13 15 11 17 13.5 C19.5 12 28.5 12 31 13.5 C33 11 36 13 34 16" stroke="#E8C962" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="19" cy="21" r="3.4" stroke="#D4AF37" stroke-width="1.5"/>
      <circle cx="29" cy="21" r="3.4" stroke="#D4AF37" stroke-width="1.5"/>
      <circle cx="19" cy="21" r="1.2" fill="#E8C962"/>
      <circle cx="29" cy="21" r="1.2" fill="#E8C962"/>
      <polygon points="24,23.5 22.2,26.8 25.8,26.8" fill="#D4AF37"/>
      <path d="M15 27.5 Q24 37 33 27.5" stroke="#BEB49E" stroke-width="1.4" stroke-linecap="round"/>
      <line x1="16" y1="35.5" x2="32" y2="35.5" stroke="#D4AF37" stroke-opacity="0.7" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,

  historia_mexico: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#1B1816" stroke="#D4AF37" stroke-opacity="0.45" stroke-width="1.3"/>
      <circle cx="24" cy="17.5" r="5" fill="#D4AF37" fill-opacity="0.18" stroke="#E8C962" stroke-width="1.5"/>
      <path d="M24 9.5V11.2 M17.5 12L18.8 13.3 M30.5 12L29.2 13.3 M15.2 17.5H17 M31 17.5H32.8" stroke="#D4AF37" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M11 35 H37 V31.5 H33.5 V28 H29.5 V24.5 H18.5 V28 H14.5 V31.5 H11 Z" fill="#2A231D" stroke="#D4AF37" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M21 35 V24.5 M27 35 V24.5 M21 28 H27 M21 31.5 H27" stroke="#E8C962" stroke-opacity="0.6" stroke-width="1.1"/>
    </svg>`,

  historia_universal: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#141A26" stroke="#D4AF37" stroke-opacity="0.45" stroke-width="1.3"/>
      <circle cx="24" cy="23" r="12" stroke="#D4AF37" stroke-width="1.5"/>
      <ellipse cx="24" cy="23" rx="6" ry="12" stroke="#BEB49E" stroke-opacity="0.7" stroke-width="1.2"/>
      <ellipse cx="24" cy="23" rx="12" ry="4.6" stroke="#E8C962" stroke-opacity="0.85" stroke-width="1.3" transform="rotate(-18 24 23)"/>
      <line x1="12" y1="23" x2="36" y2="23" stroke="#D4AF37" stroke-opacity="0.4" stroke-width="1"/>
      <path d="M18 37.5 H30 M24 35 V37.5" stroke="#D4AF37" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,

  biologia: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#121E1B" stroke="#4DA67E" stroke-opacity="0.55" stroke-width="1.3"/>
      <path d="M17 12 C17 18 31 18 31 24 C31 30 17 30 17 36" stroke="#61C096" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M31 12 C31 18 17 18 17 24 C17 30 31 30 31 36" stroke="#D4AF37" stroke-width="1.7" stroke-linecap="round"/>
      <line x1="19" y1="15.5" x2="29" y2="15.5" stroke="#BEB49E" stroke-opacity="0.65" stroke-width="1.2"/>
      <line x1="19.5" y1="24" x2="28.5" y2="24" stroke="#BEB49E" stroke-opacity="0.75" stroke-width="1.2"/>
      <line x1="19" y1="32.5" x2="29" y2="32.5" stroke="#BEB49E" stroke-opacity="0.65" stroke-width="1.2"/>
      <circle cx="24" cy="24" r="2.1" fill="#E8C962"/>
    </svg>`,

  quimica: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#131B24" stroke="#6AA9C4" stroke-opacity="0.55" stroke-width="1.3"/>
      <polygon points="24,10 34,15.8 34,27.2 24,33 14,27.2 14,15.8" stroke="#D4AF37" stroke-opacity="0.45" stroke-width="1.2"/>
      <path d="M21 14 H27 M22.5 14 V20.5 L16.8 31.2 A2 2 0 0 0 18.6 34 H29.4 A2 2 0 0 0 31.2 31.2 L25.5 20.5 V14" stroke="#85C7E0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18.8 28.5 H29.2 L30.6 31.5 C30.9 32.3 30.3 33.2 29.4 33.2 H18.6 C17.7 33.2 17.1 32.3 17.4 31.5 Z" fill="#D4AF37" fill-opacity="0.32"/>
      <circle cx="23" cy="26" r="1.2" fill="#E8C962"/>
      <circle cx="26.2" cy="24.2" r="1" fill="#85C7E0"/>
    </svg>`,

  fisica: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#131829" stroke="#8A99D6" stroke-opacity="0.55" stroke-width="1.3"/>
      <ellipse cx="24" cy="24" rx="14.5" ry="5.6" stroke="#9AAAE8" stroke-width="1.35" transform="rotate(32 24 24)"/>
      <ellipse cx="24" cy="24" rx="14.5" ry="5.6" stroke="#D4AF37" stroke-opacity="0.82" stroke-width="1.35" transform="rotate(-32 24 24)"/>
      <ellipse cx="24" cy="24" rx="14.5" ry="5.6" stroke="#BEB49E" stroke-opacity="0.45" stroke-width="1.15" transform="rotate(90 24 24)"/>
      <circle cx="24" cy="24" r="3" fill="#E8C962"/>
      <circle cx="34.5" cy="17.5" r="1.7" fill="#9AAAE8"/>
    </svg>`,

  matematicas: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#171923" stroke="#D4AF37" stroke-opacity="0.52" stroke-width="1.3"/>
      <circle cx="24" cy="24" r="13.5" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="1.1"/>
      <polygon points="24,11.5 35.5,31.5 12.5,31.5" stroke="#E8C962" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="24" y1="11.5" x2="24" y2="31.5" stroke="#BEB49E" stroke-opacity="0.65" stroke-width="1.1" stroke-dasharray="2.5 2"/>
      <path d="M18.5 21.5 H29.5" stroke="#D4AF37" stroke-width="1.4"/>
      <circle cx="24" cy="11.5" r="1.8" fill="#E8C962"/>
    </svg>`,

  ciencias_sociales: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#191922" stroke="#C98E3E" stroke-opacity="0.52" stroke-width="1.3"/>
      <polygon points="11,19 24,11.5 37,19" stroke="#E8C962" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="15.5" y1="20.5" x2="15.5" y2="32" stroke="#D4AF37" stroke-width="1.7" stroke-linecap="round"/>
      <line x1="24" y1="20.5" x2="24" y2="32" stroke="#D4AF37" stroke-width="1.7" stroke-linecap="round"/>
      <line x1="32.5" y1="20.5" x2="32.5" y2="32" stroke="#D4AF37" stroke-width="1.7" stroke-linecap="round"/>
      <line x1="11" y1="34" x2="37" y2="34" stroke="#BEB49E" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="24" cy="16.2" r="1.5" fill="#E8C962"/>
    </svg>`,

  literatura: () => `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#1D1620" stroke="#D4AF37" stroke-opacity="0.52" stroke-width="1.3"/>
      <path d="M12 31 C16 28.5 20.5 28.5 24 31 C27.5 28.5 32 28.5 36 31" stroke="#BEB49E" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M12 34.5 C16 32 20.5 32 24 34.5 C27.5 32 32 32 36 34.5" stroke="#D4AF37" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M21.5 28.5 C21 21 26.5 13 34 11.5 C33.2 19 28.5 24.5 22.8 27" fill="#D4AF37" fill-opacity="0.2" stroke="#E8C962" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M19.5 31 L30 16" stroke="#E8C962" stroke-width="1.35" stroke-linecap="round"/>
    </svg>`
};

export function getSubjectLogo(subjectId) {
  const fn = SUBJECT_LOGOS[subjectId] || SUBJECT_LOGOS.filosofia;
  return fn();
}

export function getIcon(name) {
  return ICONS[name] || ICONS.spark;
}

export function hydrateIcons(root = document) {
  const slots = root.querySelectorAll('[data-icon]');
  slots.forEach((el) => {
    const iconName = el.getAttribute('data-icon');
    el.innerHTML = getIcon(iconName);
  });
}

/* ==================== ESCENARIOS SVG MULTI-PLANO AUDITADOS CON NPCS DETALLADOS ==================== */

const SCENES = {
  puerto_mileto: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Puerto de Mileto con arquitectura jónica completa, embarcaciones y habitantes del muelle">
      <defs>
        <linearGradient id="skyMileto" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#111C33"/>
          <stop offset="30%" stop-color="#223654"/>
          <stop offset="60%" stop-color="#564C54"/>
          <stop offset="82%" stop-color="#9E6E46"/>
          <stop offset="100%" stop-color="#E2A958"/>
        </linearGradient>

        <radialGradient id="sunGlowMileto" cx="48%" cy="59%" r="52%">
          <stop offset="0%" stop-color="#FFF0B2" stop-opacity="0.78"/>
          <stop offset="40%" stop-color="#E5A248" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#223654" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="seaMileto" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4A4448"/>
          <stop offset="22%" stop-color="#203952"/>
          <stop offset="62%" stop-color="#14283D"/>
          <stop offset="100%" stop-color="#0D1A29"/>
        </linearGradient>

        <linearGradient id="stoneQuay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#484348"/>
          <stop offset="38%" stop-color="#2C2B36"/>
          <stop offset="100%" stop-color="#151721"/>
        </linearGradient>

        <radialGradient id="beaconLight" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF0B8" stop-opacity="0.98"/>
          <stop offset="35%" stop-color="#D4AF37" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE08A" stop-opacity="0.95"/>
          <stop offset="55%" stop-color="#D49A37" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#D49A37" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Plano 1: Cielo, resplandor, estrellas y nubes en capas -->
      <rect width="430" height="255" fill="url(#skyMileto)"/>
      <rect class="svg-ambient-pulse" width="430" height="255" fill="url(#sunGlowMileto)"/>

      <g class="svg-cloud-slow" fill="#2A334B" opacity="0.46">
        <path d="M-24 108 Q24 88 76 102 Q112 86 156 104 Q182 110 152 122 L-24 122 Z"/>
        <path d="M232 80 Q282 62 332 78 Q372 68 416 84 Q436 92 406 99 L230 99 Z" opacity="0.76"/>
      </g>
      <g class="svg-cloud-slower" fill="#634B3D" opacity="0.3">
        <path d="M78 156 Q142 138 206 152 Q248 144 294 158 L76 165 Z"/>
      </g>

      <g fill="#F3E4B8">
        <circle class="svg-star" cx="46" cy="38" r="1.2" opacity="0.72"/>
        <circle class="svg-star" cx="114" cy="26" r="1.0" opacity="0.58" style="animation-delay:0.8s"/>
        <circle class="svg-star" cx="176" cy="52" r="1.3" opacity="0.68" style="animation-delay:1.4s"/>
        <circle class="svg-star" cx="258" cy="34" r="1.4" opacity="0.82" style="animation-delay:0.4s"/>
        <circle class="svg-star" cx="318" cy="46" r="1.1" opacity="0.62" style="animation-delay:1.9s"/>
        <circle class="svg-star" cx="382" cy="28" r="1.5" opacity="0.78" style="animation-delay:1.1s"/>
      </g>
      <path d="M258 34 L318 46 L352 74 L382 28" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.7" fill="none" stroke-dasharray="2 3"/>

      <!-- Sol poniente -->
      <circle cx="206" cy="226" r="24" fill="#EBC26D" opacity="0.74"/>
      <circle class="svg-ambient-pulse" cx="206" cy="226" r="44" fill="#D4AF37" opacity="0.17"/>

      <!-- Plano 2: Montes lejanos de Jonia -->
      <path d="M0 244 Q58 198 134 220 Q188 234 248 222 Q330 192 430 220 L430 255 L0 255 Z" fill="#181F2E" opacity="0.84"/>
      <path d="M0 250 Q72 216 152 238 L152 256 L0 256 Z" fill="#121824"/>

      <!-- Almacenes portuarios completos con base escalonada, arcos cerrados y cornisa -->
      <g transform="translate(0, 206)">
        <rect x="0" y="42" width="122" height="6" fill="#121825"/>
        <rect x="0" y="12" width="118" height="30" fill="#1A2233" stroke="#D4AF37" stroke-opacity="0.24" stroke-width="0.7"/>
        <polygon points="0,12 58,-2 122,12" fill="#232C40" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="0.75"/>
        <line x1="0" y1="12" x2="120" y2="12" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
        <path d="M12 42 V25 A7 7 0 0 1 26 25 V42 M38 42 V25 A7 7 0 0 1 52 25 V42 M64 42 V25 A7 7 0 0 1 78 25 V42 M90 42 V25 A7 7 0 0 1 104 25 V42" fill="#0D121E" stroke="#D4AF37" stroke-opacity="0.2" stroke-width="0.6"/>
        <circle cx="19" cy="28" r="7" fill="url(#lanternGlow)"/>
        <circle cx="71" cy="28" r="6" fill="url(#lanternGlow)" opacity="0.78"/>
      </g>

      <!-- Promontorio de la Acrópolis con Templo Jónico simétrico y Faro rematado -->
      <path d="M270 250 Q306 194 358 182 L430 178 L430 255 L270 255 Z" fill="#131925"/>
      <g transform="translate(326, 142)" fill="#222A3C" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.75">
        <polygon points="0,16 38,2 76,16"/>
        <polygon points="9,14 38,5 67,14" fill="#161C29" stroke="none"/>
        <rect x="4" y="16" width="68" height="3.5"/>
        <rect x="8.5" y="19.5" width="4.2" height="21"/>
        <rect x="19.5" y="19.5" width="4.2" height="21"/>
        <rect x="30.5" y="19.5" width="4.2" height="21"/>
        <rect x="41.5" y="19.5" width="4.2" height="21"/>
        <rect x="52.5" y="19.5" width="4.2" height="21"/>
        <rect x="63.5" y="19.5" width="4.2" height="21"/>
        <rect x="2" y="40.5" width="72" height="3"/>
        <rect x="0" y="43.5" width="76" height="3"/>
      </g>

      <!-- Faro de Mileto sobre pedestal de piedra -->
      <g transform="translate(284, 162)">
        <rect x="4" y="76" width="30" height="10" fill="#161D2C" stroke="#D4AF37" stroke-opacity="0.24" stroke-width="0.7"/>
        <polygon points="8,76 13,18 25,18 30,76" fill="#1E2638" stroke="#D4AF37" stroke-opacity="0.32" stroke-width="0.8"/>
        <line x1="12" y1="36" x2="26" y2="36" stroke="#D4AF37" stroke-opacity="0.24" stroke-width="0.8"/>
        <line x1="10.5" y1="56" x2="27.5" y2="56" stroke="#D4AF37" stroke-opacity="0.24" stroke-width="0.8"/>
        <rect x="11" y="12" width="16" height="6" fill="#2A344B" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="0.6"/>
        <polygon points="9.5,12 19,3 28.5,12" fill="#2F3B54"/>
        <polygon class="svg-ambient-pulse" points="19,14 -42,5 -42,25" fill="#FFE699" opacity="0.1"/>
        <circle class="svg-beacon-glow" cx="19" cy="14" r="30" fill="url(#beaconLight)"/>
        <circle cx="19" cy="14" r="3.6" fill="#FFF4C2"/>
      </g>

      <!-- Plano 3: Mar Egeo con reflejos y embarcaciones -->
      <rect y="248" width="430" height="172" fill="url(#seaMileto)"/>
      <g class="svg-sea-shimmer" fill="#E2B95B">
        <rect x="166" y="254" width="84" height="2.4" rx="1.1" opacity="0.56"/>
        <rect x="178" y="262" width="60" height="2.1" rx="1" opacity="0.46"/>
        <rect x="160" y="271" width="94" height="1.9" rx="1" opacity="0.36"/>
        <rect x="188" y="281" width="46" height="1.6" rx="1" opacity="0.28"/>
        <rect x="174" y="293" width="68" height="1.5" rx="1" opacity="0.22"/>
      </g>

      <!-- Nave mercante lejana (reacciona suavemente a fase de escena) -->
      <g class="scene-shift-layer" transform="translate(268, 236)" opacity="0.8">
        <path d="M4 24 Q30 34 62 23 L67 18 Q42 24 6 18 Z" fill="#101624" stroke="#D4AF37" stroke-opacity="0.24" stroke-width="0.65"/>
        <line x1="33" y1="23" x2="33" y2="2" stroke="#1F293E" stroke-width="1.6"/>
        <path d="M14 8 Q33 3 52 9 Q48 18 33 19 Q16 18 14 8 Z" fill="#263147" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="0.65"/>
        <line x1="33" y1="3" x2="60" y2="21" stroke="#303D58" stroke-width="0.6"/>
      </g>

      <!-- Nave mercante jónica principal con casco, vela, jarcias y estela -->
      <g class="svg-ship-bob" opacity="0.96">
        <path d="M6 39 Q52 55 106 38 L116 28 Q94 36 72 37 Q34 37 14 29 Z" fill="#101622" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.9"/>
        <path d="M12 31 Q4 19 10 11" stroke="#1E273B" stroke-width="2.6" fill="none"/>
        <circle cx="15" cy="34" r="2.2" fill="#D4AF37" opacity="0.55"/>
        <line x1="58" y1="37" x2="58" y2="0" stroke="#222C40" stroke-width="2.4"/>
        <line x1="28" y1="9" x2="88" y2="9" stroke="#2B364E" stroke-width="1.5"/>
        <path d="M27 10 Q58 5 89 10 Q84 25 58 26 Q32 25 27 10 Z" fill="#28334A" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.8"/>
        <line x1="58" y1="3" x2="104" y2="33" stroke="#35425E" stroke-width="0.75" opacity="0.75"/>
        <line x1="58" y1="3" x2="14" y2="30" stroke="#35425E" stroke-width="0.75" opacity="0.75"/>
        <line x1="22" y1="44" x2="96" y2="44" stroke="#4E9BB8" stroke-opacity="0.34" stroke-width="1.1"/>
      </g>

      <!-- Plano 4: Muelle de losas de piedra -->
      <path d="M0 322 L154 322 L180 350 L430 350 L430 420 L0 420 Z" fill="url(#stoneQuay)"/>
      <line x1="0" y1="323" x2="154" y2="323" stroke="#D4AF37" stroke-opacity="0.42" stroke-width="1.3"/>
      <line x1="180" y1="351" x2="430" y2="351" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="1"/>
      <g stroke="#111520" stroke-width="1" opacity="0.55">
        <line x1="48" y1="324" x2="36" y2="358"/>
        <line x1="112" y1="324" x2="104" y2="358"/>
        <line x1="242" y1="352" x2="236" y2="388"/>
        <line x1="330" y1="352" x2="326" y2="388"/>
      </g>

      <!-- ===== NPCS DETALLADOS Y DIFERENCIADOS EN EL MUELLE ===== -->
      <!-- 1. Dos marineros discutiendo (siluetas claras, túnicas distintas y gestos reactivos) -->
      <g class="npc-sailors-group" transform="translate(36, 276)">
        <g class="npc-sailor-a">
          <ellipse cx="14" cy="50" rx="9.5" ry="2.2" fill="#070A10" opacity="0.6"/>
          <circle cx="14" cy="10.5" r="4.6" fill="#37435A" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.7"/>
          <path d="M10 9 Q14 4.5 18.5 8.5" fill="#1F2636"/>
          <path d="M7 38 L9.5 18 C10 15.5 18 15.5 18.5 18 L21 38 Z" fill="#23324A"/>
          <line x1="8.5" y1="28" x2="19.5" y2="28" stroke="#D4AF37" stroke-opacity="0.52" stroke-width="1.2"/>
          <path class="npc-arm-gesture" d="M17.5 19.5 L28.5 10" stroke="#425575" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M9.5 20 L4.5 27.5" stroke="#2D3D57" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="11.5" y1="38" x2="10.5" y2="49" stroke="#18202E" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="17" y1="38" x2="18.5" y2="49" stroke="#18202E" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <g class="npc-agitation-marks" stroke="#F0CC6E" stroke-width="1.2" stroke-linecap="round" opacity="0">
          <line x1="25" y1="4" x2="30" y2="1"/>
          <line x1="28" y1="9" x2="33" y2="8"/>
          <line x1="38" y1="4" x2="34" y2="1"/>
        </g>

        <g class="npc-sailor-b" transform="translate(34, 2)">
          <ellipse cx="14" cy="49" rx="9.5" ry="2.2" fill="#070A10" opacity="0.6"/>
          <circle cx="14" cy="11" r="4.5" fill="#3B4254" stroke="#D4AF37" stroke-opacity="0.3" stroke-width="0.7"/>
          <path d="M8 38 L10 18 C10.5 15.5 17.5 15.5 18 18 L20 38 Z" fill="#332C3B"/>
          <path d="M10 17 L19.5 25 L18.5 34 L9 24 Z" fill="#4E424A" opacity="0.82"/>
          <path class="npc-arm-counter" d="M10 19.5 L1.5 13.5" stroke="#4D5770" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M18 20 L22.5 28" stroke="#363D50" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="12" y1="38" x2="11" y2="48" stroke="#19202D" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="16.5" y1="38" x2="17.5" y2="48" stroke="#19202D" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </g>

      <!-- 2. Comerciante jónico con manto ribeteado y tablilla -->
      <g class="npc-merchant-nod" transform="translate(114, 284)">
        <ellipse cx="10" cy="41" rx="7.5" ry="1.8" fill="#070A10" opacity="0.55"/>
        <circle cx="10" cy="9" r="4" fill="#3A4052"/>
        <path d="M4.5 40 L6.5 15 C7 13 13 13 13.5 15 L15.5 40 Z" fill="#2A2635"/>
        <path d="M6.5 15 L15 24 L14 34 L5.5 25 Z" fill="#52483F" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.65"/>
        <rect x="13" y="21" width="6.5" height="4.8" rx="0.8" fill="#D4C4A5"/>
      </g>

      <!-- 3. Cargador con ánfora al hombro caminando -->
      <g class="npc-porter-walk" transform="translate(292, 306)">
        <ellipse cx="10" cy="43" rx="7.8" ry="1.8" fill="#070A10" opacity="0.55"/>
        <circle cx="10" cy="9" r="4" fill="#2C354A"/>
        <path d="M5 33 L7 14 H13 L15 33 Z" fill="#1F2A3E"/>
        <path d="M12 16 L16.5 14" stroke="#3A4865" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="18" cy="14.5" rx="4.2" ry="6.2" fill="#4E3C31" stroke="#D4AF37" stroke-opacity="0.36" stroke-width="0.7"/>
        <line x1="8" y1="33" x2="6.5" y2="42" stroke="#151B28" stroke-width="2.3" stroke-linecap="round"/>
        <line x1="12" y1="33" x2="14.5" y2="42" stroke="#151B28" stroke-width="2.3" stroke-linecap="round"/>
      </g>

      <!-- 4. Vigía con pértiga y farol -->
      <g class="npc-watch-sway" transform="translate(344, 305)">
        <ellipse cx="9" cy="43" rx="7.2" ry="1.8" fill="#070A10" opacity="0.55"/>
        <circle cx="9" cy="8.5" r="3.9" fill="#283044"/>
        <path d="M4 38 L6 14 H12 L14 38 Z" fill="#1C2536"/>
        <line x1="5" y1="17" x2="-2" y2="21" stroke="#35435E" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="-2" y1="12" x2="-2" y2="39" stroke="#453C33" stroke-width="1.3"/>
        <circle class="svg-beacon-glow" cx="-2" cy="14" r="13" fill="url(#lanternGlow)"/>
        <circle cx="-2" cy="14" r="2.3" fill="#FFF0B8"/>
      </g>

      <!-- Ánforas y sacos en primer plano izquierdo -->
      <g transform="translate(8, 294)" opacity="0.95">
        <ellipse cx="16" cy="34" rx="10.5" ry="14.5" fill="#342923" stroke="#D4AF37" stroke-opacity="0.36" stroke-width="0.9"/>
        <rect x="12.5" y="15.5" width="7" height="7" rx="2" fill="#342923"/>
        <rect x="11" y="13.5" width="10" height="3" rx="1" fill="#4A3B32"/>
        <ellipse cx="34" cy="40" rx="12" ry="7.8" fill="#3D342C" stroke="#D4AF37" stroke-opacity="0.24" stroke-width="0.7"/>
      </g>

      <!-- Pórtico / Estoa jónica derecha COMPLETA con arquitrabe, cornisa y basa escalonada (sin columnas truncas) -->
      <g transform="translate(378, 178)">
        <!-- Entablamento completo que continúa hacia el borde derecho -->
        <rect x="0" y="0" width="56" height="10" fill="#242E43" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.8"/>
        <rect x="3" y="10" width="53" height="6" fill="#1C2436" stroke="#D4AF37" stroke-opacity="0.22" stroke-width="0.7"/>
        <!-- Capitel jónico con volutas bajo el arquitrabe -->
        <rect x="8" y="16" width="32" height="7" rx="2" fill="#232D42" stroke="#D4AF37" stroke-opacity="0.3" stroke-width="0.8"/>
        <circle cx="11" cy="21" r="4" fill="#1A2232" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="0.8"/>
        <circle cx="37" cy="21" r="4" fill="#1A2232" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="0.8"/>
        <!-- Fuste estriado continuo hasta el estilóbato -->
        <rect x="13" y="23" width="22" height="154" fill="#171E2E"/>
        <line x1="18" y1="24" x2="18" y2="176" stroke="#28344D" stroke-width="1.3"/>
        <line x1="24" y1="24" x2="24" y2="176" stroke="#28344D" stroke-width="1.3"/>
        <line x1="30" y1="24" x2="30" y2="176" stroke="#28344D" stroke-width="1.3"/>
        <!-- Basa moldeada apoyada firmemente en el muelle -->
        <rect x="9" y="177" width="30" height="6" rx="1.5" fill="#232D42" stroke="#D4AF37" stroke-opacity="0.26" stroke-width="0.7"/>
        <rect x="5" y="183" width="48" height="8" fill="#1A2130"/>
      </g>
    </svg>
  `,

  muelle_atardecer: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Muelle de Mileto en el atardecer dorado con pórtico costero, barcos y pescadores">
      <defs>
        <linearGradient id="skyAtardecer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#121120"/>
          <stop offset="30%" stop-color="#2E2235"/>
          <stop offset="60%" stop-color="#704132"/>
          <stop offset="84%" stop-color="#BE7A3A"/>
          <stop offset="100%" stop-color="#E7B156"/>
        </linearGradient>

        <radialGradient id="sunAmberGlow" cx="24%" cy="55%" r="54%">
          <stop offset="0%" stop-color="#FFE599" stop-opacity="0.86"/>
          <stop offset="36%" stop-color="#DD8E3B" stop-opacity="0.36"/>
          <stop offset="100%" stop-color="#2E2235" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="seaAtardecer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#614033"/>
          <stop offset="26%" stop-color="#2C2736"/>
          <stop offset="70%" stop-color="#141825"/>
          <stop offset="100%" stop-color="#0A0D15"/>
        </linearGradient>

        <linearGradient id="quayWarm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#42362D"/>
          <stop offset="52%" stop-color="#242027"/>
          <stop offset="100%" stop-color="#10121A"/>
        </linearGradient>
      </defs>

      <rect width="430" height="248" fill="url(#skyAtardecer)"/>
      <rect class="svg-ambient-pulse" width="430" height="248" fill="url(#sunAmberGlow)"/>

      <!-- Rayos rasantes del atardecer -->
      <g opacity="0.14" fill="#FFE8A8">
        <polygon points="86,214 132,214 394,380 314,380"/>
        <polygon points="104,209 126,209 430,334 430,362"/>
      </g>

      <!-- Nubes cálidas -->
      <g class="svg-cloud-slow" fill="#8F553B" opacity="0.42">
        <path d="M-15 104 Q48 84 115 100 Q162 88 214 106 L-15 114 Z"/>
        <path d="M238 128 Q298 110 356 124 Q395 114 438 130 L236 138 Z" opacity="0.85"/>
      </g>
      <g class="svg-cloud-slower" fill="#D8984C" opacity="0.26">
        <path d="M120 162 Q185 148 258 160 Q305 152 355 166 L116 170 Z"/>
      </g>

      <!-- Sol poniente -->
      <circle cx="104" cy="215" r="31" fill="#FFE294" opacity="0.9"/>
      <circle class="svg-ambient-pulse" cx="104" cy="215" r="54" fill="#E8A948" opacity="0.24"/>

      <!-- Islas y templo costero simétrico con estilóbato completo -->
      <path d="M0 244 Q72 214 152 232 Q220 240 294 218 Q360 202 430 226 L430 250 L0 250 Z" fill="#241E28"/>
      <path d="M268 248 Q326 204 385 194 L430 190 L430 252 L268 252 Z" fill="#191620"/>
      <g transform="translate(336, 162)" fill="#241D26" stroke="#E8B960" stroke-opacity="0.32" stroke-width="0.7">
        <polygon points="0,12 32,1 64,12"/>
        <rect x="4" y="12" width="56" height="3"/>
        <rect x="8.5" y="15" width="3.6" height="17"/>
        <rect x="19" y="15" width="3.6" height="17"/>
        <rect x="29.5" y="15" width="3.6" height="17"/>
        <rect x="40" y="15" width="3.6" height="17"/>
        <rect x="50.5" y="15" width="3.6" height="17"/>
        <rect x="2" y="32" width="60" height="3.2"/>
      </g>

      <!-- Mar dorado -->
      <rect y="246" width="430" height="174" fill="url(#seaAtardecer)"/>
      <g class="svg-sea-shimmer" fill="#F2C668">
        <rect x="64" y="252" width="84" height="2.6" rx="1.2" opacity="0.74"/>
        <rect x="78" y="261" width="66" height="2.2" rx="1" opacity="0.58"/>
        <rect x="58" y="270" width="98" height="2" rx="1" opacity="0.46"/>
        <rect x="86" y="281" width="54" height="1.8" rx="1" opacity="0.34"/>
        <rect x="70" y="293" width="76" height="1.6" rx="1" opacity="0.26"/>
      </g>

      <!-- Embarcación jónica navegando -->
      <g class="scene-shift-layer" transform="translate(244, 218)" opacity="0.92">
        <path d="M4 30 Q36 42 74 29 L80 23 Q52 30 8 23 Z" fill="#17141E" stroke="#E8B960" stroke-opacity="0.3" stroke-width="0.75"/>
        <line x1="39" y1="29" x2="39" y2="2" stroke="#241E2B" stroke-width="2"/>
        <path d="M16 9 Q39 4 62 10 Q57 20 39 21 Q19 20 16 9 Z" fill="#32272F" stroke="#E8B960" stroke-opacity="0.4" stroke-width="0.75"/>
        <line x1="39" y1="3" x2="72" y2="25" stroke="#3D313B" stroke-width="0.7"/>
      </g>

      <!-- Explanada del muelle con pilotes y sombras diagonales -->
      <path d="M0 324 L430 336 L430 420 L0 420 Z" fill="url(#quayWarm)"/>
      <line x1="0" y1="325" x2="430" y2="337" stroke="#E8B960" stroke-opacity="0.48" stroke-width="1.3"/>

      <!-- Bolardo con cabo enrollado y sombra -->
      <polygon points="58,342 74,342 156,376 130,376" fill="#0B0C12" opacity="0.52"/>
      <rect x="54" y="313" width="20" height="30" rx="3" fill="#2E2625" stroke="#D4AF37" stroke-opacity="0.32" stroke-width="0.8"/>
      <ellipse cx="64" cy="340" rx="13" ry="3.5" fill="none" stroke="#8C6D46" stroke-width="2"/>

      <!-- NPCs del atardecer -->
      <g class="npc-watch-sway" transform="translate(18, 288)">
        <polygon points="8,40 18,40 66,58 48,58" fill="#0B0C12" opacity="0.42"/>
        <circle cx="11" cy="9" r="4.3" fill="#2C2329"/>
        <path d="M5 38 L7.5 14.5 H14.5 L17 38 Z" fill="#211B24"/>
        <line x1="7" y1="27" x2="15" y2="27" stroke="#E8B960" stroke-opacity="0.42" stroke-width="1"/>
        <path class="npc-arm-gesture" d="M14 18 L25 23" stroke="#3C2F34" stroke-width="2.5" stroke-linecap="round"/>
      </g>

      <g class="npc-merchant-nod" transform="translate(294, 296)">
        <polygon points="7,40 16,40 64,60 46,60" fill="#0B0C12" opacity="0.38"/>
        <circle cx="10" cy="9" r="4.1" fill="#2E252C"/>
        <path d="M4.5 39 L6.5 15 H13.5 L15.5 39 Z" fill="#261F28"/>
        <path d="M6.5 15 L14.5 24 L13.5 35 L5.5 25 Z" fill="#4D3D36" stroke="#E8B960" stroke-opacity="0.32" stroke-width="0.65"/>
      </g>

      <g class="npc-porter-walk" transform="translate(348, 300)">
        <polygon points="8,38 16,38 66,60 48,60" fill="#0B0C12" opacity="0.42"/>
        <circle cx="11" cy="8.5" r="4.1" fill="#2A222A"/>
        <path d="M6 36 L8 13.5 H14 L16 36 Z" fill="#211A24"/>
        <path d="M14 16 L19.5 26" stroke="#3A2F36" stroke-width="2.3" stroke-linecap="round"/>
      </g>
    </svg>
  `,

  rio_efeso: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Río de Éfeso con puente de tres arcos completos, santuario simétrico, corriente viva y habitantes">
      <defs>
        <linearGradient id="skyEfeso" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#18121E"/>
          <stop offset="32%" stop-color="#33222E"/>
          <stop offset="64%" stop-color="#6E3B2E"/>
          <stop offset="86%" stop-color="#B85C32"/>
          <stop offset="100%" stop-color="#EC9449"/>
        </linearGradient>

        <radialGradient id="efesoEmberSky" cx="62%" cy="56%" r="52%">
          <stop offset="0%" stop-color="#FFCA75" stop-opacity="0.74"/>
          <stop offset="46%" stop-color="#E07234" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#33222E" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="riverEfeso" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#61433E"/>
          <stop offset="30%" stop-color="#293344"/>
          <stop offset="72%" stop-color="#172130"/>
          <stop offset="100%" stop-color="#10151F"/>
        </linearGradient>

        <linearGradient id="bankStone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#453330"/>
          <stop offset="100%" stop-color="#1A1417"/>
        </linearGradient>

        <radialGradient id="brazierGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFD888" stop-opacity="0.96"/>
          <stop offset="36%" stop-color="#E06D2B" stop-opacity="0.54"/>
          <stop offset="100%" stop-color="#E06D2B" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Plano 1: Cielo cobrizo de Éfeso -->
      <rect width="430" height="248" fill="url(#skyEfeso)"/>
      <rect class="svg-ambient-pulse" width="430" height="248" fill="url(#efesoEmberSky)"/>

      <g class="svg-cloud-slow" fill="#4E3130" opacity="0.46">
        <path d="M-20 96 Q36 78 96 92 Q142 82 192 98 L-20 106 Z"/>
        <path d="M236 116 Q294 98 352 112 Q390 104 434 118 L234 126 Z" opacity="0.78"/>
      </g>

      <g fill="#F6DFB0">
        <circle class="svg-star" cx="52" cy="36" r="1.2" opacity="0.72"/>
        <circle class="svg-star" cx="128" cy="24" r="1.0" opacity="0.56" style="animation-delay:0.7s"/>
        <circle class="svg-star" cx="246" cy="44" r="1.3" opacity="0.7" style="animation-delay:1.3s"/>
        <circle class="svg-star" cx="358" cy="32" r="1.4" opacity="0.78" style="animation-delay:0.4s"/>
      </g>

      <!-- Plano 2: Colinas de Éfeso y Santuario de Artemisa simétrico (8 columnas y basamento completo) -->
      <path d="M0 242 Q76 196 168 220 Q238 232 308 196 Q372 178 430 196 L430 250 L0 250 Z" fill="#1A1822"/>
      <g transform="translate(292, 146)" fill="#27222B" stroke="#E06D2B" stroke-opacity="0.38" stroke-width="0.75">
        <polygon points="0,15 48,1 96,15"/>
        <polygon points="12,13 48,4 84,13" fill="#1A1720" stroke="none"/>
        <rect x="4" y="15" width="88" height="3.2"/>
        <rect x="9" y="18.2" width="3.8" height="22"/>
        <rect x="20" y="18.2" width="3.8" height="22"/>
        <rect x="31" y="18.2" width="3.8" height="22"/>
        <rect x="42" y="18.2" width="3.8" height="22"/>
        <rect x="53" y="18.2" width="3.8" height="22"/>
        <rect x="64" y="18.2" width="3.8" height="22"/>
        <rect x="75" y="18.2" width="3.8" height="22"/>
        <rect x="85" y="18.2" width="3.8" height="22"/>
        <rect x="2" y="40.2" width="92" height="3"/>
        <rect x="0" y="43.2" width="96" height="3.2"/>
      </g>

      <!-- Plano 3: Corriente viva del río de Éfeso -->
      <rect y="246" width="430" height="174" fill="url(#riverEfeso)"/>

      <!-- Puente de piedra de Éfeso COMPLETO y SIMÉTRICO anclado de orilla a orilla (3 arcos cerrados con pilares al agua) -->
      <g transform="translate(0, 224)">
        <!-- Estribo izquierdo y derecho firmemente anclados -->
        <path d="M0 10 H248 V36 H228 V24 A18 16 0 0 0 192 24 V36 H166 V24 A18 16 0 0 0 130 24 V36 H104 V24 A18 16 0 0 0 68 24 V36 H0 Z" fill="#231E26" stroke="#E06D2B" stroke-opacity="0.28" stroke-width="0.75"/>
        <!-- Cornisa y pretil continuo rematado -->
        <rect x="0" y="7" width="250" height="3.5" fill="#322930" stroke="#E06D2B" stroke-opacity="0.34" stroke-width="0.6"/>
        <!-- Dovelas sutiles sobre los 3 arcos -->
        <path d="M68 24 A18 16 0 0 1 104 24 M130 24 A18 16 0 0 1 166 24 M192 24 A18 16 0 0 1 228 24" fill="none" stroke="#E06D2B" stroke-opacity="0.36" stroke-width="1"/>
        <!-- Ondas de agua en la base de los pilares -->
        <g stroke="#E89A54" stroke-opacity="0.34" stroke-width="1" stroke-linecap="round">
          <line x1="102" y1="36" x2="132" y2="36"/>
          <line x1="164" y1="36" x2="194" y2="36"/>
          <line x1="226" y1="36" x2="250" y2="36"/>
        </g>
        <!-- Viajero con bastón cruzando el puente (reacciona a fase de escena) -->
        <g class="scene-shift-layer" transform="translate(142, -9)">
          <circle cx="5" cy="3.5" r="2.8" fill="#3A3138"/>
          <path d="M1.5 16 L3.2 7 H6.8 L8.5 16 Z" fill="#2B242E"/>
          <line x1="9" y1="5" x2="10.5" y2="16" stroke="#6E523D" stroke-width="1"/>
        </g>
      </g>

      <!-- Estelas animadas de corriente continua -->
      <g class="river-flow-fast" fill="#E89A54">
        <rect x="148" y="266" width="96" height="2" rx="1" opacity="0.54"/>
        <rect x="192" y="278" width="76" height="1.8" rx="1" opacity="0.44"/>
        <rect x="120" y="292" width="114" height="1.7" rx="1" opacity="0.34"/>
        <rect x="218" y="306" width="84" height="1.5" rx="1" opacity="0.28"/>
        <rect x="160" y="320" width="102" height="1.5" rx="1" opacity="0.24"/>
      </g>
      <g class="river-flow-slow" fill="#6398B5" opacity="0.36">
        <rect x="64" y="280" width="68" height="1.4" rx="1"/>
        <rect x="272" y="292" width="74" height="1.4" rx="1"/>
        <rect x="96" y="310" width="82" height="1.3" rx="1"/>
      </g>

      <!-- Plano 4: Orillas pedregosas, juncos al viento y brasero encendido -->
      <path d="M0 302 Q96 314 152 346 L430 356 L430 420 L0 420 Z" fill="url(#bankStone)"/>
      <path d="M286 334 Q352 320 430 314 L430 364 L286 364 Z" fill="#241E23"/>
      <line x1="0" y1="303" x2="152" y2="346" stroke="#E06D2B" stroke-opacity="0.36" stroke-width="1.2"/>

      <!-- Juncos de la orilla -->
      <g class="reed-sway" stroke="#3A3530" stroke-width="1.8" fill="none" stroke-linecap="round">
        <path d="M18 332 Q24 294 30 272"/>
        <path d="M28 334 Q32 300 38 282"/>
        <path d="M38 336 Q40 308 46 292"/>
        <path d="M394 338 Q388 302 380 278"/>
        <path d="M404 340 Q400 306 394 286"/>
      </g>

      <!-- Fogón / brasero de bronce encendido -->
      <g transform="translate(56, 304)">
        <circle class="svg-beacon-glow" cx="16" cy="10" r="28" fill="url(#brazierGlow)"/>
        <path d="M8 16 Q16 1 24 16 Q16 22 8 16 Z" fill="#FFBE6B" opacity="0.9"/>
        <path d="M11 16 Q16 6 21 16 Z" fill="#FFF1B8" opacity="0.94"/>
        <path d="M4 16 H28 L24 26 H8 Z" fill="#2B2220" stroke="#E06D2B" stroke-opacity="0.48" stroke-width="0.9"/>
        <line x1="9" y1="26" x2="6" y2="36" stroke="#221A19" stroke-width="2"/>
        <line x1="23" y1="26" x2="26" y2="36" stroke="#221A19" stroke-width="2"/>
      </g>

      <!-- NPCs de la ribera: aguadora con hidria y ciudadano contemplando el cauce -->
      <g class="npc-watch-sway" transform="translate(320, 292)">
        <ellipse cx="10" cy="41" rx="7.5" ry="1.8" fill="#08070B" opacity="0.55"/>
        <circle cx="10" cy="8.5" r="4" fill="#372C2F"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#2B2229"/>
        <line x1="6" y1="25" x2="14" y2="25" stroke="#E06D2B" stroke-opacity="0.42" stroke-width="1"/>
        <ellipse cx="16.5" cy="18" rx="3.6" ry="5.2" fill="#52382C" stroke="#E06D2B" stroke-opacity="0.38" stroke-width="0.65"/>
      </g>

      <g class="npc-merchant-nod" transform="translate(360, 296)">
        <ellipse cx="9" cy="40" rx="7" ry="1.7" fill="#08070B" opacity="0.5"/>
        <circle cx="9" cy="8" r="3.9" fill="#32292E"/>
        <path d="M4 38 L6 13 H12 L14 38 Z" fill="#241E26"/>
        <path d="M6 14 L14.5 23 L13.5 32 L5 23 Z" fill="#54362B" stroke="#E06D2B" stroke-opacity="0.3" stroke-width="0.6"/>
      </g>
    </svg>
  `,

  efeso_templo: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Patio del Templo de Éfeso con columnata simétrica, trípodes encendidos y ciudadanos">
      <defs>
        <linearGradient id="skyTemplo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#070912"/>
          <stop offset="45%" stop-color="#191928"/>
          <stop offset="85%" stop-color="#4A2D28"/>
          <stop offset="100%" stop-color="#8C4C2C"/>
        </linearGradient>
        <radialGradient id="tripodGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE094" stop-opacity="0.96"/>
          <stop offset="42%" stop-color="#E06D2B" stop-opacity="0.46"/>
          <stop offset="100%" stop-color="#E06D2B" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <rect width="430" height="270" fill="url(#skyTemplo)"/>
      <g fill="#F6DFB0">
        <circle class="svg-star" cx="62" cy="42" r="1.2" opacity="0.7"/>
        <circle class="svg-star" cx="152" cy="28" r="1.1" opacity="0.6" style="animation-delay:0.8s"/>
        <circle class="svg-star" cx="284" cy="36" r="1.3" opacity="0.72" style="animation-delay:1.4s"/>
        <circle class="svg-star" cx="372" cy="54" r="1.2" opacity="0.65" style="animation-delay:0.5s"/>
      </g>

      <!-- Fachada simétrica completa del Templo de Éfeso -->
      <g transform="translate(45, 92)">
        <polygon points="0,42 170,2 340,42" fill="#211E28" stroke="#D4AF37" stroke-opacity="0.42" stroke-width="1"/>
        <polygon points="28,38 170,10 312,38" fill="#15141D" stroke="#E06D2B" stroke-opacity="0.24" stroke-width="0.7"/>
        <rect x="8" y="42" width="324" height="12" fill="#27232F" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.8"/>
        <!-- 6 columnas simétricas con capiteles y basas -->
        <g fill="#1C1A24" stroke="#D4AF37" stroke-opacity="0.22" stroke-width="0.7">
          <rect x="26" y="54" width="16" height="156"/>
          <rect x="84" y="54" width="16" height="156"/>
          <rect x="142" y="54" width="16" height="156"/>
          <rect x="182" y="54" width="16" height="156"/>
          <rect x="240" y="54" width="16" height="156"/>
          <rect x="298" y="54" width="16" height="156"/>
        </g>
        <!-- Gradas completas del estilóbato -->
        <rect x="4" y="210" width="332" height="8" fill="#26222E" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="0.7"/>
        <rect x="-6" y="218" width="352" height="10" fill="#1D1A24"/>
      </g>

      <!-- Patio de mármol oscuro -->
      <rect y="318" width="430" height="102" fill="#15131B"/>
      <line x1="0" y1="319" x2="430" y2="319" stroke="#E06D2B" stroke-opacity="0.34" stroke-width="1.2"/>

      <!-- Dos trípodes de fuego simétricos -->
      <g transform="translate(64, 286)">
        <circle class="svg-beacon-glow" cx="14" cy="8" r="24" fill="url(#tripodGlow)"/>
        <path d="M7 14 Q14 2 21 14 Z" fill="#FFCA75"/>
        <path d="M4 14 H24 L20 22 H8 Z" fill="#2B2222" stroke="#D4AF37" stroke-opacity="0.4" stroke-width="0.8"/>
        <line x1="8" y1="22" x2="5" y2="38" stroke="#221B1D" stroke-width="2"/>
        <line x1="20" y1="22" x2="23" y2="38" stroke="#221B1D" stroke-width="2"/>
      </g>
      <g transform="translate(338, 286)">
        <circle class="svg-beacon-glow" cx="14" cy="8" r="24" fill="url(#tripodGlow)"/>
        <path d="M7 14 Q14 2 21 14 Z" fill="#FFCA75"/>
        <path d="M4 14 H24 L20 22 H8 Z" fill="#2B2222" stroke="#D4AF37" stroke-opacity="0.4" stroke-width="0.8"/>
        <line x1="8" y1="22" x2="5" y2="38" stroke="#221B1D" stroke-width="2"/>
        <line x1="20" y1="22" x2="23" y2="38" stroke="#221B1D" stroke-width="2"/>
      </g>

      <!-- Ciudadanos conversando en el atrio -->
      <g class="npc-merchant-nod" transform="translate(116, 284)">
        <circle cx="9" cy="8" r="3.8" fill="#322B35"/>
        <path d="M4 37 L6 13 H12 L14 37 Z" fill="#25202C"/>
        <path class="npc-arm-gesture" d="M12 17 L19 13" stroke="#453A47" stroke-width="2.1" stroke-linecap="round"/>
      </g>
      <g class="npc-watch-sway" transform="translate(292, 284)">
        <circle cx="9" cy="8" r="3.8" fill="#302933"/>
        <path d="M4 37 L6 13 H12 L14 37 Z" fill="#231E29"/>
      </g>
    </svg>
  `,

  elea_portico: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pórtico luminoso de piedra en Elea sobre el mar de la Magna Grecia con columnata simétrica y pensadores">
      <defs>
        <linearGradient id="skyElea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#131A36"/>
          <stop offset="36%" stop-color="#2A3660"/>
          <stop offset="68%" stop-color="#5E638E"/>
          <stop offset="88%" stop-color="#B49B8E"/>
          <stop offset="100%" stop-color="#F0D1A2"/>
        </linearGradient>

        <radialGradient id="eleaGlow" cx="50%" cy="62%" r="54%">
          <stop offset="0%" stop-color="#FFF2CC" stop-opacity="0.62"/>
          <stop offset="48%" stop-color="#B49B8E" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#2A3660" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="seaElea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4A5478"/>
          <stop offset="46%" stop-color="#243354"/>
          <stop offset="100%" stop-color="#141E36"/>
        </linearGradient>

        <linearGradient id="eleaMarble" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#6A6674"/>
          <stop offset="45%" stop-color="#454659"/>
          <stop offset="100%" stop-color="#282B3E"/>
        </linearGradient>

        <linearGradient id="eleaFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#43414E"/>
          <stop offset="100%" stop-color="#1B1E2E"/>
        </linearGradient>
      </defs>

      <!-- Plano 1: Cielo sereno de Elea -->
      <rect width="430" height="236" fill="url(#skyElea)"/>
      <rect class="svg-ambient-pulse" width="430" height="236" fill="url(#eleaGlow)"/>

      <g class="svg-cloud-slow" fill="#6D7BB8" opacity="0.28">
        <path d="M-18 102 Q48 86 118 98 Q168 88 224 102 L-18 110 Z"/>
        <path d="M238 116 Q302 100 364 112 Q404 106 440 116 L236 124 Z" opacity="0.72"/>
      </g>

      <g fill="#F2F0FA">
        <circle class="svg-star" cx="56" cy="34" r="1.2" opacity="0.74"/>
        <circle class="svg-star" cx="138" cy="24" r="1.0" opacity="0.6" style="animation-delay:0.8s"/>
        <circle class="svg-star" cx="294" cy="30" r="1.3" opacity="0.72" style="animation-delay:1.5s"/>
        <circle class="svg-star" cx="378" cy="48" r="1.1" opacity="0.64" style="animation-delay:0.4s"/>
      </g>

      <!-- Plano 2: Costa de la Magna Grecia y mar calmo -->
      <path d="M0 226 Q72 204 148 218 Q215 228 292 212 Q364 198 430 214 L430 242 L0 242 Z" fill="#1D263E"/>
      <rect y="234" width="430" height="86" fill="url(#seaElea)"/>
      <g class="svg-sea-shimmer" fill="#D5DCEF" opacity="0.46">
        <rect x="158" y="246" width="114" height="1.8" rx="1"/>
        <rect x="178" y="258" width="76" height="1.5" rx="1" opacity="0.72"/>
        <rect x="144" y="272" width="140" height="1.3" rx="1" opacity="0.48"/>
      </g>

      <!-- Plano 3: Pórtico simétrico de mármol completo (entablamento + 4 columnas jónicas + estilóbato) -->
      <g>
        <!-- Entablamento y cornisa superior completos de borde a borde -->
        <rect x="0" y="68" width="430" height="10" fill="#32394E" stroke="#A6B4E2" stroke-opacity="0.34" stroke-width="0.8"/>
        <rect x="0" y="78" width="430" height="16" fill="#23293B" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="0.75"/>
        <line x1="0" y1="86" x2="430" y2="86" stroke="#6D7BB8" stroke-opacity="0.36" stroke-width="0.7" stroke-dasharray="10 6"/>

        <!-- 4 Columnas jónicas completas simétricas (x=34, 114, 294, 374) -->
        <g fill="url(#eleaMarble)" stroke="#A6B4E2" stroke-opacity="0.26" stroke-width="0.75">
          <!-- Columna 1 -->
          <rect x="26" y="94" width="38" height="7" rx="1.2"/>
          <circle cx="30" cy="104" r="4" fill="#30374D"/>
          <circle cx="60" cy="104" r="4" fill="#30374D"/>
          <rect x="33" y="104" width="24" height="202"/>
          <line x1="41" y1="108" x2="41" y2="302" stroke-opacity="0.16"/>
          <line x1="49" y1="108" x2="49" y2="302" stroke-opacity="0.16"/>
          <rect x="28" y="306" width="34" height="7"/>

          <!-- Columna 2 -->
          <rect x="106" y="94" width="34" height="7" rx="1.2"/>
          <circle cx="110" cy="104" r="3.6" fill="#30374D"/>
          <circle cx="136" cy="104" r="3.6" fill="#30374D"/>
          <rect x="112" y="104" width="22" height="202"/>
          <line x1="120" y1="108" x2="120" y2="302" stroke-opacity="0.15"/>
          <line x1="127" y1="108" x2="127" y2="302" stroke-opacity="0.15"/>
          <rect x="108" y="306" width="30" height="7"/>

          <!-- Columna 3 -->
          <rect x="290" y="94" width="34" height="7" rx="1.2"/>
          <circle cx="294" cy="104" r="3.6" fill="#30374D"/>
          <circle cx="320" cy="104" r="3.6" fill="#30374D"/>
          <rect x="296" y="104" width="22" height="202"/>
          <line x1="303" y1="108" x2="303" y2="302" stroke-opacity="0.15"/>
          <line x1="310" y1="108" x2="310" y2="302" stroke-opacity="0.15"/>
          <rect x="292" y="306" width="30" height="7"/>

          <!-- Columna 4 -->
          <rect x="366" y="94" width="38" height="7" rx="1.2"/>
          <circle cx="370" cy="104" r="4" fill="#30374D"/>
          <circle cx="400" cy="104" r="4" fill="#30374D"/>
          <rect x="373" y="104" width="24" height="202"/>
          <line x1="381" y1="108" x2="381" y2="302" stroke-opacity="0.16"/>
          <line x1="389" y1="108" x2="389" y2="302" stroke-opacity="0.16"/>
          <rect x="368" y="306" width="34" height="7"/>
        </g>

        <!-- Estilóbato y suelo de piedra luminosa con trazo geométrico -->
        <rect x="0" y="313" width="430" height="107" fill="url(#eleaFloor)"/>
        <line x1="0" y1="314" x2="430" y2="314" stroke="#A6B4E2" stroke-opacity="0.42" stroke-width="1.3"/>
        <line x1="0" y1="322" x2="430" y2="322" stroke="#6D7BB8" stroke-opacity="0.22" stroke-width="1"/>
        <!-- Línea geométrica trazada sobre el mármol -->
        <g stroke="#D4AF37" stroke-opacity="0.34" stroke-width="1" fill="none">
          <line x1="126" y1="362" x2="304" y2="362"/>
          <circle cx="215" cy="362" r="14" stroke-dasharray="3 3"/>
        </g>
      </g>

      <!-- Plano 4: NPCs de Elea (discípulos y paseante en terraza) -->
      <g class="scene-shift-layer" transform="translate(178, 276)">
        <ellipse cx="7" cy="34" rx="5.5" ry="1.4" fill="#090D18" opacity="0.45"/>
        <circle cx="7" cy="6.5" r="3.2" fill="#3B4259"/>
        <path d="M3 33 L4.8 11 H9.2 L11 33 Z" fill="#2A3147"/>
      </g>

      <g class="npc-watch-sway" transform="translate(66, 274)">
        <ellipse cx="10" cy="40" rx="7.5" ry="1.8" fill="#080B14" opacity="0.52"/>
        <circle cx="10" cy="8.5" r="4" fill="#464E68"/>
        <path d="M4.5 39 L6.8 14 H13.2 L15.5 39 Z" fill="#2F374F"/>
        <path d="M6.8 15 L14.5 23 L13.5 33 L5.8 24 Z" fill="#5D6786" stroke="#D4AF37" stroke-opacity="0.3" stroke-width="0.6"/>
        <rect x="14.5" y="19" width="5.5" height="2.4" rx="1" fill="#E3DAC8"/>
      </g>

      <g class="npc-merchant-nod" transform="translate(334, 276)">
        <ellipse cx="10" cy="40" rx="7.5" ry="1.8" fill="#080B14" opacity="0.5"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#434B64"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#293046"/>
        <path class="npc-arm-gesture" d="M6.5 19 L1 16" stroke="#535D7C" stroke-width="2.1" stroke-linecap="round"/>
      </g>
    </svg>
  `,

  camino_elea: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sendero de la colina de Elea al atardecer con acrópolis lejana, cipreses, muro de piedra cálida y viajeros">
      <defs>
        <linearGradient id="skyCaminoElea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B0F1F"/>
          <stop offset="36%" stop-color="#222B4A"/>
          <stop offset="70%" stop-color="#585B85"/>
          <stop offset="90%" stop-color="#A88A7C"/>
          <stop offset="100%" stop-color="#D9B382"/>
        </linearGradient>

        <radialGradient id="eleaSunsetHalo" cx="72%" cy="58%" r="48%">
          <stop offset="0%" stop-color="#FFE6B0" stop-opacity="0.72"/>
          <stop offset="44%" stop-color="#C89E78" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#222B4A" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="eleaPathStone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3B3E52"/>
          <stop offset="52%" stop-color="#232738"/>
          <stop offset="100%" stop-color="#111420"/>
        </linearGradient>
      </defs>

      <!-- Plano 1: Cielo suave de la tarde en Elea -->
      <rect width="430" height="252" fill="url(#skyCaminoElea)"/>
      <rect class="svg-ambient-pulse" width="430" height="252" fill="url(#eleaSunsetHalo)"/>
      <circle cx="312" cy="186" r="22" fill="#F4D79A" opacity="0.82"/>

      <g class="svg-cloud-slower" fill="#5D5B7A" opacity="0.44">
        <path d="M-20 88 Q44 70 112 86 Q162 76 218 92 L-20 100 Z"/>
        <path d="M236 106 Q298 92 356 104 Q396 96 436 108 L234 116 Z" opacity="0.75"/>
      </g>

      <!-- Plano 2: Mar Tirreno lejano y colina con acrópolis simétrica de Elea -->
      <rect y="218" width="430" height="62" fill="#1F2B46"/>
      <g class="svg-sea-shimmer" fill="#F0CF8E" opacity="0.48">
        <rect x="268" y="226" width="88" height="1.8" rx="1"/>
        <rect x="284" y="236" width="60" height="1.5" rx="1" opacity="0.72"/>
        <rect x="256" y="248" width="106" height="1.3" rx="1" opacity="0.46"/>
      </g>

      <!-- Nave lejana en el horizonte -->
      <g class="scene-shift-layer" transform="translate(184, 212)">
        <path d="M0 10 Q14 14 28 10 L30 7 Q16 10 2 7 Z" fill="#151C2E"/>
        <line x1="14" y1="9" x2="14" y2="0" stroke="#222B42" stroke-width="1.1"/>
        <path d="M7 2 Q14 0 21 3 Q19 7 14 7.5 Q8 7 7 2 Z" fill="#323C59"/>
      </g>

      <!-- Colinas costeras y templo simétrico de 6 columnas -->
      <path d="M0 248 Q68 206 146 226 Q220 242 292 224 Q366 208 430 222 L430 290 L0 290 Z" fill="#1B2133"/>
      <g transform="translate(46, 186)" fill="#272D42" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.7">
        <polygon points="0,12 34,1 68,12"/>
        <polygon points="9,10 34,3.5 59,10" fill="#181D2B" stroke="none"/>
        <rect x="3" y="12" width="62" height="2.6"/>
        <rect x="7" y="14.6" width="3.2" height="15"/>
        <rect x="17" y="14.6" width="3.2" height="15"/>
        <rect x="27" y="14.6" width="3.2" height="15"/>
        <rect x="37" y="14.6" width="3.2" height="15"/>
        <rect x="47" y="14.6" width="3.2" height="15"/>
        <rect x="57" y="14.6" width="3.2" height="15"/>
        <rect x="1.5" y="29.6" width="65" height="2.6"/>
        <rect x="0" y="32.2" width="68" height="2.8"/>
      </g>

      <!-- Cipreses mediterráneos meciéndose suavemente -->
      <g class="reed-sway" fill="#192130">
        <path d="M24 282 Q29 224 34 282 Z"/>
        <path d="M38 286 Q42 238 46 286 Z"/>
        <path d="M388 284 Q394 226 400 284 Z"/>
        <path d="M404 288 Q408 244 412 288 Z"/>
      </g>

      <!-- Plano 3: Sendero de la colina y murete completo de piedra cálida -->
      <path d="M0 284 Q124 274 246 292 Q338 304 430 296 L430 420 L0 420 Z" fill="url(#eleaPathStone)"/>
      <!-- Muro bajo de piedra asentado de borde a borde -->
      <g>
        <path d="M0 284 Q124 274 246 292 Q338 304 430 296 L430 314 Q338 322 246 310 Q124 292 0 302 Z" fill="#2B2E40" stroke="#B6A596" stroke-opacity="0.34" stroke-width="0.9"/>
        <line x1="0" y1="293" x2="430" y2="304" stroke="#181B28" stroke-width="0.8" stroke-dasharray="16 8"/>
      </g>
      <!-- Trazado suave del camino en perspectiva -->
      <path d="M90 420 Q168 358 242 332 Q296 316 344 316" fill="none" stroke="#6D7BB8" stroke-opacity="0.24" stroke-width="1.2" stroke-dasharray="6 6"/>

      <!-- Plano 4: NPCs en el camino de Elea -->
      <g class="npc-porter-walk" transform="translate(292, 276)">
        <ellipse cx="9" cy="36" rx="6.5" ry="1.6" fill="#0A0D16" opacity="0.48"/>
        <circle cx="9" cy="7.5" r="3.6" fill="#3E4157"/>
        <path d="M4 35 L6 12.5 H12 L14 35 Z" fill="#2A2E42"/>
        <line x1="14.5" y1="14" x2="17" y2="35" stroke="#857463" stroke-width="1.3"/>
      </g>

      <g class="npc-watch-sway" transform="translate(88, 270)">
        <ellipse cx="10" cy="38" rx="7" ry="1.7" fill="#0A0D16" opacity="0.5"/>
        <circle cx="10" cy="8" r="3.9" fill="#464A62"/>
        <path d="M4.5 37 L6.5 13.5 H13.5 L15.5 37 Z" fill="#2E3248"/>
        <path d="M6.5 14.5 L14.5 23 L13.5 32 L5.5 23 Z" fill="#5C6482" stroke="#D4AF37" stroke-opacity="0.3" stroke-width="0.6"/>
      </g>
    </svg>
  `,

  terraza_mileto: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Terraza astronómica elevada de Mileto frente al horizonte ilimitado del mar Egeo con gnomon, mapa en piedra y observadores">
      <defs>
        <linearGradient id="skyApeiron" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0C1B24"/>
          <stop offset="34%" stop-color="#1B3A44"/>
          <stop offset="68%" stop-color="#346D6C"/>
          <stop offset="90%" stop-color="#87AE92"/>
          <stop offset="100%" stop-color="#E5D09C"/>
        </linearGradient>

        <radialGradient id="apeironHorizon" cx="50%" cy="62%" r="54%">
          <stop offset="0%" stop-color="#FFF0C4" stop-opacity="0.58"/>
          <stop offset="48%" stop-color="#58BFA8" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#1B3A44" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="seaApeiron" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#28666B"/>
          <stop offset="48%" stop-color="#13333E"/>
          <stop offset="100%" stop-color="#091820"/>
        </linearGradient>

        <linearGradient id="terraceStone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27363B"/>
          <stop offset="100%" stop-color="#0F171C"/>
        </linearGradient>
      </defs>

      <!-- Plano 1: Cielo vasto e ilimitado fundiéndose con el horizonte -->
      <rect width="430" height="236" fill="url(#skyApeiron)"/>
      <rect class="svg-ambient-pulse" width="430" height="236" fill="url(#apeironHorizon)"/>

      <!-- Anillos celestes tenues evocando el cosmos de Anaximandro -->
      <g stroke="#8CE0D0" stroke-opacity="0.14" stroke-width="0.9" fill="none">
        <circle cx="215" cy="180" r="134" stroke-dasharray="4 7"/>
        <circle cx="215" cy="180" r="92" stroke-dasharray="2 5"/>
      </g>

      <g class="svg-cloud-slow" fill="#3A7073" opacity="0.34">
        <path d="M-20 104 Q48 88 118 100 Q170 90 228 104 L-20 112 Z"/>
        <path d="M242 118 Q304 102 368 114 Q404 108 438 118 L240 126 Z" opacity="0.72"/>
      </g>

      <g fill="#E5F7F0">
        <circle class="svg-star" cx="54" cy="36" r="1.2" opacity="0.76"/>
        <circle class="svg-star" cx="144" cy="24" r="1.1" opacity="0.62" style="animation-delay:0.8s"/>
        <circle class="svg-star" cx="288" cy="32" r="1.3" opacity="0.74" style="animation-delay:1.4s"/>
        <circle class="svg-star" cx="376" cy="48" r="1.1" opacity="0.65" style="animation-delay:0.5s"/>
      </g>

      <!-- Plano 2: Mar Egeo sin borde y silueta baja del puerto de Mileto -->
      <rect y="226" width="430" height="84" fill="url(#seaApeiron)"/>
      <path d="M0 242 Q64 226 126 238 L126 254 L0 254 Z" fill="#13222B"/>
      <path d="M312 238 Q372 222 430 232 L430 254 L312 254 Z" fill="#13222B"/>

      <g class="svg-sea-shimmer" fill="#B5EBD9" opacity="0.46">
        <rect x="150" y="236" width="130" height="1.8" rx="1"/>
        <rect x="172" y="248" width="88" height="1.5" rx="1" opacity="0.72"/>
        <rect x="134" y="262" width="160" height="1.3" rx="1" opacity="0.48"/>
      </g>

      <!-- Nave lejana deslizándose sobre el horizonte -->
      <g class="scene-shift-layer" transform="translate(248, 220)">
        <path d="M0 10 Q14 14 28 10 L30 7 Q16 10 2 7 Z" fill="#0E1D24"/>
        <line x1="14" y1="9" x2="14" y2="0" stroke="#1E3540" stroke-width="1.1"/>
        <path d="M7 2 Q14 0 21 3 Q19 7 14 7.5 Q8 7 7 2 Z" fill="#2A4D56"/>
      </g>

      <!-- Plano 3: Terraza elevada completa con balaustrada simétrica y pilares rematados -->
      <g>
        <!-- Piso y murete completo de borde a borde -->
        <rect x="0" y="294" width="430" height="126" fill="url(#terraceStone)"/>
        <rect x="0" y="274" width="430" height="8" fill="#32444B" stroke="#7ACBC0" stroke-opacity="0.34" stroke-width="0.8"/>
        <rect x="0" y="282" width="430" height="14" fill="#1E2C31"/>

        <!-- Pilares simétricos izquierdo y derecho con capitel y basa completos -->
        <g fill="#2B3D43" stroke="#7ACBC0" stroke-opacity="0.3" stroke-width="0.75">
          <rect x="14" y="264" width="32" height="6" rx="1"/>
          <rect x="18" y="270" width="24" height="34"/>
          <rect x="14" y="304" width="32" height="6"/>

          <rect x="384" y="264" width="32" height="6" rx="1"/>
          <rect x="388" y="270" width="24" height="34"/>
          <rect x="384" y="304" width="32" height="6"/>
        </g>

        <!-- Mesa de piedra circular con el mapa del mundo grabado y gnomon de bronce -->
        <g transform="translate(154, 304)">
          <rect x="44" y="26" width="34" height="24" fill="#1C282D" stroke="#3A9D8F" stroke-opacity="0.28" stroke-width="0.8"/>
          <ellipse cx="61" cy="24" rx="54" ry="15" fill="#2E4047" stroke="#D4AF37" stroke-opacity="0.46" stroke-width="1"/>
          <ellipse cx="61" cy="24" rx="41" ry="10.5" fill="none" stroke="#62C7B7" stroke-opacity="0.42" stroke-width="0.8" stroke-dasharray="3 3"/>
          <line x1="20" y1="24" x2="102" y2="24" stroke="#62C7B7" stroke-opacity="0.32" stroke-width="0.7"/>
          <line x1="61" y1="13" x2="61" y2="35" stroke="#62C7B7" stroke-opacity="0.32" stroke-width="0.7"/>
          <!-- Gnomon vertical de bronce y su sombra sobre el disco -->
          <line x1="61" y1="24" x2="88" y2="29" stroke="#0C1317" stroke-width="2" opacity="0.65"/>
          <line x1="61" y1="24" x2="61" y2="2" stroke="#D4AF37" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="61" cy="2" r="2.2" fill="#F0D278"/>
        </g>
      </g>

      <!-- Plano 4: NPCs observadores en la terraza -->
      <g class="npc-watch-sway" transform="translate(68, 254)">
        <ellipse cx="10" cy="40" rx="7.2" ry="1.7" fill="#081014" opacity="0.5"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#3D5259"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#25363D"/>
        <path d="M6.5 15 L14.5 23 L13.5 33 L5.5 24 Z" fill="#3A706C" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="0.6"/>
        <path class="npc-arm-gesture" d="M13 18 L22 14" stroke="#4D666D" stroke-width="2.1" stroke-linecap="round"/>
      </g>

      <g class="npc-merchant-nod" transform="translate(334, 256)">
        <ellipse cx="10" cy="40" rx="7.2" ry="1.7" fill="#081014" opacity="0.5"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#3A4E55"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#223238"/>
        <rect x="2" y="19" width="5.5" height="7" rx="1" fill="#C4B69B" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="0.5"/>
      </g>
    </svg>
  `,

  mileto_observatorio: () => SCENES.terraza_mileto(),

  agora_mileto: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ágora abierta de Mileto bañada por la brisa marina con pórtico simétrico y ciudadanos">
      <defs>
        <linearGradient id="skyAgora" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#102138"/>
          <stop offset="34%" stop-color="#22456A"/>
          <stop offset="68%" stop-color="#4A81A3"/>
          <stop offset="90%" stop-color="#B0BEAE"/>
          <stop offset="100%" stop-color="#F2D7A6"/>
        </linearGradient>

        <radialGradient id="agoraBreezeGlow" cx="50%" cy="56%" r="54%">
          <stop offset="0%" stop-color="#FFF4CE" stop-opacity="0.58"/>
          <stop offset="48%" stop-color="#6BB8DF" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#22456A" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="agoraPlaza" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#283546"/>
          <stop offset="100%" stop-color="#101722"/>
        </linearGradient>
      </defs>

      <!-- Plano 1: Cielo despejado con corrientes de brisa -->
      <rect width="430" height="260" fill="url(#skyAgora)"/>
      <rect class="svg-ambient-pulse" width="430" height="260" fill="url(#agoraBreezeGlow)"/>

      <g class="svg-cloud-slow" fill="#7AB8DC" opacity="0.34">
        <path d="M-20 92 Q52 74 124 88 Q174 78 232 94 L-20 102 Z"/>
        <path d="M236 108 Q302 92 368 106 Q406 98 440 110 L234 118 Z" opacity="0.72"/>
      </g>

      <!-- Estelas sutiles de aire cruzando el ágora -->
      <g class="river-flow-slow" stroke="#C8E8FA" stroke-opacity="0.24" stroke-width="1.2" fill="none" stroke-linecap="round">
        <path d="M40 146 Q118 134 196 146"/>
        <path d="M214 166 Q296 154 378 166"/>
        <path d="M88 188 Q170 176 254 188"/>
      </g>

      <!-- Plano 2: Stoa simétrica completa del Ágora de Mileto (6 columnas jónicas con entablamento y gradas) -->
      <g transform="translate(35, 134)">
        <rect x="0" y="0" width="360" height="10" fill="#2A3A4E" stroke="#9BD0EE" stroke-opacity="0.36" stroke-width="0.8"/>
        <rect x="6" y="10" width="348" height="12" fill="#1F2C3D" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="0.7"/>
        <g fill="#233144" stroke="#9BD0EE" stroke-opacity="0.26" stroke-width="0.75">
          <rect x="20" y="22" width="16" height="124"/>
          <rect x="82" y="22" width="16" height="124"/>
          <rect x="144" y="22" width="16" height="124"/>
          <rect x="200" y="22" width="16" height="124"/>
          <rect x="262" y="22" width="16" height="124"/>
          <rect x="324" y="22" width="16" height="124"/>
        </g>
        <rect x="0" y="146" width="360" height="8" fill="#29384B" stroke="#9BD0EE" stroke-opacity="0.28" stroke-width="0.7"/>
        <rect x="-8" y="154" width="376" height="10" fill="#1D2838"/>
      </g>

      <!-- Plano 3: Pavimento amplio del ágora -->
      <rect y="298" width="430" height="122" fill="url(#agoraPlaza)"/>
      <line x1="0" y1="299" x2="430" y2="299" stroke="#5FA8D3" stroke-opacity="0.4" stroke-width="1.2"/>

      <!-- Plano 4: NPCs en el Ágora de Mileto -->
      <g class="npc-watch-sway" transform="translate(76, 266)">
        <ellipse cx="10" cy="40" rx="7.2" ry="1.7" fill="#081018" opacity="0.5"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#465C74"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#2A3A4F"/>
        <path d="M6.5 15 L15 23 L14 33 L5.5 24 Z" fill="#4E83A8" stroke="#D4AF37" stroke-opacity="0.28" stroke-width="0.6"/>
      </g>

      <g class="npc-merchant-nod" transform="translate(328, 268)">
        <ellipse cx="10" cy="40" rx="7.2" ry="1.7" fill="#081018" opacity="0.5"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#41576E"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#243347"/>
        <path class="npc-arm-gesture" d="M6.5 19 L1 15" stroke="#536E8A" stroke-width="2.1" stroke-linecap="round"/>
      </g>

      <g class="scene-shift-layer" transform="translate(196, 272)">
        <ellipse cx="7" cy="34" rx="5.5" ry="1.4" fill="#081018" opacity="0.44"/>
        <circle cx="7" cy="6.5" r="3.2" fill="#3D5268"/>
        <path d="M3 33 L4.8 11 H9.2 L11 33 Z" fill="#253447"/>
      </g>
    </svg>
  `,

  samos_puerto: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Puerto de Samos con santuario simétrico, reflejos dorados, mesa de monocordio y habitantes">
      <defs>
        <linearGradient id="skySamos" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#161428"/>
          <stop offset="34%" stop-color="#322845"/>
          <stop offset="66%" stop-color="#7A5644"/>
          <stop offset="88%" stop-color="#CA8F3C"/>
          <stop offset="100%" stop-color="#F6CE72"/>
        </linearGradient>

        <radialGradient id="samosHarmonyGlow" cx="56%" cy="56%" r="54%">
          <stop offset="0%" stop-color="#FFF0B4" stop-opacity="0.72"/>
          <stop offset="48%" stop-color="#E0AA42" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#322845" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="seaSamos" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3C3B4B"/>
          <stop offset="46%" stop-color="#1B2336"/>
          <stop offset="100%" stop-color="#0D121E"/>
        </linearGradient>

        <linearGradient id="samosQuay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#312C29"/>
          <stop offset="100%" stop-color="#121116"/>
        </linearGradient>
      </defs>

      <!-- Plano 1: Cielo dorado-índigo de Samos con arcos armónicos tenues -->
      <rect width="430" height="238" fill="url(#skySamos)"/>
      <rect class="svg-ambient-pulse" width="430" height="238" fill="url(#samosHarmonyGlow)"/>

      <g stroke="#E8C962" stroke-opacity="0.14" stroke-width="0.9" fill="none">
        <path d="M55 180 A160 110 0 0 1 375 180" stroke-dasharray="4 6"/>
        <path d="M115 180 A100 68 0 0 1 315 180" stroke-dasharray="2 5"/>
      </g>

      <g class="svg-cloud-slow" fill="#524542" opacity="0.38">
        <path d="M-20 96 Q48 80 118 92 Q170 82 224 96 L-20 104 Z"/>
        <path d="M238 110 Q302 96 364 108 Q404 102 440 112 L236 120 Z" opacity="0.72"/>
      </g>

      <g fill="#FFF0C2">
        <circle class="svg-star" cx="54" cy="34" r="1.2" opacity="0.74"/>
        <circle class="svg-star" cx="146" cy="24" r="1.0" opacity="0.6" style="animation-delay:0.8s"/>
        <circle class="svg-star" cx="294" cy="32" r="1.3" opacity="0.72" style="animation-delay:1.4s"/>
        <circle class="svg-star" cx="378" cy="48" r="1.1" opacity="0.64" style="animation-delay:0.5s"/>
      </g>

      <!-- Plano 2: Colinas de Samos y Hereo simétrico de 6 columnas -->
      <path d="M0 236 Q72 198 154 218 Q226 232 302 204 Q368 186 430 202 L430 246 L0 246 Z" fill="#1B1B27"/>
      <g transform="translate(306, 152)" fill="#292631" stroke="#C99A2E" stroke-opacity="0.42" stroke-width="0.75">
        <polygon points="0,13 38,1 76,13"/>
        <polygon points="10,11 38,3.5 66,11" fill="#181722" stroke="none"/>
        <rect x="3" y="13" width="70" height="2.8"/>
        <rect x="8" y="15.8" width="3.5" height="18"/>
        <rect x="19" y="15.8" width="3.5" height="18"/>
        <rect x="30" y="15.8" width="3.5" height="18"/>
        <rect x="42" y="15.8" width="3.5" height="18"/>
        <rect x="53" y="15.8" width="3.5" height="18"/>
        <rect x="64" y="15.8" width="3.5" height="18"/>
        <rect x="2" y="33.8" width="72" height="2.8"/>
        <rect x="0" y="36.6" width="76" height="3"/>
      </g>

      <!-- Mar de Samos con reflejos áureos y embarcación -->
      <rect y="236" width="430" height="84" fill="url(#seaSamos)"/>
      <g class="svg-sea-shimmer" fill="#F0CF78" opacity="0.52">
        <rect x="158" y="246" width="114" height="2" rx="1"/>
        <rect x="178" y="258" width="76" height="1.6" rx="1" opacity="0.74"/>
        <rect x="142" y="272" width="144" height="1.4" rx="1" opacity="0.48"/>
      </g>

      <g class="scene-shift-layer" transform="translate(122, 224)">
        <path d="M2 16 Q20 22 42 15 L45 11 Q26 15 4 11 Z" fill="#151824" stroke="#C99A2E" stroke-opacity="0.34" stroke-width="0.7"/>
        <line x1="22" y1="15" x2="22" y2="0" stroke="#292C3D" stroke-width="1.3"/>
        <path d="M10 4 Q22 1 35 5 Q32 11 22 12 Q12 11 10 4 Z" fill="#323548" stroke="#E8C962" stroke-opacity="0.36" stroke-width="0.6"/>
      </g>

      <!-- Plano 3: Muelle de piedra de Samos con pilastras completas y banco de monocordio -->
      <g>
        <rect x="0" y="302" width="430" height="118" fill="url(#samosQuay)"/>
        <line x1="0" y1="303" x2="430" y2="303" stroke="#C99A2E" stroke-opacity="0.42" stroke-width="1.3"/>

        <!-- Pilares bajos simétricos de amarre/pórtico completos -->
        <g fill="#2A262B" stroke="#C99A2E" stroke-opacity="0.32" stroke-width="0.75">
          <rect x="14" y="274" width="28" height="6" rx="1"/>
          <rect x="18" y="280" width="20" height="28"/>
          <rect x="14" y="308" width="28" height="5"/>

          <rect x="388" y="274" width="28" height="6" rx="1"/>
          <rect x="392" y="280" width="20" height="28"/>
          <rect x="388" y="308" width="28" height="5"/>
        </g>

        <!-- Banco con monocordio (tabla sonora de Pitágoras) -->
        <g transform="translate(148, 314)">
          <rect x="10" y="24" width="8" height="22" fill="#231D1A"/>
          <rect x="116" y="24" width="8" height="22" fill="#231D1A"/>
          <rect x="4" y="14" width="126" height="12" rx="2" fill="#3A2D23" stroke="#C99A2E" stroke-opacity="0.48" stroke-width="0.9"/>
          <!-- Puentes y cuerda vibrante 1:2 -->
          <polygon points="18,14 22,8 26,14" fill="#C99A2E"/>
          <polygon points="64,14 67,9 70,14" fill="#E8C962"/>
          <polygon points="108,14 112,8 116,14" fill="#C99A2E"/>
          <line x1="22" y1="8.5" x2="112" y2="8.5" stroke="#FFF2BD" stroke-width="1.2"/>
        </g>
      </g>

      <!-- Plano 4: NPCs en el puerto de Samos -->
      <g class="npc-watch-sway" transform="translate(64, 266)">
        <ellipse cx="10" cy="40" rx="7.2" ry="1.7" fill="#0A0A0F" opacity="0.5"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#463E3A"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#2B2731"/>
        <path d="M6.5 15 L14.5 23 L13.5 33 L5.5 24 Z" fill="#7D622A" stroke="#E8C962" stroke-opacity="0.32" stroke-width="0.6"/>
        <rect x="14.5" y="19" width="5.5" height="7" rx="1" fill="#D5C8AC"/>
      </g>

      <g class="npc-merchant-nod" transform="translate(334, 268)">
        <ellipse cx="10" cy="40" rx="7.2" ry="1.7" fill="#0A0A0F" opacity="0.5"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#423B39"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#25232E"/>
        <path class="npc-arm-gesture" d="M6.5 19 L1 15" stroke="#584C42" stroke-width="2.1" stroke-linecap="round"/>
      </g>
    </svg>
  `,

  crotona_patio: () => SCENES.samos_puerto(),

  agrigento_acantilado: () => `
    <svg viewBox="0 0 430 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acantilado costero de Agrigento en Sicilia con templo dórico simétrico, oleaje mediterráneo, mirador de piedra y habitantes">
      <defs>
        <linearGradient id="skyAgrigento" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#191326"/>
          <stop offset="32%" stop-color="#3C2538"/>
          <stop offset="64%" stop-color="#8C483E"/>
          <stop offset="88%" stop-color="#DE8258"/>
          <stop offset="100%" stop-color="#FBC786"/>
        </linearGradient>

        <radialGradient id="agrigentoSunGlow" cx="68%" cy="54%" r="52%">
          <stop offset="0%" stop-color="#FFECAE" stop-opacity="0.78"/>
          <stop offset="46%" stop-color="#E08056" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#3C2538" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="seaSicilia" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3F3F57"/>
          <stop offset="44%" stop-color="#1D2B42"/>
          <stop offset="100%" stop-color="#0E1726"/>
        </linearGradient>

        <linearGradient id="cliffStone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#403532"/>
          <stop offset="56%" stop-color="#262022"/>
          <stop offset="100%" stop-color="#121015"/>
        </linearGradient>
      </defs>

      <!-- Plano 1: Cielo cálido de Sicilia (Fuego y Aire) -->
      <rect width="430" height="244" fill="url(#skyAgrigento)"/>
      <rect class="svg-ambient-pulse" width="430" height="244" fill="url(#agrigentoSunGlow)"/>
      <circle cx="294" cy="182" r="20" fill="#F8CE88" opacity="0.82"/>

      <g class="svg-cloud-slow" fill="#6E4442" opacity="0.42">
        <path d="M-20 96 Q48 80 120 92 Q172 82 228 96 L-20 104 Z"/>
        <path d="M236 112 Q302 96 368 108 Q404 102 440 112 L234 120 Z" opacity="0.72"/>
      </g>

      <g fill="#FFECC8">
        <circle class="svg-star" cx="54" cy="34" r="1.2" opacity="0.72"/>
        <circle class="svg-star" cx="148" cy="24" r="1.0" opacity="0.58" style="animation-delay:0.8s"/>
        <circle class="svg-star" cx="348" cy="36" r="1.3" opacity="0.74" style="animation-delay:1.4s"/>
      </g>

      <!-- Plano 2: Mar Mediterráneo (Agua) y cresta del Valle de los Templos con templo dórico simétrico -->
      <rect y="222" width="430" height="92" fill="url(#seaSicilia)"/>
      <g class="svg-sea-shimmer" fill="#F2B980" opacity="0.5">
        <rect x="234" y="232" width="112" height="1.8" rx="1"/>
        <rect x="256" y="244" width="76" height="1.5" rx="1" opacity="0.72"/>
        <rect x="220" y="258" width="134" height="1.3" rx="1" opacity="0.46"/>
      </g>
      <g class="river-flow-slow" fill="#7AB3CF" opacity="0.34">
        <rect x="46" y="246" width="84" height="1.4" rx="1"/>
        <rect x="88" y="264" width="96" height="1.3" rx="1"/>
      </g>

      <!-- Nave lejana surcando el mar de Sicilia -->
      <g class="scene-shift-layer" transform="translate(152, 214)">
        <path d="M0 10 Q14 14 28 10 L30 7 Q16 10 2 7 Z" fill="#161926"/>
        <line x1="14" y1="9" x2="14" y2="0" stroke="#282B3D" stroke-width="1.1"/>
        <path d="M7 2 Q14 0 21 3 Q19 7 14 7.5 Q8 7 7 2 Z" fill="#3B3A4C"/>
      </g>

      <!-- Cresta caliza izquierda con templo dórico simétrico de 6 columnas (Agrigento) -->
      <path d="M0 242 Q66 196 156 226 L186 254 L0 254 Z" fill="#211D25"/>
      <g transform="translate(34, 166)" fill="#322A2E" stroke="#C86D51" stroke-opacity="0.44" stroke-width="0.75">
        <polygon points="0,13 38,1 76,13"/>
        <polygon points="10,11 38,3.5 66,11" fill="#1D1920" stroke="none"/>
        <rect x="3" y="13" width="70" height="2.8"/>
        <rect x="8" y="15.8" width="3.8" height="18"/>
        <rect x="19" y="15.8" width="3.8" height="18"/>
        <rect x="30" y="15.8" width="3.8" height="18"/>
        <rect x="42" y="15.8" width="3.8" height="18"/>
        <rect x="53" y="15.8" width="3.8" height="18"/>
        <rect x="64" y="15.8" width="3.8" height="18"/>
        <rect x="2" y="33.8" width="72" height="2.8"/>
        <rect x="0" y="36.6" width="76" height="3"/>
      </g>

      <!-- Plano 3: Acantilado y mirador completo de piedra clara (Tierra) -->
      <path d="M0 296 Q130 286 248 298 Q340 306 430 294 L430 420 L0 420 Z" fill="url(#cliffStone)"/>
      <g>
        <!-- Pretil completo asentado de borde a borde -->
        <path d="M0 290 Q130 280 248 292 Q340 300 430 288 L430 306 Q340 318 248 310 Q130 298 0 308 Z" fill="#322A2A" stroke="#C86D51" stroke-opacity="0.38" stroke-width="0.95"/>
        <!-- Pilares simétricos bajos del mirador -->
        <g fill="#382F2F" stroke="#D4AF37" stroke-opacity="0.3" stroke-width="0.7">
          <rect x="12" y="274" width="28" height="6" rx="1"/>
          <rect x="16" y="280" width="20" height="30"/>
          <rect x="390" y="274" width="28" height="6" rx="1"/>
          <rect x="394" y="280" width="20" height="30"/>
        </g>
      </g>

      <!-- Hierba mediterránea al viento -->
      <g class="reed-sway" stroke="#4D423A" stroke-width="1.6" fill="none" stroke-linecap="round">
        <path d="M46 312 Q50 288 56 274"/>
        <path d="M54 314 Q57 294 62 282"/>
        <path d="M376 310 Q372 286 366 272"/>
      </g>

      <!-- Plano 4: NPCs en el acantilado de Agrigento -->
      <g class="npc-watch-sway" transform="translate(76, 266)">
        <ellipse cx="10" cy="40" rx="7.2" ry="1.7" fill="#0B090E" opacity="0.52"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#4C3B36"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#2E2528"/>
        <path d="M6.5 15 L15 23 L14 33 L5.5 24 Z" fill="#8A4B3B" stroke="#E8C962" stroke-opacity="0.3" stroke-width="0.6"/>
      </g>

      <g class="npc-merchant-nod" transform="translate(328, 266)">
        <ellipse cx="10" cy="40" rx="7.2" ry="1.7" fill="#0B090E" opacity="0.5"/>
        <circle cx="10" cy="8.5" r="3.9" fill="#463834"/>
        <path d="M4.5 39 L6.5 14 H13.5 L15.5 39 Z" fill="#292226"/>
        <path class="npc-arm-gesture" d="M6.5 19 L1 15" stroke="#5E4942" stroke-width="2.1" stroke-linecap="round"/>
      </g>

      <g class="npc-porter-walk" transform="translate(274, 276)">
        <ellipse cx="8" cy="34" rx="6" ry="1.4" fill="#0B090E" opacity="0.44"/>
        <circle cx="8" cy="7" r="3.3" fill="#423532"/>
        <path d="M3.5 33 L5.2 12 H10.8 L12.5 33 Z" fill="#262025"/>
      </g>
    </svg>
  `
};

/* ==================== DIAGRAMAS PROGRESIVOS PASO A PASO ==================== */

const DIAGRAMS = {
  teorema_tales: (step = 4) => {
    const s = Math.max(1, Math.min(4, Number(step) || 4));
    const vis = (minStep) => (s >= minStep ? 'diagram-step is-visible' : 'diagram-step');
    const stepLabels = {
      1: 'Paso 1/4 · Sol y rayos paralelos',
      2: 'Paso 2/4 · Bastón y su sombra',
      3: 'Paso 3/4 · Pirámide y su sombra',
      4: 'Paso 4/4 · Proporción universal'
    };

    return `
      <svg viewBox="0 0 380 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama paso a paso del Teorema de Tales">
        <defs>
          <linearGradient id="pyrGradStep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#8A6C20" stop-opacity="0.08"/>
          </linearGradient>
          <radialGradient id="diagSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF0B8" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#D4AF37" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <rect width="380" height="218" rx="10" fill="#0D121D"/>
        <g stroke="#D4AF37" stroke-opacity="0.08" stroke-width="0.8">
          <line x1="0" y1="54" x2="380" y2="54"/>
          <line x1="0" y1="108" x2="380" y2="108"/>
          <line x1="0" y1="162" x2="380" y2="162"/>
          <line x1="95" y1="0" x2="95" y2="218"/>
          <line x1="190" y1="0" x2="190" y2="218"/>
          <line x1="285" y1="0" x2="285" y2="218"/>
        </g>

        <text x="14" y="22" fill="#D4AF37" font-family="Georgia, serif" font-size="11" font-weight="700" letter-spacing="0.5">TEOREMA DE TALES</text>
        <text x="366" y="22" text-anchor="end" fill="#BEB49E" font-family="system-ui, sans-serif" font-size="10">${stepLabels[s]}</text>

        <line x1="20" y1="176" x2="360" y2="176" stroke="#7F8A9E" stroke-width="1.4"/>

        <!-- PASO 1: Sol y rayos paralelos -->
        <g class="${vis(1)}" data-step="1">
          <circle cx="42" cy="46" r="18" fill="url(#diagSun)"/>
          <circle cx="42" cy="46" r="7.5" fill="#F5D77F"/>
          <g stroke="#E8C962" stroke-width="1.4" stroke-dasharray="5 4" stroke-opacity="0.84">
            <line x1="60" y1="40" x2="224" y2="176"/>
            <line x1="210" y1="78" x2="328" y2="176"/>
            <line x1="126" y1="36" x2="294" y2="176" stroke-opacity="0.32"/>
          </g>
          <text x="128" y="66" fill="#E8C962" font-family="system-ui, sans-serif" font-size="9.5" opacity="0.9">Rayos solares paralelos</text>
        </g>

        <!-- PASO 2: Bastón y su sombra -->
        <g class="${vis(2)}" data-step="2">
          <line x1="264" y1="123" x2="264" y2="176" stroke="#61C096" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="264" y1="176" x2="328" y2="176" stroke="#61C096" stroke-width="2.6" stroke-linecap="round"/>
          <rect x="264" y="168" width="8" height="8" fill="none" stroke="#61C096" stroke-width="1.1"/>
          <circle cx="264" cy="123" r="3" fill="#61C096"/>
          <circle cx="328" cy="176" r="3" fill="#61C096"/>
          <text x="256" y="152" text-anchor="end" fill="#8DE0B9" font-family="Georgia, serif" font-size="12.5" font-weight="700">h</text>
          <text x="296" y="192" text-anchor="middle" fill="#8DE0B9" font-family="system-ui, sans-serif" font-size="10">Sombra (s)</text>
        </g>

        <!-- PASO 3: Pirámide y su sombra -->
        <g class="${vis(3)}" data-step="3">
          <polygon points="46,176 88,63 130,176" fill="url(#pyrGradStep)" stroke="#D4AF37" stroke-opacity="0.6" stroke-width="1.2"/>
          <line x1="88" y1="63" x2="88" y2="176" stroke="#E8C962" stroke-width="2.3" stroke-linecap="round"/>
          <line x1="88" y1="176" x2="224" y2="176" stroke="#E8C962" stroke-width="2.6" stroke-linecap="round"/>
          <rect x="88" y="167" width="9" height="9" fill="none" stroke="#D4AF37" stroke-width="1.1"/>
          <circle cx="88" cy="63" r="3.2" fill="#E8C962"/>
          <circle cx="224" cy="176" r="3.2" fill="#E8C962"/>
          <text x="76" y="122" text-anchor="end" fill="#EFE8D8" font-family="Georgia, serif" font-size="13" font-weight="700">H</text>
          <text x="156" y="192" text-anchor="middle" fill="#E8C962" font-family="system-ui, sans-serif" font-size="10">Sombra mayor (S)</text>
        </g>

        <!-- PASO 4: Proporción universal -->
        <g class="${vis(4)}" data-step="4">
          <path d="M206 176 A18 18 0 0 1 212 164" fill="none" stroke="#E8C962" stroke-width="1.6"/>
          <path d="M310 176 A18 18 0 0 1 316 164" fill="none" stroke="#61C096" stroke-width="1.6"/>
          <text x="197" y="170" fill="#E8C962" font-family="Georgia, serif" font-size="10">α</text>
          <text x="301" y="170" fill="#8DE0B9" font-family="Georgia, serif" font-size="10">α</text>
          <rect x="112" y="197" width="156" height="17" rx="8.5" fill="rgba(212,175,55,0.16)" stroke="#D4AF37" stroke-opacity="0.55" stroke-width="0.9"/>
          <text x="190" y="209" text-anchor="middle" fill="#F2D77D" font-family="Georgia, serif" font-size="10.8" font-weight="700">H / S  =  h / s</text>
        </g>
      </svg>
    `;
  }
};

/* ==================== RETRATO ILUSTRADO DE MEDIO CUERPO: TALES DE MILETO ==================== */

const VALID_TALES_EXPRESSIONS = ['serio', 'reflexivo', 'divertido', 'desafiante', 'solemne'];

function buildTalesSvg(activeExpression = 'serio') {
  const expr = VALID_TALES_EXPRESSIONS.includes(activeExpression) ? activeExpression : 'serio';
  const cls = (name) => `expr-layer${expr === name ? ' is-active' : ''}`;

  return `
    <svg class="portrait-idle" viewBox="0 0 320 395" xmlns="http://www.w3.org/2000/svg" data-character="tales" role="img" aria-label="Retrato ilustrado de medio cuerpo de Tales de Mileto">
      <defs>
        <linearGradient id="talesSkin" x1="0.06" y1="0.08" x2="0.94" y2="0.92">
          <stop offset="0%" stop-color="#EFCBA6"/>
          <stop offset="38%" stop-color="#D4A67E"/>
          <stop offset="76%" stop-color="#A57753"/>
          <stop offset="100%" stop-color="#765035"/>
        </linearGradient>

        <radialGradient id="talesRimLight" cx="18%" cy="28%" r="55%">
          <stop offset="0%" stop-color="#FFE7C4" stop-opacity="0.42"/>
          <stop offset="65%" stop-color="#D4A67E" stop-opacity="0"/>
          <stop offset="100%" stop-color="#543622" stop-opacity="0.22"/>
        </radialGradient>

        <linearGradient id="talesNeck" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stop-color="#C3936B"/>
          <stop offset="56%" stop-color="#8F6546"/>
          <stop offset="100%" stop-color="#5B3D28"/>
        </linearGradient>

        <linearGradient id="talesHairOuter" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stop-color="#EBEEF4"/>
          <stop offset="35%" stop-color="#B7BECA"/>
          <stop offset="74%" stop-color="#6E7789"/>
          <stop offset="100%" stop-color="#3E4554"/>
        </linearGradient>

        <linearGradient id="talesBeardBase" x1="0.14" y1="0" x2="0.86" y2="1">
          <stop offset="0%" stop-color="#E1E5ED"/>
          <stop offset="40%" stop-color="#A4ABB9"/>
          <stop offset="80%" stop-color="#61697A"/>
          <stop offset="100%" stop-color="#383F4D"/>
        </linearGradient>

        <linearGradient id="talesBeardMid" x1="0.18" y1="0" x2="0.82" y2="1">
          <stop offset="0%" stop-color="#F5F7FA"/>
          <stop offset="52%" stop-color="#BDC4D1"/>
          <stop offset="100%" stop-color="#6D7586"/>
        </linearGradient>

        <linearGradient id="talesTunic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2D3D56"/>
          <stop offset="46%" stop-color="#1A263A"/>
          <stop offset="100%" stop-color="#0D1420"/>
        </linearGradient>

        <linearGradient id="talesMantle" x1="0.06" y1="0.04" x2="0.94" y2="0.96">
          <stop offset="0%" stop-color="#EFE8D9"/>
          <stop offset="42%" stop-color="#CEC3AD"/>
          <stop offset="78%" stop-color="#918672"/>
          <stop offset="100%" stop-color="#5F5648"/>
        </linearGradient>

        <radialGradient id="solemneAura" cx="50%" cy="30%" r="48%">
          <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.38"/>
          <stop offset="58%" stop-color="#D4AF37" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="cheekWarmth" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#C86D52" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#C86D52" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Aura sutil de la capa solemne -->
      <g class="${cls('solemne')}" data-expr="solemne" data-part="aura">
        <circle cx="160" cy="128" r="112" fill="url(#solemneAura)"/>
        <circle cx="160" cy="128" r="80" fill="none" stroke="#D4AF37" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="3 5"/>
      </g>

      <!-- ===== TORSO ANATÓMICO Y VESTIMENTA JÓNICA ===== -->
      <g id="tales-torso">
        <!-- Hombros y túnica azul mar Egeo profundo -->
        <path d="M24 395 L42 280 C52 242 98 223 160 223 C222 223 268 242 278 280 L296 395 Z" fill="url(#talesTunic)"/>
        <!-- Sombra anatómica bajo clavículas y pliegues naturales -->
        <path d="M124 226 Q160 266 196 226" fill="none" stroke="#D4AF37" stroke-opacity="0.38" stroke-width="1.6"/>
        <path d="M116 236 C132 292 128 342 110 395" stroke="#0A0F1A" stroke-width="3.6" fill="none" opacity="0.65"/>
        <path d="M204 238 C192 296 198 348 214 395" stroke="#0A0F1A" stroke-width="3.2" fill="none" opacity="0.62"/>
        <path d="M236 254 C228 310 236 355 252 395" stroke="#0E1524" stroke-width="2.6" fill="none" opacity="0.52"/>
        <path d="M258 272 C264 328 272 362 280 395" stroke="#42587A" stroke-width="1.6" fill="none" opacity="0.34"/>

        <!-- Manto (himation) drapeado con oclusión ambiental y luz cálida -->
        <path d="M32 395 L54 268 C64 239 98 220 132 218 C158 264 190 312 242 364 L218 395 Z" fill="url(#talesMantle)"/>
        <path d="M64 246 C94 294 128 338 176 395 L146 395 C104 342 74 298 50 268 Z" fill="#857B68" opacity="0.44"/>
        <path d="M44 316 C70 348 92 372 114 395 L86 395 C66 372 52 350 38 330 Z" fill="#5D5547" opacity="0.38"/>
        <path d="M84 240 Q134 306 198 378" stroke="#62594A" stroke-width="2.5" fill="none" opacity="0.58"/>
        <path d="M60 288 Q100 340 136 395" stroke="#524A3E" stroke-width="2.4" fill="none" opacity="0.52"/>
        <path d="M100 230 Q148 296 212 366" stroke="#FAF6EC" stroke-width="1.7" fill="none" opacity="0.52"/>

        <!-- Cenefa tejida dorada con doble hilo -->
        <path d="M128 220 C154 266 186 314 238 364" stroke="#D4AF37" stroke-width="3.8" fill="none" stroke-opacity="0.92"/>
        <path d="M120 224 C146 270 178 318 230 368" stroke="#E8C962" stroke-width="1.15" fill="none" stroke-opacity="0.65" stroke-dasharray="4 3"/>

        <!-- Broche jónico esculpido -->
        <circle cx="92" cy="242" r="11" fill="#161E2E" stroke="#D4AF37" stroke-width="2.1"/>
        <circle cx="92" cy="242" r="6.5" fill="none" stroke="#E8C962" stroke-opacity="0.55" stroke-width="0.9"/>
        <circle cx="92" cy="242" r="3" fill="#D4AF37"/>

        <!-- Mano sugerida sujetando pergamino enrollado -->
        <g transform="translate(214, 316) rotate(-8)">
          <rect x="0" y="16" width="60" height="15" rx="5.5" fill="#E3D6BC" stroke="#8A7C62" stroke-width="1.2"/>
          <ellipse cx="4.5" cy="23.5" rx="3.8" ry="7.5" fill="#B5A484"/>
          <ellipse cx="55.5" cy="23.5" rx="3.8" ry="7.5" fill="#F2EAD8"/>
          <line x1="18" y1="16" x2="18" y2="31" stroke="#D4AF37" stroke-width="2.4"/>
          <line x1="42" y1="16" x2="42" y2="31" stroke="#4E9BB8" stroke-opacity="0.72" stroke-width="1.6"/>
        </g>
      </g>

      <!-- ===== CUELLO ANATÓMICO Y SOMBRA ===== -->
      <path d="M132 192 L188 192 L195 242 Q160 264 125 242 Z" fill="url(#talesNeck)"/>
      <path d="M144 218 L152 246 M176 218 L168 246" stroke="#6E4A32" stroke-width="1.6" opacity="0.4"/>
      <path d="M132 198 Q160 232 188 198 L190 226 Q160 246 130 226 Z" fill="#3B2618" opacity="0.6"/>

      <!-- ===== CABELLO POSTERIOR EN CAPAS ===== -->
      <path d="M93 128 C89 78 114 46 160 44 C206 46 231 78 227 128 C231 157 221 185 206 199 L114 199 C99 185 89 157 93 128 Z" fill="url(#talesHairOuter)"/>
      <path d="M101 102 Q95 138 106 175 M219 102 Q225 138 214 175" stroke="#394150" stroke-width="2.2" fill="none" opacity="0.46"/>

      <!-- ===== OREJAS ===== -->
      <path d="M107 128 C97 128 96 156 108 160" fill="#C1946C" stroke="#7A563C" stroke-width="1.4"/>
      <path d="M104 136 C100 141 101 149 106 152" fill="none" stroke="#855D41" stroke-width="1.15"/>
      <path d="M213 128 C223 128 224 156 212 160" fill="#956D4D" stroke="#63442E" stroke-width="1.4"/>

      <!-- ===== ROSTRO CON RELIEVE Y LUZ DIRECCIONAL ===== -->
      <path d="M108 109 C108 73 130 56 160 56 C190 56 212 73 212 109 C212 146 206 174 191 193 C180 207 170 213 160 213 C150 213 140 207 129 193 C114 174 108 146 108 109 Z" fill="url(#talesSkin)"/>
      <path d="M108 109 C108 73 130 56 160 56 C190 56 212 73 212 109 C212 146 206 174 191 193 C180 207 170 213 160 213 C150 213 140 207 129 193 C114 174 108 146 108 109 Z" fill="url(#talesRimLight)"/>

      <!-- Contorno de cuencas oculares y pómulos -->
      <path d="M170 60 C197 66 210 86 210 124 C210 154 202 176 188 193 C179 200 175 186 181 162 C186 137 189 98 170 60 Z" fill="#64412A" opacity="0.25"/>
      <ellipse cx="130" cy="151" rx="16" ry="9.5" fill="url(#cheekWarmth)"/>
      <ellipse cx="190" cy="151" rx="16" ry="9.5" fill="url(#cheekWarmth)"/>

      <!-- Arrugas suaves de frente madura -->
      <path d="M133 91 Q160 86.5 187 91" stroke="#8C6344" stroke-width="1.2" fill="none" opacity="0.48"/>
      <path d="M140 98.5 Q160 95 180 98.5" stroke="#8C6344" stroke-width="1" fill="none" opacity="0.4"/>

      <!-- Nariz escultórica con luz en el tabique -->
      <path d="M158.5 114 L155.5 150 Q160 156.5 168 150" fill="none" stroke="#805739" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M158.2 117 L156.8 144" stroke="#F8E2C6" stroke-width="1.2" opacity="0.42" stroke-linecap="round"/>
      <path d="M161 115 L168.5 148 L160 153.5 Z" fill="#7D5436" opacity="0.24"/>
      <path d="M149 150 Q153.5 154.5 157 151.5 M171 150 Q166.5 154.5 163 151.5" fill="none" stroke="#714C32" stroke-width="1.35" stroke-linecap="round"/>

      <!-- ===== BARBA MULTI-CAPA ESCULPIDA ===== -->
      <path d="M108 151 C109 185 121 222 140 241 C151 251 169 251 180 241 C199 222 211 185 212 151 C205 166 193 174 180 175 C172 167 148 167 140 175 C127 174 115 166 108 151 Z" fill="url(#talesBeardBase)"/>
      <path d="M120 173 C123 199 134 224 152 240 C157 244 164 244 170 238 C185 222 195 199 198 173 C188 182 176 184 160 182 C144 184 132 182 120 173 Z" fill="url(#talesBeardMid)" opacity="0.76"/>
      <path d="M127 183 Q133 215 146 238" stroke="#F4F6FA" stroke-width="1.35" fill="none" opacity="0.56"/>
      <path d="M147 189 Q150 221 158 244" stroke="#F4F6FA" stroke-width="1.45" fill="none" opacity="0.6"/>
      <path d="M167 189 Q166 219 163 243" stroke="#4A5263" stroke-width="1.3" fill="none" opacity="0.52"/>
      <path d="M186 183 Q179 213 170 236" stroke="#424A59" stroke-width="1.3" fill="none" opacity="0.52"/>
      <path d="M138 192 Q142 217 151 236" stroke="#6E7688" stroke-width="1.05" fill="none" opacity="0.46"/>

      <!-- ===== CABELLO FRONTAL CON MECHONES ===== -->
      <path d="M102 123 C101 88 116 60 146 52 C166 47 194 53 209 74 C218 89 219 110 218 123 C211 103 198 81 180 74 C166 69 149 70 134 77 C120 84 109 103 102 123 Z" fill="url(#talesHairOuter)"/>
      <path d="M121 66 Q156 52 193 67" stroke="#FAFBFD" stroke-width="1.65" fill="none" opacity="0.62"/>
      <path d="M113 80 Q132 66 156 64" stroke="#FAFBFD" stroke-width="1.25" fill="none" opacity="0.48"/>
      <path d="M174 64 Q197 70 209 87" stroke="#535C6E" stroke-width="1.4" fill="none" opacity="0.46"/>

      <!-- =================================================================
           5 CAPAS DE EXPRESIÓN CON data-expr
           serio | reflexivo | divertido | desafiante | solemne
           ================================================================= -->

      <!-- 1. SERIO -->
      <g class="${cls('serio')}" data-expr="serio">
        <path d="M122 117 Q138 113 150 117" stroke="#4B5364" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M170 117 Q182 113 198 117" stroke="#4B5364" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M126 129 Q138 124 150 129 Q138 134.5 126 129 Z" fill="#F4F0E7"/>
        <circle cx="138" cy="129" r="4.2" fill="#463B30"/>
        <circle cx="138" cy="129" r="2.1" fill="#13110F"/>
        <circle cx="136.5" cy="127.6" r="1.25" fill="#FFF9EA"/>
        <path d="M125 129 Q138 123 151 129" stroke="#463121" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 124 194 129 Q182 134.5 170 129 Z" fill="#F0EBE1"/>
        <circle cx="182" cy="129" r="4.2" fill="#463B30"/>
        <circle cx="182" cy="129" r="2.1" fill="#13110F"/>
        <circle cx="180.5" cy="127.6" r="1.25" fill="#FFF9EA"/>
        <path d="M169 129 Q182 123 195 129" stroke="#463121" stroke-width="1.9" fill="none"/>

        <path d="M137 169 Q149 160 160 164 Q171 160 183 169 Q171 173.5 160 170.5 Q149 173.5 137 169 Z" fill="url(#talesBeardMid)"/>
        <path d="M148 175.5 Q160 176.5 172 175.5" stroke="#6E4A36" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <!-- 2. REFLEXIVO -->
      <g class="${cls('reflexivo')}" data-expr="reflexivo">
        <path d="M122 118 Q137 112 150 114" stroke="#50586A" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 114 Q183 112 198 118" stroke="#50586A" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M126 130 Q138 125 150 130 Q138 135 126 130 Z" fill="#F4F0E7"/>
        <circle cx="140.4" cy="128.4" r="4.1" fill="#463B30"/>
        <circle cx="140.4" cy="128.4" r="2" fill="#13110F"/>
        <circle cx="139.2" cy="127" r="1.15" fill="#FFF9EA"/>
        <path d="M125 129 Q138 124 151 130" stroke="#463121" stroke-width="1.8" fill="none"/>

        <path d="M170 130 Q182 125 194 130 Q182 135 170 130 Z" fill="#F0EBE1"/>
        <circle cx="184.4" cy="128.4" r="4.1" fill="#463B30"/>
        <circle cx="184.4" cy="128.4" r="2" fill="#13110F"/>
        <circle cx="183.2" cy="127" r="1.15" fill="#FFF9EA"/>
        <path d="M169 130 Q182 124 195 129" stroke="#463121" stroke-width="1.8" fill="none"/>

        <path d="M137 170 Q149 161 160 165 Q171 161 183 170 Q171 174.5 160 171.5 Q149 174.5 137 170 Z" fill="url(#talesBeardMid)"/>
        <path d="M150 176.5 Q160 173.5 170 176.5" stroke="#6E4A36" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <!-- 3. DIVERTIDO -->
      <g class="${cls('divertido')}" data-expr="divertido">
        <path d="M121 115 Q138 108 150 114" stroke="#50586A" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 114 Q182 108 199 115" stroke="#50586A" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M126 129 Q138 123 150 129 Q138 133 126 129 Z" fill="#F4F0E7"/>
        <circle cx="138" cy="128.6" r="4" fill="#463B30"/>
        <circle cx="138" cy="128.6" r="1.95" fill="#13110F"/>
        <circle cx="136.5" cy="127.1" r="1.35" fill="#FFFDF5"/>
        <path d="M125 129 Q138 122 151 129" stroke="#463121" stroke-width="1.9" fill="none"/>
        <path d="M120 129 L124.5 130 M121 133.5 L125.5 132.5" stroke="#7A563C" stroke-width="1.2" stroke-linecap="round"/>

        <path d="M170 129 Q182 123 194 129 Q182 133 170 129 Z" fill="#F0EBE1"/>
        <circle cx="182" cy="128.6" r="4" fill="#463B30"/>
        <circle cx="182" cy="128.6" r="1.95" fill="#13110F"/>
        <circle cx="180.5" cy="127.1" r="1.35" fill="#FFFDF5"/>
        <path d="M169 129 Q182 122 195 129" stroke="#463121" stroke-width="1.9" fill="none"/>
        <path d="M200 129 L195.5 130 M199 133.5 L194.5 132.5" stroke="#7A563C" stroke-width="1.2" stroke-linecap="round"/>

        <path d="M136 168 Q149 159 160 163 Q171 159 184 168 Q171 172 160 169 Q149 172 136 168 Z" fill="url(#talesBeardMid)"/>
        <path d="M144 172.5 Q160 183.5 176 172.5" stroke="#6E4A36" stroke-width="2.35" fill="none" stroke-linecap="round"/>
      </g>

      <!-- 4. DESAFIANTE -->
      <g class="${cls('desafiante')}" data-expr="desafiante">
        <path d="M122 114 Q138 114 151 121" stroke="#414858" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M169 120 Q183 108 199 113" stroke="#414858" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M126 130 Q138 126 150 130 Q138 134 126 130 Z" fill="#F4F0E7"/>
        <circle cx="138" cy="129.6" r="4" fill="#352D25"/>
        <circle cx="138" cy="129.6" r="1.95" fill="#0F0D0B"/>
        <circle cx="136.8" cy="128.3" r="1.3" fill="#F5D77A"/>
        <path d="M125 129 Q138 125.5 151 130" stroke="#3D2A1D" stroke-width="2.15" fill="none"/>

        <path d="M170 129 Q182 124.5 194 129 Q182 134 170 129 Z" fill="#F0EBE1"/>
        <circle cx="182" cy="129.2" r="4.1" fill="#352D25"/>
        <circle cx="182" cy="129.2" r="2" fill="#0F0D0B"/>
        <circle cx="180.8" cy="127.8" r="1.3" fill="#F5D77A"/>
        <path d="M169 129 Q182 123.5 195 128.5" stroke="#3D2A1D" stroke-width="2.15" fill="none"/>

        <line x1="157" y1="115" x2="157" y2="122" stroke="#7A5438" stroke-width="1.4" opacity="0.65"/>
        <line x1="163" y1="114" x2="163" y2="122" stroke="#7A5438" stroke-width="1.4" opacity="0.65"/>

        <path d="M137 169 Q149 160 160 164 Q171 160 183 168 Q171 173 160 170.5 Q149 173 137 169 Z" fill="url(#talesBeardMid)"/>
        <path d="M148 176.5 Q161 177.5 175 172" stroke="#6E4A36" stroke-width="2.25" fill="none" stroke-linecap="round"/>
      </g>

      <!-- 5. SOLEMNE -->
      <g class="${cls('solemne')}" data-expr="solemne" data-part="face">
        <path d="M122 115 Q138 111 150 115" stroke="#535C6E" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 111 198 115" stroke="#535C6E" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M126 129 Q138 123.5 150 129 Q138 135 126 129 Z" fill="#F7F2E8"/>
        <circle cx="138" cy="129" r="4.4" fill="#463B30"/>
        <circle cx="138" cy="129" r="2.2" fill="#12100E"/>
        <circle cx="136.5" cy="127.3" r="1.5" fill="#FFF5C8"/>
        <path d="M125 129 Q138 122.8 151 129" stroke="#463121" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 123.5 194 129 Q182 135 170 129 Z" fill="#F3EDE2"/>
        <circle cx="182" cy="129" r="4.4" fill="#463B30"/>
        <circle cx="182" cy="129" r="2.2" fill="#12100E"/>
        <circle cx="180.5" cy="127.3" r="1.5" fill="#FFF5C8"/>
        <path d="M169 129 Q182 122.8 195 129" stroke="#463121" stroke-width="1.9" fill="none"/>

        <path d="M137 169 Q149 160 160 164 Q171 160 183 169 Q171 173.5 160 170.5 Q149 173.5 137 169 Z" fill="url(#talesBeardMid)"/>
        <path d="M147 175.5 Q160 179.5 173 175.5" stroke="#6E4A36" stroke-width="2.15" fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

const SCENE_WARMTH_GLAZES = {
  puerto_mileto: { sunX: '48%', sunY: '54%', sunColor: '#FFE09A', hazeColor: '#D99B4E', rayColor: '#FFE8B0', moteColor: '#FFF1C2' },
  muelle_atardecer: { sunX: '24%', sunY: '52%', sunColor: '#FFE599', hazeColor: '#E39246', rayColor: '#FFE9A8', moteColor: '#FFF0B8' },
  rio_efeso: { sunX: '64%', sunY: '52%', sunColor: '#FFD284', hazeColor: '#D97236', rayColor: '#FFDAA0', moteColor: '#FFE2A8' },
  efeso_templo: { sunX: '50%', sunY: '48%', sunColor: '#FFD588', hazeColor: '#CC6E38', rayColor: '#FFE2A8', moteColor: '#FFDF9E' },
  elea_portico: { sunX: '50%', sunY: '56%', sunColor: '#FFF0CC', hazeColor: '#C9A882', rayColor: '#FFF5DA', moteColor: '#FFF3CC' },
  camino_elea: { sunX: '72%', sunY: '48%', sunColor: '#FFE8B2', hazeColor: '#D9A06C', rayColor: '#FFF0C8', moteColor: '#FFF2C6' },
  terraza_mileto: { sunX: '50%', sunY: '56%', sunColor: '#FFEBB8', hazeColor: '#7AC4AE', rayColor: '#FFF2C8', moteColor: '#FFF3C4' },
  mileto_observatorio: { sunX: '50%', sunY: '56%', sunColor: '#FFEBB8', hazeColor: '#7AC4AE', rayColor: '#FFF2C8', moteColor: '#FFF3C4' },
  agora_mileto: { sunX: '46%', sunY: '52%', sunColor: '#FFF2CC', hazeColor: '#C4B38A', rayColor: '#FFF6D6', moteColor: '#FFF4CC' },
  samos_puerto: { sunX: '56%', sunY: '50%', sunColor: '#FFE89E', hazeColor: '#D9A246', rayColor: '#FFF0B8', moteColor: '#FFF3C4' },
  crotona_patio: { sunX: '56%', sunY: '50%', sunColor: '#FFE89E', hazeColor: '#D9A246', rayColor: '#FFF0B8', moteColor: '#FFF3C4' },
  agrigento_acantilado: { sunX: '68%', sunY: '48%', sunColor: '#FFE2A6', hazeColor: '#DE8158', rayColor: '#FFEAC2', moteColor: '#FFEFC4' }
};

function injectWarmPainterlyAtmosphere(svgMarkup, sceneId) {
  const g = SCENE_WARMTH_GLAZES[sceneId] || SCENE_WARMTH_GLAZES.puerto_mileto;
  const uid = `warm_${sceneId || 'base'}_`;
  const overlay = `
      <!-- Capa pictórica 5-planos: nubes voluminosas sombreadas, neblina atmosférica, rayos solares y motas cálidas -->
      <defs>
        <radialGradient id="${uid}SunWash" cx="${g.sunX}" cy="${g.sunY}" r="64%">
          <stop offset="0%" stop-color="${g.sunColor}" stop-opacity="0.38"/>
          <stop offset="48%" stop-color="${g.hazeColor}" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="${g.hazeColor}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${uid}HorizonMist" x1="0" y1="0.32" x2="0" y2="0.82">
          <stop offset="0%" stop-color="${g.sunColor}" stop-opacity="0"/>
          <stop offset="52%" stop-color="${g.hazeColor}" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="${g.hazeColor}" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="${uid}CloudLit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF5DC" stop-opacity="0.34"/>
          <stop offset="58%" stop-color="${g.sunColor}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${g.hazeColor}" stop-opacity="0.12"/>
        </linearGradient>
        <linearGradient id="${uid}RayFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${g.rayColor}" stop-opacity="0.2"/>
          <stop offset="68%" stop-color="${g.rayColor}" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="${g.rayColor}" stop-opacity="0"/>
        </linearGradient>
        <filter id="${uid}Soft" x="-12%" y="-12%" width="124%" height="124%">
          <feGaussianBlur stdDeviation="4.2"/>
        </filter>
      </defs>
      <g class="scene-warm-glaze" pointer-events="none">
        <!-- Nubes voluminosas pintadas con cresta crema-ámbar y base suave -->
        <g class="svg-cloud-slow" fill="url(#${uid}CloudLit)" filter="url(#${uid}Soft)">
          <path d="M-28 84 Q18 52 72 68 Q112 42 162 66 Q198 62 222 86 Q168 98 82 96 Q24 98 -28 84 Z"/>
          <path d="M242 96 Q286 64 338 78 Q376 56 426 76 Q452 82 446 104 Q376 112 242 96 Z" opacity="0.88"/>
        </g>
        <rect width="430" height="420" fill="url(#${uid}SunWash)"/>
        <rect width="430" height="420" fill="url(#${uid}HorizonMist)"/>
        <g fill="url(#${uid}RayFade)" filter="url(#${uid}Soft)">
          <polygon points="32,0 138,0 256,348 164,348"/>
          <polygon points="186,0 264,0 396,326 320,326"/>
        </g>
        <g fill="${g.moteColor}" opacity="0.58">
          <circle class="svg-star" cx="78" cy="186" r="1.45"/>
          <circle class="svg-star" cx="154" cy="138" r="1.15" style="animation-delay:0.6s"/>
          <circle class="svg-star" cx="278" cy="172" r="1.55" style="animation-delay:1.2s"/>
          <circle class="svg-star" cx="352" cy="208" r="1.25" style="animation-delay:1.8s"/>
          <circle class="svg-star" cx="212" cy="244" r="1.35" style="animation-delay:0.9s"/>
          <circle class="svg-star" cx="118" cy="264" r="1.1" style="animation-delay:1.5s"/>
        </g>
      </g>
    </svg>`;
  return svgMarkup.replace(/<\/svg>\s*$/, overlay);
}

export function renderScene(sceneId, chapterId = null) {
  if (hasChapterBackground(sceneId, chapterId)) {
    return renderBackgroundMarkup(sceneId, chapterId);
  }
  const fn = SCENES[sceneId] || SCENES.puerto_mileto;
  return injectWarmPainterlyAtmosphere(fn(), sceneId);
}

export function renderCoverScene() {
  return `
    <svg viewBox="0 0 430 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portada atmosférica de Crónicas del Logos">
      <defs>
        <linearGradient id="coverSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#050811"/>
          <stop offset="30%" stop-color="#0C1324"/>
          <stop offset="58%" stop-color="#141C31"/>
          <stop offset="78%" stop-color="#222536"/>
          <stop offset="100%" stop-color="#090C14"/>
        </linearGradient>

        <radialGradient id="coverHalo" cx="50%" cy="22%" r="48%">
          <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.26"/>
          <stop offset="45%" stop-color="#4E9BB8" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#050811" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="coverHorizonGlow" cx="50%" cy="76%" r="55%">
          <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.22"/>
          <stop offset="50%" stop-color="#7B5529" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#050811" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <rect width="430" height="844" fill="url(#coverSky)"/>
      <rect class="svg-ambient-pulse" width="430" height="844" fill="url(#coverHalo)"/>
      <rect width="430" height="844" fill="url(#coverHorizonGlow)"/>

      <!-- Astrolabio celeste giratorio detrás del título -->
      <g class="parallax-layer" data-parallax-depth="0.55">
        <g class="cover-astrolabe" transform="translate(215, 190)">
          <circle r="158" fill="none" stroke="#D4AF37" stroke-opacity="0.11" stroke-width="1"/>
          <circle r="134" fill="none" stroke="#D4AF37" stroke-opacity="0.18" stroke-width="0.9" stroke-dasharray="3 7"/>
          <circle r="102" fill="none" stroke="#4E9BB8" stroke-opacity="0.16" stroke-width="0.9"/>
          <circle r="72" fill="none" stroke="#D4AF37" stroke-opacity="0.14" stroke-width="0.8" stroke-dasharray="2 5"/>
          <line x1="-166" y1="0" x2="166" y2="0" stroke="#D4AF37" stroke-opacity="0.08" stroke-width="0.8"/>
          <line x1="0" y1="-166" x2="0" y2="166" stroke="#D4AF37" stroke-opacity="0.08" stroke-width="0.8"/>
          <polygon points="0,-132 114,66 -114,66" fill="none" stroke="#D4AF37" stroke-opacity="0.08" stroke-width="0.9"/>
        </g>
      </g>

      <!-- Constelaciones y estrellas parpadeantes -->
      <g class="parallax-layer" data-parallax-depth="0.25">
        <g fill="#F4E3B4">
          <circle class="svg-star" cx="54" cy="78" r="1.3" opacity="0.72"/>
          <circle class="svg-star" cx="118" cy="48" r="1.0" opacity="0.52" style="animation-delay:0.9s"/>
          <circle class="svg-star" cx="318" cy="62" r="1.4" opacity="0.76" style="animation-delay:0.4s"/>
          <circle class="svg-star" cx="378" cy="108" r="1.2" opacity="0.62" style="animation-delay:1.5s"/>
          <circle class="svg-star" cx="72" cy="242" r="1.1" opacity="0.54" style="animation-delay:1.1s"/>
          <circle class="svg-star" cx="364" cy="264" r="1.3" opacity="0.6" style="animation-delay:2.1s"/>
          <circle class="svg-star" cx="152" cy="126" r="0.9" opacity="0.48" style="animation-delay:1.8s"/>
          <circle class="svg-star" cx="286" cy="144" r="1.0" opacity="0.55" style="animation-delay:0.7s"/>
        </g>
        <path d="M54 78 L118 48 L152 126 M286 144 L318 62 L378 108" stroke="#D4AF37" stroke-opacity="0.14" stroke-width="0.7" fill="none" stroke-dasharray="2 3"/>
      </g>

      <!-- Columnas jónicas completas y simétricas con capitel de volutas enmarcando los bordes laterales -->
      <g class="parallax-layer" data-parallax-depth="0.9">
        <g opacity="0.24" fill="#182032" stroke="#D4AF37" stroke-opacity="0.32" stroke-width="0.75">
          <!-- Columna izquierda completa -->
          <rect x="-4" y="236" width="32" height="6" rx="1"/>
          <circle cx="24" cy="246" r="4.2" fill="#1F293F"/>
          <circle cx="24" cy="246" r="1.5" fill="#D4AF37" fill-opacity="0.5"/>
          <rect x="-4" y="246" width="24" height="574"/>
          <line x1="6" y1="250" x2="6" y2="816" stroke-opacity="0.18"/>
          <line x1="13" y1="250" x2="13" y2="816" stroke-opacity="0.18"/>
          <rect x="-4" y="820" width="30" height="8"/>
          <rect x="-4" y="828" width="36" height="16"/>
          <!-- Columna derecha completa -->
          <rect x="402" y="236" width="32" height="6" rx="1"/>
          <circle cx="406" cy="246" r="4.2" fill="#1F293F"/>
          <circle cx="406" cy="246" r="1.5" fill="#D4AF37" fill-opacity="0.5"/>
          <rect x="410" y="246" width="24" height="574"/>
          <line x1="417" y1="250" x2="417" y2="816" stroke-opacity="0.18"/>
          <line x1="424" y1="250" x2="424" y2="816" stroke-opacity="0.18"/>
          <rect x="404" y="820" width="30" height="8"/>
          <rect x="398" y="828" width="36" height="16"/>
        </g>

        <!-- Silueta lejana del horizonte de Jonia en la zona inferior -->
        <path d="M0 648 Q84 612 162 634 Q228 648 308 622 Q376 604 430 626 L430 710 L0 710 Z" fill="#101726" opacity="0.88"/>
        <rect y="692" width="430" height="152" fill="#080D18" opacity="0.92"/>
        <g class="svg-sea-shimmer" fill="#D4AF37" opacity="0.45">
          <rect x="164" y="704" width="102" height="1.8" rx="1"/>
          <rect x="182" y="716" width="68" height="1.5" rx="1" opacity="0.7"/>
          <rect x="148" y="730" width="128" height="1.3" rx="1" opacity="0.45"/>
        </g>
      </g>

      <!-- Motas doradas flotantes lentas (animación CSS ligera) -->
      <g class="parallax-layer" data-parallax-depth="1.25">
        <g fill="#F0CE73">
          <circle class="cover-mote cover-mote--1" cx="76" cy="540" r="1.7"/>
          <circle class="cover-mote cover-mote--2" cx="148" cy="610" r="1.3"/>
          <circle class="cover-mote cover-mote--3" cx="294" cy="570" r="1.8"/>
          <circle class="cover-mote cover-mote--4" cx="352" cy="490" r="1.4"/>
          <circle class="cover-mote cover-mote--5" cx="212" cy="640" r="1.5"/>
          <circle class="cover-mote cover-mote--6" cx="108" cy="390" r="1.2"/>
          <circle class="cover-mote cover-mote--7" cx="326" cy="340" r="1.4"/>
        </g>
      </g>
    </svg>
  `;
}

export function renderJoniaBanner() {
  return `
    <svg viewBox="0 0 380 132" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portada ilustrada del Archivo Vivo de Jonia">
      <defs>
        <linearGradient id="joniaSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B1324"/>
          <stop offset="48%" stop-color="#192840"/>
          <stop offset="82%" stop-color="#3F3438"/>
          <stop offset="100%" stop-color="#7F5832"/>
        </linearGradient>

        <radialGradient id="joniaSun" cx="74%" cy="56%" r="44%">
          <stop offset="0%" stop-color="#FFE18F" stop-opacity="0.82"/>
          <stop offset="42%" stop-color="#D4AF37" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#192840" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="joniaSea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22364F"/>
          <stop offset="48%" stop-color="#122136"/>
          <stop offset="100%" stop-color="#0B111E"/>
        </linearGradient>

        <radialGradient id="joniaBeacon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF2BD" stop-opacity="0.98"/>
          <stop offset="40%" stop-color="#D4AF37" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="joniaTextScrim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#090E19" stop-opacity="0.95"/>
          <stop offset="58%" stop-color="#0A101C" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#0B101C" stop-opacity="0.12"/>
        </linearGradient>
      </defs>

      <!-- Cielo de Jonia -->
      <rect width="380" height="84" fill="url(#joniaSky)"/>
      <rect class="svg-ambient-pulse" width="380" height="90" fill="url(#joniaSun)"/>

      <!-- Trazo geométrico dorado tenue en el cielo (espíritu del Logos) -->
      <g stroke="#D4AF37" stroke-opacity="0.24" stroke-width="0.8" fill="none">
        <circle cx="282" cy="54" r="34" stroke-dasharray="2.5 4"/>
        <line x1="234" y1="74" x2="318" y2="24" stroke-dasharray="3 3"/>
      </g>

      <!-- Nubes lentas -->
      <g class="svg-cloud-slow" fill="#3B3A4D" opacity="0.45">
        <path d="M-10 42 Q34 28 84 39 Q122 30 162 44 L-10 49 Z"/>
        <path d="M210 26 Q254 16 296 28 Q326 20 364 31 L208 35 Z" opacity="0.72"/>
      </g>

      <!-- Estrellas -->
      <g fill="#F6E6BA">
        <circle class="svg-star" cx="38" cy="18" r="1.1"/>
        <circle class="svg-star" cx="98" cy="14" r="0.9" style="animation-delay:0.8s"/>
        <circle class="svg-star" cx="174" cy="22" r="1.2" style="animation-delay:1.4s"/>
        <circle class="svg-star" cx="342" cy="16" r="1.1" style="animation-delay:0.5s"/>
      </g>

      <!-- Sol poniente y acrópolis jónica -->
      <circle cx="282" cy="68" r="15" fill="#F2CB72" opacity="0.84"/>
      <path d="M0 80 Q68 58 148 72 Q220 79 286 64 Q332 50 380 56 L380 86 L0 86 Z" fill="#151D2D"/>

      <!-- Templo jónico simétrico de 6 columnas con basamento escalonado -->
      <g transform="translate(302, 31)" fill="#1E283B" stroke="#D4AF37" stroke-opacity="0.48" stroke-width="0.72">
        <polygon points="0,11 29,1 58,11"/>
        <polygon points="7,9.5 29,3.2 51,9.5" fill="#121826" stroke="none"/>
        <rect x="3" y="11" width="52" height="2.6"/>
        <rect x="6" y="13.6" width="3.2" height="14"/>
        <rect x="15" y="13.6" width="3.2" height="14"/>
        <rect x="24" y="13.6" width="3.2" height="14"/>
        <rect x="31" y="13.6" width="3.2" height="14"/>
        <rect x="40" y="13.6" width="3.2" height="14"/>
        <rect x="49" y="13.6" width="3.2" height="14"/>
        <rect x="2" y="27.6" width="54" height="2.6"/>
        <rect x="0" y="30.2" width="58" height="2.8"/>
      </g>

      <!-- Faro de Mileto anclado sobre pedestal de piedra con haz animado -->
      <g transform="translate(264, 42)">
        <rect x="1" y="37" width="18" height="5" fill="#172031" stroke="#D4AF37" stroke-opacity="0.34" stroke-width="0.65"/>
        <polygon points="4,37 7,10 13,10 16,37" fill="#202B40" stroke="#D4AF37" stroke-opacity="0.42" stroke-width="0.7"/>
        <polygon points="5,10 10,4 15,10" fill="#2B3952"/>
        <polygon class="jonia-beam" points="10,9 -44,-2 -44,18" fill="#FFE699" opacity="0.18"/>
        <circle class="svg-beacon-glow" cx="10" cy="9" r="16" fill="url(#joniaBeacon)"/>
        <circle cx="10" cy="9" r="2.2" fill="#FFF4C2"/>
      </g>

      <!-- Mar Egeo y río de Éfeso: reflejos cerúleo-dorados y brasa cobriza -->
      <rect y="82" width="380" height="50" fill="url(#joniaSea)"/>
      <g class="svg-sea-shimmer" fill="#E8C268">
        <rect x="252" y="87" width="60" height="2" rx="1" opacity="0.68"/>
        <rect x="262" y="94" width="42" height="1.7" rx="1" opacity="0.5"/>
        <rect x="246" y="102" width="70" height="1.4" rx="1" opacity="0.36"/>
        <rect x="268" y="110" width="32" height="1.2" rx="1" opacity="0.26"/>
      </g>
      <g class="svg-sea-shimmer" fill="#4E9BB8" style="animation-delay:1.2s">
        <rect x="44" y="96" width="54" height="1.4" rx="1" opacity="0.38"/>
        <rect x="116" y="108" width="68" height="1.2" rx="1" opacity="0.28"/>
      </g>
      <g class="svg-sea-shimmer" fill="#E06D2B" style="animation-delay:0.6s">
        <rect x="308" y="98" width="44" height="1.3" rx="1" opacity="0.42"/>
        <rect x="294" y="116" width="56" height="1.1" rx="1" opacity="0.26"/>
      </g>

      <!-- Nave griega navegando suavemente -->
      <g class="jonia-ship-glide" transform="translate(178, 66)">
        <path d="M2 20 Q22 28 48 19 L52 15 Q34 20 5 15 Z" fill="#101826" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="0.7"/>
        <line x1="25" y1="19" x2="25" y2="2" stroke="#1F2C42" stroke-width="1.5"/>
        <path d="M10 6 Q25 3 40 7 Q37 14 25 15 Q12 14 10 6 Z" fill="#27364F" stroke="#E8C962" stroke-opacity="0.42" stroke-width="0.65"/>
      </g>

      <!-- Viñeta lateral izquierda para contraste impecable del texto -->
      <rect width="380" height="132" fill="url(#joniaTextScrim)"/>
    </svg>
  `;
}

export function renderDiagram(diagramId, step = 4) {
  const fn = DIAGRAMS[diagramId];
  return fn ? fn(step) : '';
}

/* ==================== RETRATO ILUSTRADO DE MEDIO CUERPO: HERÁCLITO DE ÉFESO ==================== */

function buildHeraclitoSvg(activeExpression = 'serio') {
  const expr = VALID_TALES_EXPRESSIONS.includes(activeExpression) ? activeExpression : 'serio';
  const cls = (name) => `expr-layer${expr === name ? ' is-active' : ''}`;

  return `
    <svg class="portrait-idle" viewBox="0 0 320 395" xmlns="http://www.w3.org/2000/svg" data-character="heraclito" role="img" aria-label="Retrato ilustrado de medio cuerpo de Heráclito de Éfeso">
      <defs>
        <linearGradient id="heraSkin" x1="0.08" y1="0.06" x2="0.92" y2="0.92">
          <stop offset="0%" stop-color="#E7BA94"/>
          <stop offset="42%" stop-color="#C8936C"/>
          <stop offset="80%" stop-color="#966544"/>
          <stop offset="100%" stop-color="#6B442C"/>
        </linearGradient>

        <radialGradient id="heraFireRim" cx="14%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#FFAE5C" stop-opacity="0.34"/>
          <stop offset="60%" stop-color="#E06D2B" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#22171B" stop-opacity="0.22"/>
        </radialGradient>

        <linearGradient id="heraHair" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#584B47"/>
          <stop offset="38%" stop-color="#362D2D"/>
          <stop offset="78%" stop-color="#1E1A1E"/>
          <stop offset="100%" stop-color="#110F14"/>
        </linearGradient>

        <linearGradient id="heraBeard" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#4A3F3D"/>
          <stop offset="46%" stop-color="#2A2426"/>
          <stop offset="100%" stop-color="#141216"/>
        </linearGradient>

        <linearGradient id="heraTunic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#292329"/>
          <stop offset="52%" stop-color="#18151D"/>
          <stop offset="100%" stop-color="#0C0B10"/>
        </linearGradient>

        <linearGradient id="heraCloak" x1="0.06" y1="0.04" x2="0.94" y2="0.96">
          <stop offset="0%" stop-color="#B95626"/>
          <stop offset="45%" stop-color="#8A3B1B"/>
          <stop offset="84%" stop-color="#562415"/>
          <stop offset="100%" stop-color="#351711"/>
        </linearGradient>

        <radialGradient id="heraAura" cx="50%" cy="30%" r="48%">
          <stop offset="0%" stop-color="#E06D2B" stop-opacity="0.38"/>
          <stop offset="58%" stop-color="#D4AF37" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#E06D2B" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Aura de brasas exclusiva de la capa solemne -->
      <g class="${cls('solemne')}" data-expr="solemne" data-part="aura">
        <circle cx="160" cy="128" r="112" fill="url(#heraAura)"/>
        <circle cx="160" cy="128" r="78" fill="none" stroke="#E06D2B" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="3 5"/>
      </g>

      <!-- ===== TORSO Y MANTO COBRIZO DE ÉFESO ===== -->
      <g id="hera-torso">
        <path d="M24 395 L42 278 C52 242 98 222 160 222 C222 222 268 242 278 278 L296 395 Z" fill="url(#heraTunic)"/>
        <path d="M126 226 Q160 264 194 226" fill="none" stroke="#E06D2B" stroke-opacity="0.45" stroke-width="1.6"/>
        <path d="M118 238 C130 296 126 346 112 395" stroke="#09080D" stroke-width="3.5" fill="none" opacity="0.65"/>
        <path d="M204 240 C192 298 198 348 214 395" stroke="#09080D" stroke-width="3.2" fill="none" opacity="0.62"/>

        <!-- Manto terracota quemado con pliegues firmes -->
        <path d="M32 395 L54 268 C65 238 98 219 133 217 C160 264 192 312 244 364 L220 395 Z" fill="url(#heraCloak)"/>
        <path d="M64 246 C94 294 128 338 176 395 L146 395 C104 342 74 298 50 268 Z" fill="#461C12" opacity="0.46"/>
        <path d="M84 240 Q134 306 198 378" stroke="#36140D" stroke-width="2.5" fill="none" opacity="0.62"/>
        <path d="M100 230 Q148 296 212 366" stroke="#EE9861" stroke-width="1.4" fill="none" opacity="0.42"/>

        <!-- Cenefa dorada y broche -->
        <path d="M129 219 C155 266 187 314 239 364" stroke="#D4AF37" stroke-width="3.4" fill="none" stroke-opacity="0.88"/>
        <circle cx="92" cy="242" r="10.5" fill="#18141B" stroke="#E06D2B" stroke-width="2.1"/>
        <circle cx="92" cy="242" r="3.2" fill="#E8C962"/>
      </g>

      <!-- ===== CUELLO ===== -->
      <path d="M133 192 L187 192 L194 242 Q160 262 126 242 Z" fill="#9E6E4D"/>
      <path d="M133 198 Q160 232 187 198 L189 224 Q160 244 131 224 Z" fill="#3B2317" opacity="0.62"/>

      <!-- ===== CABELLO OSCURO ONDULADO ===== -->
      <path d="M95 128 C91 78 114 46 160 44 C206 46 229 78 225 128 C228 156 219 182 204 196 L116 196 C101 182 92 156 95 128 Z" fill="url(#heraHair)"/>

      <!-- ===== OREJAS ===== -->
      <path d="M108 128 C98 128 97 154 109 158" fill="#BB8863" stroke="#724B33" stroke-width="1.4"/>
      <path d="M212 128 C222 128 223 154 211 158" fill="#8C5F41" stroke="#5A3A26" stroke-width="1.4"/>

      <!-- ===== ROSTRO ANGULOSO E INTENSO ===== -->
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#heraSkin)"/>
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#heraFireRim)"/>
      <path d="M172 62 C197 68 208 88 208 124 C208 153 200 175 186 192 C178 198 175 186 181 162 C186 138 189 100 172 62 Z" fill="#593622" opacity="0.28"/>

      <!-- Nariz recta definida -->
      <path d="M159 114 L156 149 Q160 155 167 149" fill="none" stroke="#7A5035" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M161 115 L168 147 L160 152 Z" fill="#754C32" opacity="0.25"/>

      <!-- ===== BARBA OSCURA CON MECHONES CANOS EN SIENES ===== -->
      <path d="M110 150 C111 182 122 214 141 232 C151 241 169 241 179 232 C198 214 209 182 210 150 C203 164 192 172 180 173 C172 165 148 165 140 173 C128 172 117 164 110 150 Z" fill="url(#heraBeard)"/>
      <path d="M132 182 Q137 208 147 228 M152 186 Q155 214 160 235" stroke="#6E625E" stroke-width="1.2" fill="none" opacity="0.48"/>
      <path d="M172 186 Q170 212 165 234 M186 180 Q180 206 172 226" stroke="#18151A" stroke-width="1.2" fill="none" opacity="0.52"/>

      <!-- Cabello frontal revuelto con ligero mechón plateado en la sien -->
      <path d="M103 122 C102 86 117 58 148 51 C168 47 195 54 209 75 C218 90 218 110 216 122 C209 102 197 82 179 75 C164 70 147 72 133 79 C120 86 110 103 103 122 Z" fill="url(#heraHair)"/>
      <path d="M111 102 Q115 90 123 84 M206 98 Q202 88 194 82" stroke="#A7A4AA" stroke-width="1.5" fill="none" opacity="0.5"/>

      <!-- ===== 5 CAPAS DE EXPRESIÓN CON data-expr ===== -->
      <g class="${cls('serio')}" data-expr="serio">
        <path d="M123 116 Q138 113 151 118" stroke="#241E20" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M169 118 Q182 113 197 116" stroke="#241E20" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 124 150 129 Q138 134 127 129 Z" fill="#F2EDE3"/>
        <circle cx="138" cy="129" r="4" fill="#3B2B22"/>
        <circle cx="138" cy="129" r="2" fill="#100D0B"/>
        <circle cx="136.6" cy="127.6" r="1.2" fill="#FFDFB0"/>
        <path d="M126 129 Q138 123 151 129" stroke="#362418" stroke-width="2" fill="none"/>

        <path d="M170 129 Q182 124 193 129 Q182 134 170 129 Z" fill="#EEE8DE"/>
        <circle cx="182" cy="129" r="4" fill="#3B2B22"/>
        <circle cx="182" cy="129" r="2" fill="#100D0B"/>
        <circle cx="180.6" cy="127.6" r="1.2" fill="#FFDFB0"/>
        <path d="M169 129 Q182 123 194 129" stroke="#362418" stroke-width="2" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172 160 169 Q149 172 138 168 Z" fill="url(#heraBeard)"/>
        <path d="M148 175 Q160 175.5 172 175" stroke="#66402E" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('reflexivo')}" data-expr="reflexivo">
        <path d="M123 118 Q137 112 150 115" stroke="#282224" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q183 112 197 118" stroke="#282224" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 125 150 130 Q138 134.5 127 130 Z" fill="#F2EDE3"/>
        <circle cx="140.4" cy="128.4" r="3.9" fill="#3B2B22"/>
        <circle cx="140.4" cy="128.4" r="1.9" fill="#100D0B"/>
        <circle cx="139.2" cy="127" r="1.15" fill="#FFDFB0"/>
        <path d="M126 129 Q138 124 151 130" stroke="#362418" stroke-width="1.9" fill="none"/>

        <path d="M170 130 Q182 125 193 130 Q182 134.5 170 130 Z" fill="#EEE8DE"/>
        <circle cx="184.4" cy="128.4" r="3.9" fill="#3B2B22"/>
        <circle cx="184.4" cy="128.4" r="1.9" fill="#100D0B"/>
        <circle cx="183.2" cy="127" r="1.15" fill="#FFDFB0"/>
        <path d="M169 130 Q182 124 194 129" stroke="#362418" stroke-width="1.9" fill="none"/>

        <path d="M138 169 Q149 161 160 165 Q171 161 182 169 Q171 173 160 170 Q149 173 138 169 Z" fill="url(#heraBeard)"/>
        <path d="M150 176 Q160 173.5 170 176" stroke="#66402E" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('divertido')}" data-expr="divertido">
        <path d="M122 115 Q138 109 150 115" stroke="#282224" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 109 198 115" stroke="#282224" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123 150 129 Q138 132.8 127 129 Z" fill="#F2EDE3"/>
        <circle cx="138" cy="128.6" r="3.9" fill="#3B2B22"/>
        <circle cx="138" cy="128.6" r="1.9" fill="#100D0B"/>
        <circle cx="136.6" cy="127.1" r="1.3" fill="#FFF3D6"/>
        <path d="M126 129 Q138 122 151 129" stroke="#362418" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 123 193 129 Q182 132.8 170 129 Z" fill="#EEE8DE"/>
        <circle cx="182" cy="128.6" r="3.9" fill="#3B2B22"/>
        <circle cx="182" cy="128.6" r="1.9" fill="#100D0B"/>
        <circle cx="180.6" cy="127.1" r="1.3" fill="#FFF3D6"/>
        <path d="M169 129 Q182 122 194 129" stroke="#362418" stroke-width="1.9" fill="none"/>

        <path d="M137 167 Q149 159 160 163 Q171 159 183 167 Q171 171 160 168 Q149 171 137 167 Z" fill="url(#heraBeard)"/>
        <path d="M146 173 Q160 181 174 173" stroke="#66402E" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('desafiante')}" data-expr="desafiante">
        <path d="M122 113 Q138 114 152 121" stroke="#1E181A" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M168 120 Q183 108 198 113" stroke="#1E181A" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 126 150 130 Q138 133.8 127 130 Z" fill="#F2EDE3"/>
        <circle cx="138" cy="129.6" r="3.9" fill="#2F2119"/>
        <circle cx="138" cy="129.6" r="1.9" fill="#0D0A09"/>
        <circle cx="136.8" cy="128.2" r="1.3" fill="#FFBE6B"/>
        <path d="M126 129 Q138 125.5 151 130" stroke="#2D1D14" stroke-width="2.2" fill="none"/>

        <path d="M170 129 Q182 124.5 193 129 Q182 133.8 170 129 Z" fill="#EEE8DE"/>
        <circle cx="182" cy="129.2" r="4" fill="#2F2119"/>
        <circle cx="182" cy="129.2" r="2" fill="#0D0A09"/>
        <circle cx="180.8" cy="127.8" r="1.3" fill="#FFBE6B"/>
        <path d="M169 129 Q182 123.5 194 128.5" stroke="#2D1D14" stroke-width="2.2" fill="none"/>

        <line x1="157" y1="115" x2="157" y2="122" stroke="#6E4730" stroke-width="1.4" opacity="0.68"/>
        <line x1="163" y1="114" x2="163" y2="122" stroke="#6E4730" stroke-width="1.4" opacity="0.68"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 167 Q171 172 160 169.5 Q149 172 138 168 Z" fill="url(#heraBeard)"/>
        <path d="M148 176 Q161 177 175 171.5" stroke="#66402E" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('solemne')}" data-expr="solemne" data-part="face">
        <path d="M122 115 Q138 111 150 115" stroke="#2B2527" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 111 198 115" stroke="#2B2527" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123.5 150 129 Q138 134.8 127 129 Z" fill="#F6F1E6"/>
        <circle cx="138" cy="129" r="4.3" fill="#3B2B22"/>
        <circle cx="138" cy="129" r="2.1" fill="#100D0B"/>
        <circle cx="136.5" cy="127.3" r="1.45" fill="#FFDFA3"/>
        <path d="M126 129 Q138 122.8 151 129" stroke="#362418" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 123.5 193 129 Q182 134.8 170 129 Z" fill="#F2ECE0"/>
        <circle cx="182" cy="129" r="4.3" fill="#3B2B22"/>
        <circle cx="182" cy="129" r="2.1" fill="#100D0B"/>
        <circle cx="180.5" cy="127.3" r="1.45" fill="#FFDFA3"/>
        <path d="M169 129 Q182 122.8 194 129" stroke="#362418" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172.5 160 169.5 Q149 172.5 138 168 Z" fill="url(#heraBeard)"/>
        <path d="M147 175.5 Q160 179 173 175.5" stroke="#66402E" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

/* ==================== RETRATO ILUSTRADO DE MEDIO CUERPO: PARMÉNIDES DE ELEA ==================== */

function buildParmenidesSvg(activeExpression = 'serio') {
  const expr = VALID_TALES_EXPRESSIONS.includes(activeExpression) ? activeExpression : 'serio';
  const cls = (name) => `expr-layer${expr === name ? ' is-active' : ''}`;

  return `
    <svg class="portrait-idle" viewBox="0 0 320 395" xmlns="http://www.w3.org/2000/svg" data-character="parmenides" role="img" aria-label="Retrato ilustrado de medio cuerpo de Parménides de Elea">
      <defs>
        <linearGradient id="parmSkin" x1="0.08" y1="0.06" x2="0.92" y2="0.92">
          <stop offset="0%" stop-color="#EBD0B5"/>
          <stop offset="42%" stop-color="#CFA785"/>
          <stop offset="78%" stop-color="#9E7657"/>
          <stop offset="100%" stop-color="#6F4F39"/>
        </linearGradient>

        <radialGradient id="parmCoolRim" cx="18%" cy="32%" r="54%">
          <stop offset="0%" stop-color="#DCE4FF" stop-opacity="0.34"/>
          <stop offset="62%" stop-color="#6D7BB8" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#1A2033" stop-opacity="0.22"/>
        </radialGradient>

        <linearGradient id="parmHair" x1="0.12" y1="0" x2="0.88" y2="1">
          <stop offset="0%" stop-color="#D8DFEB"/>
          <stop offset="40%" stop-color="#9CA6B9"/>
          <stop offset="78%" stop-color="#5D667B"/>
          <stop offset="100%" stop-color="#343A4A"/>
        </linearGradient>

        <linearGradient id="parmBeard" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#CFD7E5"/>
          <stop offset="48%" stop-color="#8C96AA"/>
          <stop offset="100%" stop-color="#4A5265"/>
        </linearGradient>

        <linearGradient id="parmTunic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2A3557"/>
          <stop offset="50%" stop-color="#1A223B"/>
          <stop offset="100%" stop-color="#0D1222"/>
        </linearGradient>

        <linearGradient id="parmMantle" x1="0.06" y1="0.04" x2="0.94" y2="0.96">
          <stop offset="0%" stop-color="#F1EFEA"/>
          <stop offset="44%" stop-color="#CFCBD0"/>
          <stop offset="82%" stop-color="#8E92A4"/>
          <stop offset="100%" stop-color="#545A6E"/>
        </linearGradient>

        <radialGradient id="parmAura" cx="50%" cy="30%" r="48%">
          <stop offset="0%" stop-color="#6D7BB8" stop-opacity="0.4"/>
          <stop offset="56%" stop-color="#D4AF37" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#6D7BB8" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Aura serena de la capa solemne -->
      <g class="${cls('solemne')}" data-expr="solemne" data-part="aura">
        <circle cx="160" cy="128" r="112" fill="url(#parmAura)"/>
        <circle cx="160" cy="128" r="80" fill="none" stroke="#9AA8E0" stroke-opacity="0.36" stroke-width="1" stroke-dasharray="4 4"/>
      </g>

      <!-- ===== TORSO Y VESTIMENTA DE ELEA (ÍNDIGO Y MÁRMOL) ===== -->
      <g id="parm-torso">
        <path d="M24 395 L42 278 C52 242 98 222 160 222 C222 222 268 242 278 278 L296 395 Z" fill="url(#parmTunic)"/>
        <path d="M126 226 Q160 264 194 226" fill="none" stroke="#9AA8E0" stroke-opacity="0.48" stroke-width="1.6"/>
        <path d="M118 238 C130 296 126 346 112 395" stroke="#090D1A" stroke-width="3.5" fill="none" opacity="0.62"/>
        <path d="M204 240 C192 298 198 348 214 395" stroke="#090D1A" stroke-width="3.2" fill="none" opacity="0.6"/>

        <!-- Manto de mármol claro con pliegues firmes -->
        <path d="M32 395 L54 268 C65 238 98 219 133 217 C160 264 192 312 244 364 L220 395 Z" fill="url(#parmMantle)"/>
        <path d="M64 246 C94 294 128 338 176 395 L146 395 C104 342 74 298 50 268 Z" fill="#6F7487" opacity="0.4"/>
        <path d="M84 240 Q134 306 198 378" stroke="#53586B" stroke-width="2.4" fill="none" opacity="0.54"/>
        <path d="M100 230 Q148 296 212 366" stroke="#FFFFFF" stroke-width="1.5" fill="none" opacity="0.5"/>

        <!-- Cenefa geométrica índigo y oro -->
        <path d="M129 219 C155 266 187 314 239 364" stroke="#6D7BB8" stroke-width="4" fill="none" stroke-opacity="0.9"/>
        <path d="M122 223 C148 270 180 318 232 368" stroke="#D4AF37" stroke-width="1.2" fill="none" stroke-opacity="0.72" stroke-dasharray="4 3"/>

        <!-- Broche geométrico de Elea -->
        <circle cx="92" cy="242" r="10.5" fill="#171E33" stroke="#D4AF37" stroke-width="2"/>
        <polygon points="92,235 98,242 92,249 86,242" fill="none" stroke="#9AA8E0" stroke-width="1.1"/>
        <circle cx="92" cy="242" r="2.2" fill="#D4AF37"/>

        <!-- Estilo de bronce con el que traza la línea en la piedra -->
        <g transform="translate(226, 314) rotate(-24)">
          <rect x="0" y="14" width="54" height="4.5" rx="2" fill="#C9A85B" stroke="#7A6128" stroke-width="0.8"/>
          <polygon points="54,14 64,16.25 54,18.5" fill="#E8C962"/>
        </g>
      </g>

      <!-- ===== CUELLO ===== -->
      <path d="M133 192 L187 192 L194 242 Q160 262 126 242 Z" fill="#AD8362"/>
      <path d="M133 198 Q160 232 187 198 L189 224 Q160 244 131 224 Z" fill="#463022" opacity="0.56"/>

      <!-- ===== CABELLO PLATEADO ORDENADO ===== -->
      <path d="M96 126 C92 78 115 46 160 44 C205 46 228 78 224 126 C227 154 218 180 204 194 L116 194 C102 180 93 154 96 126 Z" fill="url(#parmHair)"/>

      <!-- ===== OREJAS ===== -->
      <path d="M108 128 C98 128 97 154 109 158" fill="#C29978" stroke="#7A5A42" stroke-width="1.4"/>
      <path d="M212 128 C222 128 223 154 211 158" fill="#977256" stroke="#624632" stroke-width="1.4"/>

      <!-- ===== ROSTRO SERENO Y SIMÉTRICO ===== -->
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#parmSkin)"/>
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#parmCoolRim)"/>
      <path d="M172 62 C197 68 208 88 208 124 C208 153 200 175 186 192 C178 198 175 186 181 162 C186 138 189 100 172 62 Z" fill="#5D4130" opacity="0.24"/>

      <!-- Líneas sutiles de frente serena -->
      <path d="M134 92 Q160 88 186 92" stroke="#8A664C" stroke-width="1.1" fill="none" opacity="0.44"/>

      <!-- Nariz recta clásica -->
      <path d="M159 114 L156.5 149 Q160 155 167 149" fill="none" stroke="#7E5A40" stroke-width="1.85" stroke-linecap="round"/>
      <path d="M161 115 L168 147 L160 152 Z" fill="#77543B" opacity="0.22"/>

      <!-- ===== BARBA RECORTADA Y ESCULPIDA ===== -->
      <path d="M111 151 C112 181 124 212 142 228 C152 236 168 236 178 228 C196 212 208 181 209 151 C202 165 191 172 180 173 C172 166 148 166 140 173 C129 172 118 165 111 151 Z" fill="url(#parmBeard)"/>
      <path d="M132 182 Q138 206 148 224 M153 186 Q156 210 160 230" stroke="#F1F4FA" stroke-width="1.2" fill="none" opacity="0.52"/>
      <path d="M171 186 Q169 209 165 228 M186 181 Q180 204 172 223" stroke="#3F4759" stroke-width="1.2" fill="none" opacity="0.48"/>

      <!-- Cabello frontal sobrio con diadema/cinta discreta -->
      <path d="M103 121 C102 86 117 58 148 51 C168 47 194 54 209 75 C218 89 218 109 216 121 C209 101 197 82 179 75 C164 70 147 72 133 79 C120 86 110 102 103 121 Z" fill="url(#parmHair)"/>
      <path d="M108 92 Q160 72 212 92" stroke="#6D7BB8" stroke-width="2.4" fill="none" stroke-opacity="0.72"/>
      <path d="M110 90 Q160 70 210 90" stroke="#D4AF37" stroke-width="0.9" fill="none" stroke-opacity="0.58"/>

      <!-- ===== 5 CAPAS DE EXPRESIÓN CON data-expr ===== -->
      <g class="${cls('serio')}" data-expr="serio">
        <path d="M123 116 Q138 113 150 116" stroke="#4D5669" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 116 Q182 113 197 116" stroke="#4D5669" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 124 150 129 Q138 134 127 129 Z" fill="#F4F2EC"/>
        <circle cx="138" cy="129" r="4" fill="#3C465A"/>
        <circle cx="138" cy="129" r="2" fill="#10131A"/>
        <circle cx="136.6" cy="127.6" r="1.2" fill="#EEF3FF"/>
        <path d="M126 129 Q138 123 151 129" stroke="#3D3028" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 124 193 129 Q182 134 170 129 Z" fill="#F0EEE8"/>
        <circle cx="182" cy="129" r="4" fill="#3C465A"/>
        <circle cx="182" cy="129" r="2" fill="#10131A"/>
        <circle cx="180.6" cy="127.6" r="1.2" fill="#EEF3FF"/>
        <path d="M169 129 Q182 123 194 129" stroke="#3D3028" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172 160 169 Q149 172 138 168 Z" fill="url(#parmBeard)"/>
        <path d="M148 175 Q160 175.5 172 175" stroke="#6E4E3D" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('reflexivo')}" data-expr="reflexivo">
        <path d="M123 118 Q137 112 150 115" stroke="#535D70" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q183 112 197 118" stroke="#535D70" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 125 150 130 Q138 134.5 127 130 Z" fill="#F4F2EC"/>
        <circle cx="140.2" cy="128.4" r="3.9" fill="#3C465A"/>
        <circle cx="140.2" cy="128.4" r="1.9" fill="#10131A"/>
        <circle cx="139" cy="127" r="1.15" fill="#EEF3FF"/>
        <path d="M126 129 Q138 124 151 130" stroke="#3D3028" stroke-width="1.8" fill="none"/>

        <path d="M170 130 Q182 125 193 130 Q182 134.5 170 130 Z" fill="#F0EEE8"/>
        <circle cx="184.2" cy="128.4" r="3.9" fill="#3C465A"/>
        <circle cx="184.2" cy="128.4" r="1.9" fill="#10131A"/>
        <circle cx="183" cy="127" r="1.15" fill="#EEF3FF"/>
        <path d="M169 130 Q182 124 194 129" stroke="#3D3028" stroke-width="1.8" fill="none"/>

        <path d="M138 169 Q149 161 160 165 Q171 161 182 169 Q171 173 160 170 Q149 173 138 169 Z" fill="url(#parmBeard)"/>
        <path d="M150 176 Q160 173.5 170 176" stroke="#6E4E3D" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('divertido')}" data-expr="divertido">
        <path d="M122 115 Q138 109 150 115" stroke="#535D70" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 109 198 115" stroke="#535D70" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123 150 129 Q138 132.8 127 129 Z" fill="#F4F2EC"/>
        <circle cx="138" cy="128.6" r="3.9" fill="#3C465A"/>
        <circle cx="138" cy="128.6" r="1.9" fill="#10131A"/>
        <circle cx="136.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M126 129 Q138 122 151 129" stroke="#3D3028" stroke-width="1.8" fill="none"/>

        <path d="M170 129 Q182 123 193 129 Q182 132.8 170 129 Z" fill="#F0EEE8"/>
        <circle cx="182" cy="128.6" r="3.9" fill="#3C465A"/>
        <circle cx="182" cy="128.6" r="1.9" fill="#10131A"/>
        <circle cx="180.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M169 129 Q182 122 194 129" stroke="#3D3028" stroke-width="1.8" fill="none"/>

        <path d="M137 167 Q149 159 160 163 Q171 159 183 167 Q171 171 160 168 Q149 171 137 167 Z" fill="url(#parmBeard)"/>
        <path d="M146 173 Q160 181 174 173" stroke="#6E4E3D" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('desafiante')}" data-expr="desafiante">
        <path d="M122 114 Q138 114 152 120" stroke="#424B5E" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M168 119 Q183 109 198 113" stroke="#424B5E" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 126 150 130 Q138 133.8 127 130 Z" fill="#F4F2EC"/>
        <circle cx="138" cy="129.6" r="3.9" fill="#313A4D"/>
        <circle cx="138" cy="129.6" r="1.9" fill="#0E1118"/>
        <circle cx="136.8" cy="128.2" r="1.3" fill="#D5DEFF"/>
        <path d="M126 129 Q138 125.5 151 130" stroke="#362A23" stroke-width="2.1" fill="none"/>

        <path d="M170 129 Q182 124.5 193 129 Q182 133.8 170 129 Z" fill="#F0EEE8"/>
        <circle cx="182" cy="129.2" r="4" fill="#313A4D"/>
        <circle cx="182" cy="129.2" r="2" fill="#0E1118"/>
        <circle cx="180.8" cy="127.8" r="1.3" fill="#D5DEFF"/>
        <path d="M169 129 Q182 123.5 194 128.5" stroke="#362A23" stroke-width="2.1" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 167 Q171 172 160 169.5 Q149 172 138 168 Z" fill="url(#parmBeard)"/>
        <path d="M148 176 Q161 177 175 172" stroke="#6E4E3D" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('solemne')}" data-expr="solemne" data-part="face">
        <path d="M122 115 Q138 111 150 115" stroke="#586278" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 111 198 115" stroke="#586278" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123.5 150 129 Q138 134.8 127 129 Z" fill="#F8F6F0"/>
        <circle cx="138" cy="129" r="4.3" fill="#3C465A"/>
        <circle cx="138" cy="129" r="2.1" fill="#10131A"/>
        <circle cx="136.5" cy="127.3" r="1.45" fill="#FFF3C8"/>
        <path d="M126 129 Q138 122.8 151 129" stroke="#3D3028" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 123.5 193 129 Q182 134.8 170 129 Z" fill="#F4F1EA"/>
        <circle cx="182" cy="129" r="4.3" fill="#3C465A"/>
        <circle cx="182" cy="129" r="2.1" fill="#10131A"/>
        <circle cx="180.5" cy="127.3" r="1.45" fill="#FFF3C8"/>
        <path d="M169 129 Q182 122.8 194 129" stroke="#3D3028" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172.5 160 169.5 Q149 172.5 138 168 Z" fill="url(#parmBeard)"/>
        <path d="M147 175.5 Q160 178.5 173 175.5" stroke="#6E4E3D" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

/* ==================== RETRATO ILUSTRADO DE MEDIO CUERPO: ANAXIMANDRO DE MILETO ==================== */

function buildAnaximandroSvg(activeExpression = 'serio') {
  const expr = VALID_TALES_EXPRESSIONS.includes(activeExpression) ? activeExpression : 'serio';
  const cls = (name) => `expr-layer${expr === name ? ' is-active' : ''}`;

  return `
    <svg class="portrait-idle" viewBox="0 0 320 395" xmlns="http://www.w3.org/2000/svg" data-character="anaximandro" role="img" aria-label="Retrato ilustrado de medio cuerpo de Anaximandro de Mileto">
      <defs>
        <linearGradient id="anaxSkin" x1="0.08" y1="0.06" x2="0.92" y2="0.92">
          <stop offset="0%" stop-color="#EAC5A3"/>
          <stop offset="42%" stop-color="#CC9D77"/>
          <stop offset="80%" stop-color="#9A6E4D"/>
          <stop offset="100%" stop-color="#6B4A33"/>
        </linearGradient>

        <radialGradient id="anaxTealRim" cx="16%" cy="38%" r="54%">
          <stop offset="0%" stop-color="#B8F0E4" stop-opacity="0.34"/>
          <stop offset="60%" stop-color="#3A9D8F" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#112428" stop-opacity="0.22"/>
        </radialGradient>

        <linearGradient id="anaxHair" x1="0.14" y1="0" x2="0.86" y2="1">
          <stop offset="0%" stop-color="#766E6A"/>
          <stop offset="40%" stop-color="#4E4847"/>
          <stop offset="80%" stop-color="#2C2A2E"/>
          <stop offset="100%" stop-color="#19191E"/>
        </linearGradient>

        <linearGradient id="anaxBeard" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#6A6361"/>
          <stop offset="48%" stop-color="#413D3F"/>
          <stop offset="100%" stop-color="#212026"/>
        </linearGradient>

        <linearGradient id="anaxTunic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E3038"/>
          <stop offset="50%" stop-color="#132128"/>
          <stop offset="100%" stop-color="#0A1318"/>
        </linearGradient>

        <linearGradient id="anaxMantle" x1="0.06" y1="0.04" x2="0.94" y2="0.96">
          <stop offset="0%" stop-color="#48A99B"/>
          <stop offset="42%" stop-color="#2E7D73"/>
          <stop offset="82%" stop-color="#1D5450"/>
          <stop offset="100%" stop-color="#113433"/>
        </linearGradient>

        <radialGradient id="anaxAura" cx="50%" cy="30%" r="48%">
          <stop offset="0%" stop-color="#3A9D8F" stop-opacity="0.4"/>
          <stop offset="56%" stop-color="#D4AF37" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#3A9D8F" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Aura cósmica de la capa solemne -->
      <g class="${cls('solemne')}" data-expr="solemne" data-part="aura">
        <circle cx="160" cy="128" r="112" fill="url(#anaxAura)"/>
        <circle cx="160" cy="128" r="80" fill="none" stroke="#6BD4C4" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="3 5"/>
      </g>

      <!-- ===== TORSO Y VESTIMENTA DE MILETO (VERDE JADE Y PIZARRA) ===== -->
      <g id="anax-torso">
        <path d="M24 395 L42 278 C52 242 98 222 160 222 C222 222 268 242 278 278 L296 395 Z" fill="url(#anaxTunic)"/>
        <path d="M126 226 Q160 264 194 226" fill="none" stroke="#6BD4C4" stroke-opacity="0.46" stroke-width="1.6"/>
        <path d="M118 238 C130 296 126 346 112 395" stroke="#081014" stroke-width="3.5" fill="none" opacity="0.62"/>
        <path d="M204 240 C192 298 198 348 214 395" stroke="#081014" stroke-width="3.2" fill="none" opacity="0.6"/>

        <!-- Manto jade profundo con pliegues limpios -->
        <path d="M32 395 L54 268 C65 238 98 219 133 217 C160 264 192 312 244 364 L220 395 Z" fill="url(#anaxMantle)"/>
        <path d="M64 246 C94 294 128 338 176 395 L146 395 C104 342 74 298 50 268 Z" fill="#143D3A" opacity="0.46"/>
        <path d="M84 240 Q134 306 198 378" stroke="#0E2E2D" stroke-width="2.4" fill="none" opacity="0.58"/>
        <path d="M100 230 Q148 296 212 366" stroke="#9BEAD9" stroke-width="1.4" fill="none" opacity="0.42"/>

        <!-- Cenefa dorada -->
        <path d="M129 219 C155 266 187 314 239 364" stroke="#D4AF37" stroke-width="3.4" fill="none" stroke-opacity="0.88"/>

        <!-- Broche astronómico con anillos concéntricos -->
        <circle cx="92" cy="242" r="10.5" fill="#102026" stroke="#D4AF37" stroke-width="2"/>
        <circle cx="92" cy="242" r="5.5" fill="none" stroke="#6BD4C4" stroke-width="1"/>
        <circle cx="92" cy="242" r="2.2" fill="#D4AF37"/>

        <!-- Tablilla / disco cartográfico de Anaximandro -->
        <g transform="translate(216, 308) rotate(-10)">
          <circle cx="28" cy="26" r="22" fill="#D4C7AE" stroke="#857458" stroke-width="1.4"/>
          <circle cx="28" cy="26" r="16" fill="none" stroke="#2D6E67" stroke-width="1" stroke-dasharray="3 2"/>
          <line x1="12" y1="26" x2="44" y2="26" stroke="#2D6E67" stroke-width="0.9"/>
          <line x1="28" y1="10" x2="28" y2="42" stroke="#2D6E67" stroke-width="0.9"/>
          <circle cx="28" cy="26" r="2.2" fill="#D4AF37"/>
        </g>
      </g>

      <!-- ===== CUELLO ===== -->
      <path d="M133 192 L187 192 L194 242 Q160 262 126 242 Z" fill="#A77A59"/>
      <path d="M133 198 Q160 232 187 198 L189 224 Q160 244 131 224 Z" fill="#422B1D" opacity="0.58"/>

      <!-- ===== CABELLO CASTAÑO CANOSO ===== -->
      <path d="M96 126 C92 78 115 46 160 44 C205 46 228 78 224 126 C227 154 218 180 204 194 L116 194 C102 180 93 154 96 126 Z" fill="url(#anaxHair)"/>

      <!-- ===== OREJAS ===== -->
      <path d="M108 128 C98 128 97 154 109 158" fill="#BF916D" stroke="#75523A" stroke-width="1.4"/>
      <path d="M212 128 C222 128 223 154 211 158" fill="#92694C" stroke="#5E402D" stroke-width="1.4"/>

      <!-- ===== ROSTRO ATENTO Y EQUILIBRADO ===== -->
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#anaxSkin)"/>
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#anaxTealRim)"/>
      <path d="M172 62 C197 68 208 88 208 124 C208 153 200 175 186 192 C178 198 175 186 181 162 C186 138 189 100 172 62 Z" fill="#5A3C28" opacity="0.25"/>

      <!-- Nariz definida -->
      <path d="M159 114 L156 149 Q160 155 167 149" fill="none" stroke="#7A5238" stroke-width="1.85" stroke-linecap="round"/>
      <path d="M161 115 L168 147 L160 152 Z" fill="#754E35" opacity="0.23"/>

      <!-- ===== BARBA CUIDADA CON VETAS GRISES ===== -->
      <path d="M111 151 C112 182 123 214 142 231 C152 240 168 240 178 231 C197 214 208 182 209 151 C202 165 191 172 180 173 C172 166 148 166 140 173 C129 172 118 165 111 151 Z" fill="url(#anaxBeard)"/>
      <path d="M133 182 Q138 208 148 227 M153 186 Q156 212 160 233" stroke="#9EA2A8" stroke-width="1.2" fill="none" opacity="0.46"/>
      <path d="M171 186 Q169 210 165 231 M186 181 Q180 205 172 225" stroke="#222126" stroke-width="1.2" fill="none" opacity="0.5"/>

      <!-- Cabello frontal con mechones plateados en las sienes -->
      <path d="M103 121 C102 86 117 58 148 51 C168 47 195 54 209 75 C218 89 218 109 216 121 C209 101 197 82 179 75 C164 70 147 72 133 79 C120 86 110 102 103 121 Z" fill="url(#anaxHair)"/>
      <path d="M111 101 Q117 88 127 81 M205 97 Q200 86 191 80" stroke="#BCC2C9" stroke-width="1.5" fill="none" opacity="0.52"/>

      <!-- ===== 5 CAPAS DE EXPRESIÓN CON data-expr ===== -->
      <g class="${cls('serio')}" data-expr="serio">
        <path d="M123 116 Q138 113 150 116" stroke="#363234" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M170 116 Q182 113 197 116" stroke="#363234" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 124 150 129 Q138 134 127 129 Z" fill="#F4F1E8"/>
        <circle cx="138" cy="129" r="4" fill="#324646"/>
        <circle cx="138" cy="129" r="2" fill="#0F1414"/>
        <circle cx="136.6" cy="127.6" r="1.2" fill="#E8FFF8"/>
        <path d="M126 129 Q138 123 151 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 124 193 129 Q182 134 170 129 Z" fill="#F0ECE2"/>
        <circle cx="182" cy="129" r="4" fill="#324646"/>
        <circle cx="182" cy="129" r="2" fill="#0F1414"/>
        <circle cx="180.6" cy="127.6" r="1.2" fill="#E8FFF8"/>
        <path d="M169 129 Q182 123 194 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172 160 169 Q149 172 138 168 Z" fill="url(#anaxBeard)"/>
        <path d="M148 175 Q160 175.5 172 175" stroke="#6B4836" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('reflexivo')}" data-expr="reflexivo">
        <path d="M123 118 Q137 112 150 115" stroke="#3A3638" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q183 112 197 118" stroke="#3A3638" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 125 150 130 Q138 134.5 127 130 Z" fill="#F4F1E8"/>
        <circle cx="140.2" cy="128.4" r="3.9" fill="#324646"/>
        <circle cx="140.2" cy="128.4" r="1.9" fill="#0F1414"/>
        <circle cx="139" cy="127" r="1.15" fill="#E8FFF8"/>
        <path d="M126 129 Q138 124 151 130" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M170 130 Q182 125 193 130 Q182 134.5 170 130 Z" fill="#F0ECE2"/>
        <circle cx="184.2" cy="128.4" r="3.9" fill="#324646"/>
        <circle cx="184.2" cy="128.4" r="1.9" fill="#0F1414"/>
        <circle cx="183" cy="127" r="1.15" fill="#E8FFF8"/>
        <path d="M169 130 Q182 124 194 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M138 169 Q149 161 160 165 Q171 161 182 169 Q171 173 160 170 Q149 173 138 169 Z" fill="url(#anaxBeard)"/>
        <path d="M150 176 Q160 173.5 170 176" stroke="#6B4836" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('divertido')}" data-expr="divertido">
        <path d="M122 115 Q138 109 150 115" stroke="#3A3638" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 109 198 115" stroke="#3A3638" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123 150 129 Q138 132.8 127 129 Z" fill="#F4F1E8"/>
        <circle cx="138" cy="128.6" r="3.9" fill="#324646"/>
        <circle cx="138" cy="128.6" r="1.9" fill="#0F1414"/>
        <circle cx="136.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M126 129 Q138 122 151 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M170 129 Q182 123 193 129 Q182 132.8 170 129 Z" fill="#F0ECE2"/>
        <circle cx="182" cy="128.6" r="3.9" fill="#324646"/>
        <circle cx="182" cy="128.6" r="1.9" fill="#0F1414"/>
        <circle cx="180.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M169 129 Q182 122 194 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M137 167 Q149 159 160 163 Q171 159 183 167 Q171 171 160 168 Q149 171 137 167 Z" fill="url(#anaxBeard)"/>
        <path d="M145 173 Q160 182 175 173" stroke="#6B4836" stroke-width="2.15" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('desafiante')}" data-expr="desafiante">
        <path d="M122 114 Q138 114 152 120" stroke="#2D2A2C" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M168 119 Q183 109 198 113" stroke="#2D2A2C" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 126 150 130 Q138 133.8 127 130 Z" fill="#F4F1E8"/>
        <circle cx="138" cy="129.6" r="3.9" fill="#273A3A"/>
        <circle cx="138" cy="129.6" r="1.9" fill="#0D1212"/>
        <circle cx="136.8" cy="128.2" r="1.3" fill="#B8F0E4"/>
        <path d="M126 129 Q138 125.5 151 130" stroke="#322319" stroke-width="2.1" fill="none"/>

        <path d="M170 129 Q182 124.5 193 129 Q182 133.8 170 129 Z" fill="#F0ECE2"/>
        <circle cx="182" cy="129.2" r="4" fill="#273A3A"/>
        <circle cx="182" cy="129.2" r="2" fill="#0D1212"/>
        <circle cx="180.8" cy="127.8" r="1.3" fill="#B8F0E4"/>
        <path d="M169 129 Q182 123.5 194 128.5" stroke="#322319" stroke-width="2.1" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 167 Q171 172 160 169.5 Q149 172 138 168 Z" fill="url(#anaxBeard)"/>
        <path d="M148 176 Q161 177 175 172" stroke="#6B4836" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('solemne')}" data-expr="solemne" data-part="face">
        <path d="M122 115 Q138 111 150 115" stroke="#3F3B3D" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 111 198 115" stroke="#3F3B3D" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123.5 150 129 Q138 134.8 127 129 Z" fill="#F8F5EC"/>
        <circle cx="138" cy="129" r="4.3" fill="#324646"/>
        <circle cx="138" cy="129" r="2.1" fill="#0F1414"/>
        <circle cx="136.5" cy="127.3" r="1.45" fill="#FFF2C2"/>
        <path d="M126 129 Q138 122.8 151 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 123.5 193 129 Q182 134.8 170 129 Z" fill="#F4F0E6"/>
        <circle cx="182" cy="129" r="4.3" fill="#324646"/>
        <circle cx="182" cy="129" r="2.1" fill="#0F1414"/>
        <circle cx="180.5" cy="127.3" r="1.45" fill="#FFF2C2"/>
        <path d="M169 129 Q182 122.8 194 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172.5 160 169.5 Q149 172.5 138 168 Z" fill="url(#anaxBeard)"/>
        <path d="M147 175.5 Q160 178.5 173 175.5" stroke="#6B4836" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

/* ==================== RETRATO ILUSTRADO DE MEDIO CUERPO: ANAXÍMENES DE MILETO ==================== */

function buildAnaximenesSvg(activeExpression = 'serio') {
  const expr = VALID_TALES_EXPRESSIONS.includes(activeExpression) ? activeExpression : 'serio';
  const cls = (name) => `expr-layer${expr === name ? ' is-active' : ''}`;

  return `
    <svg class="portrait-idle" viewBox="0 0 320 395" xmlns="http://www.w3.org/2000/svg" data-character="anaximenes" role="img" aria-label="Retrato ilustrado de medio cuerpo de Anaxímenes de Mileto">
      <defs>
        <linearGradient id="anaxmSkin" x1="0.08" y1="0.06" x2="0.92" y2="0.92">
          <stop offset="0%" stop-color="#EFCBA9"/>
          <stop offset="42%" stop-color="#D4A57F"/>
          <stop offset="80%" stop-color="#A37655"/>
          <stop offset="100%" stop-color="#745138"/>
        </linearGradient>

        <radialGradient id="anaxmSkyRim" cx="16%" cy="34%" r="54%">
          <stop offset="0%" stop-color="#D9F0FF" stop-opacity="0.36"/>
          <stop offset="60%" stop-color="#5FA8D3" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#112236" stop-opacity="0.2"/>
        </radialGradient>

        <linearGradient id="anaxmHair" x1="0.14" y1="0" x2="0.86" y2="1">
          <stop offset="0%" stop-color="#6B5141"/>
          <stop offset="42%" stop-color="#4A382E"/>
          <stop offset="82%" stop-color="#2B211E"/>
          <stop offset="100%" stop-color="#191415"/>
        </linearGradient>

        <linearGradient id="anaxmBeard" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#5E4739"/>
          <stop offset="50%" stop-color="#3C2D26"/>
          <stop offset="100%" stop-color="#201918"/>
        </linearGradient>

        <linearGradient id="anaxmTunic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#21354C"/>
          <stop offset="50%" stop-color="#142336"/>
          <stop offset="100%" stop-color="#0B1422"/>
        </linearGradient>

        <linearGradient id="anaxmMantle" x1="0.06" y1="0.04" x2="0.94" y2="0.96">
          <stop offset="0%" stop-color="#76BCE3"/>
          <stop offset="44%" stop-color="#4D8FB8"/>
          <stop offset="82%" stop-color="#2E5F82"/>
          <stop offset="100%" stop-color="#1B3B54"/>
        </linearGradient>

        <radialGradient id="anaxmAura" cx="50%" cy="30%" r="48%">
          <stop offset="0%" stop-color="#5FA8D3" stop-opacity="0.42"/>
          <stop offset="56%" stop-color="#D4AF37" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#5FA8D3" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Aura celeste de la capa solemne -->
      <g class="${cls('solemne')}" data-expr="solemne" data-part="aura">
        <circle cx="160" cy="128" r="112" fill="url(#anaxmAura)"/>
        <circle cx="160" cy="128" r="80" fill="none" stroke="#9BD4F2" stroke-opacity="0.36" stroke-width="1" stroke-dasharray="4 5"/>
      </g>

      <!-- ===== TORSO Y VESTIMENTA DE MILETO (AZUL AIRE Y MARINO) ===== -->
      <g id="anaxm-torso">
        <path d="M24 395 L42 278 C52 242 98 222 160 222 C222 222 268 242 278 278 L296 395 Z" fill="url(#anaxmTunic)"/>
        <path d="M126 226 Q160 264 194 226" fill="none" stroke="#9BD4F2" stroke-opacity="0.48" stroke-width="1.6"/>
        <path d="M118 238 C130 296 126 346 112 395" stroke="#08101C" stroke-width="3.5" fill="none" opacity="0.62"/>
        <path d="M204 240 C192 298 198 348 214 395" stroke="#08101C" stroke-width="3.2" fill="none" opacity="0.6"/>

        <!-- Manto azul celeste ligero con pliegues movidos por la brisa -->
        <path d="M32 395 L54 268 C65 238 98 219 133 217 C160 264 192 312 244 364 L220 395 Z" fill="url(#anaxmMantle)"/>
        <path d="M64 246 C94 294 128 338 176 395 L146 395 C104 342 74 298 50 268 Z" fill="#1F4A69" opacity="0.44"/>
        <path d="M84 240 Q134 306 198 378" stroke="#163752" stroke-width="2.4" fill="none" opacity="0.54"/>
        <path d="M100 230 Q148 296 212 366" stroke="#D2EEFC" stroke-width="1.5" fill="none" opacity="0.46"/>

        <!-- Cenefa dorada y plateada -->
        <path d="M129 219 C155 266 187 314 239 364" stroke="#D4AF37" stroke-width="3.2" fill="none" stroke-opacity="0.88"/>

        <!-- Broche de espiral de viento -->
        <circle cx="92" cy="242" r="10.5" fill="#122233" stroke="#D4AF37" stroke-width="2"/>
        <path d="M87 243 Q92 237 97 241 Q95 246 91 244" fill="none" stroke="#9BD4F2" stroke-width="1.3" stroke-linecap="round"/>

        <!-- Pergamino ligero de notas meteorológicas -->
        <g transform="translate(216, 316) rotate(-8)">
          <rect x="0" y="14" width="56" height="14" rx="5" fill="#EAE2D2" stroke="#8C7E66" stroke-width="1.1"/>
          <line x1="16" y1="14" x2="16" y2="28" stroke="#5FA8D3" stroke-width="2.2"/>
          <line x1="38" y1="14" x2="38" y2="28" stroke="#D4AF37" stroke-width="1.8"/>
        </g>
      </g>

      <!-- ===== CUELLO ===== -->
      <path d="M133 192 L187 192 L194 242 Q160 262 126 242 Z" fill="#B28463"/>
      <path d="M133 198 Q160 232 187 198 L189 224 Q160 244 131 224 Z" fill="#462E20" opacity="0.54"/>

      <!-- ===== CABELLO CASTAÑO ONDULADO POR LA BRISA ===== -->
      <path d="M95 126 C91 77 115 46 160 44 C205 46 229 77 225 126 C228 153 219 178 205 192 L115 192 C101 178 92 153 95 126 Z" fill="url(#anaxmHair)"/>

      <!-- ===== OREJAS ===== -->
      <path d="M108 128 C98 128 97 154 109 158" fill="#C79976" stroke="#7A563E" stroke-width="1.4"/>
      <path d="M212 128 C222 128 223 154 211 158" fill="#9A7154" stroke="#624430" stroke-width="1.4"/>

      <!-- ===== ROSTRO DESPEJADO Y CERCANO ===== -->
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#anaxmSkin)"/>
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#anaxmSkyRim)"/>
      <path d="M172 62 C197 68 208 88 208 124 C208 153 200 175 186 192 C178 198 175 186 181 162 C186 138 189 100 172 62 Z" fill="#5D3E2A" opacity="0.22"/>

      <!-- Nariz recta -->
      <path d="M159 114 L156.5 149 Q160 155 167 149" fill="none" stroke="#80573D" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M161 115 L168 147 L160 152 Z" fill="#7A5239" opacity="0.22"/>

      <!-- ===== BARBA CORTA Y CUIDADA ===== -->
      <path d="M112 152 C113 180 125 208 143 224 C152 232 168 232 177 224 C195 208 207 180 208 152 C201 165 191 172 180 173 C172 166 148 166 140 173 C129 172 119 165 112 152 Z" fill="url(#anaxmBeard)"/>
      <path d="M136 182 Q141 204 150 221 M155 186 Q158 208 160 226" stroke="#806757" stroke-width="1.15" fill="none" opacity="0.46"/>

      <!-- Cabello frontal con mechón ligero al viento -->
      <path d="M103 121 C102 86 117 58 148 51 C168 47 195 54 209 75 C218 89 218 109 216 121 C209 101 197 82 179 75 C164 70 147 72 133 79 C120 86 110 102 103 121 Z" fill="url(#anaxmHair)"/>
      <path d="M124 67 Q154 55 186 67" stroke="#9B7E68" stroke-width="1.35" fill="none" opacity="0.48"/>

      <!-- ===== 5 CAPAS DE EXPRESIÓN CON data-expr ===== -->
      <g class="${cls('serio')}" data-expr="serio">
        <path d="M123 116 Q138 113 150 116" stroke="#3B2C24" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 116 Q182 113 197 116" stroke="#3B2C24" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 124 150 129 Q138 134 127 129 Z" fill="#F6F3EC"/>
        <circle cx="138" cy="129" r="4" fill="#325066"/>
        <circle cx="138" cy="129" r="2" fill="#0F171F"/>
        <circle cx="136.6" cy="127.6" r="1.25" fill="#F0FAFF"/>
        <path d="M126 129 Q138 123 151 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 124 193 129 Q182 134 170 129 Z" fill="#F2EFE8"/>
        <circle cx="182" cy="129" r="4" fill="#325066"/>
        <circle cx="182" cy="129" r="2" fill="#0F171F"/>
        <circle cx="180.6" cy="127.6" r="1.25" fill="#F0FAFF"/>
        <path d="M169 129 Q182 123 194 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172 160 169 Q149 172 138 168 Z" fill="url(#anaxmBeard)"/>
        <path d="M148 175 Q160 175.8 172 175" stroke="#6E4B39" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('reflexivo')}" data-expr="reflexivo">
        <path d="M123 118 Q137 112 150 115" stroke="#3F3027" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q183 112 197 118" stroke="#3F3027" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 125 150 130 Q138 134.5 127 130 Z" fill="#F6F3EC"/>
        <circle cx="140.2" cy="128.4" r="3.9" fill="#325066"/>
        <circle cx="140.2" cy="128.4" r="1.9" fill="#0F171F"/>
        <circle cx="139" cy="127" r="1.15" fill="#F0FAFF"/>
        <path d="M126 129 Q138 124 151 130" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M170 130 Q182 125 193 130 Q182 134.5 170 130 Z" fill="#F2EFE8"/>
        <circle cx="184.2" cy="128.4" r="3.9" fill="#325066"/>
        <circle cx="184.2" cy="128.4" r="1.9" fill="#0F171F"/>
        <circle cx="183" cy="127" r="1.15" fill="#F0FAFF"/>
        <path d="M169 130 Q182 124 194 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M138 169 Q149 161 160 165 Q171 161 182 169 Q171 173 160 170 Q149 173 138 169 Z" fill="url(#anaxmBeard)"/>
        <path d="M150 176 Q160 173.5 170 176" stroke="#6E4B39" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('divertido')}" data-expr="divertido">
        <path d="M122 115 Q138 109 150 115" stroke="#3F3027" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 109 198 115" stroke="#3F3027" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123 150 129 Q138 132.8 127 129 Z" fill="#F6F3EC"/>
        <circle cx="138" cy="128.6" r="3.9" fill="#325066"/>
        <circle cx="138" cy="128.6" r="1.9" fill="#0F171F"/>
        <circle cx="136.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M126 129 Q138 122 151 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M170 129 Q182 123 193 129 Q182 132.8 170 129 Z" fill="#F2EFE8"/>
        <circle cx="182" cy="128.6" r="3.9" fill="#325066"/>
        <circle cx="182" cy="128.6" r="1.9" fill="#0F171F"/>
        <circle cx="180.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M169 129 Q182 122 194 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M137 167 Q149 159 160 163 Q171 159 183 167 Q171 171 160 168 Q149 171 137 167 Z" fill="url(#anaxmBeard)"/>
        <path d="M144 172.5 Q160 183 176 172.5" stroke="#6E4B39" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('desafiante')}" data-expr="desafiante">
        <path d="M122 114 Q138 114 152 120" stroke="#30231C" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M168 119 Q183 109 198 113" stroke="#30231C" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 126 150 130 Q138 133.8 127 130 Z" fill="#F6F3EC"/>
        <circle cx="138" cy="129.6" r="3.9" fill="#284256"/>
        <circle cx="138" cy="129.6" r="1.9" fill="#0C131A"/>
        <circle cx="136.8" cy="128.2" r="1.3" fill="#C8EAFF"/>
        <path d="M126 129 Q138 125.5 151 130" stroke="#322319" stroke-width="2.1" fill="none"/>

        <path d="M170 129 Q182 124.5 193 129 Q182 133.8 170 129 Z" fill="#F2EFE8"/>
        <circle cx="182" cy="129.2" r="4" fill="#284256"/>
        <circle cx="182" cy="129.2" r="2" fill="#0C131A"/>
        <circle cx="180.8" cy="127.8" r="1.3" fill="#C8EAFF"/>
        <path d="M169 129 Q182 123.5 194 128.5" stroke="#322319" stroke-width="2.1" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 167 Q171 172 160 169.5 Q149 172 138 168 Z" fill="url(#anaxmBeard)"/>
        <path d="M148 176 Q161 177 175 172" stroke="#6E4B39" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('solemne')}" data-expr="solemne" data-part="face">
        <path d="M122 115 Q138 111 150 115" stroke="#42332A" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 111 198 115" stroke="#42332A" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123.5 150 129 Q138 134.8 127 129 Z" fill="#FAF7F0"/>
        <circle cx="138" cy="129" r="4.3" fill="#325066"/>
        <circle cx="138" cy="129" r="2.1" fill="#0F171F"/>
        <circle cx="136.5" cy="127.3" r="1.45" fill="#FFF3C8"/>
        <path d="M126 129 Q138 122.8 151 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 123.5 193 129 Q182 134.8 170 129 Z" fill="#F5F2EA"/>
        <circle cx="182" cy="129" r="4.3" fill="#325066"/>
        <circle cx="182" cy="129" r="2.1" fill="#0F171F"/>
        <circle cx="180.5" cy="127.3" r="1.45" fill="#FFF3C8"/>
        <path d="M169 129 Q182 122.8 194 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172.5 160 169.5 Q149 172.5 138 168 Z" fill="url(#anaxmBeard)"/>
        <path d="M147 175.5 Q160 178.8 173 175.5" stroke="#6E4B39" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

/* ==================== RETRATO ILUSTRADO DE MEDIO CUERPO: PITÁGORAS DE SAMOS ==================== */

function buildPitagorasSvg(activeExpression = 'serio') {
  const expr = VALID_TALES_EXPRESSIONS.includes(activeExpression) ? activeExpression : 'serio';
  const cls = (name) => `expr-layer${expr === name ? ' is-active' : ''}`;

  return `
    <svg class="portrait-idle" viewBox="0 0 320 395" xmlns="http://www.w3.org/2000/svg" data-character="pitagoras" role="img" aria-label="Retrato ilustrado de medio cuerpo de Pitágoras de Samos">
      <defs>
        <linearGradient id="pitSkin" x1="0.08" y1="0.06" x2="0.92" y2="0.92">
          <stop offset="0%" stop-color="#ECC7A4"/>
          <stop offset="42%" stop-color="#CE9E77"/>
          <stop offset="80%" stop-color="#9B6F4E"/>
          <stop offset="100%" stop-color="#6C4B33"/>
        </linearGradient>

        <radialGradient id="pitGoldRim" cx="16%" cy="34%" r="54%">
          <stop offset="0%" stop-color="#FFF0C0" stop-opacity="0.38"/>
          <stop offset="60%" stop-color="#C99A2E" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#1C1928" stop-opacity="0.22"/>
        </radialGradient>

        <linearGradient id="pitHair" x1="0.14" y1="0" x2="0.86" y2="1">
          <stop offset="0%" stop-color="#5E4A3E"/>
          <stop offset="42%" stop-color="#3C2F2B"/>
          <stop offset="82%" stop-color="#221C1E"/>
          <stop offset="100%" stop-color="#131015"/>
        </linearGradient>

        <linearGradient id="pitBeard" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#564439"/>
          <stop offset="50%" stop-color="#342A27"/>
          <stop offset="100%" stop-color="#1A1619"/>
        </linearGradient>

        <linearGradient id="pitTunic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2D273D"/>
          <stop offset="50%" stop-color="#1C1829"/>
          <stop offset="100%" stop-color="#0F0D18"/>
        </linearGradient>

        <linearGradient id="pitMantle" x1="0.06" y1="0.04" x2="0.94" y2="0.96">
          <stop offset="0%" stop-color="#E4B852"/>
          <stop offset="44%" stop-color="#B98B28"/>
          <stop offset="82%" stop-color="#7D5B1A"/>
          <stop offset="100%" stop-color="#4A3611"/>
        </linearGradient>

        <radialGradient id="pitAura" cx="50%" cy="30%" r="48%">
          <stop offset="0%" stop-color="#C99A2E" stop-opacity="0.44"/>
          <stop offset="56%" stop-color="#E8C962" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#C99A2E" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Aura armónica de la capa solemne -->
      <g class="${cls('solemne')}" data-expr="solemne" data-part="aura">
        <circle cx="160" cy="128" r="112" fill="url(#pitAura)"/>
        <polygon points="160,44 232,170 88,170" fill="none" stroke="#E8C962" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="4 4"/>
      </g>

      <!-- ===== TORSO Y VESTIMENTA DE SAMOS (ORO ÁUREO Y PÚRPURA OSCURO) ===== -->
      <g id="pit-torso">
        <path d="M24 395 L42 278 C52 242 98 222 160 222 C222 222 268 242 278 278 L296 395 Z" fill="url(#pitTunic)"/>
        <path d="M126 226 Q160 264 194 226" fill="none" stroke="#E8C962" stroke-opacity="0.52" stroke-width="1.6"/>
        <path d="M118 238 C130 296 126 346 112 395" stroke="#0A0912" stroke-width="3.5" fill="none" opacity="0.62"/>
        <path d="M204 240 C192 298 198 348 214 395" stroke="#0A0912" stroke-width="3.2" fill="none" opacity="0.6"/>

        <!-- Manto ocre-dorado clásico con pliegues armónicos -->
        <path d="M32 395 L54 268 C65 238 98 219 133 217 C160 264 192 312 244 364 L220 395 Z" fill="url(#pitMantle)"/>
        <path d="M64 246 C94 294 128 338 176 395 L146 395 C104 342 74 298 50 268 Z" fill="#5E4313" opacity="0.46"/>
        <path d="M84 240 Q134 306 198 378" stroke="#422E0D" stroke-width="2.4" fill="none" opacity="0.56"/>
        <path d="M100 230 Q148 296 212 366" stroke="#FFE9A8" stroke-width="1.5" fill="none" opacity="0.44"/>

        <!-- Cenefa geométrica pitagórica -->
        <path d="M129 219 C155 266 187 314 239 364" stroke="#F4D782" stroke-width="3.2" fill="none" stroke-opacity="0.9"/>

        <!-- Broche triangular pitagórico -->
        <circle cx="92" cy="242" r="10.5" fill="#181524" stroke="#E8C962" stroke-width="2"/>
        <polygon points="92,235 98,246 86,246" fill="none" stroke="#E8C962" stroke-width="1.2"/>
        <circle cx="92" cy="242.5" r="1.6" fill="#FFF0BD"/>

        <!-- Lira pequeña / marco armónico -->
        <g transform="translate(216, 304) rotate(8)">
          <path d="M12 44 C4 32 4 12 12 4 M40 44 C48 32 48 12 40 4" fill="none" stroke="#D4AF37" stroke-width="3" stroke-linecap="round"/>
          <line x1="10" y1="8" x2="42" y2="8" stroke="#E8C962" stroke-width="2.6" stroke-linecap="round"/>
          <rect x="10" y="38" width="32" height="10" rx="4" fill="#63451D" stroke="#D4AF37" stroke-width="1.1"/>
          <line x1="19" y1="9" x2="19" y2="38" stroke="#FFF1BE" stroke-width="0.9" opacity="0.85"/>
          <line x1="26" y1="9" x2="26" y2="38" stroke="#FFF1BE" stroke-width="0.9" opacity="0.85"/>
          <line x1="33" y1="9" x2="33" y2="38" stroke="#FFF1BE" stroke-width="0.9" opacity="0.85"/>
        </g>
      </g>

      <!-- ===== CUELLO ===== -->
      <path d="M133 192 L187 192 L194 242 Q160 262 126 242 Z" fill="#AA7D5C"/>
      <path d="M133 198 Q160 232 187 198 L189 224 Q160 244 131 224 Z" fill="#432C1E" opacity="0.56"/>

      <!-- ===== CABELLO OSCURO ORDENADO ===== -->
      <path d="M96 126 C92 78 115 46 160 44 C205 46 228 78 224 126 C227 154 218 180 204 194 L116 194 C102 180 93 154 96 126 Z" fill="url(#pitHair)"/>

      <!-- ===== OREJAS ===== -->
      <path d="M108 128 C98 128 97 154 109 158" fill="#C29470" stroke="#78543B" stroke-width="1.4"/>
      <path d="M212 128 C222 128 223 154 211 158" fill="#946B4E" stroke="#60422E" stroke-width="1.4"/>

      <!-- ===== ROSTRO PROPORCIONADO Y SERENO ===== -->
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#pitSkin)"/>
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#pitGoldRim)"/>
      <path d="M172 62 C197 68 208 88 208 124 C208 153 200 175 186 192 C178 198 175 186 181 162 C186 138 189 100 172 62 Z" fill="#5A3C28" opacity="0.24"/>

      <!-- Nariz recta clásica -->
      <path d="M159 114 L156.5 149 Q160 155 167 149" fill="none" stroke="#7C543A" stroke-width="1.85" stroke-linecap="round"/>
      <path d="M161 115 L168 147 L160 152 Z" fill="#754F36" opacity="0.22"/>

      <!-- ===== BARBA LLENA Y SIMÉTRICA ===== -->
      <path d="M111 151 C112 183 123 216 142 234 C152 243 168 243 178 234 C197 216 208 183 209 151 C202 165 191 172 180 173 C172 166 148 166 140 173 C129 172 118 165 111 151 Z" fill="url(#pitBeard)"/>
      <path d="M133 182 Q138 209 148 229 M153 186 Q156 213 160 235" stroke="#857061" stroke-width="1.2" fill="none" opacity="0.46"/>
      <path d="M171 186 Q169 211 165 233 M186 181 Q180 206 172 227" stroke="#1A1619" stroke-width="1.2" fill="none" opacity="0.5"/>

      <!-- Cabello frontal con cinta áurea clásica de Samos -->
      <path d="M103 121 C102 86 117 58 148 51 C168 47 195 54 209 75 C218 89 218 109 216 121 C209 101 197 82 179 75 C164 70 147 72 133 79 C120 86 110 102 103 121 Z" fill="url(#pitHair)"/>
      <path d="M107 92 Q160 72 213 92" stroke="#C99A2E" stroke-width="2.6" fill="none" stroke-opacity="0.86"/>
      <path d="M110 90 Q160 70 210 90" stroke="#FFF0B8" stroke-width="0.9" fill="none" stroke-opacity="0.65"/>

      <!-- ===== 5 CAPAS DE EXPRESIÓN CON data-expr ===== -->
      <g class="${cls('serio')}" data-expr="serio">
        <path d="M123 116 Q138 113 150 116" stroke="#2D2421" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M170 116 Q182 113 197 116" stroke="#2D2421" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 124 150 129 Q138 134 127 129 Z" fill="#F5F1E7"/>
        <circle cx="138" cy="129" r="4" fill="#4A3A26"/>
        <circle cx="138" cy="129" r="2" fill="#120F0B"/>
        <circle cx="136.6" cy="127.6" r="1.25" fill="#FFF5CC"/>
        <path d="M126 129 Q138 123 151 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 124 193 129 Q182 134 170 129 Z" fill="#F1EDE2"/>
        <circle cx="182" cy="129" r="4" fill="#4A3A26"/>
        <circle cx="182" cy="129" r="2" fill="#120F0B"/>
        <circle cx="180.6" cy="127.6" r="1.25" fill="#FFF5CC"/>
        <path d="M169 129 Q182 123 194 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172 160 169 Q149 172 138 168 Z" fill="url(#pitBeard)"/>
        <path d="M148 175 Q160 175.8 172 175" stroke="#6B4836" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('reflexivo')}" data-expr="reflexivo">
        <path d="M123 118 Q137 112 150 115" stroke="#332926" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q183 112 197 118" stroke="#332926" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 125 150 130 Q138 134.5 127 130 Z" fill="#F5F1E7"/>
        <circle cx="140.2" cy="128.4" r="3.9" fill="#4A3A26"/>
        <circle cx="140.2" cy="128.4" r="1.9" fill="#120F0B"/>
        <circle cx="139" cy="127" r="1.15" fill="#FFF5CC"/>
        <path d="M126 129 Q138 124 151 130" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M170 130 Q182 125 193 130 Q182 134.5 170 130 Z" fill="#F1EDE2"/>
        <circle cx="184.2" cy="128.4" r="3.9" fill="#4A3A26"/>
        <circle cx="184.2" cy="128.4" r="1.9" fill="#120F0B"/>
        <circle cx="183" cy="127" r="1.15" fill="#FFF5CC"/>
        <path d="M169 130 Q182 124 194 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M138 169 Q149 161 160 165 Q171 161 182 169 Q171 173 160 170 Q149 173 138 169 Z" fill="url(#pitBeard)"/>
        <path d="M150 176 Q160 173.5 170 176" stroke="#6B4836" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('divertido')}" data-expr="divertido">
        <path d="M122 115 Q138 109 150 115" stroke="#332926" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 109 198 115" stroke="#332926" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123 150 129 Q138 132.8 127 129 Z" fill="#F5F1E7"/>
        <circle cx="138" cy="128.6" r="3.9" fill="#4A3A26"/>
        <circle cx="138" cy="128.6" r="1.9" fill="#120F0B"/>
        <circle cx="136.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M126 129 Q138 122 151 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M170 129 Q182 123 193 129 Q182 132.8 170 129 Z" fill="#F1EDE2"/>
        <circle cx="182" cy="128.6" r="3.9" fill="#4A3A26"/>
        <circle cx="182" cy="128.6" r="1.9" fill="#120F0B"/>
        <circle cx="180.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M169 129 Q182 122 194 129" stroke="#38281D" stroke-width="1.8" fill="none"/>

        <path d="M137 167 Q149 159 160 163 Q171 159 183 167 Q171 171 160 168 Q149 171 137 167 Z" fill="url(#pitBeard)"/>
        <path d="M145 173 Q160 182 175 173" stroke="#6B4836" stroke-width="2.15" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('desafiante')}" data-expr="desafiante">
        <path d="M122 114 Q138 114 152 120" stroke="#241C1A" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M168 119 Q183 109 198 113" stroke="#241C1A" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 126 150 130 Q138 133.8 127 130 Z" fill="#F5F1E7"/>
        <circle cx="138" cy="129.6" r="3.9" fill="#3B2E1E"/>
        <circle cx="138" cy="129.6" r="1.9" fill="#100D09"/>
        <circle cx="136.8" cy="128.2" r="1.3" fill="#FFE699"/>
        <path d="M126 129 Q138 125.5 151 130" stroke="#322319" stroke-width="2.1" fill="none"/>

        <path d="M170 129 Q182 124.5 193 129 Q182 133.8 170 129 Z" fill="#F1EDE2"/>
        <circle cx="182" cy="129.2" r="4" fill="#3B2E1E"/>
        <circle cx="182" cy="129.2" r="2" fill="#100D09"/>
        <circle cx="180.8" cy="127.8" r="1.3" fill="#FFE699"/>
        <path d="M169 129 Q182 123.5 194 128.5" stroke="#322319" stroke-width="2.1" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 167 Q171 172 160 169.5 Q149 172 138 168 Z" fill="url(#pitBeard)"/>
        <path d="M148 176 Q161 177 175 172" stroke="#6B4836" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('solemne')}" data-expr="solemne" data-part="face">
        <path d="M122 115 Q138 111 150 115" stroke="#362C28" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 111 198 115" stroke="#362C28" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123.5 150 129 Q138 134.8 127 129 Z" fill="#FAF6EC"/>
        <circle cx="138" cy="129" r="4.3" fill="#4A3A26"/>
        <circle cx="138" cy="129" r="2.1" fill="#120F0B"/>
        <circle cx="136.5" cy="127.3" r="1.45" fill="#FFF3BD"/>
        <path d="M126 129 Q138 122.8 151 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 123.5 193 129 Q182 134.8 170 129 Z" fill="#F5F1E6"/>
        <circle cx="182" cy="129" r="4.3" fill="#4A3A26"/>
        <circle cx="182" cy="129" r="2.1" fill="#120F0B"/>
        <circle cx="180.5" cy="127.3" r="1.45" fill="#FFF3BD"/>
        <path d="M169 129 Q182 122.8 194 129" stroke="#38281D" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172.5 160 169.5 Q149 172.5 138 168 Z" fill="url(#pitBeard)"/>
        <path d="M147 175.5 Q160 178.8 173 175.5" stroke="#6B4836" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

/* ==================== RETRATO ILUSTRADO DE MEDIO CUERPO: EMPÉDOCLES DE AGRIGENTO ==================== */

function buildEmpedoclesSvg(activeExpression = 'serio') {
  const expr = VALID_TALES_EXPRESSIONS.includes(activeExpression) ? activeExpression : 'serio';
  const cls = (name) => `expr-layer${expr === name ? ' is-active' : ''}`;

  return `
    <svg class="portrait-idle" viewBox="0 0 320 395" xmlns="http://www.w3.org/2000/svg" data-character="empedocles" role="img" aria-label="Retrato ilustrado de medio cuerpo de Empédocles de Agrigento">
      <defs>
        <linearGradient id="empSkin" x1="0.08" y1="0.06" x2="0.92" y2="0.92">
          <stop offset="0%" stop-color="#ECC29F"/>
          <stop offset="42%" stop-color="#CC9972"/>
          <stop offset="80%" stop-color="#9A6A4A"/>
          <stop offset="100%" stop-color="#6B4730"/>
        </linearGradient>

        <radialGradient id="empWarmRim" cx="16%" cy="38%" r="54%">
          <stop offset="0%" stop-color="#FFD4B0" stop-opacity="0.36"/>
          <stop offset="60%" stop-color="#C86D51" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#1F1820" stop-opacity="0.22"/>
        </radialGradient>

        <linearGradient id="empHair" x1="0.14" y1="0" x2="0.86" y2="1">
          <stop offset="0%" stop-color="#6E4435"/>
          <stop offset="42%" stop-color="#4B2F28"/>
          <stop offset="82%" stop-color="#2A1C1C"/>
          <stop offset="100%" stop-color="#181114"/>
        </linearGradient>

        <linearGradient id="empBeard" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#623C2F"/>
          <stop offset="50%" stop-color="#3F2722"/>
          <stop offset="100%" stop-color="#211616"/>
        </linearGradient>

        <linearGradient id="empTunic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#332635"/>
          <stop offset="50%" stop-color="#201924"/>
          <stop offset="100%" stop-color="#110E16"/>
        </linearGradient>

        <linearGradient id="empMantle" x1="0.06" y1="0.04" x2="0.94" y2="0.96">
          <stop offset="0%" stop-color="#DF8364"/>
          <stop offset="44%" stop-color="#B85C42"/>
          <stop offset="82%" stop-color="#7E3B2C"/>
          <stop offset="100%" stop-color="#4A221C"/>
        </linearGradient>

        <radialGradient id="empAura" cx="50%" cy="30%" r="48%">
          <stop offset="0%" stop-color="#C86D51" stop-opacity="0.42"/>
          <stop offset="56%" stop-color="#D4AF37" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#C86D51" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Aura de las cuatro raíces en la capa solemne -->
      <g class="${cls('solemne')}" data-expr="solemne" data-part="aura">
        <circle cx="160" cy="128" r="112" fill="url(#empAura)"/>
        <circle cx="160" cy="128" r="80" fill="none" stroke="#E59B7E" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="4 5"/>
      </g>

      <!-- ===== TORSO Y MANTO SICILIANO TERRACOTA ===== -->
      <g id="emp-torso">
        <path d="M24 395 L42 278 C52 242 98 222 160 222 C222 222 268 242 278 278 L296 395 Z" fill="url(#empTunic)"/>
        <path d="M126 226 Q160 264 194 226" fill="none" stroke="#E59B7E" stroke-opacity="0.48" stroke-width="1.6"/>
        <path d="M118 238 C130 296 126 346 112 395" stroke="#0C0A10" stroke-width="3.5" fill="none" opacity="0.62"/>
        <path d="M204 240 C192 298 198 348 214 395" stroke="#0C0A10" stroke-width="3.2" fill="none" opacity="0.6"/>

        <!-- Manto terracota-púrpura de Agrigento -->
        <path d="M32 395 L54 268 C65 238 98 219 133 217 C160 264 192 312 244 364 L220 395 Z" fill="url(#empMantle)"/>
        <path d="M64 246 C94 294 128 338 176 395 L146 395 C104 342 74 298 50 268 Z" fill="#5C281E" opacity="0.46"/>
        <path d="M84 240 Q134 306 198 378" stroke="#421C16" stroke-width="2.4" fill="none" opacity="0.56"/>
        <path d="M100 230 Q148 296 212 366" stroke="#F6BBA4" stroke-width="1.4" fill="none" opacity="0.42"/>

        <!-- Cenefa dorada -->
        <path d="M129 219 C155 266 187 314 239 364" stroke="#D4AF37" stroke-width="3.3" fill="none" stroke-opacity="0.88"/>

        <!-- Broche de las Cuatro Raíces (fuego, aire, agua, tierra) -->
        <circle cx="92" cy="242" r="11" fill="#1A151E" stroke="#D4AF37" stroke-width="2"/>
        <circle cx="92" cy="237.5" r="2.1" fill="#E06D2B"/>
        <circle cx="96.5" cy="242" r="2.1" fill="#76BCE3"/>
        <circle cx="92" cy="246.5" r="2.1" fill="#4DA67E"/>
        <circle cx="87.5" cy="242" r="2.1" fill="#D4AF37"/>

        <!-- Rollo del poema sobre la naturaleza -->
        <g transform="translate(216, 314) rotate(-10)">
          <rect x="0" y="14" width="58" height="15" rx="5.5" fill="#E6D9C3" stroke="#8C7B63" stroke-width="1.2"/>
          <line x1="17" y1="14" x2="17" y2="29" stroke="#C86D51" stroke-width="2.3"/>
          <line x1="40" y1="14" x2="40" y2="29" stroke="#D4AF37" stroke-width="1.9"/>
        </g>
      </g>

      <!-- ===== CUELLO ===== -->
      <path d="M133 192 L187 192 L194 242 Q160 262 126 242 Z" fill="#A97857"/>
      <path d="M133 198 Q160 232 187 198 L189 224 Q160 244 131 224 Z" fill="#44291B" opacity="0.58"/>

      <!-- ===== CABELLO CASTAÑO COBRIZO ONDULADO ===== -->
      <path d="M94 128 C90 77 114 46 160 44 C206 46 230 77 226 128 C229 156 219 182 204 196 L116 196 C101 182 91 156 94 128 Z" fill="url(#empHair)"/>

      <!-- ===== OREJAS ===== -->
      <path d="M108 128 C98 128 97 154 109 158" fill="#C18F6C" stroke="#764F37" stroke-width="1.4"/>
      <path d="M212 128 C222 128 223 154 211 158" fill="#93674A" stroke="#5E3F2B" stroke-width="1.4"/>

      <!-- ===== ROSTRO EXPRESIVO Y FIRME ===== -->
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#empSkin)"/>
      <path d="M110 109 C110 74 130 57 160 57 C190 57 210 74 210 109 C210 146 204 174 190 192 C179 206 169 212 160 212 C151 212 141 206 130 192 C116 174 110 146 110 109 Z" fill="url(#empWarmRim)"/>
      <path d="M172 62 C197 68 208 88 208 124 C208 153 200 175 186 192 C178 198 175 186 181 162 C186 138 189 100 172 62 Z" fill="#5A3925" opacity="0.25"/>

      <!-- Nariz recta definida -->
      <path d="M159 114 L156 149 Q160 155 167 149" fill="none" stroke="#7B5037" stroke-width="1.85" stroke-linecap="round"/>
      <path d="M161 115 L168 147 L160 152 Z" fill="#754C33" opacity="0.23"/>

      <!-- ===== BARBA ESCULPIDA ===== -->
      <path d="M111 151 C112 182 124 214 142 231 C152 240 168 240 178 231 C196 214 208 182 209 151 C202 165 191 172 180 173 C172 166 148 166 140 173 C129 172 118 165 111 151 Z" fill="url(#empBeard)"/>
      <path d="M134 182 Q139 207 149 226 M154 186 Q156 211 160 232" stroke="#8C5D4C" stroke-width="1.15" fill="none" opacity="0.46"/>

      <!-- Cabello frontal con corona de laurel en bronce/oro (poeta-filósofo de Agrigento) -->
      <path d="M103 121 C102 86 117 58 148 51 C168 47 195 54 209 75 C218 89 218 109 216 121 C209 101 197 82 179 75 C164 70 147 72 133 79 C120 86 110 102 103 121 Z" fill="url(#empHair)"/>
      <g fill="#D4AF37" opacity="0.82">
        <path d="M112 91 Q160 72 208 91" fill="none" stroke="#D4AF37" stroke-width="1.6"/>
        <ellipse cx="122" cy="84" rx="4.5" ry="2" transform="rotate(-24 122 84)"/>
        <ellipse cx="139" cy="78" rx="4.5" ry="2" transform="rotate(-12 139 78)"/>
        <ellipse cx="181" cy="78" rx="4.5" ry="2" transform="rotate(12 181 78)"/>
        <ellipse cx="198" cy="84" rx="4.5" ry="2" transform="rotate(24 198 84)"/>
      </g>

      <!-- ===== 5 CAPAS DE EXPRESIÓN CON data-expr ===== -->
      <g class="${cls('serio')}" data-expr="serio">
        <path d="M123 116 Q138 113 150 116" stroke="#36221D" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M170 116 Q182 113 197 116" stroke="#36221D" stroke-width="3.7" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 124 150 129 Q138 134 127 129 Z" fill="#F5F0E6"/>
        <circle cx="138" cy="129" r="4" fill="#462F24"/>
        <circle cx="138" cy="129" r="2" fill="#120C0A"/>
        <circle cx="136.6" cy="127.6" r="1.25" fill="#FFEBCC"/>
        <path d="M126 129 Q138 123 151 129" stroke="#38251B" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 124 193 129 Q182 134 170 129 Z" fill="#F1ECE1"/>
        <circle cx="182" cy="129" r="4" fill="#462F24"/>
        <circle cx="182" cy="129" r="2" fill="#120C0A"/>
        <circle cx="180.6" cy="127.6" r="1.25" fill="#FFEBCC"/>
        <path d="M169 129 Q182 123 194 129" stroke="#38251B" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172 160 169 Q149 172 138 168 Z" fill="url(#empBeard)"/>
        <path d="M148 175 Q160 175.8 172 175" stroke="#6B4534" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('reflexivo')}" data-expr="reflexivo">
        <path d="M123 118 Q137 112 150 115" stroke="#3B2620" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q183 112 197 118" stroke="#3B2620" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 125 150 130 Q138 134.5 127 130 Z" fill="#F5F0E6"/>
        <circle cx="140.2" cy="128.4" r="3.9" fill="#462F24"/>
        <circle cx="140.2" cy="128.4" r="1.9" fill="#120C0A"/>
        <circle cx="139" cy="127" r="1.15" fill="#FFEBCC"/>
        <path d="M126 129 Q138 124 151 130" stroke="#38251B" stroke-width="1.8" fill="none"/>

        <path d="M170 130 Q182 125 193 130 Q182 134.5 170 130 Z" fill="#F1ECE1"/>
        <circle cx="184.2" cy="128.4" r="3.9" fill="#462F24"/>
        <circle cx="184.2" cy="128.4" r="1.9" fill="#120C0A"/>
        <circle cx="183" cy="127" r="1.15" fill="#FFEBCC"/>
        <path d="M169 130 Q182 124 194 129" stroke="#38251B" stroke-width="1.8" fill="none"/>

        <path d="M138 169 Q149 161 160 165 Q171 161 182 169 Q171 173 160 170 Q149 173 138 169 Z" fill="url(#empBeard)"/>
        <path d="M150 176 Q160 173.5 170 176" stroke="#6B4534" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('divertido')}" data-expr="divertido">
        <path d="M122 115 Q138 109 150 115" stroke="#3B2620" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 109 198 115" stroke="#3B2620" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123 150 129 Q138 132.8 127 129 Z" fill="#F5F0E6"/>
        <circle cx="138" cy="128.6" r="3.9" fill="#462F24"/>
        <circle cx="138" cy="128.6" r="1.9" fill="#120C0A"/>
        <circle cx="136.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M126 129 Q138 122 151 129" stroke="#38251B" stroke-width="1.8" fill="none"/>

        <path d="M170 129 Q182 123 193 129 Q182 132.8 170 129 Z" fill="#F1ECE1"/>
        <circle cx="182" cy="128.6" r="3.9" fill="#462F24"/>
        <circle cx="182" cy="128.6" r="1.9" fill="#120C0A"/>
        <circle cx="180.6" cy="127.1" r="1.3" fill="#FFFFFF"/>
        <path d="M169 129 Q182 122 194 129" stroke="#38251B" stroke-width="1.8" fill="none"/>

        <path d="M137 167 Q149 159 160 163 Q171 159 183 167 Q171 171 160 168 Q149 171 137 167 Z" fill="url(#empBeard)"/>
        <path d="M144 172.5 Q160 183 176 172.5" stroke="#6B4534" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('desafiante')}" data-expr="desafiante">
        <path d="M122 114 Q138 114 152 120" stroke="#2C1B17" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M168 119 Q183 109 198 113" stroke="#2C1B17" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M127 130 Q138 126 150 130 Q138 133.8 127 130 Z" fill="#F5F0E6"/>
        <circle cx="138" cy="129.6" r="3.9" fill="#36221A"/>
        <circle cx="138" cy="129.6" r="1.9" fill="#100A08"/>
        <circle cx="136.8" cy="128.2" r="1.3" fill="#FFD3B0"/>
        <path d="M126 129 Q138 125.5 151 130" stroke="#322017" stroke-width="2.1" fill="none"/>

        <path d="M170 129 Q182 124.5 193 129 Q182 133.8 170 129 Z" fill="#F1ECE1"/>
        <circle cx="182" cy="129.2" r="4" fill="#36221A"/>
        <circle cx="182" cy="129.2" r="2" fill="#100A08"/>
        <circle cx="180.8" cy="127.8" r="1.3" fill="#FFD3B0"/>
        <path d="M169 129 Q182 123.5 194 128.5" stroke="#322017" stroke-width="2.1" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 167 Q171 172 160 169.5 Q149 172 138 168 Z" fill="url(#empBeard)"/>
        <path d="M148 176 Q161 177 175 172" stroke="#6B4534" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>

      <g class="${cls('solemne')}" data-expr="solemne" data-part="face">
        <path d="M122 115 Q138 111 150 115" stroke="#422B24" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M170 115 Q182 111 198 115" stroke="#422B24" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M127 129 Q138 123.5 150 129 Q138 134.8 127 129 Z" fill="#FAF5EB"/>
        <circle cx="138" cy="129" r="4.3" fill="#462F24"/>
        <circle cx="138" cy="129" r="2.1" fill="#120C0A"/>
        <circle cx="136.5" cy="127.3" r="1.45" fill="#FFF0C2"/>
        <path d="M126 129 Q138 122.8 151 129" stroke="#38251B" stroke-width="1.9" fill="none"/>

        <path d="M170 129 Q182 123.5 193 129 Q182 134.8 170 129 Z" fill="#F5F0E5"/>
        <circle cx="182" cy="129" r="4.3" fill="#462F24"/>
        <circle cx="182" cy="129" r="2.1" fill="#120C0A"/>
        <circle cx="180.5" cy="127.3" r="1.45" fill="#FFF0C2"/>
        <path d="M169 129 Q182 122.8 194 129" stroke="#38251B" stroke-width="1.9" fill="none"/>

        <path d="M138 168 Q149 160 160 164 Q171 160 182 168 Q171 172.5 160 169.5 Q149 172.5 138 168 Z" fill="url(#empBeard)"/>
        <path d="M147 175.5 Q160 178.8 173 175.5" stroke="#6B4534" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

const PORTRAIT_ASSETS = {
  tales: {
    src: 'assets/portraits/tales.jpg',
    label: 'Retrato vivo de Tales de Mileto',
    accent: '#4E9BB8',
    skinLid: '#CFA079',
    lidStroke: '#593D2A',
    beardBase: '#B5AEA3',
    lipTone: '#8E5B45',
    svgBuilder: buildTalesSvg
  },
  heraclito: {
    src: 'assets/portraits/heraclito.jpg',
    label: 'Retrato vivo de Heráclito de Éfeso',
    accent: '#E06D2B',
    skinLid: '#C28D67',
    lidStroke: '#382319',
    beardBase: '#2E2A2A',
    lipTone: '#7B4A38',
    svgBuilder: buildHeraclitoSvg
  },
  parmenides: {
    src: 'assets/portraits/parmenides.jpg',
    label: 'Retrato vivo de Parménides de Elea',
    accent: '#6D7BB8',
    skinLid: '#CFA586',
    lidStroke: '#3B2D24',
    beardBase: '#9DA5B2',
    lipTone: '#8C624F',
    svgBuilder: buildParmenidesSvg
  },
  anaximandro: {
    src: 'assets/portraits/anaximandro.jpg',
    label: 'Retrato vivo de Anaximandro de Mileto',
    accent: '#3A9D8F',
    skinLid: '#C89874',
    lidStroke: '#3B281E',
    beardBase: '#5B4F45',
    lipTone: '#835643',
    svgBuilder: buildAnaximandroSvg
  },
  anaximenes: {
    src: 'assets/portraits/anaximenes.jpg',
    label: 'Retrato vivo de Anaxímenes de Mileto',
    accent: '#5FA8D3',
    skinLid: '#CFA07D',
    lidStroke: '#3B281E',
    beardBase: '#5F4B3E',
    lipTone: '#895A45',
    svgBuilder: buildAnaximenesSvg
  },
  pitagoras: {
    src: 'assets/portraits/pitagoras.jpg',
    label: 'Retrato vivo de Pitágoras de Samos',
    accent: '#C99A2E',
    skinLid: '#CA9A76',
    lidStroke: '#3A281E',
    beardBase: '#45382F',
    lipTone: '#855742',
    svgBuilder: buildPitagorasSvg
  },
  empedocles: {
    src: 'assets/portraits/empedocles.jpg',
    label: 'Retrato vivo de Empédocles de Agrigento',
    accent: '#C86D51',
    skinLid: '#C69471',
    lidStroke: '#38251B',
    beardBase: '#4D332B',
    lipTone: '#855442',
    svgBuilder: buildEmpedoclesSvg
  },
  anaxagoras: {
    src: 'assets/portraits/anaxagoras.jpg',
    label: 'Retrato vivo de Anaxágoras de Clazomenai',
    accent: '#5B7FC7',
    skinLid: '#C89876',
    lidStroke: '#2D221B',
    beardBase: '#666B75',
    lipTone: '#905B47',
    svgBuilder: buildParmenidesSvg
  },
  democrito: {
    src: 'assets/portraits/democrito.jpg',
    label: 'Retrato vivo de Demócrito de Abdera',
    accent: '#42A8B8',
    skinLid: '#CFA07E',
    lidStroke: '#2D221B',
    beardBase: '#5C5B5E',
    lipTone: '#96604C',
    svgBuilder: buildParmenidesSvg
  },
  protagoras: {
    src: 'assets/portraits/protagoras.jpg',
    label: 'Retrato vivo de Protágoras de Abdera',
    accent: '#D47C52',
    skinLid: '#CA9A78',
    lidStroke: '#2D221B',
    beardBase: '#4B4440',
    lipTone: '#8D5846',
    svgBuilder: buildParmenidesSvg
  },
  socrates: {
    src: 'assets/portraits/socrates.jpg',
    label: 'Retrato vivo de Sócrates',
    accent: '#C9A449',
    skinLid: '#C79674',
    lidStroke: '#2D221B',
    beardBase: '#7A7D82',
    lipTone: '#8E5947',
    svgBuilder: buildParmenidesSvg
  },
  platon: {
    src: 'assets/portraits/platon.jpg',
    label: 'Retrato vivo de Platón',
    accent: '#768AD6',
    skinLid: '#CA9A78',
    lidStroke: '#2D221B',
    beardBase: '#80848E',
    lipTone: '#8E5947',
    svgBuilder: buildParmenidesSvg
  },
  aristoteles: {
    src: 'assets/portraits/aristoteles.jpg',
    label: 'Retrato vivo de Aristóteles de Estagira',
    accent: '#CE924A',
    skinLid: '#C89874',
    lidStroke: '#2D221B',
    beardBase: '#5C4638',
    lipTone: '#8E5947',
    svgBuilder: buildParmenidesSvg
  },
  epicuro: {
    src: 'assets/portraits/epicuro.jpg',
    label: 'Retrato vivo de Epicuro',
    accent: '#6AA878',
    skinLid: '#CC9C7A',
    lidStroke: '#2D221B',
    beardBase: '#70665E',
    lipTone: '#915C4A',
    svgBuilder: buildParmenidesSvg
  },
  zenon: {
    src: 'assets/portraits/zenon.jpg',
    label: 'Retrato vivo de Zenón de Citio',
    accent: '#B26858',
    skinLid: '#C29270',
    lidStroke: '#2D221B',
    beardBase: '#625E5C',
    lipTone: '#8A5645',
    svgBuilder: buildParmenidesSvg
  }
};

/**
 * Inyecta capas anatómicas nativas de parpadeo (párpados) y boca articulada (lip-sync)
 * alineadas al subpíxel en los 7 retratos SVG (viewBox 0 0 320 395).
 */
function buildLivingSvgMarkup(characterId, expression = 'serio') {
  return buildAnimeThinkerSvg(characterId, expression);
}

export function renderCharacterSvgFallback(characterId, expression = 'serio') {
  return buildAnimeThinkerSvg(characterId, expression);
}

/**
 * Renderiza el sprite ilustrado de alta resolución en PNG transparente (estética Seinen entintada):
 * Sin recuadro, sin halo circular detrás de la cabeza, con respiración natural, dinámica de habla/escucha,
 * escalado fluido y fallback SVG automático en caso de error de carga.
 */
export function renderCharacter(characterId, expression = 'serio', { compact = false, variant = 'living' } = {}) {
  if (!characterId) return '';
  const targetExpr = normalizeExpression(expression);
  const accent = getAnimeThinkerAccent(characterId);

  if (variant === 'card') {
    return `
      <div
        class="portrait-stage-card portrait-stage-card--living portrait-stage-card--sprite portrait-stage-card--compact portrait-stage-card--thumb"
        data-character="${characterId}"
        data-expr="${targetExpr}"
        data-turn="listening"
        data-mouth="closed"
        style="--portrait-accent: ${accent};"
      >
        <div class="portrait-living-wrap portrait-living-wrap--thumb portrait-living-wrap--sprite-thumb">
          ${buildCharacterSpriteMarkup(characterId, { isThumb: true, expression: targetExpr })}
        </div>
      </div>
    `;
  }

  return `
    <div
      class="portrait-stage-card portrait-stage-card--living portrait-stage-card--sprite${compact ? ' portrait-stage-card--compact' : ' is-entering'}"
      data-character="${characterId}"
      data-expr="${targetExpr}"
      data-turn="listening"
      data-emphasis="normal"
      data-mouth="closed"
      style="--portrait-accent: ${accent};"
    >
      <div class="portrait-living-wrap portrait-living-wrap--sprite">
        ${buildCharacterSpriteMarkup(characterId, { isThumb: compact, expression: targetExpr })}
      </div>
    </div>
  `;
}

export function bindPortraitFallbacks(containerEl) {
  if (!containerEl) return;
  const cards = containerEl.querySelectorAll('.portrait-stage-card');
  cards.forEach((card) => {
    const img = card.querySelector('.portrait-expr-layer--base, .portrait-sprite-img--thumb, .portrait-img');
    if (!img || img.dataset.fallbackBound === '1') return;
    img.dataset.fallbackBound = '1';

    const swapToSvg = () => {
      if (card.dataset.fallbackActive === '1') return;
      card.dataset.fallbackActive = '1';
      const charId = card.getAttribute('data-character');
      const expr = card.getAttribute('data-expr') || 'serio';
      const wrap = card.querySelector('.portrait-living-wrap, .portrait-frame');
      if (wrap) {
        wrap.innerHTML = renderCharacterSvgFallback(charId, expr);
      }
      card.classList.add('is-svg-fallback');
    };

    img.addEventListener('error', swapToSvg, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      swapToSvg();
    }
  });
}

export function updateCharacterExpression(containerEl, characterId, expression = 'serio', { compact = false } = {}) {
  if (!containerEl) return;
  const targetExpr = normalizeExpression(expression);
  const existingCard = containerEl.querySelector(`.portrait-stage-card[data-character="${characterId}"]`);

  if (!existingCard) {
    containerEl.innerHTML = renderCharacter(characterId, targetExpr, { compact });
    bindPortraitFallbacks(containerEl);
    return;
  }

  const prevExpr = existingCard.getAttribute('data-expr');
  existingCard.setAttribute('data-expr', targetExpr);
  const stack = existingCard.querySelector('.portrait-sprite-stack');
  if (stack) {
    stack.setAttribute('data-active-expr', targetExpr);
  }

  if (prevExpr !== targetExpr) {
    existingCard.classList.remove('is-expr-shifting');
    void existingCard.offsetWidth;
    existingCard.classList.add('is-expr-shifting');
    window.setTimeout(() => {
      existingCard.classList.remove('is-expr-shifting');
    }, 240);
  }

  const existingSvg = existingCard.querySelector(`svg[data-character="${characterId}"]`);
  if (existingSvg) {
    const layers = existingSvg.querySelectorAll('.expr-layer');
    layers.forEach((layer) => {
      const isMatch = layer.getAttribute('data-expr') === targetExpr;
      layer.classList.toggle('is-active', isMatch);
    });
  }
}

export function getExpressionLabel(expression) {
  const map = {
    serio: 'Serio',
    reflexivo: 'Reflexivo',
    divertido: 'Divertido',
    desafiante: 'Desafiante',
    solemne: 'Solemne'
  };
  return map[expression] || '';
}
