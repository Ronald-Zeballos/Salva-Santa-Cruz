type Props = {
  seconds: number;
  large?: boolean;
};

export function VisualTimer({ seconds, large = false }: Props) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  const warning = seconds <= 60;
  return (
    <div className={`timer ${large ? "large" : ""} ${warning ? "warning" : ""}`}>
      <span>{String(minutes).padStart(2, "0")}</span>
      <span>:</span>
      <span>{String(rest).padStart(2, "0")}</span>
    </div>
  );
}
