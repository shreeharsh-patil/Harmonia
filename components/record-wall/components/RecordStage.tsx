import React from 'react';
import { spineTextColor, type LayoutMetrics, type RecordItem } from '../lib/records';

const EMPTY_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";

interface RecordStageProps {
  record: RecordItem | null;
  layout: LayoutMetrics;
  unfoldDone: boolean;
  isClosing: boolean;
  vinylVisible: boolean;
  isPlaying: boolean;
  sleeveBtnRef: React.RefObject<HTMLButtonElement | null>;
  onPutBack: () => void;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function RecordStage({
  record,
  layout,
  unfoldDone,
  isClosing,
  vinylVisible,
  isPlaying,
  sleeveBtnRef,
  onPutBack,
  onTogglePlay,
  onPrev,
  onNext,
}: RecordStageProps) {
  const isActive = record !== null;
  const showDetails = isActive && unfoldDone && !isClosing;

  const stageTransform =
    layout.recordStageScale < 1 ||
    layout.recordStageOffsetX !== 0 ||
    layout.recordStageOffsetY !== 0
      ? `translate(${layout.recordStageOffsetX}px, ${layout.recordStageOffsetY}px) scale(${layout.recordStageScale})`
      : undefined;

  const labelBg = record ? record.labelColor : '#d8ccb0';
  const labelFg = spineTextColor(labelBg);

  return (
    <>
      <div
        className={`record-stage${isActive ? ' is-active' : ''}`}
        id="recordStage"
        style={{ transform: stageTransform }}
      >
        <div
          className={`vinyl-wrap${vinylVisible ? ' is-visible' : ''}${
            showDetails ? ' is-out' : ''
          }${isClosing ? ' is-retracting' : ''}`}
          id="vinylWrap"
        >
          <button
            type="button"
            className={`vinyl-disc${isPlaying ? ' is-spinning' : ''}`}
            id="vinylDisc"
            aria-label={isPlaying ? 'Pause demo sound' : 'Play demo sound'}
            aria-pressed={isPlaying}
            tabIndex={showDetails ? 0 : -1}
            onClick={onTogglePlay}
          >
            <span
              className="vinyl-label"
              id="vinylLabel"
              aria-hidden="true"
              style={{ backgroundColor: labelBg, color: labelFg }}
            >
              <span className="vinyl-label-top" id="vinylLabelArtist">
                {record?.artist ?? ''}
              </span>
              <span className="vinyl-spindle" />
              <span className="vinyl-label-bottom" id="vinylLabelTitle">
                {record?.title ?? ''}
              </span>
            </span>
          </button>
        </div>

        <button
          ref={sleeveBtnRef}
          type="button"
          className={`sleeve-btn${isActive ? ' is-shown' : ''}`}
          id="sleeveBtn"
          aria-label="Put the record back"
          onClick={onPutBack}
        >
          <img
            id="sleeveImg"
            src={record ? record.cover : EMPTY_IMG}
            alt={record ? `${record.title} by ${record.artist}` : ''}
            draggable={false}
          />
        </button>

        <div
          className={`tonearm-wrap${showDetails ? ' is-visible' : ''}`}
          id="tonearmWrap"
          aria-hidden="true"
        >
          <div className="tonearm-pivot" />
          <div className={`tonearm-arm${isPlaying ? ' is-playing' : ''}`} id="tonearmArm">
            <div className="tonearm-counterweight" />
            <div className="tonearm-rod" />
            <div className="tonearm-headshell" />
          </div>
        </div>
      </div>

      <div className={`title-block${showDetails ? ' is-visible' : ''}`} id="titleBlock">
        <div className="title-artist" id="titleArtist">
          {record?.artist ?? ''}
        </div>
        <h3 className="title-album" id="titleAlbum">
          {record?.title ?? ''}
        </h3>
        <div className="title-meta" id="titleMeta">
          {record ? `Listening room demo · ${record.year}` : ''}
        </div>
      </div>

      <div
        className={`player-card${showDetails ? ' is-visible' : ''}${
          isPlaying ? ' is-playing' : ''
        }`}
        id="playerCard"
        aria-label="Record player"
      >
        <div className="player-top">
          <img
            className="player-thumb"
            id="playerThumb"
            src={record ? record.cover : EMPTY_IMG}
            alt={record ? `${record.title} thumbnail` : ''}
            draggable={false}
          />
          <div className="player-info">
            <div className="player-primary" id="playerPrimary">
              {record ? `${record.title} · ${record.artist}` : ''}
            </div>
            <div className="player-track" id="playerTrack">
              {record?.firstTrack ?? ''}
            </div>
          </div>
          <div className="eq" aria-hidden="true">
            <span className="eq-bar" />
            <span className="eq-bar" />
            <span className="eq-bar" />
            <span className="eq-bar" />
          </div>
        </div>

        <div className="player-controls">
          <button
            type="button"
            className="player-btn"
            id="prevBtn"
            aria-label="Previous record"
            tabIndex={showDetails ? 0 : -1}
            onClick={onPrev}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <rect x="1.5" y="2" width="1.6" height="8" rx="0.5" />
              <path d="M10.2 2.2L4.2 6l6 3.8V2.2Z" />
            </svg>
          </button>

          <button
            type="button"
            className="player-btn player-btn-play"
            id="playBtn"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            aria-pressed={isPlaying}
            tabIndex={showDetails ? 0 : -1}
            onClick={onTogglePlay}
          >
            {isPlaying ? (
              <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <rect x="2.5" y="2" width="2.4" height="8" rx="0.6" />
                <rect x="7.1" y="2" width="2.4" height="8" rx="0.6" />
              </svg>
            ) : (
              <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M3 2l7.5 4L3 10V2Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="player-btn"
            id="nextBtn"
            aria-label="Next record"
            tabIndex={showDetails ? 0 : -1}
            onClick={onNext}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M1.8 2.2L7.8 6l-6 3.8V2.2Z" />
              <rect x="8.9" y="2" width="1.6" height="8" rx="0.5" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
