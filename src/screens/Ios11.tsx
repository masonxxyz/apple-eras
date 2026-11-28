import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Glyph } from '../icons';
import { AppIcon, HomeIndicator, StatusModern, useDrag } from './common';

const GRID = ['calendar', 'photos', 'facetime', 'maps', 'clock', 'weather', 'notes', 'reminders', 'store', 'health', 'wallet', 'settings', 'stocks', 'podcasts', 'files', 'contacts'];
const DOCK = ['phone', 'safari', 'messages', 'music'];
const OPENABLE = new Set(['messages', 'notes', 'music', 'settings']);

export function Ios11(_: { home?: number; start?: string }) {
  const [app, setApp] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: 187, y: 700 });
  const [dy, setDy] = useState(0);
  const [dragging, setDragging] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const launch = (name: string, e: MouseEvent<HTMLElement>) => {
    const host = root.current!;
    const hr = host.getBoundingClientRect();
    const k = hr.width / host.offsetWidth || 1;
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: (r.left + r.width / 2 - hr.left) / k, y: (r.top + 30 * k - hr.top) / k });
    setApp(name);
    setOpen(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
  };

  const close = () => {
    setOpen(false);
    setDy(0);
    window.setTimeout(() => setApp(null), 420);
  };

  const drag = useDrag({
    onStart: () => setDragging(true),
    onMove: (_dx, y) => setDy(Math.min(0, y)),
    onEnd: (_dx, y) => {
      setDragging(false);
      if (y < -50 || Math.abs(y) < 4) close();
      else setDy(0);
    },
  });

  const icon = (a: string) =>
    OPENABLE.has(a) ? (
      <button key={a} type="button" className="tap" onClick={(e) => launch(a, e)} aria-label={`Open ${a}`}>
        <AppIcon app={a} look="flat" size={60} date={{ weekday: 'Friday', day: 3 }} />
      </button>
    ) : (
      <AppIcon key={a} app={a} look="flat" size={60} date={{ weekday: 'Friday', day: 3 }} />
    );

  const lift = Math.max(dy, -320);

  return (
    <div className="i11" ref={root}>
      <div className="i11-wall" />
      <div className={`i11-home ${open ? 'behind' : ''}`}>
        <StatusModern side={83} top={14} />
        <div className="i11-grid">{GRID.map(icon)}</div>
        <div className="i11-dots">
          <i className="on" />
          <i />
        </div>
        <div className="i11-dock">{DOCK.map((a) => (OPENABLE.has(a) ? icon(a) : <AppIcon key={a} app={a} look="flat" size={60} label={false} />))}</div>
        <HomeIndicator />
      </div>

      {app && (
        <div
          className={`i11-app ${open ? 'open' : ''} ${dragging ? 'dragging' : ''}`}
          style={{
            transformOrigin: `${origin.x}px ${origin.y}px`,
            transform: open ? `translateY(${lift * 0.45}px) scale(${1 + lift / 900})` : 'scale(0.16)',
            borderRadius: open && lift === 0 ? 39 : 40,
          }}
        >
          <StatusModern side={83} top={14} dark />
          <AppContent app={app} />
          <div className="i11-gesture" {...drag} aria-label="Swipe up to go home" role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && close()}>
            <HomeIndicator dark />
          </div>
        </div>
      )}
    </div>
  );
}

const THREADS = [
  ['Alex Morgan', 'AM', 'Did you see it has no home button?', '9:38 AM'],
  ['Priya', 'P', 'Face unlock worked in the dark. Honestly wild.', '9:12 AM'],
  ['Mom', 'M', 'Call me when you land', 'Yesterday'],
  ['Jordan Lee', 'JL', 'Swipe up from the bottom, that is the whole trick', 'Yesterday'],
  ['Sam', 'S', 'The animoji thing is very silly and I love it', 'Thursday'],
  ['Robin', 'R', 'Pre-order went through at 12:01', 'Oct 27'],
];

