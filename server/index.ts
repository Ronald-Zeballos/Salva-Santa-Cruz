import express from "express";
import http from "http";
import os from "os";
import { Server } from "socket.io";
import { gameData } from "../src/data/gameData";
import { visualAssets } from "../src/data/visualAssets";
import { assignAutomaticAvatar } from "../src/logic/AutoAvatarService";
import { buildRanking, calculateTeamScore, getProblemCost } from "../src/logic/scoring";
import { socketEvents } from "../src/logic/socketEvents";
import type { FirstFinishedTeam, GameState, GameStatus, Selection, Team } from "../src/types";

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: true, methods: ["GET", "POST"] } });

const avatarColors = ["#FACC15", "#38BDF8", "#22C55E", "#FB7185", "#A78BFA", "#F97316", "#14B8A6", "#E879F9"];

let ticker: NodeJS.Timeout | undefined;
let state: GameState = createInitialState();

app.get("/health", (_req, res) => {
  res.json({ ok: true, state: state.status, localIps: getLocalIps() });
});

io.on("connection", (socket) => {
  socket.emit(socketEvents.stateUpdate, state);

  socket.on(socketEvents.teamJoin, ({ name }: { name: string }) => joinTeam(socket.id, name, socket));
  socket.on(socketEvents.teamLeave, ({ teamId }: { teamId: string }) => {
    state.teams = state.teams.filter((team) => team.id !== teamId);
    broadcast();
  });

  socket.on(socketEvents.gameStart, () => startGame(socket));
  socket.on(socketEvents.hostStartGame, () => startGame(socket));
  socket.on(socketEvents.gamePause, pauseGame);
  socket.on(socketEvents.hostPause, pauseGame);
  socket.on(socketEvents.gameResume, resumeGame);
  socket.on(socketEvents.hostResume, resumeGame);
  socket.on(socketEvents.gameReset, resetGame);
  socket.on(socketEvents.hostResetGame, resetGame);
  socket.on(socketEvents.gameFinish, finishGame);
  socket.on(socketEvents.hostNextProblem, () => finishCurrentProblem("host"));
  socket.on(socketEvents.hostSkipTransition, startCurrentProblem);
  socket.on("host:restart-problem", restartCurrentProblem);

  socket.on(socketEvents.decisionToggle, (payload) => toggleDecision(payload, socket));
  socket.on(socketEvents.phaseConfirm, (payload) => confirmPhase(payload, socket));
  socket.on(socketEvents.problemPhaseConfirm, (payload) => confirmPhase(payload, socket));
  socket.on(socketEvents.problemFinish, ({ teamId }: { teamId: string }) => finishProblemForTeam(teamId, true, true));

  socket.on("disconnect", () => {
    state.teams = state.teams.filter((team) => team.id !== socket.id);
    broadcast();
  });
});

function joinTeam(socketId: string, name: string, socket: { emit: (event: string, payload: unknown) => void }) {
  const cleanName = name.trim();
  if (!cleanName) return socket.emit(socketEvents.teamError, "Escribe un nombre de equipo.");
  if (state.teams.length >= gameData.config.maxTeams) return socket.emit(socketEvents.teamError, "La sala ya está llena.");
  if (state.teams.some((team) => team.name.toLowerCase() === cleanName.toLowerCase())) {
    return socket.emit(socketEvents.teamError, "Ya existe un equipo con ese nombre.");
  }

  const avatar = assignAutomaticAvatar(state.teams);
  const team: Team = {
    id: socketId,
    name: cleanName,
    avatarId: avatar.id,
    avatarName: avatar.name,
    avatarImage: avatar.image,
    avatarColor: avatarColors[state.teams.length % avatarColors.length],
    joinedAt: Date.now(),
    currentProblemIndex: state.currentProblemIndex,
    currentPhaseIndex: 0,
    finishedCurrentProblem: false,
    finishedAllProblems: false,
    finished: false,
    selectionsByProblem: {},
    score: emptyScore()
  };
  state.teams.push(team);
  socket.emit(socketEvents.teamJoined, team);
  broadcast();
}

