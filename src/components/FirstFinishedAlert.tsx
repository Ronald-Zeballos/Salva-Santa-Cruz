import type { FirstFinishedTeam } from "../types";
import { TeamAvatar } from "./TeamAvatar";

export function FirstFinishedAlert({ team }: { team?: FirstFinishedTeam }) {
  if (!team) return null;
  return (
    <div className="first-finished-alert">
      <div className="alarm-icon" aria-hidden="true">!</div>
      <div>
        <span>¡Primer equipo en terminar!</span>
        <strong>{team.name}</strong>
      </div>
      <TeamAvatar avatarId={team.avatarId} avatarName={team.avatarName} avatarImage={team.avatarImage} color={team.avatarColor} />
    </div>
  );
}
