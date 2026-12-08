import React, { useEffect, useRef, useState } from 'react';
import {
  COVER_STEP,
  computeCoverTrackX,
  type RecordItem,
} from '../lib/records';

interface CoverRowProps {
  records: RecordItem[];
  focusedCover: number;
  wallWidth: number;
  canvasScale: number;
  isHidden: boolean;
  onFocusChange: (index: number) => void;
  onPullRecord: (shelfIndex: number) => void;
}

export function CoverRow({
  records,
  focusedCover,
  wallWidth,
  canvasScale,
  isHidden,
  onFocusChange,
  onPullRecord,
}: CoverRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const dragFrameRef = useRef<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef({
    active: false,
    pointerId: null as number | null,
    startX: 0,
    dx: 0,
    moved: false,
    suppressClick: false,
  });

  const wheelRef = useRef({
    lockedUntil: 0,
    accum: 0,
    resetTimer: 0,
  });

  const latestRef = useRef({ focusedCover, canvasScale, isHidden, onFocusChange });
  latestRef.current = { focusedCover, canvasScale, isHidden, onFocusChange };

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active || e.pointerId !== d.pointerId) return;
      const dxCanvas = (e.clientX - d.startX) / (latestRef.current.canvasScale || 1);
      if (!d.moved && Math.abs(dxCanvas) > 6) {
        d.moved = true;
        setIsDragging(true);
      }
      if (d.moved) {
        d.dx = dxCanvas;
        if (dragFrameRef.current === null) {
          dragFrameRef.current = window.requestAnimationFrame(() => {
            dragFrameRef.current = null;
            setDragOffset(dragRef.current.dx);
          });
        }
      }
    };

    const finishDrag = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active || e.pointerId !== d.pointerId) return;
      d.active = false;
      d.pointerId = null;
      if (dragFrameRef.current !== null) {
        window.cancelAnimationFrame(dragFrameRef.current);
        dragFrameRef.current = null;
      }
      setIsDragging(false);
      setDragOffset(0);

      if (d.moved) {
        const stepDelta = -Math.round(d.dx / COVER_STEP);
        d.suppressClick = true;
        latestRef.current.onFocusChange(latestRef.current.focusedCover + stepDelta);
        window.setTimeout(() => {
          d.suppressClick = false;
        }, 60);
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
      if (dragFrameRef.current !== null) {
        window.cancelAnimationFrame(dragFrameRef.current);
        dragFrameRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const wheel = wheelRef.current;

    const onWheel = (e: WheelEvent) => {
      if (latestRef.current.isHidden) return;
      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && !e.shiftKey) return;
      e.preventDefault();

      const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const now = Date.now();
      const w = wheel;

      window.clearTimeout(w.resetTimer);
      w.resetTimer = window.setTimeout(() => {
        w.accum = 0;
      }, 140);

      if (now < w.lockedUntil) return;

      w.accum += raw;
      if (Math.abs(w.accum) >= 18) {
        const dir = w.accum > 0 ? 1 : -1;
        latestRef.current.onFocusChange(latestRef.current.focusedCover + dir);
        w.accum = 0;
        w.lockedUntil = now + 280;
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.clearTimeout(wheel.resetTimer);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isHidden || e.button !== 0) return;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      dx: 0,
      moved: false,
      suppressClick: false,
    };
  };

  const trackX = computeCoverTrackX(wallWidth, focusedCover) + dragOffset;
  const activeRecord = records[focusedCover];

  return (
    <>
      <div
        ref={rowRef}
        id="coverRow"
        className={`cover-row${isDragging ? ' is-dragging' : ''}${isHidden ? ' is-hidden' : ''}`}
        aria-label="Album covers"
        aria-hidden={isHidden}
        onPointerDown={handlePointerDown}
      >
        <div
          id="coverTrack"
          className="cover-track"
          style={{ transform: `translateX(${trackX}px)` }}
        >
          {records.map((rec, idx) => {
            const focused = idx === focusedCover;
            return (
              <button
                key={rec.shelfIndex}
                type="button"
                className={`cover-card${focused ? ' is-focused' : ''}`}
                data-cover-index={idx}
                aria-label={`${rec.title} by ${rec.artist}`}
                aria-current={focused ? 'true' : 'false'}
                tabIndex={isHidden ? -1 : 0}
                onClick={() => {
                  if (dragRef.current.suppressClick || isHidden) return;
                  if (focusedCover === idx) {
                    onPullRecord(rec.shelfIndex);
                  } else {
                    onFocusChange(idx);
                  }
                }}
              >
                <img src={rec.cover} alt={`${rec.title} cover`} draggable={false} loading="lazy" decoding="async" />
              </button>
            );
          })}
        </div>

        <div className="cover-caption" id="coverCaption">
          <div className="cover-caption-artist" id="captionArtist">
            {activeRecord?.artist ?? ''}
          </div>
          <div className="cover-caption-title" id="captionTitle">
            {activeRecord?.title ?? ''}
          </div>
          <div className="cover-caption-year" id="captionYear">
            {activeRecord ? String(activeRecord.year) : ''}
          </div>
        </div>
      </div>

      <div className={`wall-hint${isHidden ? ' is-hidden' : ''}`} id="wallHint">
        Pull a record from the shelf
      </div>
    </>
  );
}
