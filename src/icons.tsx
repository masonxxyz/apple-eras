import type { CSSProperties, JSX } from 'react';

const petals = ['#fbbf24', '#fb923c', '#f43f5e', '#d946ef', '#6366f1', '#0ea5e9', '#22c55e', '#a3e635'];

const G: Record<string, JSX.Element> = {
  phone: (
    <path
      fill="currentColor"
      d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"
    />
  ),
  message: (
    <path
      fill="currentColor"
      d="M12 3.6c-5 0-9 3.3-9 7.4 0 2.4 1.4 4.5 3.5 5.9-.2 1.4-.9 2.7-2 3.6 2 .1 3.9-.6 5.3-1.8.7.1 1.4.2 2.2.2 5 0 9-3.3 9-7.4S17 3.6 12 3.6z"
    />
  ),
  mail: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="12.5" rx="1.6" />
      <path d="M3.6 7.2l8.4 6.4 8.4-6.4" />
    </g>
  ),
  safari: (
    <g>
      <circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" strokeWidth=".9" strokeDasharray=".5 1.15" />
      <path d="M16.2 7.8L13 13l-5.2 3.2L11 11z" fill="#d1d1d6" />
      <path d="M16.2 7.8L11 11l2 2z" fill="#ff3b30" />
    </g>
  ),
  music: (
    <g fill="currentColor">
      <path d="M8.6 6.4L19 4v11.2h-1.7V7.3l-7 1.6V17H8.6z" />
      <ellipse cx="7.1" cy="17.2" rx="2.7" ry="2.1" />
      <ellipse cx="15.8" cy="15.3" rx="2.7" ry="2.1" />
    </g>
  ),
  camera: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M8.5 6.2l1.3-2h4.4l1.3 2H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9a2 2 0 012-2zM12 8.8a3.9 3.9 0 100 7.8 3.9 3.9 0 000-7.8zm0 1.8a2.1 2.1 0 110 4.2 2.1 2.1 0 010-4.2z"
    />
  ),
  clock: (
    <g>
      <circle cx="12" cy="12" r="9.6" fill="#fff" />
      <g stroke="#000" strokeWidth=".6">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M12 3.4v1.4" transform={`rotate(${i * 30} 12 12)`} />
        ))}
      </g>
      <path d="M12 12V6.6M12 12l3.6 2.2" stroke="#000" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M12 12L8 17" stroke="#ff9500" strokeWidth=".7" strokeLinecap="round" />
      <circle cx="12" cy="12" r=".9" fill="#ff9500" />
    </g>
  ),
  weather: (
    <g>
      <circle cx="9" cy="9" r="4.2" fill="#ffd60a" />
      <path fill="#fff" d="M8 19.2h9.6a3.6 3.6 0 00.3-7.2 5 5 0 00-9.6 1.3A3 3 0 008 19.2z" />
    </g>
  ),
  sun: <circle cx="12" cy="12" r="5.5" fill="#ffd60a" />,
  maps: (
    <g>
      <path d="M12 2.6a6 6 0 00-6 6c0 4.5 6 12 6 12s6-7.5 6-12a6 6 0 00-6-6z" fill="currentColor" />
      <circle cx="12" cy="8.6" r="2.3" fill="#fff" />
    </g>
  ),
  notes: (
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <path d="M4 11h16M4 14.5h16M4 18h16" />
    </g>
  ),
  reminders: (
    <g>
      <circle cx="6.5" cy="7" r="1.8" fill="#0a84ff" />
      <circle cx="6.5" cy="12" r="1.8" fill="#ff3b30" />
      <circle cx="6.5" cy="17" r="1.8" fill="#ff9500" />
      <path d="M10 7h9M10 12h9M10 17h9" stroke="#d1d1d6" strokeWidth="1" />
    </g>
  ),
  gear: (
    <g fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="7.6" strokeWidth="2.6" strokeDasharray="2 1.6" />
      <circle cx="12" cy="12" r="5.6" strokeWidth="1.3" />
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <path d="M12 6.5v3.4M12 14.1v3.4M6.5 12h3.4M14.1 12h3.4" strokeWidth="1" />
    </g>
  ),
  stocks: (
    <polyline
      points="3,16.5 7,12.5 10,14.5 14,8.5 17,10.5 21,5.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  ),
  calculator: (
    <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <path d="M7.5 4.8v5.4M4.8 7.5h5.4M13.8 7.5h5.4M5.4 14.4l4.2 4.2M9.6 14.4l-4.2 4.2M13.8 15h5.4M13.8 18h5.4" />
    </g>
  ),
  heart: (
    <path fill="currentColor" d="M12 20.2s-7.6-4.6-7.6-10.1A4.3 4.3 0 0112 7.4a4.3 4.3 0 017.6 2.7c0 5.5-7.6 10.1-7.6 10.1z" />
  ),
  wallet: (
    <g>
      <rect x="4" y="4.5" width="16" height="13" rx="2" fill="#ff9f0a" />
      <rect x="4" y="7" width="16" height="13" rx="2" fill="#30d158" />
      <rect x="4" y="9.5" width="16" height="11" rx="2" fill="#0a84ff" />
      <rect x="4" y="12.5" width="16" height="8" rx="2" fill="#e5e5ea" />
    </g>
  ),
  play: <path fill="currentColor" d="M8.5 5.5v13l10.5-6.5z" />,
  video: (
    <path
      fill="currentColor"
      d="M3 7.6A1.6 1.6 0 014.6 6h9.8A1.6 1.6 0 0116 7.6v8.8a1.6 1.6 0 01-1.6 1.6H4.6A1.6 1.6 0 013 16.4zM17 10.2l4-2.6v8.8l-4-2.6z"
    />
  ),
  store: (
    <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M10 5.5l6 10.5M14 5.5L8 16M6 13.4h12M16 16l1.3 2.3M8 16l-1.3 2.3" />
    </g>
  ),
  podcast: (
    <g>
      <circle cx="12" cy="10" r="2.6" fill="currentColor" />
      <path d="M10.7 14h2.6l-.5 6h-1.6z" fill="currentColor" />
      <path d="M7.6 15.4a6 6 0 118.8 0M9.6 13.4a3.4 3.4 0 114.8 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </g>
  ),
  person: (
    <g fill="currentColor">
      <circle cx="12" cy="9" r="3.7" />
      <path d="M4.8 19.4c.8-3.5 3.7-5.4 7.2-5.4s6.4 1.9 7.2 5.4z" />
    </g>
  ),
  folder: (
    <path fill="currentColor" d="M3 7a2 2 0 012-2h4.6l2 2H19a2 2 0 012 2v8.2a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
  ),
  search: (
    <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5 5" />
    </g>
  ),
  flashlight: <path fill="currentColor" d="M8 3h8v3l-2 3v11a1 1 0 01-1 1h-2a1 1 0 01-1-1V9L8 6z" />,
  lock: (
    <g fill="currentColor">
      <rect x="6" y="10.5" width="12" height="9.5" rx="1.6" />
      <path d="M8.6 10.5V8a3.4 3.4 0 016.8 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
    </g>
  ),
  chevronLeft: <path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />,
  chevronRight: <path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
  trash: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4.5 6.5h15M9.5 6.5V4.5h5v2M6.5 6.5l1 13h9l1-13" />
    </g>
  ),
  prev: <path fill="currentColor" d="M11 6v12L3 12zM20 6v12l-8-6z" />,
  next: <path fill="currentColor" d="M13 6v12l8-6zM4 6v12l8-6z" />,
  pause: (
    <g fill="currentColor">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </g>
  ),
  watch: (
    <g fill="currentColor">
      <rect x="7" y="2.5" width="10" height="4" rx="1" />
      <rect x="7" y="17.5" width="10" height="4" rx="1" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.6" />
    </g>
  ),
  buds: (
    <g fill="currentColor">
      <ellipse cx="8" cy="8" rx="3" ry="3.4" />
      <rect x="6.6" y="9" width="2.4" height="10" rx="1.2" />
      <ellipse cx="16" cy="8" rx="3" ry="3.4" />
      <rect x="15" y="9" width="2.4" height="10" rx="1.2" />
    </g>
  ),
  arrow: <path fill="currentColor" d="M3 12l17-8-5.5 17-3-6.5z" />,
  photos: (
    <g>
      {petals.map((c, i) => (
        <ellipse
          key={i}
          cx="12"
          cy="6.9"
          rx="2.7"
          ry="4.7"
          fill={c}
          opacity=".82"
          transform={`rotate(${i * 45} 12 12)`}
          style={{ mixBlendMode: 'multiply' }}
        />
      ))}
    </g>
  ),
  sunflower: (
    <g>
      {Array.from({ length: 14 }, (_, i) => (
        <ellipse key={i} cx="12" cy="6" rx="1.7" ry="3.6" fill="#ffd21f" transform={`rotate(${i * (360 / 14)} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="3.6" fill="#6b3d12" />
      <circle cx="12" cy="12" r="2.4" fill="#4a2808" />
    </g>
  ),
};

export type GlyphName = keyof typeof G;

export function Glyph({
  name,
  size = 24,
  color,
  style,
  className,
}: {
  name: string;
  size?: number;
  color?: string;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{ color, display: 'block', ...style }}
      className={className}
      aria-hidden="true"
    >
      {G[name]}
    </svg>
  );
}
