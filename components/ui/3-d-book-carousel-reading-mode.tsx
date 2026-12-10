'use client';

/**
 * 3D Book Carousel — Personal Curation with Reading Mode
 *
 * Zero deps. CSS 3D transforms + RAF loop.
 *
 * Usage:
 *   <BookCarousel3D books={books} initialIndex={3} onOpenBook={(i, b) => log(b)} />
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Book {
  title: string;
  author?: string;
  category?: string;
  note?: string;
  color: string;
  textColor: string;
  spineW: number; // spine width in px
  h: number; // book height in px
  rotZ?: number;
  img?: string;
  isMain?: boolean;
}

export interface BookCarousel3DProps {
  books?: Book[];
  initialIndex?: number;
  onOpenBook?: (index: number, book: Book) => void;
  showCornerLabels?: boolean;
  className?: string;
}

const DEFAULT_BOOKS: Book[] = [
  {
    title: 'DESIGN & ILLUSTRATION',
    color: '#FFC82C',
    textColor: '#111',
    spineW: 50,
    h: 330,
  },
  {
    title: 'Made in North Korea',
    color: '#D661A3',
    textColor: '#fff',
    spineW: 25,
    h: 300,
  },
  {
    title: 'DESIGN BY ACCIDENT',
    color: '#2E5296',
    textColor: '#fff',
    spineW: 70,
    h: 370,
  },
  {
    title: 'The creative act',
    color: '#E03F35',
    textColor: '#fff',
    spineW: 20,
    h: 350,
    rotZ: -2.5,
  },
  {
    title: 'S M L XL',
    color: '#7C3AED',
    textColor: '#fff',
    spineW: 35,
    h: 360,
  },
  {
    title: 'OPTIC',
    color: '#D97706',
    textColor: '#fff',
    spineW: 50,
    h: 340,
  },
  {
    title: 'DEAD THIRTEEN',
    color: '#FFC82C',
    textColor: '#111',
    spineW: 25,
    h: 320,
  },
  {
    title: 'VISIBLE SIGNS',
    color: '#192041',
    textColor: '#fff',
    spineW: 45,
    h: 360,
    isMain: true,
  },
  {
    title: 'THE IDEAL MANUAL OF STYLE',
    color: '#555555',
    textColor: '#b0b0b0',
    spineW: 60,
    h: 370,
  },
  {
    title: 'DESIGN & ILLUSTRATION',
    color: '#EE8EBD',
    textColor: '#111',
    spineW: 55,
    h: 380,
  },
  {
    title: 'DESIGN EMERGENCY',
    color: '#227B36',
    textColor: '#fff',
    spineW: 25,
    h: 300,
  },
  {
    title: 'MINIMAL',
    color: '#0D9488',
    textColor: '#fff',
    spineW: 15,
    h: 280,
  },
  {
    title: 'PRINTABLE',
    color: '#95C6EF',
    textColor: '#174391',
    spineW: 45,
    h: 360,
    rotZ: -5,
  },
];

const OPEN_W = 240;
const GAP = 80;
const smoothstep = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export default function BookCarousel3D({
  books = DEFAULT_BOOKS,
  initialIndex = 0,
  onOpenBook,
  showCornerLabels = false,
  className,
}: BookCarousel3DProps) {
  const safeInitial = Math.max(0, Math.min(initialIndex, Math.max(0, books.length - 1)));
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const wrapperRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const [activeIndexState, setActiveIndexState] = useState(safeInitial);
  const [reading, setReading] = useState(false);

  const state = useRef({
    target: safeInitial,
    current: safeInitial,
    dragging: false,
    startX: 0,
    scrollStart: 0,
    dragDistance: 0,
    opened: -1,
    openness: new Array(books.length).fill(0),
  });

  useEffect(() => {
    const safeIdx = Math.max(0, Math.min(initialIndex, Math.max(0, books.length - 1)));
    state.current = {
      target: safeIdx,
      current: safeIdx,
      dragging: false,
      startX: 0,
      scrollStart: 0,
      dragDistance: 0,
      opened: -1,
      openness: new Array(books.length).fill(0),
    };
    setActiveIndexState(safeIdx);
    setReading(false);
  }, [books, initialIndex]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || books.length === 0) return;

    const spineWidths = books.map((b) => b.spineW || 40);
    const rotZs = books.map((b) => b.rotZ || 0);
    let lastReportedIndex = -1;

    function step() {
      const s = state.current;
      s.current += (s.target - s.current) * 0.08;

      // Compute widths + cumulative left positions
      const positions: number[] = [];
      let left = 0;
      for (let i = 0; i < books.length; i++) {
        positions[i] = left;
        const diff = i - s.current;
        const openness = Math.max(0, 1 - Math.abs(diff));
        const eo = smoothstep(openness);
        const w = spineWidths[i] + eo * (OPEN_W - spineWidths[i]);
        left += w + GAP;
      }

      const getCenter = (i: number, prog: number) => {
        const d = i - prog;
        const openness = Math.max(0, 1 - Math.abs(d));
        const eo = smoothstep(openness);
        const w = spineWidths[i] + eo * (OPEN_W - spineWidths[i]);
        return positions[i] + w / 2;
      };

      const prev = Math.max(0, Math.min(books.length - 1, Math.floor(s.current)));
      const next = prev + 1;
      const frac = s.current - prev;
      const c1 = getCenter(prev, s.current);
      const c2 = next < books.length ? getCenter(next, s.current) : c1;
      const cameraX = c1 * (1 - frac) + c2 * frac;

      const activeIndex = Math.max(0, Math.min(books.length - 1, Math.round(s.current)));
      if (activeIndex !== lastReportedIndex) {
        lastReportedIndex = activeIndex;
        setActiveIndexState(activeIndex);
      }

      wrapperRefs.current.forEach((el, i) => {
        if (!el) return;
        const diff = i - s.current;
        const openness = Math.max(0, 1 - Math.abs(diff));
        const eo = smoothstep(openness);

        let x = positions[i] - cameraX + (1 - eo) * (spineWidths[i] / 2);
        let z = eo * 60;
        let y = 0;
        const rotateY = (1 - eo) * 90;
        const zIndex = Math.round(100 - Math.abs(diff) * 10);
        const scale = 1 + eo * 0.05;
        const rotZ = rotZs[i] * (1 - eo);

        // Reading mode
        const target = s.opened === i ? 1 : 0;
        s.openness[i] += (target - s.openness[i]) * 0.06;
        const cOpen = s.openness[i];

        const riseP = Math.min(1, cOpen * 2);
        const swingP = Math.max(0, (cOpen - 0.5) * 2);
        const easeRise = smoothstep(riseP);
        const easeSwing = smoothstep(swingP);

        x += easeSwing * (OPEN_W / 2);
        z += easeRise * 150;
        y += easeRise * -90;

        el.style.zIndex = String(zIndex);
        el.style.transform = `translateX(${x}px) translateY(${y}px) translateZ(${z}px) scale(${scale}) rotateZ(${rotZ}deg)`;

        const inner = el.querySelector<HTMLElement>('.bc-book');
        if (inner) inner.style.transform = `rotateY(${rotateY}deg)`;

        const hinge = el.querySelector<HTMLElement>('.bc-hinge');
        if (hinge) {
          hinge.style.transform = `translateZ(${spineWidths[i] / 2}px) rotateY(${easeSwing * -140}deg)`;
        }

        const spine = el.querySelector<HTMLElement>('.bc-spine');
        if (spine) spine.style.filter = `brightness(${0.6 + eo * 0.4})`;
      });

      if (progressRef.current && books.length > 1) {
        progressRef.current.style.width = `${(s.current / (books.length - 1)) * 100}%`;
      }
      rafRef.current = requestAnimationFrame(step);
    }
    rafRef.current = requestAnimationFrame(step);

    const clamp = (v: number) => Math.max(0, Math.min(v, books.length - 1));

    // Only intercept horizontal wheel/trackpad gestures (or Shift+Wheel) inside the carousel so vertical page scroll stays smooth
    const onWheel = (e: WheelEvent) => {
      if (state.current.opened !== -1) return;
      const horizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!horizontalIntent) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      state.current.target = clamp(state.current.target + Math.sign(delta) * 0.35);
    };

    const onMouseDown = (e: MouseEvent) => {
      if (state.current.opened !== -1) return;
      state.current.dragging = true;
      state.current.startX = e.clientX;
      state.current.scrollStart = state.current.target;
      state.current.dragDistance = 0;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!state.current.dragging || state.current.opened !== -1) return;
      const dx = e.clientX - state.current.startX;
      state.current.dragDistance = Math.max(state.current.dragDistance, Math.abs(dx));
      state.current.target = clamp(state.current.scrollStart + dx * -0.01);
    };

    const onMouseUp = () => {
      state.current.dragging = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (state.current.opened !== -1 || e.touches.length === 0) return;
      state.current.dragging = true;
      state.current.startX = e.touches[0].clientX;
      state.current.scrollStart = state.current.target;
      state.current.dragDistance = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!state.current.dragging || state.current.opened !== -1 || e.touches.length === 0) return;
      const dx = e.touches[0].clientX - state.current.startX;
      state.current.dragDistance = Math.max(state.current.dragDistance, Math.abs(dx));
      state.current.target = clamp(state.current.scrollStart + dx * -0.01);
    };

    const onTouchEnd = () => {
      state.current.dragging = false;
    };

    root.addEventListener('wheel', onWheel, { passive: false });
    root.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    root.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      root.removeEventListener('wheel', onWheel);
      root.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      root.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [books]);

  const stepBy = useCallback(
    (delta: number) => {
      const s = state.current;
      if (s.opened !== -1) {
        s.opened = -1;
        setReading(false);
      }
      const next = Math.max(0, Math.min(books.length - 1, Math.round(s.target) + delta));
      s.target = next;
    },
    [books.length]
  );

  function handleClick(i: number) {
    const s = state.current;
    if (s.dragDistance > 6) return;
    if (Math.round(s.current) === i) {
      const nextOpen = s.opened === i ? -1 : i;
      s.opened = nextOpen;
      setReading(nextOpen !== -1);
      if (nextOpen !== -1) onOpenBook?.(i, books[i]);
    } else {
      if (s.opened !== -1) {
        s.opened = -1;
        setReading(false);
      }
      s.target = i;
    }
  }

  function closeReading() {
    state.current.opened = -1;
    setReading(false);
  }

  const activeBook = books[activeIndexState] ?? books[0];

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepBy(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepBy(-1);
        } else if (e.key === 'Escape' && reading) {
          closeReading();
        }
      }}
      className={cn(
        'bc-root relative w-full h-[540px] sm:h-[590px] overflow-hidden select-none outline-none',
        className
      )}
    >
      <style>{CSS}</style>

      {showCornerLabels && (
        <>
          <div className="bc-tl">NS</div>
          <div className="bc-tr">LIBRARY</div>
        </>
      )}

      <button
        type="button"
        className={`bc-close ${reading ? 'visible' : ''}`}
        onClick={closeReading}
        aria-label="Close book"
      >
        <div className="bc-close-wrap">
          <span className="bc-line bc-line-1" />
          <span className="bc-line bc-line-2" />
        </div>
      </button>

      <div className={`bc-header ${reading ? 'hidden' : ''}`}>
        <div className="bc-title">{activeBook?.title ?? ''}</div>
        {activeBook?.author && (
          <div className="bc-author">{activeBook.author}</div>
        )}
      </div>

      <div className="bc-scene">
        <div ref={trackRef} className="bc-track">
          {books.map((b, i) => {
            const sW = b.spineW || 40;
            return (
              <div
                key={`${b.title}-${i}`}
                ref={(el) => {
                  wrapperRefs.current[i] = el;
                }}
                className="bc-wrapper"
                onClick={() => handleClick(i)}
              >
                <div className="bc-book" style={{ height: `${b.h}px` }}>
                  {/* Front hinge (cover + inside) */}
                  <div className="bc-face bc-hinge" style={{ transform: `translateZ(${sW / 2}px)` }}>
                    <div className="bc-face bc-front" style={{ width: OPEN_W, background: b.color }}>
                      <div className="bc-overlay" />
                      {b.img ? (
                        <img src={b.img} alt={b.title} className="bc-cover-img" />
                      ) : (
                        <div className="bc-cover-text" style={{ color: b.textColor }}>
                          <span>{b.title}</span>
                          {b.author && <span className="bc-cover-author">{b.author}</span>}
                        </div>
                      )}
                    </div>
                    <div className="bc-face bc-inside" style={{ width: OPEN_W }} />
                  </div>

                  {/* Reading page */}
                  <div className="bc-face bc-page" style={{ transform: `translateZ(${sW / 2 - 1}px)` }}>
                    <div className="bc-page-inner">
                      <div className="bc-page-eyebrow">{b.category ?? 'Selected Work'}</div>
                      <h3 className="bc-page-title">{b.title}</h3>
                      {b.author && <p className="bc-page-author">{b.author}</p>}
                      <div className="bc-page-rule" />
                      {b.note && <p className="bc-page-note">{b.note}</p>}
                    </div>
                  </div>

                  <div
                    className="bc-face bc-back"
                    style={{
                      width: OPEN_W,
                      background: b.color,
                      transform: `rotateY(180deg) translateZ(${sW / 2}px)`,
                    }}
                  />

                  <div
                    className="bc-face bc-spine"
                    style={{
                      width: sW,
                      left: -sW / 2,
                      background: b.isMain ? '#ff4829' : b.color,
                    }}
                  >
                    <div className="bc-spine-text" style={{ color: b.isMain ? '#f6f4f0' : b.textColor }}>
                      {b.title}
                    </div>
                  </div>

                  <div className="bc-face bc-pages bc-pages-right" style={{ width: sW, left: OPEN_W - sW / 2 }} />
                  <div className="bc-face bc-pages bc-pages-top" style={{ height: sW, top: -sW / 2 }} />
                  <div className="bc-face bc-pages bc-pages-bottom" style={{ height: sW, bottom: -sW / 2 }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls & Progress */}
      <div className="bc-controls">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          disabled={activeIndexState <= 0}
          aria-label="Previous book"
          className="bc-nav-btn"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="bc-progress">
          <div ref={progressRef} className="bc-progress-bar" />
        </div>

        <button
          type="button"
          onClick={() => stepBy(1)}
          disabled={activeIndexState >= books.length - 1}
          aria-label="Next book"
          className="bc-nav-btn"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

