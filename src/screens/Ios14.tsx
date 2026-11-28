import { useState } from 'react';
import { Glyph } from '../icons';
import { AppIcon, HomeIndicator, StatusModern } from './common';

const DATE = { weekday: 'Friday', day: 23 };

function Quad({ apps }: { apps: string[] }) {
  return (
    <div className="i14-quad">
      {apps.map((a) => (
        <AppIcon key={a} app={a} look="flat" size={60} date={DATE} />
      ))}
    </div>
  );
}

function Ring({ p, glyph }: { p: number; glyph: string }) {
  return (
    <span className="i14-ring" style={{ ['--p' as string]: p }}>
      <Glyph name={glyph} size={20} color="#1c1c1e" />
    </span>
  );
}

export function Ios14(_: { home?: number; start?: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="i14">
      <div className="i14-wall" />
      <StatusModern side={88} top={15} />
      <div className="i14-body">
        <button type="button" className="i14-stack" onClick={() => setI((v) => (v + 1) % 3)} aria-label="Flip the widget stack">
          <div className="i14-stack-inner" style={{ transform: `translateY(${-i * 158}px)` }}>
            <div className="w w-weather">
              <div className="w-row">
                <div>
                  <div className="city">
                    Cupertino <Glyph name="arrow" size={9} color="#fff" style={{ display: 'inline' }} />
                  </div>
                  <div className="temp">72°</div>
                </div>
                <div className="cond">
                  <Glyph name="sun" size={18} />
                  <div>Sunny</div>
                  <div>H:76° L:55°</div>
                </div>
              </div>
              <div className="hours">
                {[
                  ['10AM', 72],
                  ['11AM', 74],
                  ['12PM', 75],
                  ['1PM', 76],
                  ['2PM', 76],
                  ['3PM', 75],
                ].map(([h, t]) => (
                  <div key={h}>
                    <span>{h}</span>
                    <Glyph name="sun" size={16} />
                    <span>{t}°</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="w w-photo">
              <div className="cap">
                <b>On This Day</b>
                <span>October 23, 2019</span>
              </div>
            </div>
            <div className="w w-music">
              <span className="art" />
              <div className="meta">
                <span className="kicker">Recently Played</span>
                <b>Afterglow</b>
                <span>Nine Forty-One</span>
              </div>
              <span className="art art2" />
            </div>
          </div>
          <span className="i14-pips">
            {[0, 1, 2].map((n) => (
              <i key={n} className={n === i ? 'on' : ''} />
            ))}
          </span>
        </button>
        <span className="i14-wlabel">{['Weather', 'Photos', 'Music'][i]}</span>

        <div className="i14-row">
          <div>
            <div className="w w-cal">
              <span className="wd">FRIDAY</span>
              <span className="d">23</span>
              <div className="ev">
                <b>Design review</b>
                <span>10:00 – 11:00 AM</span>
              </div>
              <div className="ev ev2">
                <b>Lunch with Sam</b>
                <span>12:30 PM</span>
              </div>
            </div>
            <span className="i14-wlabel">Calendar</span>
          </div>
          <Quad apps={['photos', 'facetime', 'maps', 'clock']} />
        </div>

        <div className="i14-row">
          <Quad apps={['notes', 'reminders', 'store', 'settings']} />
          <div>
            <div className="w w-bat">
              <Ring p={100} glyph="phone" />
              <Ring p={82} glyph="watch" />
              <Ring p={64} glyph="buds" />
              <Ring p={0} glyph="" />
            </div>
            <span className="i14-wlabel">Batteries</span>
          </div>
        </div>

        <div className="i14-four">
          {['health', 'wallet', 'podcasts', 'files'].map((a) => (
            <AppIcon key={a} app={a} look="flat" size={60} />
          ))}
        </div>
      </div>
      <div className="i14-dots">
        <i className="on" />
        <i />
        <i />
      </div>
      <div className="i14-dock">
        {['phone', 'safari', 'messages', 'music'].map((a) => (
          <AppIcon key={a} app={a} look="flat" size={60} label={false} />
        ))}
      </div>
      <HomeIndicator />
    </div>
  );
}
