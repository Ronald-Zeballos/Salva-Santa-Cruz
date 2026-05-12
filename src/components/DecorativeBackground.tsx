import type { ReactNode } from "react";
import { VisualImage } from "./VisualImage";

type Props = {
  image?: string;
  gradient?: string;
  variant?: "play" | "host" | "screen" | "lobby" | "problem";
  children: ReactNode;
};

export function DecorativeBackground({ image, gradient, variant = "play", children }: Props) {
  return (
    <main className={`app-shell ${variant}`} style={{ background: gradient }}>
      {image && <VisualImage src={image} alt="" className="screen-bg-image" />}
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="floating-grid" />
      {children}
    </main>
  );
}