function startGame(socket?: { emit: (event: string, payload: unknown) => void }) {
  if (state.teams.length === 0) {
    socket?.emit(socketEvents.teamError, "Debe entrar al menos un equipo.");
    return;
  }
  state.startedAt = Date.now();
  state.currentProblemIndex = 0;
  state.status = "PROBLEM_INTRO";
  state.transitionRemainingSeconds = gameData.config.transitionTimeSeconds;
  resetTeamsForProblem(0);
  cueHost("game-start");
  cueHost("problem-intro");
  broadcast(socketEvents.problemIntro);
  startTicker();
}

function pauseGame() {
  if (!["PLAYING_PROBLEM", "PROBLEM_INTRO", "TRANSITION"].includes(state.status)) return;
  state.previousStatus = state.status;
  state.status = "PAUSED";
  cueHost("stop");
  broadcast(socketEvents.gamePaused);
}

function resumeGame() {
  if (state.status !== "PAUSED") return;
  state.status = state.previousStatus ?? "PLAYING_PROBLEM";
  if (state.status === "PLAYING_PROBLEM") cueHost("ambient");
  broadcast(socketEvents.gameResumed);
}

function resetGame() {
  stopTicker();
  state = createInitialState();
  broadcast();
}

function restartCurrentProblem() {
  resetTeamsForProblem(state.currentProblemIndex, true);
  state.status = "PLAYING_PROBLEM";
  state.problemRemainingSeconds = gameData.config.problemTimeSeconds;
  state.currentProblemStartedAt = Date.now();
  state.currentProblemEndsAt = state.currentProblemStartedAt + gameData.config.problemTimeSeconds * 1000;
  cueHost("problem-intro");
  cueHost("ambient");
  startTicker();
  broadcast(socketEvents.problemStarted);
}

function toggleDecision(
  { teamId, problemId, phaseId, decisionId }: { teamId: string; problemId: string; phaseId: string; decisionId: string },
  socket: { emit: (event: string, payload: unknown) => void }
) {
  if (state.status !== "PLAYING_PROBLEM") return socket.emit(socketEvents.teamError, "El problema no está activo.");
  if (problemId !== currentProblem().id) return socket.emit(socketEvents.teamError, "Ese problema ya no está activo.");
  const team = state.teams.find((item) => item.id === teamId);
  if (!team || team.finishedCurrentProblem || team.finishedAllProblems) return;
  const problem = gameData.problems.find((item) => item.id === problemId);
  const phase = problem?.phases.find((item) => item.id === phaseId);
  const decision = phase?.decisions.find((item) => item.id === decisionId);
  if (!problem || !phase || !decision) return;

  const selection = ensureSelection(team, problemId, phaseId);
  if (selection.confirmed) return socket.emit(socketEvents.teamError, "Esta fase ya fue confirmada.");

  if (selection.selectedDecisionIds.includes(decisionId)) {
    selection.selectedDecisionIds = selection.selectedDecisionIds.filter((id) => id !== decisionId);
  } else {
    const currentCost = getProblemCost(team, problemId);
    if (currentCost + decision.cost > gameData.config.budgetPerProblem) {
      return socket.emit(socketEvents.teamError, "No tienes créditos suficientes para esta decisión.");
    }
    selection.selectedDecisionIds.push(decisionId);
  }
  broadcast();
}

function confirmPhase(
  { teamId, problemId, phaseId }: { teamId: string; problemId: string; phaseId: string },
  socket: { emit: (event: string, payload: unknown) => void }
) {
  if (state.status !== "PLAYING_PROBLEM") return socket.emit(socketEvents.teamError, "El problema no está activo.");
  const team = state.teams.find((item) => item.id === teamId);
  if (!team || team.finishedCurrentProblem || team.finishedAllProblems) return;
  const problem = currentProblem();
  if (problemId !== problem.id) return;
  const selection = ensureSelection(team, problemId, phaseId);
  selection.confirmed = true;

  if (team.currentPhaseIndex < problem.phases.length - 1) {
    team.currentPhaseIndex += 1;
  } else {
    finishProblemForTeam(team.id, true, true);
  }
  state.submissions = collectSubmissions();
  broadcast();
}

