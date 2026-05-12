import { motion } from "framer-motion";
import type { RankingEntry } from "../types";
import { TeamAvatar } from "./TeamAvatar";

export function RankingBoard({ rankings, compact = false }: { rankings: RankingEntry[]; compact?: boolean }) {
  if (rankings.length === 0) return <div className="empty-panel">Aún no hay equipos en ranking.</div>;
  return (
    <div className={`ranking ${compact ? "compact" : ""}`}>
      {rankings.map((entry, index) => (
        <motion.div layout className="ranking-row" key={entry.teamId}>
          <strong className="rank-position">#{index + 1}</strong>
          <TeamAvatar avatarId={entry.avatarId} avatarName={entry.avatarName} avatarImage={entry.avatarImage} color={entry.avatarColor} size="sm" />
          <span className="ranking-name">{entry.name}</span>
          <div className="ranking-score-bar">
            <div style={{ width: `${Math.min(100, entry.totalScore / 20)}%`, background: entry.avatarColor }} />
          </div>
          <strong>{entry.totalScore}</strong>
        </motion.div>
      ))}
    </div>
  );
}
