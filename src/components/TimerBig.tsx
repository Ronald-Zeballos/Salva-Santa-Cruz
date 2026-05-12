type Props = {
  seconds: number;
  label?: string;
  center?: boolean;
};

export function TimerBig({ seconds, label = "Tiempo restante del problema", center = false }: Props) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  const mode = seconds <= 10 ? "danger" : seconds <= 30 ? "warning" : "normal";
  const progress = Math.max(0, Math.min(100, (seconds / 120) * 100));

  return (
    <div className={`timer-big ${mode} ${center ? "center" : ""}`}>
      <div className="timer-ring" style={{ "--progress": `${progress}%` } as CSSProperties}>
        <strong>{String(minutes).padStart(2, "0")}:{String(rest).padStart(2, "0")}</strong>
      </div>
      <span>{label}</span>
    </div>
  );
}
import type { CSSProperties } from "react";
