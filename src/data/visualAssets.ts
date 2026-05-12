export const visualAssets = {
  backgrounds: {
    main: "/assets/game/backgrounds/fondo loby.png",
    lobby: "/assets/game/backgrounds/fondo loby.png",
    host: "/assets/game/backgrounds/fondo loby.png",
    screen: "/assets/game/backgrounds/fondo screemn.png"
  },
  problems: {
    energia: {
      intro: "/assets/game/problems/energia/energiaIntro.png",
      phases: {
        1: "/assets/game/problems/energia/energia fase 1.png",
        2: "/assets/game/problems/energia/energia fase 2.png",
        3: "/assets/game/problems/energia/energia fase 3.png"
      }
    },
    residuos: {
      intro: "/assets/game/problems/residuos/residuos intro.png",
      phases: {
        1: "/assets/game/problems/residuos/residuos fase 1.png",
        2: "/assets/game/problems/residuos/residuos fase 2.png",
        3: "/assets/game/problems/residuos/residuos fase 3.png"
      }
    },
    transporte: {
      intro: "/assets/game/problems/transporte/trasnsporte intro.png",
      phases: {
        1: "/assets/game/problems/transporte/transporte fase 1.png",
        2: "/assets/game/problems/transporte/trasnsporte fase 2.png",
        3: "/assets/game/problems/transporte/transporte fase 3.png"
      }
    },
    burocracia: {
      intro: "/assets/game/problems/burocracia/burocracia intro.png",
      phases: {
        1: "/assets/game/problems/burocracia/burogracia fase 1.png",
        2: "/assets/game/problems/burocracia/burocracia fase 2.png",
        3: "/assets/game/problems/burocracia/burocracia fase 3.png"
      }
    }
  },
  avatars: [
    { id: "jaguar", name: "Jaguar", image: "/assets/game/avatars/avatar 1.png", fallbackEmoji: "🐆" },
    { id: "tucan", name: "Tucán", image: "/assets/game/avatars/avatar 2.png", fallbackEmoji: "🦜" },
    { id: "capibara", name: "Capibara", image: "/assets/game/avatars/avatar 3.png", fallbackEmoji: "🦫" },
    { id: "mono", name: "Mono", image: "/assets/game/avatars/avatar 4.png", fallbackEmoji: "🐒" },
    { id: "paraba", name: "Paraba", image: "/assets/game/avatars/avatar 5.png", fallbackEmoji: "🦜" },
    { id: "perezoso", name: "Perezoso", image: "/assets/game/avatars/perezoso.png", fallbackEmoji: "🦥" },
    { id: "zorro", name: "Zorro", image: "/assets/game/avatars/zorro.png", fallbackEmoji: "🦊" },
    { id: "tatu", name: "Tatú", image: "/assets/game/avatars/tatu.png", fallbackEmoji: "🛡️" }
  ],
  animations: {
    energia: {
      intro: "/assets/game/animations/energia/intro-animation.png",
      countdown: "/assets/game/animations/energia/countdown-animation.png",
      alert: "/assets/game/animations/energia/alert-animation.png"
    },
    residuos: {
      intro: "/assets/game/animations/residuos/intro-animation.png",
      countdown: "/assets/game/animations/residuos/countdown-animation.png",
      alert: "/assets/game/animations/residuos/alert-animation.png"
    },
    transporte: {
      intro: "/assets/game/animations/transporte/intro-animation.png",
      countdown: "/assets/game/animations/transporte/countdown-animation.png",
      alert: "/assets/game/animations/transporte/alert-animation.png"
    },
    burocracia: {
      intro: "/assets/game/animations/burocracia/intro-animation.png",
      countdown: "/assets/game/animations/burocracia/countdown-animation.png",
      alert: "/assets/game/animations/burocracia/alert-animation.png"
    }
  },
  sounds: {
    global: {
      gameStart: "/assets/game/sounds/global/game-start.mp3",
      countdown5s: "/assets/game/sounds/global/countdown-5s.mp3",
      last10Seconds: "/assets/game/sounds/global/last-10-seconds.mp3",
      firstTeamFinished: "/assets/game/sounds/global/first-team-finished.mp3",
      podium: "/assets/game/sounds/global/podium.mp3",
      click: "/assets/game/sounds/global/click.mp3",
      confirm: "/assets/game/sounds/global/confirm.mp3"
    },
    problems: {
      energia: {
        ambient: "/assets/game/sounds/problems/energia/ambient.mp3",
        intro: "/assets/game/sounds/problems/energia/intro.mp3",
        alert: "/assets/game/sounds/problems/energia/alert.mp3"
      },
      residuos: {
        ambient: "/assets/game/sounds/problems/residuos/ambient.mp3",
        intro: "/assets/game/sounds/problems/residuos/intro.mp3",
        alert: "/assets/game/sounds/problems/residuos/alert.mp3"
      },
      transporte: {
        ambient: "/assets/game/sounds/problems/transporte/ambient.mp3",
        intro: "/assets/game/sounds/problems/transporte/intro.mp3",
        alert: "/assets/game/sounds/problems/transporte/alert.mp3"
      },
      burocracia: {
        ambient: "/assets/game/sounds/problems/burocracia/ambient.mp3",
        intro: "/assets/game/sounds/problems/burocracia/intro.mp3",
        alert: "/assets/game/sounds/problems/burocracia/alert.mp3"
      }
    }
  },
  decorations: {
    confetti: "/assets/game/decorations/confetti.png",
    trophy: "/assets/game/decorations/trophy.png",
    coins: "/assets/game/decorations/coins.png",
    cityMap: "/assets/game/decorations/city-map.png",
    stars: "/assets/game/decorations/stars.png",
    lightning: "/assets/game/decorations/lightning.png",
    recycle: "/assets/game/decorations/recycle.png",
    trafficLight: "/assets/game/decorations/traffic-light.png",
    documents: "/assets/game/decorations/documents.png"
  },
  ui: {
    cardGlow: "/assets/game/ui/card-glow.png",
    selectedBadge: "/assets/game/ui/selected-badge.png",
    timerWarning: "/assets/game/ui/timer-warning.png",
    podiumBg: "/assets/game/ui/podium-bg.png"
  }
} as const;

export type AvatarAsset = (typeof visualAssets.avatars)[number];
