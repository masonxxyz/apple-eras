import { useEffect, useState } from 'react';
import type { ComponentType, CSSProperties, PointerEvent } from 'react';
import { devices } from './devices';
import type { Device } from './devices';
import { Phone } from './Phone';
import { Ios1 } from './screens/Ios1';
import { Ios6 } from './screens/Ios6';
import { Ios7 } from './screens/Ios7';
import { Ios11 } from './screens/Ios11';
import { Ios14 } from './screens/Ios14';
import { Ios16 } from './screens/Ios16';
import { Ios26 } from './screens/Ios26';

type ScreenProps = { home: number; start?: string };

type Era = {
  year: number;
  os: string;
  device: Device;
  Screen: ComponentType<ScreenProps>;
  shotStart?: string;
  body: string;
  caption: string;
  hint: string;
};

const ERAS: Era[] = [
  {
    year: 2007,
    os: 'iPhone OS 1',
    device: devices.iphone,
    Screen: Ios1,
    shotStart: 'home',
    body: 'The first iPhone shipped with one button and a sheet of glass. Everything else was software: a keyboard that appeared only when needed, a slider you dragged to wake it, and icons glossed like hard candy so a finger knew where to land.',
    caption: 'iPhone, 2007. 3.5-inch display, 320 by 480. Aluminium, glass and chrome.',
    hint: 'Drag the arrow to unlock. Press the home button to lock it again.',
  },
  {
    year: 2010,
    os: 'iOS 4',
    device: devices.iphone4,
    Screen: Ios6,
    body: 'Once Retina made pixels too small to see, software started dressing up as the objects it replaced. Notes became a yellow legal pad under a strip of stitched leather, Calendar a desk diary, Game Center a felt card table.',
    caption: 'iPhone 4, 2010. 3.5-inch Retina display, 640 by 960. Steel band, glass front and back.',
    hint: 'Tap the page and write a note.',
  },
  {
    year: 2013,
    os: 'iOS 7',
    device: devices.iphone5s,
    Screen: Ios7,
    shotStart: 'home',
    body: 'iOS 7 pulled the textures out. Type went hairline-thin, colours went bright, and frosted layers replaced the leather and linen. Depth came from motion instead of shadows, with a wallpaper that drifts behind the icons as you tilt.',
    caption: 'iPhone 5s, 2013. 4-inch display, 640 by 1136. Aluminium, Touch ID.',
    hint: 'Move your pointer for parallax. Drag the lock screen right to unlock.',
  },
  {
    year: 2017,
    os: 'iOS 11',
    device: devices.iphonex,
    Screen: Ios11,
    body: 'The home button went away. iPhone X ran the display into the corners, kept a notch for its cameras, and turned going home into a swipe. Titles grew large and bold to anchor screens that no longer had bezels around them.',
    caption: 'iPhone X, 2017. 5.8-inch OLED display, 1125 by 2436. Stainless steel band.',
    hint: 'Open Messages, Notes, Music or Settings, then swipe up on the bar to go home.',
  },
  {
    year: 2020,
    os: 'iOS 14',
    device: devices.iphone12,
    Screen: Ios14,
    body: 'Thirteen years in, the home screen finally held more than icons. Widgets sat in the same grid as apps, stacked into piles you could flip through, and the App Library took whatever you no longer wanted to see.',
    caption: 'iPhone 12, 2020. 6.1-inch OLED display, 1170 by 2532. Flat aluminium edges.',
    hint: 'Tap the top widget to flip through the stack.',
  },
  {
    year: 2022,
    os: 'iOS 16',
    device: devices.iphone14pro,
    Screen: Ios16,
    shotStart: 'expanded',
    body: 'The notch turned into a place. Dynamic Island grows around whatever is running, a song or a timer or a ride on its way, and the lock screen became personal, with a clock that tucks behind the mountains in your photo.',
    caption: 'iPhone 14 Pro, 2022. 6.1-inch always-on display, 1179 by 2556. Deep Purple steel.',
    hint: 'Tap the island to expand it.',
  },
  {
    year: 2025,
    os: 'iOS 26',
    device: devices.iphone17pro,
    Screen: Ios26,
    shotStart: 'clear',
    body: 'Liquid Glass. Controls became lenses that bend and catch the colour of whatever sits beneath them, and icons can turn fully clear. After a decade of flat design, the interface is a material again, just not one anyone had seen before.',
    caption: 'iPhone 17 Pro, 2025. 6.3-inch display, 1206 by 2622. Aluminium unibody, Cosmic Orange.',
    hint: 'Tap the wallpaper to switch between default and clear icons.',
  },
];

