import { motion } from "framer-motion";
import type { Decision } from "../types";

type Props = {
  decision: Decision;
  selected: boolean;
  disabled?: boolean;
  onToggle: () => void;
};

export function DecisionCard({ decision, selected, disabled, onToggle }: Props) {
  return (
    <motion.button
      layout
      whileHover={!disabled ? { y: -3 } : undefined}
      whileTap={!disabled ? { scale: 0.98 } : undefined}
      className={`decision-card ${selected ? "selected" : ""}`}
      onClick={onToggle}
      disabled={disabled}
      type="button"
    >
      <span className="decision-number">{decision.number}</span>
      <h3>{decision.title}</h3>
      <p>{decision.description}</p>
      <div className="decision-metrics">
        <span>Costo <b>{decision.cost}</b></span>
        <span>Impacto <b>{decision.socialImpact}</b></span>
        <span>Cobertura <b>{decision.coverage}</b></span>
      </div>
      {selected && <strong className="selected-badge">Seleccionada</strong>}
    </motion.button>
  );
}
