import { useEffect, useState } from 'react';
import { Glyph } from '../icons';
import { AppIcon, Status7, useDrag } from './common';

const GRID = ['messages', 'calendar', 'photos', 'facetime', 'weather', 'clock', 'maps', 'videos', 'notes', 'reminders', 'stocks', 'store', 'wallet', 'contacts', 'calculator', 'settings'];
const LABELS: Record<string, string> = { wallet: 'Passbook', store: 'App Store' };
const DOCK = ['phone', 'mail', 'safari', 'music'];
const W = 320;

export function Ios7({ home, start }: { home: number; start?: string }) {
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [unlocked, setUnlocked] = useState(start === 'home');

  useEffect(() => {
    if (home === 0) return;
    setUnlocked(false);
    setX(0);
  }, [home]);

  const drag = useDrag({
    onStart: () => setDragging(true),
    onMove: (dx) => setX(Math.max(0, dx)),
    onEnd: (dx) => {
      setDragging(false);
      if (dx > 100) {
        setX(W);
        window.setTimeout(() => setUnlocked(true), 320);
      } else setX(0);
    },
  });

  const p = unlocked ? 1 : Math.min(1, x / W);

  return (
    <div className="i7">
      <div className="i7-wall" />
      <div
        className="i7-home"
        style={{ opacity: p, transform: `scale(${1.25 - 0.25 * p})`, filter: `blur(${(1 - p) * 6}px)` }}
        aria-hidden={!unlocked}
      >
        <Status7 />
        <div className="i7-grid">
          {GRID.map((a) => (
            <AppIcon key={a} app={a} name={LABELS[a]} look="flat" size={60} date={{ weekday: 'Friday', day: 20 }} />
          ))}
        </div>
        <div className="i7-dots">
          <i className="on" />
          <i />
          <i />
        </div>
        <div className="i7-dock">
          {DOCK.map((a) => (
            <AppIcon key={a} app={a} look="flat" size={60} />
          ))}
        </div>
      </div>

      {!unlocked && (
        <div
          className={`i7-lock ${dragging ? '' : 'settle'}`}
          style={{ transform: `translateX(${x}px)` }}
          role="button"
          tabIndex={0}
          aria-label="Drag right to unlock"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
              e.preventDefault();
              setX(W);
              window.setTimeout(() => setUnlocked(true), 320);
            }
          }}
          {...drag}
        >
          <div className="i7-lockdim" />
          <Status7 lock />
          <span className="i7-grab grab-top" />
          <div className="i7-time">9:41</div>
          <div className="i7-date">Friday, September 20</div>
          <div className="i7-slide">
            <Glyph name="chevronRight" size={16} color="rgba(255,255,255,.7)" />
            <span className="i7-shimmer" style={{ opacity: 1 - x / 140 }}>
              slide to unlock
            </span>
          </div>
          <span className="i7-grab grab-bottom" />
          <span className="i7-cam">
            <Glyph name="camera" size={20} color="rgba(255,255,255,.85)" />
          </span>
        </div>
      )}
    </div>
  );
}
