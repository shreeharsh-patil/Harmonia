import React, { useState } from 'react';
import type { LayoutMetrics, RecordItem } from '../lib/records';

interface TooltipState {
  visible: boolean;
  title: string;
  artist: string;
  left: number;
  top: number;
}

interface VinylShelfProps {
  records: RecordItem[];
  layout: LayoutMetrics;
  pulledIndex: number | null;
  canvasRef: React.RefObject<HTMLDivElement | null>;
  shelfSpinesRef: React.RefObject<HTMLDivElement | null>;
  spineRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  onSpineClick: (shelfIndex: number) => void;
}

export function VinylShelf({
  records,
  layout,
  pulledIndex,
  canvasRef,
  shelfSpinesRef,
  spineRefs,
  onSpineClick,
}: VinylShelfProps) {
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    title: '',
    artist: '',
    left: 0,
    top: 0,
  });

  const showTooltip = (spineEl: HTMLButtonElement, rec: RecordItem) => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    if (rec.shelfIndex < layout.visibleStart || rec.shelfIndex > layout.visibleEnd) return;

    const canvasRect = canvasEl.getBoundingClientRect();
    const spineRect = spineEl.getBoundingClientRect();
    const s = layout.scale;

    let cx = (spineRect.left + spineRect.width / 2 - canvasRect.left) / s;
    const topY = (spineRect.top - canvasRect.top) / s - 12;

    const halfW = 86;
    cx = Math.max(layout.visLeft + halfW, Math.min(layout.visRight - halfW, cx));

    setTooltip({
      visible: true,
      title: rec.title,
      artist: rec.artist,
      left: cx,
      top: topY,
    });
  };

  const hideTooltip = () => {
    setTooltip((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  };

  return (
    <>
      <nav
        className="shelf"
        id="shelf"
        aria-label="Vinyl record shelf"
        style={{ left: `${layout.shelfLeft}px` }}
      >
        <div className="shelf-shadow" aria-hidden="true" />
        <div className="shelf-spines" id="shelfSpines" ref={shelfSpinesRef}>
          {records.map((rec) => {
            const visible =
              rec.shelfIndex >= layout.visibleStart && rec.shelfIndex <= layout.visibleEnd;
            const pulled = pulledIndex === rec.shelfIndex;
            const style = {
              '--h': `${rec.spineHeight}px`,
              '--lean': `${rec.lean}deg`,
              '--bg': rec.color,
              '--fg': rec.textColor,
            } as React.CSSProperties;

            return (
              <button
                key={rec.shelfIndex}
                ref={(el) => {
                  spineRefs.current[rec.shelfIndex] = el;
                }}
                type="button"
                className={`spine${!visible ? ' is-hidden-responsive' : ''}${
                  pulled ? ' is-pulled' : ''
                }`}
                data-shelf-index={rec.shelfIndex}
                aria-label={`${rec.title} by ${rec.artist}`}
                aria-hidden={!visible}
                tabIndex={visible ? 0 : -1}
                style={style}
                onMouseEnter={(e) => showTooltip(e.currentTarget, rec)}
                onMouseLeave={hideTooltip}
                onFocus={(e) => showTooltip(e.currentTarget, rec)}
                onBlur={hideTooltip}
                onClick={() => {
                  hideTooltip();
                  onSpineClick(rec.shelfIndex);
                }}
              >
                <svg viewBox="0 0 8 8" className="spine-glyph" aria-hidden="true">
                  <circle cx="4" cy="4" r="3" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="4" cy="4" r="1" fill="currentColor" />
                </svg>
                <span className="spine-label" aria-hidden="true">
                  <span className="spine-title">{rec.title}</span>
                  <span className="spine-artist">{rec.artist}</span>
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <div
        className={`shelf-tooltip${tooltip.visible ? ' is-visible' : ''}`}
        id="shelfTooltip"
        role="tooltip"
        aria-hidden={!tooltip.visible}
        style={{ left: `${tooltip.left}px`, top: `${tooltip.top}px` }}
      >
        <span className="tooltip-title" id="tooltipTitle">
          {tooltip.title}
        </span>
        <span className="tooltip-artist" id="tooltipArtist">
          {tooltip.artist}
        </span>
      </div>
    </>
  );
}
