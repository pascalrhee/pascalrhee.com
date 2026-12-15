import React from 'react';

export function SoundSwitch() {
  return (
    <button
      className="sound-switch"
      data-sound-switch
      type="button"
      aria-pressed="false"
      hidden
    >
      Sound <span className="sound-indicator" aria-hidden="true" />
    </button>
  );
}

// Adapts the upstream footer's stacked date and split clock display.
export default function MmFooter() {
  return (
    <footer className="controls">
      <SoundSwitch />
      <div
        className="clock"
        data-console-clock
        role="group"
        aria-label="Local time"
      >
        <span className="clock-time" data-clock-time>
          <span data-clock-numerals>--:--</span>{' '}
          <span className="clock-meridiem" data-clock-meridiem></span>
        </span>
        <span className="clock-date" data-clock-date></span>
      </div>
    </footer>
  );
}
