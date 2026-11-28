import { useState } from 'react';
import { Glyph } from '../icons';
import { HomeIndicator, StatusModern } from './common';

export function Island({ expanded, onToggle, interactive = true }: { expanded: boolean; onToggle: () => void; interactive?: boolean }) {
  return (
    <button
      type="button"
      className={`island ${expanded ? 'expanded' : ''}`}
      onClick={onToggle}
      aria-label={expanded ? 'Collapse Dynamic Island' : 'Expand Dynamic Island'}
      aria-expanded={expanded}
      tabIndex={interactive ? 0 : -1}
    >
      <span className="isl-compact">
        <span className="isl-art" />
        <span className="isl-wave">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} style={{ animationDelay: `${i * -0.17}s` }} />
          ))}
        </span>
      </span>
      <span className="isl-full">
        <span className="isl-top">
          <span className="isl-art big" />
          <span className="isl-meta">
            <b>Afterglow</b>
            <span>Nine Forty-One</span>
          </span>
          <span className="isl-wave">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} style={{ animationDelay: `${i * -0.17}s` }} />
            ))}
          </span>
        </span>
        <span className="isl-prog">
          <span>1:12</span>
          <span className="bar">
            <i />
          </span>
          <span>-2:31</span>
        </span>
        <span className="isl-ctl">
          <Glyph name="prev" size={28} color="#fff" />
          <Glyph name="pause" size={32} color="#fff" />
          <Glyph name="next" size={28} color="#fff" />
        </span>
      </span>
    </button>
  );
}

export function Ios16({ start }: { home?: number; start?: string }) {
  const [expanded, setExpanded] = useState(start === 'expanded');
  return (
    <div className="i16">
      <svg className="i16-scene" viewBox="0 0 393 852" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="i16sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0d1940" />
            <stop offset=".32" stopColor="#38407f" />
            <stop offset=".55" stopColor="#a56c9c" />
            <stop offset=".68" stopColor="#ef997f" />
            <stop offset=".78" stopColor="#ffd2a0" />
          </linearGradient>
          <linearGradient id="i16far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a68a8" />
            <stop offset="1" stopColor="#4b3f7a" />
          </linearGradient>
          <linearGradient id="i16mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4c3d7d" />
            <stop offset="1" stopColor="#261d4b" />
          </linearGradient>
        </defs>
        <rect width="393" height="852" fill="url(#i16sky)" />
        {[
          [40, 60],
          [120, 34],
          [300, 50],
          [350, 110],
          [70, 150],
          [210, 30],
          [260, 120],
          [20, 250],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.2 : 0.8} fill="#fff" opacity=".7" />
        ))}
        <circle cx="300" cy="610" r="26" fill="#ffe2b8" opacity=".75" />
        <path d="M0 600 L50 560 L95 580 L150 520 L200 560 L250 530 L310 575 L360 540 L393 560 L393 852 L0 852Z" fill="url(#i16far)" />
      </svg>

      <StatusModern side={96} top={18} />
      <div className="i16-date">Friday, September 16</div>
      <div className="i16-time">9:41</div>

      <svg className="i16-front" viewBox="0 0 393 852" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="i16near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a2c6e" />
            <stop offset=".5" stopColor="#1b1440" />
            <stop offset="1" stopColor="#0c0820" />
          </linearGradient>
        </defs>
        <path d="M0 852 L0 560 L60 505 L115 452 L160 360 L196 286 L232 212 L262 262 L292 318 L336 372 L393 410 L393 852Z" fill="url(#i16near)" />
        <path d="M232 212 L246 236 L238 240 L230 258 L220 240 L212 248Z" fill="#c8bdf0" opacity=".55" />
        <path d="M0 852 L0 690 L90 650 L170 700 L250 660 L330 700 L393 680 L393 852Z" fill="url(#i16mid)" opacity=".9" />
      </svg>

      <Island expanded={expanded} onToggle={() => setExpanded((v) => !v)} />

      <span className="i16-btn left">
        <Glyph name="flashlight" size={22} color="#fff" />
      </span>
      <span className="i16-btn right">
        <Glyph name="camera" size={22} color="#fff" />
      </span>
      <HomeIndicator />
    </div>
  );
}
