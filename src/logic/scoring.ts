import { gameData } from "../data/gameData";
import type { RankingEntry, ScoreSummary, Team } from "../types";

const emptyScore = (): ScoreSummary => ({
  totalScore: 0,
  problemScore: 0,
  timeBonus: 0,
  benefitTotal: 0,
  costTotal: 0,
  socialImpactTotal: 0,
  coverageTotal: 0,
  efficiencyBonus: 0,
  message: "Estrategia en construcción"
});

export function calculateTeamScore(team: Team, remainingSeconds: number): ScoreSummary {
  const score = emptyScore();

  for (const problem of gameData.problems) {
    let problemCost = 0;
    let problemImpact = 0;
    let problemCoverage = 0;
    const problemSelections = team.selectionsByProblem[problem.id] ?? {};

    for (const phase of problem.phases) {
      const selection = problemSelections[phase.id];
      const selectedIds = new Set(selection?.selectedDecisionIds ?? []);
      for (const decision of phase.decisions) {
        if (selectedIds.has(decision.id)) {
          problemCost += decision.cost;
          problemImpact += decision.socialImpact;
          problemCoverage += decision.coverage;
        }
      }
    }

    const creditsRemaining = Math.max(0, gameData.config.budgetPerProblem - problemCost);
    const benefitTotal = problemImpact + problemCoverage;
    const problemScore =
      problemImpact * 10 +
      problemCoverage * 10 +
      Math.round((creditsRemaining / gameData.config.budgetPerProblem) * benefitTotal * 5);

    score.problemScore += problemScore;
    score.benefitTotal += benefitTotal;
    score.costTotal += problemCost;
    score.socialImpactTotal += problemImpact;
    score.coverageTotal += problemCoverage;
    score.efficiencyBonus += Math.round((creditsRemaining / gameData.config.budgetPerProblem) * benefitTotal * 5);
  }

  score.timeBonus = team.finished && remainingSeconds > 0 ? Math.round(remainingSeconds / 4) : 0;
  score.totalScore = score.problemScore + score.timeBonus;
  score.message = getStrategyMessage(score);
  return score;
}

export function buildRanking(teams: Team[], remainingSeconds: number): RankingEntry[] {
  return teams
    .map((team) => {
      const score = calculateTeamScore(team, remainingSeconds);
      return {
        teamId: team.id,
        name: team.name,
        avatarId: team.avatarId,
        avatarName: team.avatarName,
        avatarImage: team.avatarImage,
        avatarColor: team.avatarColor,
        finished: team.finished,
        currentProblemIndex: team.currentProblemIndex,
        currentPhaseIndex: team.currentPhaseIndex,
        finishedCurrentProblem: team.finishedCurrentProblem,
        finishedAllProblems: team.finishedAllProblems,
        ...score
      };
    })
    .sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      if (b.benefitTotal !== a.benefitTotal) return b.benefitTotal - a.benefitTotal;
      if (a.costTotal !== b.costTotal) return a.costTotal - b.costTotal;
      return Number(b.finished) - Number(a.finished);
    });
}

function getStrategyMessage(score: ScoreSummary) {
  if (score.benefitTotal === 0) return "Sin decisiones confirmadas";
  const efficiency = score.costTotal > 0 ? score.benefitTotal / score.costTotal : 0;
  if (efficiency >= 1.35) return "Muy eficiente en presupuesto";
  if (score.coverageTotal > score.socialImpactTotal + 8) return "Alta cobertura, alto costo";
  if (score.socialImpactTotal > score.coverageTotal + 8) return "Fuerte impacto social";
  if (efficiency < 0.75) return "Baja eficiencia costo-beneficio";
  return "Estrategia equilibrada";
}

export function getProblemCost(team: Team, problemId: string) {
  const problem = gameData.problems.find((item) => item.id === problemId);
  if (!problem) return 0;
  const problemSelections = team.selectionsByProblem[problemId] ?? {};
  return problem.phases.reduce((sum, phase) => {
    const selectedIds = new Set(problemSelections[phase.id]?.selectedDecisionIds ?? []);
    return (
      sum +
      phase.decisions
        .filter((decision) => selectedIds.has(decision.id))
        .reduce((phaseSum, decision) => phaseSum + decision.cost, 0)
    );
  }, 0);
}
