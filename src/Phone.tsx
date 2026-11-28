import type { CSSProperties, ReactNode } from 'react';
import type { Btn, Device } from './devices';

export const mm = (v: number) => `calc(var(--s) * ${v}px)`;

function btnStyle(d: Device, b: Btn): CSSProperties {
  const out = 0.75;
  const thick = 1.4;
  const base: CSSProperties = { background: d.btnCss, borderRadius: b.round ? '50%' : mm(0.6) };
  if (b.side === 'top') return { ...base, top: mm(-out), left: mm(b.at), width: mm(b.len), height: mm(thick) };
  const len = b.round ? b.len : b.len;
  return {
    ...base,
    top: mm(b.at),
    height: mm(len),
    width: mm(b.round ? thick : thick),
    [b.side]: mm(-out),
    borderRadius: b.round ? mm(thick) : mm(0.6),
  };
}

export function Phone({
  d,
  children,
  onHome,
}: {
  d: Device;
  children?: ReactNode;
  onHome?: () => void;
}) {
  const side = (d.w - d.screen.w) / 2;
  const k = d.screen.w / d.logical.w;
  return (
    <div className={`phone phone-${d.id}`} style={{ width: mm(d.w), height: mm(d.h) }}>
      {d.buttons.map((b, i) => (
        <span key={i} className={`hw-btn hw-${b.side}`} style={btnStyle(d, b)} />
      ))}
      <div className="phone-body" style={{ borderRadius: mm(d.r), background: d.bandCss }}>
        <div
          className={`phone-glass glass-${d.front}`}
          style={{ inset: mm(d.band), borderRadius: mm(d.r - d.band) }}
        >
          {d.earpiece && (
            <span
              className="earpiece"
              style={{
                width: mm(d.earpiece.w),
                height: mm(1.3),
                top: mm(d.earpiece.top - d.band - 0.65),
              }}
            />
          )}
          {d.camera && (
            <span
              className="fcam"
              style={{
                width: mm(d.camera.d),
                height: mm(d.camera.d),
                top: mm(d.camera.top - d.band - d.camera.d / 2),
                left: `calc(50% + ${mm(d.camera.dx - d.camera.d / 2)})`,
              }}
            />
          )}
          <div
            className="screen"
            style={{
              width: mm(d.screen.w),
              height: mm(d.screen.h),
              top: mm(d.screen.top - d.band),
              left: mm(side - d.band),
              borderRadius: mm(d.screen.r),
            }}
          >
            <div
              className="screen-content"
              style={{
                width: d.logical.w,
                height: d.logical.h,
                transform: `scale(calc(var(--s) * ${k}))`,
              }}
            >
              {children}
              {d.cutout === 'notch' && <Notch w={d.id === 'iphonex' ? 209 : 210} h={d.id === 'iphonex' ? 30 : 32} />}
            </div>
            <span className="screen-sheen" />
          </div>
          {d.home && (
            <button
              type="button"
              aria-label="Home button"
              className={`home home-${d.home.kind}`}
              onClick={onHome}
              style={{
                width: mm(d.home.d),
                height: mm(d.home.d),
                bottom: mm(d.home.bottom - d.band - d.home.d / 2),
                marginLeft: mm(-d.home.d / 2),
              }}
            />
          )}
          <span className="glare" />
        </div>
      </div>
    </div>
  );
}

function Notch({ w, h }: { w: number; h: number }) {
  return (
    <div className="notch" style={{ width: w, height: h }}>
      <span className="notch-speaker" />
      <span className="notch-cam" />
    </div>
  );
}
