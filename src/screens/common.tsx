import { useRef } from 'react';
import type { PointerEvent as RPointerEvent } from 'react';
import { Glyph } from '../icons';

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Pointer drag in the screen's own (unscaled) coordinate space. */
export function useDrag(h: {
  onStart?: () => void;
  onMove?: (dx: number, dy: number) => void;
  onEnd?: (dx: number, dy: number) => void;
}) {
  const st = useRef<{ x: number; y: number; k: number } | null>(null);
  const end = (e: RPointerEvent<HTMLElement>) => {
    const s = st.current;
    if (!s) return;
    st.current = null;
    h.onEnd?.((e.clientX - s.x) / s.k, (e.clientY - s.y) / s.k);
  };
  return {
    onPointerDown(e: RPointerEvent<HTMLElement>) {
      const el = e.currentTarget;
      const k = el.getBoundingClientRect().width / el.offsetWidth || 1;
      st.current = { x: e.clientX, y: e.clientY, k };
      el.setPointerCapture(e.pointerId);
      h.onStart?.();
    },
    onPointerMove(e: RPointerEvent<HTMLElement>) {
      const s = st.current;
      if (!s) return;
      h.onMove?.((e.clientX - s.x) / s.k, (e.clientY - s.y) / s.k);
    },
    onPointerUp: end,
    onPointerCancel: end,
  };
}

type AppDef = {
  label: string;
  bg: string;
  gloss?: string;
  glyph: string;
  fg: string;
  glossFg?: string;
  scale?: number;
};

export const APPS: Record<string, AppDef> = {
  phone: { label: 'Phone', bg: 'linear-gradient(#67f07d,#0fc23a)', gloss: 'linear-gradient(#8be872,#2a9a14)', glyph: 'phone', fg: '#fff' },
  messages: { label: 'Messages', bg: 'linear-gradient(#67f07d,#0fc23a)', gloss: 'linear-gradient(#8be872,#2a9a14)', glyph: 'message', fg: '#fff' },
  mail: { label: 'Mail', bg: 'linear-gradient(#24a8fb,#1767ef)', gloss: 'linear-gradient(#6cc7ff,#1462d2)', glyph: 'mail', fg: '#fff' },
  safari: { label: 'Safari', bg: 'linear-gradient(#ffffff,#e4e5ea)', gloss: 'linear-gradient(#f4f9ff,#83b4ec)', glyph: 'safari', fg: '#1a7cf4', scale: 0.84 },
  music: { label: 'Music', bg: 'linear-gradient(#fd6080,#f9233b)', glyph: 'music', fg: '#fff' },
  ipod: { label: 'iPod', bg: 'linear-gradient(#ffb44a,#f06410)', gloss: 'linear-gradient(#ffb44a,#f06410)', glyph: 'music', fg: '#fff' },
  calendar: { label: 'Calendar', bg: '#fff', glyph: '', fg: '#000' },
  photos: { label: 'Photos', bg: '#fff', gloss: 'linear-gradient(#8fccff,#3a82d4)', glyph: 'photos', fg: '#000', scale: 0.86 },
  camera: { label: 'Camera', bg: 'linear-gradient(#e6e7ea,#8e9095)', gloss: 'linear-gradient(#5f5f63,#121214)', glyph: 'camera', fg: '#3a3a3c', glossFg: '#d8d8dc' },
  books: { label: 'Books', bg: '#ff9500', glyph: '', fg: '#fff' },
  news: { label: 'News', bg: '#fff', glyph: '', fg: '#000' },
  home: { label: 'Home', bg: '#fff', glyph: '', fg: '#000' },
  findmy: { label: 'Find My', bg: '#fff', glyph: '', fg: '#000' },
  shortcuts: { label: 'Shortcuts', bg: '#fff', glyph: '', fg: '#000' },
  voicememos: { label: 'Voice Memos', bg: '#fff', glyph: '', fg: '#000' },
  videos: { label: 'Videos', bg: 'linear-gradient(#2c2c30,#0a0a0b)', gloss: 'linear-gradient(#55555a,#0d0d0e)', glyph: 'play', fg: '#fff' },
  stocks: { label: 'Stocks', bg: '#000', gloss: 'linear-gradient(#3c3c40,#000)', glyph: 'stocks', fg: '#fff' },
  maps: { label: 'Maps', bg: 'linear-gradient(135deg,#f4f0e4 0 46%,#cde8c6 46%,#a5d89a)', gloss: 'linear-gradient(135deg,#f0ead7,#b2d29f)', glyph: 'maps', fg: '#ff3b30' },
  weather: { label: 'Weather', bg: 'linear-gradient(#3ba3fb,#1a5ed7)', gloss: 'linear-gradient(#6cbaff,#1c60c6)', glyph: 'weather', fg: '#fff' },
  clock: { label: 'Clock', bg: '#000', gloss: 'linear-gradient(#3a3a3c,#000)', glyph: 'clock', fg: '#fff', scale: 0.86 },
  calculator: { label: 'Calculator', bg: 'linear-gradient(#4a4a4d,#1d1d1f)', gloss: 'linear-gradient(#ffa63a,#e2580b)', glyph: 'calculator', fg: '#ff9f0a', glossFg: '#fff' },
  notes: { label: 'Notes', bg: 'linear-gradient(#ffd84d 0 24%,#fffdf5 24%)', gloss: 'linear-gradient(#fff4a3,#edcc3f)', glyph: 'notes', fg: '#c7c7cc', glossFg: '#8a6a17' },
  reminders: { label: 'Reminders', bg: '#fff', glyph: 'reminders', fg: '#000' },
  settings: { label: 'Settings', bg: 'linear-gradient(#c4c5ca,#8a8b90)', gloss: 'linear-gradient(#b4b8bf,#5b6067)', glyph: 'gear', fg: '#45464a', glossFg: '#26282b' },
  store: { label: 'App Store', bg: 'linear-gradient(#20c7fb,#1a6bf2)', glyph: 'store', fg: '#fff' },
  wallet: { label: 'Wallet', bg: '#000', glyph: 'wallet', fg: '#fff', scale: 0.8 },
  health: { label: 'Health', bg: '#fff', glyph: 'heart', fg: '#ff2d55' },
  podcasts: { label: 'Podcasts', bg: 'linear-gradient(#d870fd,#8a2ec4)', glyph: 'podcast', fg: '#fff' },
  files: { label: 'Files', bg: '#fff', glyph: 'folder', fg: '#1e8cf5' },
  contacts: { label: 'Contacts', bg: 'linear-gradient(#dcdcdf,#a7a7ac)', glyph: 'person', fg: '#fff' },
  facetime: { label: 'FaceTime', bg: 'linear-gradient(#67f07d,#0fc23a)', glyph: 'video', fg: '#fff' },
};

