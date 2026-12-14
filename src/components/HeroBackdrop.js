import React, { memo } from 'react';

/*
 * Animated hero background. Everything sits on the 64px grid drawn by .hero-grid-lines:
 * horizontal grid lines are at y = row × 64px, vertical ones at x = 50% − 32px + col × 64px
 * (col 0 is just left of the centre). Beams travel along those lines and cells pulse between them.
 */

// Light beams along horizontal grid lines; `reverse` runs right to left.
// `desktopOnly` beams would cross the text on phones, where it fills the width.
const BEAMS_X = [
  { row: 2, dur: 9, delay: 0, tone: 'a' },
  { row: 5, dur: 11, delay: 3.2, tone: 'b', reverse: true },
  { row: 8, dur: 10, delay: 6.1, tone: 'a', desktopOnly: true },
  { row: 11, dur: 12, delay: 1.6, tone: 'b', reverse: true, desktopOnly: true },
];

// Light beams falling along vertical grid lines
const BEAMS_Y = [
  { col: -6, dur: 10, delay: 1.1, tone: 'b' },
  { col: -2, dur: 12, delay: 4.4, tone: 'a' },
  { col: 1, dur: 9, delay: 7.3, tone: 'b', desktopOnly: true },
  { col: 5, dur: 11, delay: 2.8, tone: 'a' },
];

// Grid cells that softly light up and fade, placed in the gaps around the text and portrait (desktop only)
const CELLS = [
  { col: 1, row: 6, dur: 7, delay: 0.5 },
  { col: 5, row: 2, dur: 9, delay: 3 },
  { col: 10, row: 4, dur: 8, delay: 5.5 },
  { col: 2, row: 9, dur: 10, delay: 2 },
  { col: -10, row: 6, dur: 7.5, delay: 6.5 },
  { col: 10, row: 11, dur: 9, delay: 4 },
];

const timing = ({ dur, delay }) => ({ '--dur': `${dur}s`, '--delay': `${delay}s` });

function HeroBackdrop() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-grid">
        <div className="hero-grid-lines" />
        <div className="hero-grid-hot" />

        {CELLS.map((c) => (
          <span key={`c${c.col}-${c.row}`} className="grid-cell" style={{ '--col': c.col, '--row': c.row, ...timing(c) }} />
        ))}

        {BEAMS_X.map((b) => (
          <span
            key={`x${b.row}`}
            className={`beam beam-x tone-${b.tone} ${b.reverse ? 'is-reverse' : ''} ${b.desktopOnly ? 'is-desktop-only' : ''}`}
            style={{ '--row': b.row, ...timing(b) }}
          />
        ))}

        {BEAMS_Y.map((b) => (
          <span
            key={`y${b.col}`}
            className={`beam beam-y tone-${b.tone} ${b.desktopOnly ? 'is-desktop-only' : ''}`}
            style={{ '--col': b.col, ...timing(b) }}
          />
        ))}
      </div>

      <div className="hero-glow hero-glow-a" />
      <div className="hero-glow hero-glow-b" />
      <div className="hero-cursor-glow" />
    </div>
  );
}

// The hero re-renders on every typewriter tick; the backdrop never needs to.
export default memo(HeroBackdrop);
