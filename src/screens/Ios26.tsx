import { useState } from 'react';
import { Glyph } from '../icons';
import { AppIcon, HomeIndicator, StatusModern } from './common';
import { Island } from './Ios16';

const GRID = ['photos', 'facetime', 'maps', 'clock', 'notes', 'reminders', 'store', 'settings', 'health', 'wallet', 'podcasts', 'files', 'weather', 'calendar', 'stocks', 'contacts'];
const DATE = { weekday: 'Friday', day: 19 };

export function Ios26({ start }: { home?: number; start?: string }) {
  const [clear, setClear] = useState(start === 'clear');
  const [expanded, setExpanded] = useState(false);
  const look = clear ? 'clear' : 'glass';
  return (
    <div className={`i26 ${clear ? 'is-clear' : ''}`}>
      <button
        type="button"
        className="i26-wall"
        onClick={() => setClear((v) => !v)}
        aria-label={clear ? 'Switch to default icons' : 'Switch to clear icons'}
        aria-pressed={clear}
      >
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
        <span className="blob b4" />
      </button>
      <StatusModern side={100} top={20} />
      <Island expanded={expanded} onToggle={() => setExpanded((v) => !v)} />

      <div className="i26-widgets">
        <div>
          <div className="lg i26-w weather">
            <span className="city">
              Cupertino <Glyph name="arrow" size={9} color="#fff" style={{ display: 'inline' }} />
            </span>
            <span className="temp">71°</span>
            <Glyph name="sun" size={20} />
            <span className="small">Sunny</span>
            <span className="small">H:78° L:57°</span>
          </div>
          <span className="i26-wlabel">Weather</span>
        </div>
        <div>
          <div className="lg i26-w cal">
            <span className="wd">Friday</span>
            <span className="d">19</span>
            <span className="ev">Keynote rewatch</span>
            <span className="small">10:00 AM</span>
          </div>
          <span className="i26-wlabel">Calendar</span>
        </div>
      </div>

      <div className="i26-grid">
        {GRID.map((a) => (
          <AppIcon key={a} app={a} look={look} size={64} date={DATE} />
        ))}
      </div>

      <div className="lg i26-search">
        <Glyph name="search" size={13} color="#fff" /> Search
      </div>
      <div className="lg i26-dock">
        {['phone', 'safari', 'messages', 'music'].map((a) => (
          <AppIcon key={a} app={a} look={look} size={64} label={false} />
        ))}
      </div>
      <HomeIndicator />
    </div>
  );
}
