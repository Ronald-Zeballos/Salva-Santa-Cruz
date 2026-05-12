type Props = {
  used: number;
  total: number;
};

export function AnimatedBudgetBar({ used, total }: Props) {
  const percent = Math.min(100, Math.round((used / total) * 100));
  return (
    <div className="budget-wrap">
      <div className="budget-label">
        <span>Presupuesto usado</span>
        <strong>{used}/{total}</strong>
      </div>
      <div className="budget-bar">
        <div style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
