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
          --:--
        </span>
        <span className="clock-date" data-clock-date></span>
      </div>
    </footer>
  );
}
