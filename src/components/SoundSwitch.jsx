import { useState } from 'react';
import { getSoundEnabled, setSoundEnabled } from '../sound';

const labels = {
  off: 'Sound off',
  on: 'Sound on',
  starting: 'Starting…',
  retry: 'Retry sound',
};

export default function SoundSwitch() {
  const [status, setStatus] = useState(() =>
    getSoundEnabled() ? 'on' : 'off',
  );

  async function toggleSound() {
    if (status === 'starting') return;
    if (status === 'on') {
      await setSoundEnabled(false);
      setStatus('off');
      return;
    }

    setStatus('starting');
    const active = await setSoundEnabled(true);
    setStatus(active ? 'on' : 'retry');
  }

  return (
    <button
      type="button"
      className={[
        'fixed bottom-2 left-2 z-20 min-h-11 rounded-full border border-slate-500',
        'bg-gray-100 px-2 font-console text-xs font-bold text-slate-700 shadow-sm',
        'aria-pressed:bg-sky-100 focus-visible:outline focus-visible:outline-2',
        'focus-visible:outline-offset-2 focus-visible:outline-sky-700 md:bottom-4 md:left-[22%] md:px-3',
      ].join(' ')}
      aria-label={status === 'retry' ? labels.retry : 'Sound'}
      aria-pressed={status === 'on'}
      aria-busy={status === 'starting'}
      onClick={toggleSound}
    >
      {labels[status]}
    </button>
  );
}
