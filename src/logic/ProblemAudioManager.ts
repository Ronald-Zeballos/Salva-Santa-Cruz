export type AudioCue = {
  type: "game-start" | "problem-intro" | "ambient" | "last-10" | "first-team" | "transition" | "podium" | "stop";
  src?: string;
  loop?: boolean;
};

let currentAmbient: HTMLAudioElement | null = null;
let currentEffect: HTMLAudioElement | null = null;

export function playAudioCue(cue: AudioCue, volume: number, enabled: boolean) {
  if (!enabled) return;
  if (cue.type === "stop") {
    stopAllAudio();
    return;
  }
  if (!cue.src) return;

  const audio = new Audio(cue.src);
  audio.volume = volume;
  audio.loop = Boolean(cue.loop);
  audio.addEventListener("error", () => console.warn(`No se pudo cargar sonido: ${cue.src}`));

  if (cue.loop) {
    stopAmbientAudio();
    currentAmbient = audio;
  } else {
    currentEffect?.pause();
    currentEffect = audio;
  }

  void audio.play().catch(() => {
    console.warn(`El navegador bloqueó o no encontró el sonido: ${cue.src}`);
  });
}

export function stopAmbientAudio() {
  currentAmbient?.pause();
  currentAmbient = null;
}

export function stopAllAudio() {
  stopAmbientAudio();
  currentEffect?.pause();
  currentEffect = null;
}
