import { useState } from 'react';
import { Glyph } from '../icons';
import { StatusOld } from './common';

const START = `Launch day
Pick up the new phone at 7
Bumper case, black
Sync music and photos
Video call Mom tonight
Look at the text up close. No pixels.`;

export function Ios6(_: { home?: number; start?: string }) {
  const [text, setText] = useState(START);
  const title = (text.split('\n')[0] || 'New Note').slice(0, 18);
  return (
    <div className="i6">
      <StatusOld />
      <div className="i6-nav">
        <span className="i6-back">Notes</span>
        <span className="i6-title">{title}</span>
        <span className="i6-add" aria-hidden="true">
          +
        </span>
      </div>
      <div className="i6-torn" />
      <div className="i6-paper">
        <div className="i6-date">
          <span>Today</span>
          <span>Jun 24&nbsp;&nbsp;9:41 AM</span>
        </div>
        <textarea
          className="i6-text"
          value={text}
          spellCheck={false}
          aria-label="Note"
          onChange={(e) => setText(e.target.value)}
        />
        <div className="i6-tools">
          <Glyph name="chevronLeft" size={22} />
          <Glyph name="mail" size={24} />
          <Glyph name="trash" size={22} />
          <Glyph name="chevronRight" size={22} />
        </div>
      </div>
    </div>
  );
}
