import { useEffect, useMemo, useState } from "react";
import { DecorativeBackground } from "../components/DecorativeBackground";
import { HostAudioController } from "../components/HostAudioController";
import { RankingBoard } from "../components/RankingBoard";
import { TeamAvatar } from "../components/TeamAvatar";
import { TimerBig } from "../components/TimerBig";
import { gameData } from "../data/gameData";
import { visualAssets } from "../data/visualAssets";
import { getProblemCost } from "../logic/scoring";
import { socket } from "../logic/socket";
import { socketEvents } from "../logic/socketEvents";
import type { GameState } from "../types";

export function HostPage() {
  const [state, setState] = useState<GameState | null>(null);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    socket.on(socketEvents.stateUpdate, setState);
    return () => {
      socket.off(socketEvents.stateUpdate, setState);
    };
  }, []);

  const links = useMemo(() => {
    const origin = window.location.origin;
    return { play: `${origin}/play`, screen: `${origin}/screen`, host: `${origin}/host` };
  }, []);

  if (!state) return <DecorativeBackground image={visualAssets.backgrounds.host} variant="host"><section className="panel">Conectando...</section></DecorativeBackground>;

  const problem = gameData.problems[state.currentProblemIndex];
  const phase = problem.phases[state.currentPhaseIndex] ?? problem.phases[0];
  const firstFinished = state.firstFinishedTeamByProblem[problem.id];

  const copy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    window.setTimeout(() => setCopied(""), 1500);
  };

  return (
    <DecorativeBackground image={visualAssets.backgrounds.host} variant="host" gradient="linear-gradient(135deg, #020617, #111827)">
      <section className="host-layout">
        <header className="host-header panel">
          <div>
            <span className="eyebrow">Centro de control</span>
            <h1>{gameData.title}</h1>
            <p>{gameData.subtitle}</p>
          </div>
          <TimerBig seconds={state.problemRemainingSeconds} />
        </header>

        <div className="host-actions panel">
          <button className="primary-btn" disabled={state.status !== "LOBBY"} onClick={() => socket.emit(socketEvents.hostStartGame)}>Iniciar partida</button>
          {state.status === "PAUSED" ? (
            <button className="secondary-btn" onClick={() => socket.emit(socketEvents.hostResume)}>Reanudar problema</button>
          ) : (
            <button className="secondary-btn" disabled={!["PLAYING_PROBLEM", "PROBLEM_INTRO", "TRANSITION"].includes(state.status)} onClick={() => socket.emit(socketEvents.hostPause)}>Pausar problema</button>
          )}
          <button className="secondary-btn" disabled={state.status !== "PLAYING_PROBLEM"} onClick={() => socket.emit(socketEvents.hostNextProblem)}>Saltar al siguiente problema</button>
          <button className="secondary-btn" disabled={!["PROBLEM_INTRO", "TRANSITION"].includes(state.status)} onClick={() => socket.emit(socketEvents.hostSkipTransition)}>Saltar transición</button>
          <button className="secondary-btn" disabled={!["PLAYING_PROBLEM", "PAUSED"].includes(state.status)} onClick={() => socket.emit("host:restart-problem")}>Reiniciar problema actual</button>
          <button className="danger-btn" onClick={() => socket.emit(socketEvents.hostResetGame)}>Reiniciar partida</button>
          <button className="secondary-btn" disabled={state.status === "FINISHED"} onClick={() => socket.emit(socketEvents.gameFinish)}>Finalizar partida</button>
        </div>

        <div className="host-grid">
          <section className="panel">
            <h2>Estado</h2>
            <div className="stat-grid">
              <span><b>{state.status}</b>Partida</span>
              <span><b>{problem.title}</b>Problema</span>
              <span><b>{phase.title.replace("Fase ", "")}</b>Fase</span>
              <span><b>{state.teams.length}/{gameData.config.maxTeams}</b>Equipos</span>
              <span><b>{state.transitionRemainingSeconds}s</b>Transición</span>
              <span><b>{firstFinished?.name ?? "Pendiente"}</b>Primer equipo</span>
            </div>
            {copied && <div className="toast">Link de {copied} copiado.</div>}
            <div className="link-actions">
              <button className="secondary-btn" onClick={() => copy(links.play, "Play")}>Copiar Play</button>
              <button className="secondary-btn" onClick={() => copy(links.screen, "Screen")}>Copiar Screen</button>
            </div>
          </section>

          <section className="panel">
            <h2>Equipos conectados</h2>
            <div className="host-team-list">
              {state.teams.map((team) => (
                <div className="host-team-row" key={team.id}>
                  <TeamAvatar avatarId={team.avatarId} avatarName={team.avatarName} avatarImage={team.avatarImage} color={team.avatarColor} size="sm" />
                  <strong>{team.name}</strong>
                  <span>{team.finishedCurrentProblem ? "Terminó problema" : `P${team.currentProblemIndex + 1} · F${team.currentPhaseIndex + 1}`}</span>
                  <span>{getProblemCost(team, gameData.problems[team.currentProblemIndex]?.id ?? problem.id)} créditos</span>
                </div>
              ))}
              {state.teams.length === 0 && <div className="empty-panel">Esperando equipos...</div>}
            </div>
          </section>

          <section className="panel">
            <h2>Ranking parcial</h2>
            <RankingBoard rankings={state.rankings} compact />
          </section>

          <section className="panel">
            <h2>Decisiones enviadas</h2>
            <div className="submission-list">
              {state.submissions.map((submission) => (
                <span key={`${submission.problemId}-${submission.phaseId}-${submission.selectedDecisionIds.join("-")}`}>
                  {submission.problemId} · {submission.phaseId}: {submission.selectedDecisionIds.length} decisiones {submission.confirmed ? "confirmadas" : "sin confirmar"}
                </span>
              ))}
              {state.submissions.length === 0 && <div className="empty-panel">Todavía no hay fases confirmadas.</div>}
            </div>
          </section>

          <HostAudioController />
        </div>
      </section>
    </DecorativeBackground>
  );
}
