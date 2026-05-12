import { useEffect, useMemo, useState } from "react";
import { visualAssets } from "../data/visualAssets";
import { playAudioCue, stopAllAudio, type AudioCue } from "../logic/ProblemAudioManager";
import { socket } from "../logic/socket";
import { socketEvents } from "../logic/socketEvents";

export function HostAudioController() {
  const [enabled, setEnabled] = useState(() => localStorage.getItem("hostAudioEnabled") !== "false");
  const [volume, setVolume] = useState(() => Number(localStorage.getItem("hostAudioVolume") ?? "0.6"));
  const [lastCue, setLastCue] = useState("Sin señales de audio");

  const normalizedVolume = useMemo(() => Math.max(0, Math.min(1, volume)), [volume]);

  useEffect(() => {
    localStorage.setItem("hostAudioEnabled", String(enabled));
    localStorage.setItem("hostAudioVolume", String(normalizedVolume));
  }, [enabled, normalizedVolume]);

  useEffect(() => {
    const onCue = (rawCue: string) => {
      try {
        const cue = JSON.parse(rawCue) as AudioCue;
        setLastCue(cue.type);
        playAudioCue(cue, normalizedVolume, enabled);
      } catch {
        console.warn("Cue de audio inválido", rawCue);
      }
    };
    socket.on(socketEvents.audioHostCue, onCue);
    return () => {
      socket.off(socketEvents.audioHostCue, onCue);
    };
  }, [enabled, normalizedVolume]);

  return (
    <section className="audio-controller panel">
      <div>
        <h2>Audio del host</h2>
        <p>Solo esta pantalla reproduce sonidos.</p>
      </div>
      <label className="toggle-line">
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />
        Activar sonido
      </label>
      <label>
        Volumen {Math.round(normalizedVolume * 100)}%
        <input type="range" min="0" max="1" step="0.05" value={normalizedVolume} onChange={(event) => setVolume(Number(event.target.value))} />
      </label>
      <div className="audio-actions">
        <button className="secondary-btn" onClick={() => playAudioCue({ type: "game-start", src: visualAssets.sounds.global.click }, normalizedVolume, enabled)}>Probar sonido</button>
        <button className="danger-btn" onClick={stopAllAudio}>Silenciar todo</button>
      </div>
      <small>Última señal: {lastCue}</small>
    </section>
  );
}
