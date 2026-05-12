export type GameStatus =
  | "LOBBY"
  | "PROBLEM_INTRO"
  | "PLAYING_PROBLEM"
  | "PROBLEM_FINISHED"
  | "TRANSITION"
  | "FINISHED"
  | "PAUSED";
export type TimerMode = "TOTAL_GAME" | "PER_PROBLEM";

export type Decision = {
  id: string;
  number: number;
  title: string;
  description: string;
  cost: number;
  socialImpact: number;
  coverage: number;
};

export type Phase = {
  id: string;
  title: string;
  question: string;
  decisions: Decision[];
};

export type Problem = {
  id: string;
  title: string;
  shortTitle: string;
  metricLabel: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    backgroundGradient: string;
    iconName: string;
    backgroundImagePlaceholder: string;
    imagePrompt: string;
  };
  introduction: string;
  phases: Phase[];
};

export type GameData = {
  title: string;
  subtitle: string;
  config: {
    maxTeams: number;
    budgetPerProblem: number;
    totalGameTimeSeconds: number;
    problemTimeSeconds: number;
    transitionTimeSeconds: number;
    timerMode: TimerMode;
  };
  problems: Problem[];
};

export type Selection = {
  problemId: string;
  phaseId: string;
  selectedDecisionIds: string[];
  confirmed: boolean;
};

export type Team = {
  id: string;
  name: string;
  avatarId: string;
  avatarName: string;
  avatarImage: string;
  avatarColor: string;
  joinedAt: number;
  currentProblemIndex: number;
  currentPhaseIndex: number;
  finishedCurrentProblem: boolean;
  finishedCurrentProblemAt?: number;
  finishedAllProblems: boolean;
  finished: boolean;
  finishedAt?: number;
  selectionsByProblem: Record<string, Record<string, Selection>>;
  score: ScoreSummary;
};

export type ScoreSummary = {
  totalScore: number;
  problemScore: number;
  timeBonus: number;
  benefitTotal: number;
  costTotal: number;
  socialImpactTotal: number;
  coverageTotal: number;
  efficiencyBonus: number;
  message: string;
};

export type RankingEntry = ScoreSummary & {
  teamId: string;
  name: string;
  avatarId: string;
  avatarName: string;
  avatarImage: string;
  avatarColor: string;
  finished: boolean;
  currentProblemIndex: number;
  currentPhaseIndex: number;
  finishedCurrentProblem?: boolean;
  finishedAllProblems?: boolean;
};

export type FirstFinishedTeam = {
  teamId: string;
  name: string;
  avatarId: string;
  avatarName: string;
  avatarImage: string;
  avatarColor: string;
  finishedAt: number;
};

export type ProblemResult = {
  problemId: string;
  finishedAt: number;
  firstFinishedTeam?: FirstFinishedTeam;
};

export type GameState = {
  status: GameStatus;
  previousStatus?: GameStatus;
  teams: Team[];
  currentProblemIndex: number;
  currentPhaseIndex: number;
  startedAt?: number;
  remainingSeconds: number;
  currentProblemStartedAt?: number;
  currentProblemEndsAt?: number;
  problemRemainingSeconds: number;
  transitionRemainingSeconds: number;
  firstFinishedTeamByProblem: Record<string, FirstFinishedTeam>;
  problemResults: ProblemResult[];
  isAudioEnabledHostOnly: boolean;
  audioCue?: string;
  rankings: RankingEntry[];
  submissions: Selection[];
};
