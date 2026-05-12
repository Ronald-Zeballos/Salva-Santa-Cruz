import type { CSSProperties } from "react";
import { visualAssets } from "../data/visualAssets";
import { VisualImage } from "./VisualImage";

type Props = {
  avatarId?: string;
  avatarName?: string;
  avatarImage?: string;
  color?: string;
  size?: "sm" | "md" | "lg";
};

export function TeamAvatar({ avatarId, avatarName, avatarImage, color = "#38BDF8", size = "md" }: Props) {
  const avatar = visualAssets.avatars.find((item) => item.id === avatarId);
  return (
    <div className={`team-avatar ${size}`} style={{ "--avatar-color": color } as CSSProperties}>
      <VisualImage
        src={avatarImage ?? avatar?.image}
        alt={avatarName ?? avatar?.name ?? "Avatar"}
        fallbackEmoji={avatar?.fallbackEmoji ?? "●"}
      />
    </div>
  );
}