function finishProblemForTeam(teamId: string, allowFirstFinishedAlert = true, shouldBroadcast = true) {
  const team = state.teams.find((item) => item.id === teamId);
  if (!team || team.finishedCurrentProblem) return;
  const problem = currentProblem();
  for (const phase of problem.phases) ensureSelection(team, problem.id, phase.id).confirmed = true;

  team.finishedCurrentProblem = true;
  team.finishedCurrentProblemAt = Date.now();
  team.currentPhaseIndex = problem.phases.length - 1;

  if (allowFirstFinishedAlert && !state.firstFinishedTeamByProblem[problem.id] && state.problemRemainingSeconds > 0) {
    state.firstFinishedTeamByProblem[problem.id] = toFirstFinishedTeam(team);
    cueHost("first-team");
    io.emit(socketEvents.problemFirstTeamFinished, state.firstFinishedTeamByProblem[problem.id]);
  }

  if (state.currentProblemIndex === gameData.problems.length - 1) {
    team.finishedAllProblems = true;
    team.finished = true;
    team.finishedAt = Date.now();
  }
  if (shouldBroadcast) broadcast();
}

function tick() {
  if (state.status === "PAUSED" || state.status === "LOBBY" || state.status === "FINISHED") return;

  if (state.status === "PROBLEM_INTRO" || state.status === "TRANSITION") {
    state.transitionRemainingSeconds -= 1;
    io.emit(socketEvents.timerTransitionUpdate, state.transitionRemainingSeconds);
    if (state.transitionRemainingSeconds <= 0) startCurrentProblem();
    else broadcast();
    return;
  }

  if (state.status === "PLAYING_PROBLEM") {
    state.problemRemainingSeconds -= 1;
    state.remainingSeconds = state.problemRemainingSeconds;
    io.emit(socketEvents.timerProblemUpdate, state.problemRemainingSeconds);
    if (state.problemRemainingSeconds === 10) cueHost("last-10");
    if (state.problemRemainingSeconds <= 0) finishCurrentProblem("timer");
    else broadcast();
  }
}

function startCurrentProblem() {
  const problem = currentProblem();
  state.status = "PLAYING_PROBLEM";
  state.transitionRemainingSeconds = 0;
  state.problemRemainingSeconds = gameData.config.problemTimeSeconds;
  state.remainingSeconds = state.problemRemainingSeconds;
  state.currentProblemStartedAt = Date.now();
  state.currentProblemEndsAt = state.currentProblemStartedAt + gameData.config.problemTimeSeconds * 1000;
  resetTeamsForProblem(state.currentProblemIndex);
  cueHost("ambient");
  broadcast(socketEvents.problemStarted);
  io.emit(socketEvents.transitionEnded, problem);
}

function finishCurrentProblem(reason: "timer" | "host") {
  if (!["PLAYING_PROBLEM", "PAUSED"].includes(state.status)) return;
  const problem = currentProblem();
  for (const team of state.teams) {
    if (team.currentProblemIndex === state.currentProblemIndex) finishProblemForTeam(team.id, false, false);
  }
  state.problemResults.push({
    problemId: problem.id,
    finishedAt: Date.now(),
    firstFinishedTeam: state.firstFinishedTeamByProblem[problem.id]
  });
  state.status = "PROBLEM_FINISHED";
  cueHost("transition");
  io.emit(socketEvents.problemFinished, { problemId: problem.id, reason });

  if (state.currentProblemIndex >= gameData.problems.length - 1) {
    finishGame();
    return;
  }

  state.currentProblemIndex += 1;
  state.currentPhaseIndex = 0;
  state.transitionRemainingSeconds = gameData.config.transitionTimeSeconds;
  state.status = "TRANSITION";
  resetTeamsForProblem(state.currentProblemIndex);
  cueHost("problem-intro");
  broadcast(socketEvents.transitionStarted);
}

function finishGame() {
  stopTicker();
  for (const team of state.teams) {
    team.finishedCurrentProblem = true;
    team.finishedAllProblems = true;
    team.finished = true;
    team.finishedAt ??= Date.now();
    for (const problem of gameData.problems) {
      for (const phase of problem.phases) ensureSelection(team, problem.id, phase.id).confirmed = true;
    }
  }
  state.status = "FINISHED";
  state.remainingSeconds = 0;
  state.problemRemainingSeconds = 0;
  state.submissions = collectSubmissions();
  cueHost("podium");
  broadcast(socketEvents.gameFinished);
}