const LIGHT = new Set(['photos', 'notes', 'reminders', 'health', 'files', 'contacts', 'clock', 'safari', 'maps', 'settings', 'calculator', 'news', 'home', 'findmy']);

export type Look = 'gloss' | 'flat' | 'glass' | 'clear';

/** Icons rendered from the real artwork installed on this Mac (scripts/extract-icons.swift). */
const REAL: Record<string, string> = {
  phone: 'phone', messages: 'messages', mail: 'mail', safari: 'safari', music: 'music', photos: 'photos',
  maps: 'maps', weather: 'weather', clock: 'clock', notes: 'notes', reminders: 'reminders', settings: 'settings',
  stocks: 'stocks', calculator: 'calculator', store: 'store', podcasts: 'podcasts', contacts: 'contacts',
  facetime: 'facetime', health: 'health', wallet: 'wallet', files: 'files', videos: 'tv', books: 'books',
  news: 'news', home: 'home', findmy: 'findmy', shortcuts: 'shortcuts', voicememos: 'voicememos',
};

function CalendarFace({ look, size, weekday, day }: { look: Look; size: number; weekday: string; day: number }) {
  if (look === 'gloss') {
    return (
      <div className="cal cal-gloss">
        <span className="cal-wd" style={{ fontSize: size * 0.16, height: size * 0.28 }}>
          {weekday}
        </span>
        <span className="cal-d" style={{ fontSize: size * 0.56 }}>
          {day}
        </span>
      </div>
    );
  }
  return (
    <div className={`cal cal-flat ${look === 'clear' ? 'cal-clear' : ''}`}>
      <span className="cal-wd" style={{ fontSize: size * 0.17 }}>
        {weekday}
      </span>
      <span className="cal-d" style={{ fontSize: size * (look === 'flat' ? 0.56 : 0.54) }}>
        {day}
      </span>
    </div>
  );
}