function useScale() {
  useEffect(() => {
    const fit = () => {
      const vw = window.innerWidth;
      const narrow = vw < 760;
      const pad = narrow ? 32 : 160;
      const plateW = Math.min(vw - pad, 1153);
      const plateH = narrow ? plateW * 1.3 : plateW * 0.75;
      const era = (plateH * 0.8) / 150;
      const hero = narrow ? 1.45 : Math.min((plateW - 80) / 505, 2.6);
      const root = document.documentElement.style;
      root.setProperty('--s-era', era.toFixed(3));
      root.setProperty('--s-hero', hero.toFixed(3));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
}

function useActiveEra() {
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.year) || null);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    document.querySelectorAll('[data-year]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
  e.currentTarget.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
}
function untilt(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--px', '0');
  e.currentTarget.style.setProperty('--py', '0');
}

/** A still, angled product shot with shallow depth of field. */
function Shot({ era, flip }: { era: Era; flip: boolean }) {
  const { Screen } = era;
  const phone = (
    <Phone d={era.device}>
      <Screen home={0} start={era.shotStart} />
    </Phone>
  );
  return (
    <div className={`plate plate-shot ${flip ? 'flip' : ''}`} aria-hidden="true" inert>
      <div className="shot" style={{ '--s': 'calc(var(--s-era) * 1.4)' } as CSSProperties}>
        <div className="shot-layer shot-blur">{phone}</div>
        <div className="shot-layer shot-sharp">{phone}</div>
      </div>
    </div>
  );
}

function EraSection({ era, index }: { era: Era; index: number }) {
  const [home, setHome] = useState(0);
  const { Screen } = era;
  return (
    <section className="era" id={`y${era.year}`} data-year={era.year} aria-labelledby={`h${era.year}`}>
      <div className="col">
        <p className="label" id={`h${era.year}`}>
          {era.os}, {era.year}
        </p>
        <p className="statement">{era.body}</p>
      </div>
      <div className="plates">
        <Shot era={era} flip={index % 2 === 1} />
        <figure className="plate plate-live" onPointerMove={tilt} onPointerLeave={untilt}>
          <div className="stage" style={{ '--s': 'var(--s-era)' } as CSSProperties}>
            <Phone d={era.device} onHome={() => setHome((h) => h + 1)}>
              <Screen home={home} />
            </Phone>
          </div>
          <figcaption className="hint">{era.hint}</figcaption>
        </figure>
        <p className="caption">{era.caption}</p>
      </div>
    </section>
  );
}

export default function App() {
  useScale();
  const active = useActiveEra();
  return (
    <>
      <header className="site-top">
        <a className="brand" href="#top">
          Apple Eras
        </a>
        <nav aria-label="Eras">
          {ERAS.map((e) => (
            <a key={e.year} href={`#y${e.year}`} className={active === e.year ? 'on' : ''} aria-current={active === e.year ? 'true' : undefined}>
              {e.year}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="intro col" aria-label="Introduction">
          <h1 className="statement">
            A short history of iPhone software, told through seven phones. Each one is drawn at true size and runs the
            interface it shipped with:{' '}
            {ERAS.map((e, i) => (
              <span key={e.year}>
                <a href={`#y${e.year}`}>{e.os}</a>
                {i < ERAS.length - 2 ? ', ' : i === ERAS.length - 2 ? ' and ' : '.'}
              </span>
            ))}
          </h1>
        </section>

        <div className="col rule" />

        <section className="plates lineup-wrap" aria-label="All seven phones at true relative size">
          <div className="plate plate-lineup">
            <div className="lineup" style={{ '--s': 'var(--s-hero)' } as CSSProperties}>
              {ERAS.map((e, i) => (
                <a key={e.year} href={`#y${e.year}`} style={{ '--i': i } as CSSProperties} aria-label={`${e.device.name}, ${e.year}`}>
                  <div className="lineup-phone" inert>
                    <Phone d={e.device}>
                      <e.Screen home={0} start={e.shotStart === 'clear' ? undefined : e.shotStart} />
                    </Phone>
                  </div>
                  <span className="lineup-yr">{e.year}</span>
                </a>
              ))}
            </div>
          </div>
          <p className="caption">Shown at true relative size, from 115 mm to 150 mm tall.</p>
        </section>

        {ERAS.map((e, i) => (
          <EraSection key={e.year} era={e} index={i} />
        ))}
      </main>

      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        {/* Turns a real icon into the white glyph used by iOS 26 clear icons. */}
        <filter id="glyph-dark" colorInterpolationFilters="sRGB">
          <feColorMatrix type="luminanceToAlpha" result="l" />
          <feComponentTransfer in="l" result="a">
            <feFuncA type="linear" slope="1.7" intercept="-0.85" />
          </feComponentTransfer>
          <feFlood floodColor="#fff" result="w" />
          <feComposite in="w" in2="a" operator="in" />
        </filter>
        <filter id="glyph-light" colorInterpolationFilters="sRGB">
          <feColorMatrix type="luminanceToAlpha" result="l" />
          <feComponentTransfer in="l" result="a">
            <feFuncA type="linear" slope="-2.2" intercept="1.5" />
          </feComponentTransfer>
          <feFlood floodColor="#fff" result="w" />
          <feComposite in="w" in2="a" operator="in" />
        </filter>
      </svg>

      <footer className="foot col">
        <p>
          A fan-made history of iPhone interface design, not affiliated with or endorsed by Apple Inc. iPhone and iOS are
          trademarks of Apple Inc., and app icons are Apple&rsquo;s. Devices and screens are drawn in code.
        </p>
      </footer>
    </>
  );
}
