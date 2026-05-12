import { visualAssets } from "../data/visualAssets";
import type { Problem } from "../types";
import { DecorativeBackground } from "./DecorativeBackground";
import { ProblemCountdownAnimation } from "./ProblemCountdownAnimation";

type Props = {
  problem: Problem;
  seconds: number;
  mode: "intro" | "transition";
};

export function ProblemTransitionScreen({ problem, seconds, mode }: Props) {
  const assets = visualAssets.problems[problem.id as keyof typeof visualAssets.problems];
  return (
    <DecorativeBackground image={assets?.intro} variant="problem" gradient={problem.theme.backgroundGradient}>
      <section className="transition-screen panel">
        <ProblemCountdownAnimation
          problemId={problem.id}
          problemTitle={problem.title}
          secondsRemaining={seconds}
          animationSrc={assets?.intro}
          themeColor={problem.theme.primaryColor}
        />
        <div className="transition-copy">
          <span className="eyebrow">{mode === "intro" ? "Comienza el problema" : "Siguiente problema en"}</span>
          <h1>{problem.title}</h1>
          <p>{mode === "intro" ? problem.introduction : `Prepárate para ${problem.shortTitle}. El contador iniciará el siguiente desafío.`}</p>
        </div>
      </section>
    </DecorativeBackground>
  );
}
