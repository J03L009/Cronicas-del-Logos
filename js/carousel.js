/**
 * Crónicas del Logos — Controlador de Carrusel Horizontal Bidireccional (Derecha e Izquierda)
 * Soporta:
 *  - Touch / Swipe móvil fluido en ambas direcciones con scroll-snap centrado simétrico
 *  - Pointer Drag (arrastre con ratón en escritorio) 1:1 hacia izquierda y derecha con inercia/flick
 *  - Rueda del ratón convertida suavemente a desplazamiento horizontal bidireccional
 *  - Botones táctiles Anterior / Siguiente sin bloqueos ni pérdida de eventos
 *  - Teclado (ArrowLeft / ArrowRight) e indicadores interactivos sincronizados en tiempo real
 */

export function createHorizontalCarousel({
  trackEl,
  prevBtn = null,
  nextBtn = null,
  dotsEl = null,
  counterEl = null,
  initialIndex = 0,
  onChange = null
}) {
  if (!trackEl) return null;

  let activeIndex = 0;
  let scrollRaf = null;
  let settleTimer = null;
  let wheelLockUntil = 0;
  let lastDragEndAt = 0;

  // Estado de arrastre con puntero (escritorio y lápiz; táctil usa scroll nativo fluido)
  let dragState = {
    active: false,
    moved: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startScrollLeft: 0,
    startTime: 0
  };

  const getCards = () => Array.from(trackEl.children).filter((el) => el.classList.contains('carousel-card'));

  const updateVisualState = (idx, notify = false) => {
    const cards = getCards();
    if (cards.length === 0) {
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      if (counterEl) counterEl.textContent = '0 / 0';
      return;
    }

    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    const changed = clamped !== activeIndex;
    activeIndex = clamped;

    cards.forEach((card, i) => {
      const isFocused = i === activeIndex;
      card.classList.toggle('is-focused', isFocused);
      card.setAttribute('aria-current', isFocused ? 'true' : 'false');
    });

    if (prevBtn) prevBtn.disabled = activeIndex <= 0;
    if (nextBtn) nextBtn.disabled = activeIndex >= cards.length - 1;

    if (dotsEl) {
      Array.from(dotsEl.children).forEach((dot, i) => {
        const isCurrent = i === activeIndex;
        dot.classList.toggle('is-active', isCurrent);
        dot.setAttribute('aria-selected', String(isCurrent));
      });
    }

    if (counterEl) {
      counterEl.textContent = `${activeIndex + 1} / ${cards.length}`;
    }

    if (changed && notify && typeof onChange === 'function') {
      onChange(activeIndex, cards[activeIndex]);
    }
  };

  const computeTargetScrollLeft = (targetCard) => {
    if (!targetCard) return 0;
    const maxScroll = Math.max(0, trackEl.scrollWidth - trackEl.clientWidth);
    if (maxScroll <= 0) return 0;

    const trackRect = trackEl.getBoundingClientRect();
    const cardRect = targetCard.getBoundingClientRect();
    if (trackRect.width > 0 && cardRect.width > 0) {
      const delta = (cardRect.left - trackRect.left) - (trackRect.width - cardRect.width) / 2;
      return Math.max(0, Math.min(maxScroll, Math.round(trackEl.scrollLeft + delta)));
    }

    const offsetCenter = targetCard.offsetLeft - (trackEl.clientWidth - targetCard.clientWidth) / 2;
    return Math.max(0, Math.min(maxScroll, Math.round(offsetCenter)));
  };

  const computeClosestIndex = () => {
    const cards = getCards();
    if (cards.length === 0) return 0;
    const trackRect = trackEl.getBoundingClientRect();
    if (trackRect.width <= 0) return activeIndex;
    const trackCenter = trackRect.left + trackRect.width / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    });
    return bestIdx;
  };

  const scrollToIndex = (idx, smooth = true, notify = true) => {
    const cards = getCards();
    if (cards.length === 0) return;
    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    const targetCard = cards[clamped];
    if (!targetCard) return;

    const left = computeTargetScrollLeft(targetCard);
    trackEl.classList.remove('is-dragging');
    trackEl.scrollTo({
      left,
      behavior: smooth ? 'smooth' : 'auto'
    });
    updateVisualState(clamped, notify);
  };

  const renderDots = () => {
    if (!dotsEl) return;
    const cards = getCards();
    dotsEl.innerHTML = '';
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Ir a la tarjeta ${i + 1}`);
      dot.addEventListener('click', (ev) => {
        ev.stopPropagation();
        scrollToIndex(i, true, true);
      });
      dotsEl.appendChild(dot);
    });
  };

  const handleScroll = () => {
    if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
    scrollRaf = window.requestAnimationFrame(() => {
      const closest = computeClosestIndex();
      updateVisualState(closest, true);
    });

    if (settleTimer) window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      const closest = computeClosestIndex();
      updateVisualState(closest, false);
    }, 140);
  };

  const handlePrev = (ev) => {
    if (ev) ev.stopPropagation();
    const current = computeClosestIndex();
    const target = Math.max(0, Math.min(activeIndex, current) - 1);
    scrollToIndex(target, true, true);
  };

  const handleNext = (ev) => {
    if (ev) ev.stopPropagation();
    const cards = getCards();
    const current = computeClosestIndex();
    const target = Math.min(cards.length - 1, Math.max(activeIndex, current) + 1);
    scrollToIndex(target, true, true);
  };

  const handleKeydown = (ev) => {
    if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      handlePrev();
    } else if (ev.key === 'ArrowRight') {
      ev.preventDefault();
      handleNext();
    }
  };

  // Arrastre bidireccional con ratón (desktop pointer drag) sin romper clics en controles internos
  const handlePointerDown = (ev) => {
    if (ev.pointerType === 'touch') return; // Touch usa scroll-snap nativo ultra fluido
    if (ev.button !== 0) return;
    const interactive = ev.target.closest('button, a, input, select, textarea, .difficulty-carousel');
    if (interactive && !interactive.classList.contains('carousel-card')) return;

    dragState = {
      active: true,
      moved: false,
      pointerId: ev.pointerId,
      startX: ev.clientX,
      startY: ev.clientY,
      startScrollLeft: trackEl.scrollLeft,
      startTime: performance.now()
    };
  };

  const handlePointerMove = (ev) => {
    if (!dragState.active || ev.pointerId !== dragState.pointerId) return;
    const dx = ev.clientX - dragState.startX;
    const dy = ev.clientY - dragState.startY;

    if (!dragState.moved) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.2) {
        dragState.active = false;
        return;
      }
      dragState.moved = true;
      trackEl.classList.add('is-dragging');
      try {
        trackEl.setPointerCapture(ev.pointerId);
      } catch {
        // Ignorar si no aplica captura
      }
    }

    ev.preventDefault();
    const maxScroll = Math.max(0, trackEl.scrollWidth - trackEl.clientWidth);
    const nextScroll = Math.max(0, Math.min(maxScroll, dragState.startScrollLeft - dx));
    trackEl.scrollLeft = nextScroll;
  };

  const finishPointerDrag = (ev) => {
    if (!dragState.active) return;
    const wasMoved = dragState.moved;
    const dx = ev.clientX - dragState.startX;
    const elapsed = Math.max(1, performance.now() - dragState.startTime);

    dragState.active = false;
    dragState.moved = false;
    trackEl.classList.remove('is-dragging');

    try {
      if (trackEl.hasPointerCapture(ev.pointerId)) {
        trackEl.releasePointerCapture(ev.pointerId);
      }
    } catch {
      // Silencio seguro
    }

    if (wasMoved) {
      lastDragEndAt = performance.now();
      const velocity = Math.abs(dx) / elapsed;
      const cards = getCards();
      let targetIdx = computeClosestIndex();

      // Si hubo un gesto rápido (flick) hacia izquierda o derecha, avanza/retrocede 1 tarjeta
      if (velocity > 0.35 && Math.abs(dx) > 26) {
        targetIdx = dx < 0
          ? Math.min(cards.length - 1, activeIndex + 1)
          : Math.max(0, activeIndex - 1);
      }
      scrollToIndex(targetIdx, true, true);
    }
  };

  // Suprime clic fantasma inmediatamente después de arrastrar con el mouse
  const handleClickCapture = (ev) => {
    if (performance.now() - lastDragEndAt < 260) {
      ev.preventDefault();
      ev.stopPropagation();
    }
  };

  // Rueda del ratón bidireccional (vertical u horizontal -> avanza a derecha o regresa a izquierda)
  const handleWheel = (ev) => {
    if (ev.target.closest('.difficulty-carousel')) return;
    const cardScrollable = ev.target.closest('.chapter-card');
    const absX = Math.abs(ev.deltaX);
    const absY = Math.abs(ev.deltaY);

    // Si hay scroll vertical disponible dentro de una tarjeta alta y el gesto es puramente vertical, respetarlo
    if (cardScrollable && absY > absX && cardScrollable.scrollHeight > cardScrollable.clientHeight + 4) {
      const atTop = cardScrollable.scrollTop <= 1 && ev.deltaY < 0;
      const atBottom = cardScrollable.scrollTop + cardScrollable.clientHeight >= cardScrollable.scrollHeight - 1 && ev.deltaY > 0;
      if (!atTop && !atBottom) return;
    }

    const dominant = absX >= absY ? ev.deltaX : ev.deltaY;
    if (Math.abs(dominant) < 6) return;

    ev.preventDefault();
    const now = performance.now();
    if (now < wheelLockUntil) return;
    wheelLockUntil = now + 220;

    if (dominant > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  if (trackEl._carouselCleanup) {
    trackEl._carouselCleanup();
  }

  // Re-centra la tarjeta activa al rotar el celular o redimensionar el monitor sin fugas
  let resizeTimer = null;
  let lastTrackWidth = trackEl.clientWidth || 0;
  let resizeObserver = null;
  const handleTrackResize = () => {
    const nextW = trackEl.clientWidth || 0;
    if (nextW <= 0 || Math.abs(nextW - lastTrackWidth) < 2) return;
    lastTrackWidth = nextW;
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeTimer = null;
      scrollToIndex(activeIndex, false, false);
    }, 90);
  };
  if (typeof window !== 'undefined' && typeof window.ResizeObserver === 'function') {
    resizeObserver = new window.ResizeObserver(handleTrackResize);
    resizeObserver.observe(trackEl);
  }

  trackEl.addEventListener('scroll', handleScroll, { passive: true });
  trackEl.addEventListener('keydown', handleKeydown);
  trackEl.addEventListener('pointerdown', handlePointerDown);
  trackEl.addEventListener('pointermove', handlePointerMove, { passive: false });
  trackEl.addEventListener('pointerup', finishPointerDrag);
  trackEl.addEventListener('pointercancel', finishPointerDrag);
  trackEl.addEventListener('click', handleClickCapture, true);
  trackEl.addEventListener('wheel', handleWheel, { passive: false });
  if (prevBtn) prevBtn.addEventListener('click', handlePrev);
  if (nextBtn) nextBtn.addEventListener('click', handleNext);

  renderDots();
  const safeInitial = Math.max(0, Math.min(Math.max(0, getCards().length - 1), Number(initialIndex) || 0));
  updateVisualState(safeInitial, false);
  window.requestAnimationFrame(() => {
    scrollToIndex(safeInitial, false, false);
  });

  const destroy = () => {
    if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
    if (settleTimer) window.clearTimeout(settleTimer);
    if (resizeTimer) window.clearTimeout(resizeTimer);
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    trackEl.removeEventListener('scroll', handleScroll);
    trackEl.removeEventListener('keydown', handleKeydown);
    trackEl.removeEventListener('pointerdown', handlePointerDown);
    trackEl.removeEventListener('pointermove', handlePointerMove);
    trackEl.removeEventListener('pointerup', finishPointerDrag);
    trackEl.removeEventListener('pointercancel', finishPointerDrag);
    trackEl.removeEventListener('click', handleClickCapture, true);
    trackEl.removeEventListener('wheel', handleWheel);
    if (prevBtn) prevBtn.removeEventListener('click', handlePrev);
    if (nextBtn) nextBtn.removeEventListener('click', handleNext);
  };

  trackEl._carouselCleanup = destroy;

  return {
    scrollToIndex: (i, smooth = true) => scrollToIndex(i, smooth, true),
    getActiveIndex: () => activeIndex,
    isDraggingRecently: () => dragState.active || (performance.now() - lastDragEndAt < 280),
    refresh: (idx = activeIndex) => {
      renderDots();
      scrollToIndex(idx, false, false);
    },
    destroy
  };
}

/**
 * Habilita arrastre horizontal bidireccional suave en sub-carruseles (como selector de dificultad)
 * aislando el gesto para que nunca se pelee con el carrusel padre de capítulos.
 */
export function enableSubCarouselDrag(stripEl) {
  if (!stripEl) return;
  let down = false;
  let moved = false;
  let startX = 0;
  let startScroll = 0;
  let lastDragAt = 0;

  stripEl.addEventListener('pointerdown', (ev) => {
    ev.stopPropagation();
    if (ev.pointerType === 'touch' || ev.button !== 0) return;
    down = true;
    moved = false;
    startX = ev.clientX;
    startScroll = stripEl.scrollLeft;
  });

  stripEl.addEventListener('pointermove', (ev) => {
    if (!down) return;
    const dx = ev.clientX - startX;
    if (!moved && Math.abs(dx) < 7) return;
    moved = true;
    stripEl.classList.add('is-dragging');
    stripEl.scrollLeft = startScroll - dx;
  });

  const endDrag = () => {
    if (!down) return;
    if (moved) lastDragAt = performance.now();
    down = false;
    moved = false;
    stripEl.classList.remove('is-dragging');
  };

  stripEl.addEventListener('pointerup', endDrag);
  stripEl.addEventListener('pointercancel', endDrag);
  stripEl.addEventListener('pointerleave', endDrag);
  stripEl.addEventListener('click', (ev) => {
    if (performance.now() - lastDragAt < 220) {
      ev.preventDefault();
      ev.stopPropagation();
    }
  }, true);
}