function resetTeamsForProblem(problemIndex: number, clearSelections = false) {
  const problem = gameData.problems[problemIndex];
  state.currentPhaseIndex = 0;
  for (const team of state.teams) {
    if (clearSelections) delete team.selectionsByProblem[problem.id];
    team.currentProblemIndex = problemIndex;
    team.currentPhaseIndex = 0;
    team.finishedCurrentProblem = false;
    team.finishedCurrentProblemAt = undefined;
  }
}

function ensureSelection(team: Team, problemId: string, phaseId: string): Selection {
  team.selectionsByProblem[problemId] ??= {};
  team.selectionsByProblem[problemId][phaseId] ??= { problemId, phaseId, selectedDecisionIds: [], confirmed: false };
  return team.selectionsByProblem[problemId][phaseId];
}

function collectSubmissions() {
  return state.teams.flatMap((team) => Object.values(team.selectionsByProblem).flatMap((phases) => Object.values(phases)));
}

function recompute() {
  state.teams = state.teams.map((team) => ({ ...team, score: calculateTeamScore(team, state.problemRemainingSeconds) }));
  state.rankings = buildRanking(state.teams, state.problemRemainingSeconds);
}

function broadcast(event: string = socketEvents.stateUpdate) {
  recompute();
  io.emit(socketEvents.stateUpdate, state);
  io.emit(socketEvents.rankingUpdate, state.rankings);
  io.emit(socketEvents.screenUpdate, state);
  if (event !== socketEvents.stateUpdate) io.emit(event, state);
}

function cueHost(type: string) {
  const problem = currentProblem();
  const problemSounds = visualAssets.sounds.problems[problem.id as keyof typeof visualAssets.sounds.problems];
  const cues: Record<string, string | undefined> = {
    "game-start": visualAssets.sounds.global.gameStart,
    "problem-intro": problemSounds?.intro,
    ambient: problemSounds?.ambient,
    "last-10": visualAssets.sounds.global.last10Seconds,
    "first-team": visualAssets.sounds.global.firstTeamFinished,
    transition: visualAssets.sounds.global.countdown5s,
    podium: visualAssets.sounds.global.podium
  };
  state.audioCue = JSON.stringify({ type, src: cues[type], loop: type === "ambient" });
  io.emit(socketEvents.audioHostCue, state.audioCue);
}

function startTicker() {
  stopTicker();
  ticker = setInterval(tick, 1000);
}

function stopTicker() {
  if (ticker) clearInterval(ticker);
  ticker = undefined;
}

function currentProblem() {
  return gameData.problems[state.currentProblemIndex] ?? gameData.problems[0];
}

function toFirstFinishedTeam(team: Team): FirstFinishedTeam {
  return {
    teamId: team.id,
    name: team.name,
    avatarId: team.avatarId,
    avatarName: team.avatarName,
    avatarImage: team.avatarImage,
    avatarColor: team.avatarColor,
    finishedAt: team.finishedCurrentProblemAt ?? Date.now()
  };
}

function createInitialState(): GameState {
  return {
    status: "LOBBY",
    teams: [],
    currentProblemIndex: 0,
    currentPhaseIndex: 0,
    remainingSeconds: gameData.config.problemTimeSeconds,
    problemRemainingSeconds: gameData.config.problemTimeSeconds,
    transitionRemainingSeconds: 0,
    firstFinishedTeamByProblem: {},
    problemResults: [],
    isAudioEnabledHostOnly: true,
    rankings: [],
    submissions: []
  };
}

function emptyScore() {
  return {
    totalScore: 0,
    problemScore: 0,
    timeBonus: 0,
    benefitTotal: 0,
    costTotal: 0,
    socialImpactTotal: 0,
    coverageTotal: 0,
    efficiencyBonus: 0,
    message: "Estrategia en construcción"
  };
}

function getLocalIps() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((item) => item && item.family === "IPv4" && !item.internal)
    .map((item) => item?.address);
}

const port = Number(process.env.PORT ?? 3001);
server.listen(port, "0.0.0.0", () => {
  console.log(`Ciudad en Decisión API en http://localhost:${port}`);
  console.log(`IPs locales: ${getLocalIps().join(", ") || "no detectadas"}`);
});
