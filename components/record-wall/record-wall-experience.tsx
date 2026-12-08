'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useMotionPreference } from '@/components/motion-preference';
import { CoverRow } from './components/CoverRow';
import { RecordStage } from './components/RecordStage';
import { VinylShelf } from './components/VinylShelf';
import {
  ROOM_PHOTO_URL,
  SPINE_W,
  buildShelfRecords,
  computeLayout,
  type LayoutMetrics,
} from './lib/records';
import { VinylAudioEngine } from './lib/vinylAudio';
import './record-wall.css';

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function RecordWallExperience() {
  const { reduceMotion } = useMotionPreference();
  const records = useMemo(() => buildShelfRecords(), []);
  const illustratedRecords = useMemo(() => records.filter((r) => r.illustrated), [records]);

  const [layout, setLayout] = useState<LayoutMetrics>(() =>
    computeLayout(1440, 800, records.length)
  );
  const [focusedCover, setFocusedCover] = useState(5); // 6th cover ("Profile in Grey")
  const [pulledIndex, setPulledIndex] = useState<number | null>(null);
  const [pullToken, setPullToken] = useState(0);
  const [unfoldDone, setUnfoldDone] = useState(false);
  const [vinylVisible, setVinylVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const shelfSpinesRef = useRef<HTMLDivElement | null>(null);
  const sleeveBtnRef = useRef<HTMLButtonElement | null>(null);
  const spineRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const audioRef = useRef<VinylAudioEngine | null>(null);
  const activeAnimRef = useRef<Animation | null>(null);
  const timersRef = useRef<number[]>([]);
  const unfoldOriginRectRef = useRef<RectBox | null>(null);

  if (!audioRef.current) {
    audioRef.current = new VinylAudioEngine();
  }

  const clearTimers = useCallback(() => {
    while (timersRef.current.length) {
      window.clearTimeout(timersRef.current.pop());
    }
  }, []);

  const cancelActiveAnim = useCallback(() => {
    if (activeAnimRef.current) {
      activeAnimRef.current.cancel();
      activeAnimRef.current = null;
    }
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const updateLayout = () => {
      const { width, height } = stage.getBoundingClientRect();
      if (width > 0 && height > 0) setLayout(computeLayout(width, height, records.length));
    };
    const observer = new ResizeObserver(updateLayout);
    observer.observe(stage);
    updateLayout();
    return () => {
      observer.disconnect();
      clearTimers();
      cancelActiveAnim();
      audioRef.current?.stop();
    };
  }, [records.length, clearTimers, cancelActiveAnim]);

  const setFocusedClamped = useCallback(
    (index: number) => {
      setFocusedCover(Math.max(0, Math.min(illustratedRecords.length - 1, index)));
    },
    [illustratedRecords.length]
  );

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
    audioRef.current?.stop();
  }, []);

  const measureSpineRect = useCallback(
    (shelfIndex: number): RectBox | null => {
      const spineEl = spineRefs.current[shelfIndex];
      if (spineEl && !spineEl.classList.contains('is-hidden-responsive')) {
        const r = spineEl.getBoundingClientRect();
        return { left: r.left, top: r.top, width: r.width, height: r.height };
      }
      const shelfEl = shelfSpinesRef.current;
      if (!shelfEl) return null;
      const shelfRect = shelfEl.getBoundingClientRect();
      const s = layout.scale * layout.recordStageScale;
      return {
        left: shelfRect.left + shelfRect.width / 2 - (SPINE_W * s) / 2,
        top: shelfRect.bottom - 106 * s,
        width: SPINE_W * s,
        height: 106 * s,
      };
    },
    [layout.scale, layout.recordStageScale]
  );

  const computeDeltaFromRect = useCallback((targetRect: RectBox | null, sleeveEl: HTMLElement) => {
    const sleeveRect = sleeveEl.getBoundingClientRect();
    const effectiveScale = sleeveRect.width / 260 || 1;
    const rect = targetRect ?? sleeveRect;
    return {
      dx: (rect.left + rect.width / 2 - (sleeveRect.left + sleeveRect.width / 2)) / effectiveScale,
      dy: (rect.top + rect.height / 2 - (sleeveRect.top + sleeveRect.height / 2)) / effectiveScale,
      sx: Math.max(0.04, rect.width / sleeveRect.width),
      sy: Math.max(0.2, rect.height / sleeveRect.height),
    };
  }, []);

  const pullRecord = useCallback(
    (shelfIndex: number) => {
      const rec = records[shelfIndex];
      if (!rec) return;

      stopPlayback();
      clearTimers();
      cancelActiveAnim();

      // Measure spine rect BEFORE React applies .is-pulled (34px lift)
      unfoldOriginRectRef.current = measureSpineRect(shelfIndex);

      if (rec.illustrated) {
        setFocusedClamped(rec.illustratedIndex);
      }

      setIsClosing(false);
      setUnfoldDone(false);
      setVinylVisible(false);
      setPulledIndex(shelfIndex);
      setPullToken((t) => t + 1);
    },
    [records, stopPlayback, clearTimers, cancelActiveAnim, measureSpineRect, setFocusedClamped]
  );

  // Run sleeve unfold animation whenever a record is pulled
  useLayoutEffect(() => {
    if (pulledIndex === null || isClosing || pullToken === 0) return;
    const sleeveEl = sleeveBtnRef.current;
    if (!sleeveEl) return;

    const finishUnfold = () => {
      setVinylVisible(true);
      const id = window.setTimeout(() => {
        setUnfoldDone(true);
      }, 16);
      timersRef.current.push(id);
    };

    if (reduceMotion || typeof sleeveEl.animate !== 'function') {
      setVinylVisible(true);
      setUnfoldDone(true);
      return;
    }

    const origin = computeDeltaFromRect(unfoldOriginRectRef.current, sleeveEl);
    const anim = sleeveEl.animate(
      [
        {
          transform: `translate(${origin.dx}px, ${origin.dy}px) scale(${origin.sx}, ${origin.sy})`,
          filter: 'brightness(0.7)',
          boxShadow: '0 4px 10px -4px rgba(23, 24, 28, 0.22)',
          offset: 0,
        },
        {
          transform: `translate(${origin.dx * 0.26}px, ${origin.dy * 0.14}px) scale(0.26, 0.88)`,
          filter: 'brightness(0.88)',
          boxShadow: '0 16px 32px -12px rgba(23, 24, 28, 0.28)',
          offset: 0.48,
        },
        {
          transform: 'translate(0px, 0px) scale(1, 1)',
          filter: 'brightness(1)',
          boxShadow:
            '0 28px 54px -16px rgba(23, 24, 28, 0.34), 0 8px 18px -8px rgba(23, 24, 28, 0.16)',
          offset: 1,
        },
      ],
      {
        duration: 820,
        easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)',
        fill: 'none',
      }
    );

    activeAnimRef.current = anim;
    anim.onfinish = () => {
      if (activeAnimRef.current === anim) activeAnimRef.current = null;
      finishUnfold();
    };
  }, [pulledIndex, pullToken, isClosing, computeDeltaFromRect, reduceMotion]);

  const putRecordBack = useCallback(() => {
    if (pulledIndex === null || isClosing) return;

    const closingIndex = pulledIndex;
    stopPlayback();
    clearTimers();
    cancelActiveAnim();

    setUnfoldDone(false);
    setIsClosing(true);

    const completePutBack = () => {
      setVinylVisible(false);
      setPulledIndex(null);
      setIsClosing(false);
    };

    const sleeveEl = sleeveBtnRef.current;
    if (!sleeveEl || reduceMotion || typeof sleeveEl.animate !== 'function') {
      completePutBack();
      return;
    }

    const timerId = window.setTimeout(() => {
      setVinylVisible(false);
      const destRect = measureSpineRect(closingIndex);
      const dest = computeDeltaFromRect(destRect, sleeveEl);

      const anim = sleeveEl.animate(
        [
          {
            transform: 'translate(0px, 0px) scale(1, 1)',
            filter: 'brightness(1)',
            offset: 0,
          },
          {
            transform: `translate(${dest.dx * 0.35}px, ${dest.dy * 0.22}px) scale(0.24, 0.84)`,
            filter: 'brightness(0.84)',
            offset: 0.45,
          },
          {
            transform: `translate(${dest.dx}px, ${dest.dy}px) scale(${dest.sx}, ${dest.sy})`,
            filter: 'brightness(0.7)',
            offset: 1,
          },
        ],
        {
          duration: 520,
          easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)',
          fill: 'forwards',
        }
      );

      activeAnimRef.current = anim;
      anim.onfinish = () => {
        if (activeAnimRef.current === anim) activeAnimRef.current = null;
        anim.cancel();
        completePutBack();
      };
    }, 220);

    timersRef.current.push(timerId);
  }, [
    pulledIndex,
    isClosing,
    stopPlayback,
    clearTimers,
    cancelActiveAnim,
    measureSpineRect,
    computeDeltaFromRect,
    reduceMotion,
  ]);

  const stepVisibleShelf = useCallback(
    (delta: number) => {
      if (pulledIndex === null) return;
      const { visibleStart, visibleEnd } = layout;
      const span = visibleEnd - visibleStart + 1;
      if (span <= 0) return;

      let nextIdx: number;
      if (pulledIndex < visibleStart || pulledIndex > visibleEnd) {
        nextIdx = delta > 0 ? visibleStart : visibleEnd;
      } else {
        const rel = pulledIndex - visibleStart;
        nextIdx = visibleStart + ((rel + delta + span) % span);
      }
      pullRecord(nextIdx);
    },
    [pulledIndex, layout, pullRecord]
  );

  const togglePlay = useCallback(() => {
    if (pulledIndex === null || isClosing) return;
    if (isPlaying) {
      audioRef.current?.stop();
    } else {
      audioRef.current?.start(pulledIndex);
    }
    setIsPlaying(!isPlaying);
  }, [pulledIndex, isClosing, isPlaying]);

  const handleSpineClick = useCallback(
    (shelfIndex: number) => {
      if (pulledIndex === shelfIndex && !isClosing) {
        putRecordBack();
      } else {
        pullRecord(shelfIndex);
      }
    },
    [pulledIndex, isClosing, putRecordBack, pullRecord]
  );

  // Keep shortcuts inside the listening room so the rest of the page scrolls normally.
  const onKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (pulledIndex === null) {
          setFocusedClamped(focusedCover - 1);
        } else {
          stepVisibleShelf(-1);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (pulledIndex === null) {
          setFocusedClamped(focusedCover + 1);
        } else {
          stepVisibleShelf(1);
        }
      } else if (e.key === 'Escape') {
        if (pulledIndex !== null) {
          e.preventDefault();
          putRecordBack();
        }
      } else if (e.target === e.currentTarget && e.key === 'Enter') {
        e.preventDefault();
        if (pulledIndex === null) {
          const selected = illustratedRecords[focusedCover];
          if (selected) pullRecord(selected.shelfIndex);
        } else {
          putRecordBack();
        }
      } else if (e.target === e.currentTarget && e.key === ' ' && pulledIndex !== null) {
        e.preventDefault();
        togglePlay();
      }
  }, [pulledIndex, focusedCover, illustratedRecords, setFocusedClamped, stepVisibleShelf, putRecordBack, pullRecord, togglePlay]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry && !entry.isIntersecting) stopPlayback();
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stopPlayback]);

  const activeRecord = pulledIndex !== null ? records[pulledIndex] : null;
  const mode = pulledIndex !== null && !isClosing ? 'shelf' : 'wall';

  return (
    <div className="record-wall-experience">
    <div ref={stageRef} className="stage" id="stage" data-mode={mode} data-playing={String(isPlaying)} onKeyDown={onKeyDown} tabIndex={0} aria-label="Interactive listening room. Use the arrow keys to browse, Enter to pull or return a record, and Space to play.">
      <div
        className="canvas"
        id="canvas"
        ref={canvasRef}
        style={{ transform: `translate(-50%, -50%) scale(${layout.scale})` }}
      >
        <img
          className="room-photo"
          src={ROOM_PHOTO_URL}
          alt="Minimalist white living room with a low shelf along the back wall"
          draggable={false}
          loading="lazy"
          decoding="async"
        />

        <section
          className={`wall${layout.isCompact ? ' is-compact' : ''}`}
          id="wall"
          aria-label="Wall music interface"
          style={{
            left: `${layout.wallLeft}px`,
            top: `${layout.wallTop}px`,
            width: `${layout.wallWidth}px`,
            height: `${layout.wallHeight}px`,
          }}
        >
          <CoverRow
            records={illustratedRecords}
            focusedCover={focusedCover}
            wallWidth={layout.wallWidth}
            canvasScale={layout.scale}
            isHidden={pulledIndex !== null}
            onFocusChange={setFocusedClamped}
            onPullRecord={pullRecord}
          />

          <RecordStage
            record={activeRecord}
            layout={layout}
            unfoldDone={unfoldDone}
            isClosing={isClosing}
            vinylVisible={vinylVisible}
            isPlaying={isPlaying}
            sleeveBtnRef={sleeveBtnRef}
            onPutBack={putRecordBack}
            onTogglePlay={togglePlay}
            onPrev={() => stepVisibleShelf(-1)}
            onNext={() => stepVisibleShelf(1)}
          />
        </section>

        <VinylShelf
          records={records}
          layout={layout}
          pulledIndex={pulledIndex}
          canvasRef={canvasRef}
          shelfSpinesRef={shelfSpinesRef}
          spineRefs={spineRefs}
          onSpineClick={handleSpineClick}
        />
      </div>
    </div>
    </div>
  );
}