export function AppIcon({
  app,
  look,
  size,
  label = true,
  name,
  date = { weekday: 'Friday', day: 29 },
}: {
  app: string;
  name?: string;
  look: Look;
  size: number;
  label?: boolean;
  date?: { weekday: string; day: number };
}) {
  const a = APPS[app];
  const gloss = look === 'gloss';
  const bg = gloss ? (a.gloss ?? a.bg) : a.bg;
  const fg = gloss ? (a.glossFg ?? a.fg) : a.fg;
  const glyph = gloss && app === 'photos' ? 'sunflower' : a.glyph;
  const radius = size * (gloss ? 0.18 : 0.225);
  const real = !gloss && REAL[app];
  if (real) {
    return (
      <div className="app" style={{ width: size }}>
        <div className={`icon icon-real icon-${look} ${LIGHT.has(app) ? 'is-light' : ''}`} style={{ width: size, height: size, borderRadius: radius }}>
          <img src={`/icons/${real}.png`} alt="" width={size} height={size} draggable={false} />
        </div>
        {label && <span className="app-label">{name ?? a.label}</span>}
      </div>
    );
  }
  return (
    <div className="app" style={{ width: size }}>
      <div
        className={`icon icon-${look}`}
        style={{ width: size, height: size, borderRadius: radius, background: look === 'clear' ? undefined : bg }}
      >
        {app === 'calendar' ? (
          <CalendarFace look={look} size={size} weekday={date.weekday} day={date.day} />
        ) : (
          <Glyph name={glyph} size={size * (a.scale ?? 0.62)} color={look === 'clear' ? '#fff' : fg} />
        )}
      </div>
      {label && <span className="app-label">{name ?? a.label}</span>}
    </div>
  );
}

/* ---------- Status bars ---------- */

export function BatteryOld() {
  return (
    <span className="bat-old">
      <i />
    </span>
  );
}

export function StatusOld({ center = '9:41 AM', lock = false }: { center?: string; lock?: boolean }) {
  return (
    <div className="sb-old">
      <span className="sb-l">
        <span className="bars5">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} style={{ height: 3 + i * 1.7 }} />
          ))}
        </span>
        Carrier
      </span>
      <span className="sb-c">{lock ? <Glyph name="lock" size={12} color="#fff" /> : center}</span>
      <span className="sb-r">
        <BatteryOld />
      </span>
    </div>
  );
}

export function Wifi({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 16 12" width={size} height={size * 0.75} aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 2.3c2.4 0 4.6.9 6.3 2.5l1.3-1.3C13.6 1.5 10.9.4 8 .4S2.4 1.5.4 3.5l1.3 1.3C3.4 3.2 5.6 2.3 8 2.3zm0 3.6c1.4 0 2.7.5 3.7 1.4L13 6C11.6 4.7 9.9 4 8 4S4.4 4.7 3 6l1.3 1.3C5.3 6.4 6.6 5.9 8 5.9zM8 9.4c-.5 0-1 .2-1.3.5L8 11.5l1.3-1.6C9 9.6 8.5 9.4 8 9.4z"
      />
    </svg>
  );
}

export function Status7({ lock = false, dark = false }: { lock?: boolean; dark?: boolean }) {
  return (
    <div className={`sb7 ${dark ? 'sb7-dark' : ''}`}>
      <span className="sb-l">
        <span className="dots5">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} className={i === 4 ? 'off' : ''} />
          ))}
        </span>
        Carrier
        <Wifi size={13} />
      </span>
      <span className="sb-c">{lock ? <Glyph name="lock" size={11} /> : '9:41 AM'}</span>
      <span className="sb-r">
        100% <span className="bat7" />
      </span>
    </div>
  );
}

export function StatusModern({
  side,
  top,
  dark = false,
}: {
  side: number;
  top: number;
  dark?: boolean;
}) {
  return (
    <div className="sbm" style={{ top, color: dark ? '#000' : '#fff' }}>
      <span className="sbm-l" style={{ width: side }}>
        9:41
      </span>
      <span className="sbm-r" style={{ width: side }}>
        <span className="bars4">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} style={{ height: 4 + i * 2.2 }} />
          ))}
        </span>
        <Wifi size={16} />
        <span className="batm">
          <i />
        </span>
      </span>
    </div>
  );
}

export function HomeIndicator({ dark = false, onClick }: { dark?: boolean; onClick?: () => void }) {
  return <span className={`home-ind ${dark ? 'dark' : ''}`} onClick={onClick} />;
}