const CSS = `
.bc-root {
  --bc-text: var(--foreground, #171412);
  --bc-accent: var(--primary, #ff4829);
}
.bc-tl, .bc-tr {
  position: absolute;
  top: 24px;
  z-index: 10;
  opacity: 0.7;
  font-family: var(--font-sans, 'Inter', sans-serif);
}
.bc-tl { left: 24px; font-size: 14px; font-weight: 700; letter-spacing: 0.14em; }
.bc-tr { right: 24px; font-size: 11px; font-weight: 600; letter-spacing: 0.16em; }

.bc-header {
  position: absolute;
  top: 14px;
  left: 0;
  width: 100%;
  text-align: center;
  z-index: 10;
  pointer-events: none;
  padding: 0 16px;
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.bc-header.hidden { opacity: 0; transform: translateY(-10px); }
.bc-title {
  font-family: var(--font-sans, 'Inter', sans-serif);
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  margin: 0;
  color: var(--bc-text);
}
.bc-author {
  margin-top: 4px;
  font-size: 12px;
  font-style: italic;
  color: rgba(23, 20, 18, 0.6);
}

.bc-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(23, 20, 18, 0.16);
  border-radius: 50%;
  background: rgba(246, 244, 240, 0.9);
  cursor: pointer;
  z-index: 110;
  opacity: 0;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.35s ease, transform 0.35s ease, border-color 0.35s ease;
}
.bc-close:hover { transform: scale(1.08); border-color: var(--bc-accent); }
.bc-close.visible { opacity: 1; pointer-events: auto; }
.bc-close-wrap { position: relative; width: 14px; height: 14px; }
.bc-line {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 1.5px;
  background: var(--bc-text);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.bc-close.visible .bc-line-1 { transform: translateY(-50%) rotate(45deg); }
.bc-close.visible .bc-line-2 { transform: translateY(-50%) rotate(-45deg); }
.bc-close:hover .bc-line-1 { transform: translateY(-50%) rotate(135deg); }
.bc-close:hover .bc-line-2 { transform: translateY(-50%) rotate(45deg); }

.bc-scene {
  position: absolute;
  inset: 0;
  perspective: 2600px;
  overflow: hidden;
  cursor: grab;
}
.bc-scene:active { cursor: grabbing; }
.bc-track {
  position: absolute;
  bottom: 74px;
  left: 50%;
  transform-style: preserve-3d;
  will-change: transform;
}

.bc-wrapper {
  position: absolute;
  bottom: 0;
  transform-style: preserve-3d;
  will-change: transform;
  cursor: pointer;
}
.bc-book {
  position: relative;
  width: 240px;
  transform-style: preserve-3d;
  transform-origin: left center;
}

.bc-face {
  position: absolute;
  backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.bc-hinge {
  position: absolute;
  width: 240px;
  height: 100%;
  top: 0;
  left: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
  will-change: transform;
}
.bc-front { width: 100%; height: 100%; top: 0; left: 0; }
.bc-inside {
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: #e6e2da;
  transform: rotateY(180deg) translateZ(1px);
  background-image: linear-gradient(to right, rgba(0, 0, 0, 0.18) 0%, rgba(0, 0, 0, 0) 12%);
}
.bc-page {
  width: 236px;
  height: calc(100% - 4px);
  top: 2px;
  left: 2px;
  background: #fdfcf9;
  box-sizing: border-box;
  box-shadow: inset -5px 0 10px rgba(0, 0, 0, 0.03);
  border-radius: 1px 3px 3px 1px;
}
.bc-page-inner {
  text-align: center;
  padding: 20px 16px;
  max-height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.bc-page-eyebrow {
  font-family: var(--font-sans, 'Inter', sans-serif);
  font-size: 9px;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--bc-accent);
  font-weight: 700;
  margin-bottom: 8px;
}
.bc-page-title {
  font-family: var(--font-sans, 'Inter', sans-serif);
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #171412;
  margin: 0;
  line-height: 1.3;
}
.bc-page-author {
  font-size: 11px;
  font-style: italic;
  color: rgba(23, 20, 18, 0.62);
  margin: 5px 0 0;
}
.bc-page-rule { width: 24px; height: 1.5px; background: var(--bc-accent); margin: 12px auto; flex-shrink: 0; }
.bc-page-note {
  font-size: 11px;
  font-style: italic;
  line-height: 1.55;
  color: rgba(23, 20, 18, 0.84);
  margin: 0;
}

.bc-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    to right,
    rgba(255, 255, 255, 0.18) 0%,
    rgba(255, 255, 255, 0) 12%,
    rgba(0, 0, 0, 0.08) 94%,
    rgba(0, 0, 0, 0.22) 100%
  );
}
.bc-cover-img { width: 100%; height: 100%; object-fit: cover; }
.bc-cover-text {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 24px;
  box-sizing: border-box;
  font-family: var(--font-sans, 'Inter', sans-serif);
  font-size: 18px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  line-height: 1.3;
  text-align: center;
}
.bc-cover-author {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.16em;
  opacity: 0.78;
}

.bc-back { width: 240px; height: 100%; top: 0; left: 0; }

.bc-spine {
  width: 40px;
  height: 100%;
  top: 0;
  left: -20px;
  transform: rotateY(-90deg);
  box-shadow: inset 5px 0 10px rgba(255, 255, 255, 0.18), inset -5px 0 10px rgba(0, 0, 0, 0.28);
  border-right: 1px solid rgba(0, 0, 0, 0.1);
}
.bc-spine-text {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  transform: rotate(180deg);
  font-family: var(--font-sans, 'Inter', sans-serif);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  white-space: nowrap;
  padding: 20px 0;
  width: 100%;
  text-align: center;
  display: flex;
  align-items: center;
  gap: 15px;
}

.bc-pages {
  background: #f4f1ea;
  background-image: repeating-linear-gradient(
    to right,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.05) 2px,
    rgba(0, 0, 0, 0.05) 3px
  );
}
.bc-pages-right { width: 40px; height: 100%; top: 0; left: 220px; transform: rotateY(90deg); }
.bc-pages-top {
  width: 240px;
  height: 40px;
  left: 0;
  top: -20px;
  transform: rotateX(90deg);
  background-image: repeating-linear-gradient(
    to bottom,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.05) 2px,
    rgba(0, 0, 0, 0.05) 3px
  );
}
.bc-pages-bottom {
  width: 240px;
  height: 40px;
  left: 0;
  bottom: -20px;
  transform: rotateX(-90deg);
  background-image: repeating-linear-gradient(
    to bottom,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.05) 2px,
    rgba(0, 0, 0, 0.05) 3px
  );
  box-shadow: 0 0 15px 5px rgba(0, 0, 0, 0.16);
}

.bc-controls {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 14px;
  z-index: 20;
}
.bc-nav-btn {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid rgba(23, 20, 18, 0.16);
  background: rgba(246, 244, 240, 0.85);
  color: var(--bc-text);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease, opacity 0.2s ease;
}
.bc-nav-btn:hover:not(:disabled) {
  border-color: var(--bc-accent);
  color: var(--bc-accent);
  transform: scale(1.06);
}
.bc-nav-btn:disabled {
  opacity: 0.32;
  cursor: default;
}
.bc-progress {
  width: 180px;
  height: 2px;
  background: rgba(23, 20, 18, 0.12);
}
.bc-progress-bar { height: 100%; width: 0%; background: var(--bc-accent); will-change: width; }

@media (max-width: 900px) {
  .bc-progress { width: 120px; }
}
@media (max-width: 600px) {
  .bc-tl, .bc-tr { display: none; }
  .bc-scene { perspective: 2000px; }
}
@media (prefers-reduced-motion: reduce) {
  .bc-book, .bc-hinge, .bc-header, .bc-close, .bc-line { transition: none !important; }
}
`;