function AppContent({ app }: { app: string }) {
  if (app === 'messages')
    return (
      <div className="i11-page">
        <div className="i11-bar">
          <span className="link">Edit</span>
          <Glyph name="mail" size={22} color="#007aff" />
        </div>
        <h3 className="i11-large">Messages</h3>
        <div className="i11-search">
          <Glyph name="search" size={14} color="#8e8e93" /> Search
        </div>
        {THREADS.map(([n, i, t, d]) => (
          <div className="i11-thread" key={n}>
            <span className="av">{i}</span>
            <div className="body">
              <div className="row1">
                <b>{n}</b>
                <span>
                  {d} <Glyph name="chevronRight" size={11} color="#c7c7cc" style={{ display: 'inline' }} />
                </span>
              </div>
              <p>{t}</p>
            </div>
          </div>
        ))}
      </div>
    );
  if (app === 'notes')
    return (
      <div className="i11-page">
        <div className="i11-bar">
          <span className="link">
            <Glyph name="chevronLeft" size={18} color="#e3a500" style={{ display: 'inline' }} /> Folders
          </span>
          <span className="link y">Edit</span>
        </div>
        <h3 className="i11-large">Notes</h3>
        <div className="i11-search">
          <Glyph name="search" size={14} color="#8e8e93" /> Search
        </div>
        {[
          ['Gestures', 'Today', 'Up for home. Up and hold for apps.'],
          ['Wallpaper ideas', 'Today', 'True black looks great on OLED'],
          ['Packing list', 'Yesterday', 'Charger, the little dongle'],
          ['Gift ideas', 'Thursday', 'Something with wireless charging'],
          ['Recipes', 'Oct 29', 'Pasta e fagioli'],
        ].map(([t, d, p]) => (
          <div className="i11-note" key={t}>
            <b>{t}</b>
            <p>
              <span>{d}</span> {p}
            </p>
          </div>
        ))}
      </div>
    );
  if (app === 'music')
    return (
      <div className="i11-page">
        <div className="i11-bar">
          <span />
          <span className="link r">Edit</span>
        </div>
        <h3 className="i11-large">Library</h3>
        {['Playlists', 'Artists', 'Albums', 'Songs', 'Downloaded Music'].map((r) => (
          <div className="i11-lib" key={r}>
            {r}
            <Glyph name="chevronRight" size={13} color="#c7c7cc" />
          </div>
        ))}
        <h4 className="i11-h4">Recently Added</h4>
        <div className="i11-albums">
          {[
            ['Night Swim', 'Lantern Club', 'linear-gradient(135deg,#0f2027,#2c5364)'],
            ['Paper Moons', 'Ivy Halls', 'linear-gradient(135deg,#f7797d,#fbd786)'],
          ].map(([t, a, g]) => (
            <div key={t}>
              <span className="art" style={{ background: g }} />
              <b>{t}</b>
              <span className="by">{a}</span>
            </div>
          ))}
        </div>
      </div>
    );
  return (
    <div className="i11-page grouped">
      <div className="i11-bar" />
      <h3 className="i11-large">Settings</h3>
      {[
        [
          ['Airplane Mode', '#ff9500', 'Off'],
          ['Wi-Fi', '#007aff', 'Home'],
          ['Bluetooth', '#007aff', 'On'],
          ['Cellular', '#4cd964', ''],
        ],
        [
          ['Notifications', '#ff3b30', ''],
          ['Control Center', '#8e8e93', ''],
          ['Do Not Disturb', '#5856d6', ''],
        ],
        [
          ['General', '#8e8e93', ''],
          ['Display & Brightness', '#007aff', ''],
          ['Wallpaper', '#5ac8fa', ''],
        ],
      ].map((g, i) => (
        <div className="i11-group" key={i}>
          {g.map(([t, c, v]) => (
            <div className="i11-set" key={t}>
              <span className="sq" style={{ background: c }} />
              <span className="t">{t}</span>
              <span className="v">{v}</span>
              <Glyph name="chevronRight" size={13} color="#c7c7cc" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
