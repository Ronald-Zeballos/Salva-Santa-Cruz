import { useEffect, useState } from "react";
import { DecorativeBackground } from "../components/DecorativeBackground";
import { FirstFinishedAlert } from "../components/FirstFinishedAlert";
import { PodiumWithAvatars } from "../components/PodiumWithAvatars";
import { ProblemTransitionScreen } from "../components/ProblemTransitionScreen";
import { RankingBoard } from "../components/RankingBoard";
import { TeamAvatar } from "../components/TeamAvatar";
import { TimerBig } from "../components/TimerBig";
import { VisualImage } from "../components/VisualImage";
import { gameData } from "../data/gameData";
import { visualAssets } from "../data/visualAssets";
import { socket } from "../logic/socket";
import { socketEvents } from "../logic/socketEvents";
import type { GameState } from "../types";

export function ScreenPage() {
  const [state, setState] = useState<GameState | null>(null);

  useEffect(() => {
    socket.on(socketEvents.stateUpdate, setState);
    return () => {
      socket.off(socketEvents.stateUpdate, setState);
    };
  }, []);

  if (!state) return <DecorativeBackground image={visualAssets.backgrounds.screen} variant="screen"><section className="panel">Conectando pantalla...</section></DecorativeBackground>;

  const problem = gameData.problems[state.currentProblemIndex];
  const phase = problem.phases[state.currentPhaseIndex] ?? problem.phases[0];
  const problemAssets = visualAssets.problems[problem.id as keyof typeof visualAssets.problems];
  const firstFinished = state.firstFinishedTeamByProblem[problem.id];

  if (state.status === "PROBLEM_INTRO" || state.status === "TRANSITION" || state.status === "PROBLEM_FINISHED") {
    return (
      <ProblemTransitionScreen
        problem={problem}
        seconds={state.transitionRemainingSeconds}
        mode={state.status === "PROBLEM_INTRO" ? "intro" : "transition"}
      />
    );
  }

  return (
    <DecorativeBackground image={problemAssets.intro} variant="screen" gradient={problem.theme.backgroundGradient}>
      <section className="screen-layout">
        <header className="screen-header screen-header-centered">
          <div>
            <span className="eyebrow">{gameData.title}</span>
            <h1>{state.status === "FINISHED" ? "Resultados finales" : problem.shortTitle}</h1>
            <p>{state.status === "FINISHED" ? "Podio y ranking general" : phase.title}</p>
          </div>
          {state.status !== "FINISHED" && <TimerBig seconds={state.problemRemainingSeconds} center />}
        </header>

        {state.problemRemainingSeconds <= 30 && state.status === "PLAYING_PROBLEM" && <div className="screen-alert">Últimos segundos: tomen sus decisiones finales.</div>}
        <FirstFinishedAlert team={firstFinished} />

        {state.status === "FINISHED" ? (
          <div className="screen-finale panel">
            <PodiumWithAvatars rankings={state.rankings} />
            <RankingBoard rankings={state.rankings} />
          </div>
        ) : (
          <div className="screen-grid">
            <section className="panel screen-visual">
              <VisualImage src={problemAssets.intro} alt={problem.title} className="screen-problem-image" fallbackEmoji={iconFor(problem.id)} fallbackLabel={problem.title} />
              <h2>{problem.title}</h2>
              <p>{problem.introduction}</p>
            </section>
            <section className="panel">
              <h2>Ranking en vivo</h2>
              <RankingBoard rankings={state.rankings} />
            </section>
            <section className="panel screen-progress">
              <h2>Avance por equipo</h2>
              {state.teams.map((team) => {
                const completed = team.finishedAllProblems ? 12 : team.currentProblemIndex * 3 + team.currentPhaseIndex + (team.finishedCurrentProblem ? 3 : 0);
                const percent = Math.min(100, Math.round((completed / 12) * 100));
                return (
                  <div className="progress-row" key={team.id}>
                    <TeamAvatar avatarId={team.avatarId} avatarName={team.avatarName} avatarImage={team.avatarImage} color={team.avatarColor} size="sm" />
                    <strong>{team.name}</strong>
                    <div className="ranking-score-bar"><div style={{ width: `${percent}%`, background: team.avatarColor }} /></div>
                    <span>{team.finishedCurrentProblem ? "Terminó problema" : `P${team.currentProblemIndex + 1} F${team.currentPhaseIndex + 1}`}</span>
                  </div>
                );
              })}
              {state.teams.length === 0 && <div className="empty-panel">Equipos en lobby aparecerán aquí.</div>}
            </section>
          </div>
        )}
      </section>
    </DecorativeBackground>
  );
}

function iconFor(problemId: string) {
  return {
    energia: "⚡",
    residuos: "♻️",
    transporte: "🚦",
    burocracia: "📄"
  }[problemId] ?? "🏙️";
}
