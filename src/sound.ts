const cues = {
  focus: [440],
  open: [330, 494, 659],
  home: [554, 370],
};

type Cue = keyof typeof cues;

let enabled = false;
let context: AudioContext | undefined;
let output: GainNode | undefined;

function updateSwitches() {
  for (const button of document.querySelectorAll<HTMLButtonElement>(
    '[data-sound-switch]',
  )) {
    button.hidden = !('AudioContext' in window);
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? 'Sound on' : 'Sound off';
  }
  if (context && output) {
    output.gain.setValueAtTime(enabled ? 1 : 0, context.currentTime);
  }
}

export function restoreSound() {
  try {
    enabled = sessionStorage.getItem('portfolio-sound') === 'on';
  } catch {
    // The current page can still supply sound when session storage is blocked.
  }
  updateSwitches();
}

export function toggleSound() {
  enabled = !enabled;
  try {
    sessionStorage.setItem('portfolio-sound', enabled ? 'on' : 'off');
  } catch {
    // The preference is still available for the current page.
  }
  updateSwitches();
  if (enabled) playCue('open', true);
}

function schedule(cue: Cue, audio: AudioContext, mixer: GainNode) {
  if (!enabled || audio.state !== 'running') return;
  cues[cue].forEach((frequency, index) => {
    const start = audio.currentTime + index * 0.04;
    const voice = audio.createOscillator();
    const envelope = audio.createGain();
    voice.frequency.value = frequency;
    envelope.gain.setValueAtTime(0.001, start);
    envelope.gain.exponentialRampToValueAtTime(
      cue === 'focus' ? 0.012 : 0.025,
      start + 0.006,
    );
    envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.065);
    voice.connect(envelope).connect(mixer);
    voice.start(start);
    voice.stop(start + 0.065);
    voice.onended = () => {
      voice.disconnect();
      envelope.disconnect();
    };
  });
}

export function playCue(cue: Cue, onActivation = false) {
  if (!enabled || !('AudioContext' in window)) return false;
  if (!context && onActivation) {
    try {
      context = new AudioContext();
      output = context.createGain();
      output.connect(context.destination);
    } catch {
      return false;
    }
  }

  const audio = context;
  const mixer = output;
  if (!audio || !mixer) return false;
  if (audio.state === 'running') {
    schedule(cue, audio, mixer);
  } else if (onActivation) {
    void audio
      .resume()
      .then(() => schedule(cue, audio, mixer))
      .catch(() => {});
  } else {
    return false;
  }
  return true;
}
