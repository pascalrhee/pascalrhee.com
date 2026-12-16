const tones = { focus: [690], open: [480, 685, 835], home: [690, 480] };
let enabled = false;
let audio;
let output;

export function getSoundEnabled() {
  return enabled;
}

async function resumeAudio() {
  if (audio.state === 'running') return true;

  let timeout;
  try {
    await Promise.race([
      audio.resume(),
      new Promise((resolve) => {
        timeout = window.setTimeout(resolve, 1500);
      }),
    ]);
    return audio.state === 'running';
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function setSoundEnabled(next) {
  if (!next) {
    enabled = false;
    if (output) output.gain.value = 0;
    return false;
  }

  if (!audio) {
    const Audio = window.AudioContext ?? window.webkitAudioContext;
    if (!Audio) return false;
    try {
      const context = new Audio();
      const gain = context.createGain();
      gain.gain.value = 0;
      gain.connect(context.destination);
      audio = context;
      output = gain;
    } catch {
      return false;
    }
  }

  enabled = await resumeAudio();
  if (enabled) {
    output.gain.value = 0.24;
    playCue('open', false);
  }
  return enabled;
}

export function playCue(cue, activate = true) {
  if (!enabled) return;
  const schedule = () => {
    if (!enabled || audio.state !== 'running') return;
    tones[cue].forEach((frequency, index) => {
      const start = audio.currentTime + index * 0.048;
      const note = audio.createOscillator();
      const envelope = audio.createGain();
      note.type = 'sine';
      note.frequency.value = frequency;
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(0.5, start + 0.008);
      envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
      note.connect(envelope);
      envelope.connect(output);
      note.onended = () => {
        note.disconnect();
        envelope.disconnect();
      };
      note.start(start);
      note.stop(start + 0.17);
    });
  };
  if (audio.state === 'running') schedule();
  else if (activate) void resumeAudio().then(schedule);
}
