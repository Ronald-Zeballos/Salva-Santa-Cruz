import { motion } from "framer-motion";
import { visualAssets } from "../data/visualAssets";
import type { Team } from "../types";
import { TeamAvatar } from "./TeamAvatar";

type Props = {
  value: string;
  teams: Team[];
  onChange: (avatarId: string) => void;
};

export function AvatarPicker({ value, teams, onChange }: Props) {
  const used = new Set(teams.map((team) => team.avatarId));
  const allUsed = used.size >= visualAssets.avatars.length;
  return (
    <div className="avatar-picker">
      {visualAssets.avatars.map((avatar) => {
        const unavailable = used.has(avatar.id) && !allUsed && avatar.id !== value;
        return (
          <motion.button
            whileTap={{ scale: 0.94 }}
            key={avatar.id}
            type="button"
            className={`avatar-option ${value === avatar.id ? "selected" : ""}`}
            onClick={() => !unavailable && onChange(avatar.id)}
            disabled={unavailable}
            title={unavailable ? "Avatar ocupado por otro equipo" : avatar.name}
          >
            <TeamAvatar avatarId={avatar.id} avatarName={avatar.name} avatarImage={avatar.image} size="md" />
            <span>{avatar.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
