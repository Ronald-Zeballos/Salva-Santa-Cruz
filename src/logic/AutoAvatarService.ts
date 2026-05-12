import { visualAssets } from "../data/visualAssets";
import type { Team } from "../types";

export function assignAutomaticAvatar(teams: Team[]) {
  const used = new Set(teams.map((team) => team.avatarId));
  return visualAssets.avatars.find((avatar) => !used.has(avatar.id)) ?? visualAssets.avatars[teams.length % visualAssets.avatars.length];
}
