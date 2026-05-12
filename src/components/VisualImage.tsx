import { useState } from "react";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackEmoji?: string;
};

export function VisualImage({ src, alt, className = "", fallbackLabel, fallbackEmoji = "✦" }: Props) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={`image-fallback ${className}`} aria-label={alt}>
        <span>{fallbackEmoji}</span>
        {fallbackLabel && <strong>{fallbackLabel}</strong>}
      </div>
    );
  }
  return <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />;
}
