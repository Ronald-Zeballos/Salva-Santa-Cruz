import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { AnimatedBudgetBar } from "../components/AnimatedBudgetBar";
import { DecisionCard } from "../components/DecisionCard";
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
import { getProblemCost } from "../logic/scoring";
import { socket } from "../logic/socket";
import { socketEvents } from "../logic/socketEvents";
import type { GameState, Team } from "../types";

export function PlayPage() {
  const [state, setState] = useState<GameState | null>(null);
  const [step, setStep] = useState<"intro" | "join" | "play">("intro");
  const [teamId, setTeamId] = useState(localStorage.getItem("teamId") ?? "");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    socket.on(socketEvents.stateUpdate, setState);
    socket.on(socketEvents.teamJoined, (team: Team) => {
      localStorage.setItem("teamId", team.id);
      setTeamId(team.id);
      setStep("play");
      setError("");
    });
    socket.on(socketEvents.teamError, setError);
    return () => {
      socket.off(socketEvents.stateUpdate, setState);
      socket.off(socketEvents.teamJoined);
      socket.off(socketEvents.teamError);
    };
  }, []);

  if (!state) {
    return <DecorativeBackground image={visualAssets.backgrounds.main}><section className="panel narrow">Conectando con el servidor...</section></DecorativeBackground>;
  }

  const team = state.teams.find((item) => item.id === teamId);
  const problem = team ? gameData.problems[team.currentProblemIndex] : gameData.problems[state.currentProblemIndex];
  const phase = problem.phases[team?.currentPhaseIndex ?? 0];
  const problemAssets = visualAssets.problems[problem.id as keyof typeof visualAssets.problems];
  const phaseNumber = Math.min(3, (team?.currentPhaseIndex ?? 0) + 1) as 1 | 2 | 3;
  const phaseImage = problemAssets.phases[phaseNumber];
  const selection = team?.selectionsByProblem[problem.id]?.[phase.id];
  const usedBudget = team ? getProblemCost(team, problem.id) : 0;
  const firstFinished = state.firstFinishedTeamByProblem[problem.id];
  const gradient = problem.theme.backgroundGradient;

  if (step === "intro") {
    return (
      <DecorativeBackground image={visualAssets.backgrounds.main} gradient="linear-gradient(135deg, #0f172a, #312e81)">
        <section className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Simulador urbano</span>
            <h1>{gameData.title}</h1>
            <p>Tu equipo será parte de un gabinete estratégico que debe resolver problemas reales de Santa Cruz con 100 créditos por problema.</p>
            <div className="rule-grid">
              {["4 problemas urbanos", "3 fases por problema", "2 minutos por problema", "Avatar automático", "Costo-beneficio", "Tiempo limitado"].map((rule) => (
                <span key={rule}>{rule}</span>
              ))}
            </div>
            <button className="primary-btn" onClick={() => setStep("join")}>Comenzar</button>
          </div>
          <VisualImage src={visualAssets.backgrounds.main} alt="Ciudad en decisión" className="hero-image" fallbackEmoji="🏙️" fallbackLabel="Ciudad estratégica" />
        </section>
      </DecorativeBackground>
    );
  }

  if (!team) {
    return (
      <DecorativeBackground image={visualAssets.backgrounds.main} gradient="linear-gradient(135deg, #1d144f, #0f766e)">
        <section className="panel join-panel">
          <h1>Crear equipo</h1>
          <label>
            Nombre del equipo
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ej. Guardianes Urbanos" maxLength={28} />
          </label>
          {error && <div className="toast">{error}</div>}
          <button className="primary-btn" onClick={() => socket.emit(socketEvents.teamJoin, { name })}>Unirse al juego</button>
        </section>
      </DecorativeBackground>
    );
  }

  if (state.status === "LOBBY") {
    return (
      <DecorativeBackground image={visualAssets.backgrounds.lobby} variant="lobby" gradient="linear-gradient(135deg, #312e81, #0891b2)">
        <section className="panel">
          <div className="split-title">
            <div>
              <span className="eyebrow">Lobby</span>
              <h1>Esperando a que inicie la partida...</h1>
            </div>
            <TeamAvatar avatarId={team.avatarId} avatarName={team.avatarName} avatarImage={team.avatarImage} color={team.avatarColor} size="lg" />
          </div>
          <div className="team-card-grid">
            {state.teams.map((item) => (
              <motion.div layout className="team-card" key={item.id}>
                <TeamAvatar avatarId={item.avatarId} avatarName={item.avatarName} avatarImage={item.avatarImage} color={item.avatarColor} />
                <strong>{item.name}</strong>
                <span style={{ color: item.avatarColor }}>{item.avatarName}</span>
              </motion.div>
            ))}
          </div>
          <button className="secondary-btn" onClick={() => socket.emit(socketEvents.teamLeave, { teamId })}>Salir del lobby</button>
        </section>
      </DecorativeBackground>
    );
  }

  if (state.status === "PROBLEM_INTRO" || state.status === "TRANSITION") {
    return (
      <ProblemTransitionScreen
        problem={problem}
        seconds={state.transitionRemainingSeconds}
        mode={state.status === "PROBLEM_INTRO" ? "intro" : "transition"}
      />
    );
  }

  if (state.status === "FINISHED" || team.finishedAllProblems) {
    return (
      <DecorativeBackground image={visualAssets.backgrounds.main} gradient={gradient}>
        <section className="panel">
          <h1>Resultado final</h1>
          <PodiumWithAvatars rankings={state.rankings} />
          <RankingBoard rankings={state.rankings} />
          <div className="score-detail">
            <strong>{team.score.totalScore} puntos</strong>
            <span>{team.score.message}</span>
            <span>Impacto {team.score.socialImpactTotal} · Cobertura {team.score.coverageTotal} · Créditos {team.score.costTotal}</span>
          </div>
        </section>
      </DecorativeBackground>
    );
  }

  if (team.finishedCurrentProblem) {
    return (
      <DecorativeBackground image={problemAssets.intro} variant="problem" gradient={gradient}>
        <section className="waiting-panel panel">
          <TeamAvatar avatarId={team.avatarId} avatarName={team.avatarName} avatarImage={team.avatarImage} color={team.avatarColor} size="lg" />
          <span className="eyebrow">Problema enviado</span>
          <h1>Esperando a los demás equipos</h1>
          <p>Tu equipo terminó {problem.title}. Los demás pueden seguir hasta que termine el tiempo.</p>
          <FirstFinishedAlert team={firstFinished} />
          <TimerBig seconds={state.problemRemainingSeconds} center />
        </section>
      </DecorativeBackground>
    );
  }

  return (
    <DecorativeBackground image={phaseImage} variant="problem" gradient={gradient}>
      <section className="game-layout">
        <div className="phase-main panel">
          <TimerBig seconds={state.problemRemainingSeconds} center />
          <div className="phase-header">
            <div>
              <span className="eyebrow">{problem.title}</span>
              <h1>{phase.title}</h1>
              <p>{phase.question}</p>
            </div>
          </div>
          {state.problemRemainingSeconds <= 30 && <div className="toast warning">Queda poco tiempo. Confirmen sus fases.</div>}
          {error && <div className="toast">{error}</div>}
          <AnimatedBudgetBar used={usedBudget} total={gameData.config.budgetPerProblem} />
          <div className="decision-grid">
            {phase.decisions.map((item) => (
              <DecisionCard
                key={item.id}
                decision={item}
                selected={selection?.selectedDecisionIds.includes(item.id) ?? false}
                disabled={selection?.confirmed || state.status !== "PLAYING_PROBLEM"}
                onToggle={() => socket.emit(socketEvents.decisionToggle, { teamId, problemId: problem.id, phaseId: phase.id, decisionId: item.id })}
              />
            ))}
          </div>
          <button
            className="primary-btn"
            disabled={selection?.confirmed || state.status !== "PLAYING_PROBLEM"}
            title={selection?.confirmed ? "Esta fase ya fue confirmada" : "Confirmar decisiones de esta fase"}
            onClick={() => socket.emit(socketEvents.phaseConfirm, { teamId, problemId: problem.id, phaseId: phase.id })}
          >
            Confirmar fase
          </button>
        </div>
        <aside className="phase-side">
          <div className="mini-panel">
            <TeamAvatar avatarId={team.avatarId} avatarName={team.avatarName} avatarImage={team.avatarImage} color={team.avatarColor} />
            <strong>{team.name}</strong>
            <span>Fase {team.currentPhaseIndex + 1} de 3</span>
            <span>Problema {team.currentProblemIndex + 1} de 4</span>
          </div>
        </aside>
      </section>
    </DecorativeBackground>
  );
}
