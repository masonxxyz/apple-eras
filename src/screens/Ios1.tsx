import { useEffect, useState } from 'react';
import { AppIcon, StatusOld, clamp, useDrag } from './common';

const GRID = ['messages', 'calendar', 'photos', 'camera', 'videos', 'stocks', 'maps', 'weather', 'clock', 'calculator', 'notes', 'settings'];
const LABELS: Record<string, string> = { messages: 'Text' };
const DOCK = ['phone', 'mail', 'safari', 'ipod'];
const MAX = 190;

export function Ios1({ home, start }: { home: number; start?: string }) {
  const [unlocked, setUnlocked] = useState(start === 'home');
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (home === 0) return;
    setUnlocked(false);
    setX(0);
  }, [home]);

  const drag = useDrag({
    onStart: () => setDragging(true),
    onMove: (dx) => setX(clamp(dx, 0, MAX)),
    onEnd: (dx) => {
      setDragging(false);
      if (dx > MAX * 0.85) {
        setX(MAX);
        window.setTimeout(() => setUnlocked(true), 120);
      } else setX(0);
    },
  });

  return (
    <div className={`i1 ${unlocked ? 'is-unlocked' : ''}`}>
      <div className="i1-home" aria-hidden={!unlocked}>
        <StatusOld />
        <div className="i1-grid">
          {GRID.map((a) => (
            <div key={a} className="i1-cell">
              <AppIcon app={a} name={LABELS[a]} look="gloss" size={57} date={{ weekday: 'Friday', day: 29 }} />
            </div>
          ))}
        </div>
        <div className="i1-dock">
          <div className="i1-shelf" />
          {DOCK.map((a) => (
            <AppIcon key={a} app={a} look="gloss" size={57} />
          ))}
        </div>
      </div>

      <div className="i1-lock">
        <div className="i1-wall" />
        <div className="i1-top">
          <StatusOld lock />
          <div className="i1-time">9:41</div>
          <div className="i1-date">Friday, June 29</div>
        </div>
        <div className="i1-bottom">
          <div className="i1-track">
            <span className="i1-shimmer" style={{ opacity: 1 - x / 110 }}>
              slide to unlock
            </span>
            <button
              type="button"
              aria-label="Slide to unlock"
              className={`i1-knob ${dragging ? '' : 'settle'}`}
              style={{ transform: `translateX(${x}px)` }}
              {...drag}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  setX(MAX);
                  window.setTimeout(() => setUnlocked(true), 200);
                }
              }}
            >
              <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
                <path d="M4 9.5h9V5l7.5 7-7.5 7v-4.5H4z" fill="#8d9095" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
