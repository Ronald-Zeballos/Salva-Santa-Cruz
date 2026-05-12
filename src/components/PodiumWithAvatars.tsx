import type { RankingEntry } from "../types";
import { TeamAvatar } from "./TeamAvatar";

export function PodiumWithAvatars({ rankings }: { rankings: RankingEntry[] }) {
  const top = rankings.slice(0, 3);
  if (top.length === 0) return <div className="empty-panel">No hay resultados todavía.</div>;
  return (
    <div className="podium">
      {top.map((entry, index) => (
        <div className={`podium-place place-${index + 1}`} key={entry.teamId}>
          <span className="confetti-dot" />
          <TeamAvatar avatarId={entry.avatarId} avatarName={entry.avatarName} avatarImage={entry.avatarImage} color={entry.avatarColor} size="lg" />
          <strong>{index + 1}°</strong>
          <h3>{entry.name}</h3>
          <p>{entry.totalScore} pts</p>
          <small>{entry.message}</small>
        </div>
      ))}
    </div>
  );
}
