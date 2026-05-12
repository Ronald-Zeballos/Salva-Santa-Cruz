import type { CSSProperties } from "react";
import { visualAssets } from "../data/visualAssets";
import { VisualImage } from "./VisualImage";

type Props = {
  problemId: string;
  problemTitle: string;
  secondsRemaining: number;
  animationSrc?: string;
  fallbackIcon?: string;
  themeColor?: string;
};

export function ProblemCountdownAnimation({
  problemId,
  problemTitle,
  secondsRemaining,
  animationSrc,
  fallbackIcon = iconFor(problemId),
  themeColor = "#38BDF8"
}: Props) {
  return (
    <div className={`problem-countdown-animation ${problemId}`} style={{ "--theme-color": themeColor } as CSSProperties}>
      <VisualImage src={animationSrc} alt={problemTitle} fallbackEmoji={fallbackIcon} fallbackLabel={problemTitle} />
      <div className="countdown-badge">{secondsRemaining}</div>
    </div>
  );
}

function iconFor(problemId: string) {
  return {
    energia: "⚡",
    residuos: "♻️",
    transporte: "🚦",
    burocracia: "📄"
  }[problemId] ?? "✦";
}

export function getProblemAnimation(problemId: string) {
  return visualAssets.animations[problemId as keyof typeof visualAssets.animations];
}
