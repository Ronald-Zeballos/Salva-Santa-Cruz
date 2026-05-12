import type { GameData } from "../types";

const decision = (
  id: string,
  number: number,
  title: string,
  description: string,
  cost: number,
  socialImpact: number,
  coverage: number
) => ({ id, number, title, description, cost, socialImpact, coverage });

export const gameData: GameData = {
  title: "Salva Santa Cruz",
  subtitle: "Un simulador didáctico de decisiones urbanas para Santa Cruz",
  config: {
    maxTeams: 5,
    budgetPerProblem: 100,
    totalGameTimeSeconds: 480,
    problemTimeSeconds: 120,
    transitionTimeSeconds: 5,
    timerMode: "PER_PROBLEM"
  },
  problems: [
    {
      id: "energia",
      title: "Energía",
      shortTitle: "Crisis energética",
      metricLabel: "Cobertura Energética",
      theme: {
        primaryColor: "#FACC15",
        secondaryColor: "#2563EB",
        backgroundGradient: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 45%, #F59E0B 100%)",
        iconName: "Zap",
        backgroundImagePlaceholder: "/assets/backgrounds/energia-placeholder.png",
        imagePrompt: "Ciudad de Santa Cruz de noche con luces urbanas, red eléctrica, energía renovable, paneles solares y estilo moderno educativo, sin texto."
      },
      introduction:
        "En Santa Cruz todo parece funcionar sin problema: hay luz, transporte y actividad constante. Pero detrás de eso hay algo que casi nadie ve: Bolivia ha dependido por años del gas para producir gran parte de su energía, y ese gas se está agotando. La ciudad crece rápido y cada vez consume más. La energía empieza a volverse un desafío real.",
      phases: [
        {
          id: "energia-fase-1",
          title: "Fase 1: Respuesta inmediata",
          question: "La ciudad empieza a sentir presión energética. ¿Qué medidas urgentes tomarías para evitar una crisis visible en servicios esenciales?",
          decisions: [
            decision("energia-f1-d1", 1, "Generadores en zonas críticas", "Mantiene hospitales, agua y semáforos operativos.", 25, 9, 5),
            decision("energia-f1-d2", 2, "Subsidio temporal a combustibles", "Reduce tensión social pero no aumenta energía disponible.", 35, 7, 1),
            decision("energia-f1-d3", 3, "Campaña de ahorro energético", "Reduce consumo voluntario en hogares y empresas.", 8, 6, 3),
            decision("energia-f1-d4", 4, "Racionamiento programado", "Disminuye demanda mediante cortes organizados.", 12, 5, 4),
            decision("energia-f1-d5", 5, "Importación urgente de energía", "Aumenta oferta a corto plazo desde el exterior.", 32, 8, 6),
            decision("energia-f1-d6", 6, "Restricción a industrias intensivas", "Libera energía reduciendo consumo industrial.", 10, 6, 5)
          ]
        },
        {
          id: "energia-fase-2",
          title: "Fase 2: Solución estructural",
          question: "La emergencia fue contenida, pero la ciudad necesita estabilizar su oferta energética. ¿Qué inversión estructural elegirías?",
          decisions: [
            decision("energia-f2-d1", 1, "Planta solar a gran escala", "Generación significativa de energía renovable.", 50, 9, 9),
            decision("energia-f2-d2", 2, "Incentivos a paneles solares", "Generación distribuida en hogares y empresas.", 28, 8, 7),
            decision("energia-f2-d3", 3, "Expansión de termoeléctricas a gas", "Aumenta oferta pero mantiene dependencia.", 38, 6, 6),
            decision("energia-f2-d4", 4, "Modernización de red eléctrica", "Reduce pérdidas y mejora distribución.", 30, 9, 7),
            decision("energia-f2-d5", 5, "Planta hidroeléctrica", "Gran capacidad, pero lenta y costosa.", 60, 8, 8),
            decision("energia-f2-d6", 6, "Importación estructural de energía", "Asegura suministro externo a largo plazo.", 35, 7, 6)
          ]
        },
        {
          id: "energia-fase-3",
          title: "Fase 3: Prevención y sostenibilidad",
          question: "Ahora debes evitar que la crisis energética se repita. ¿Qué medidas de largo plazo aplicarías?",
          decisions: [
            decision("energia-f3-d1", 1, "Regulación de eficiencia energética", "Reduce consumo estructural en edificios e industrias.", 12, 9, 6),
            decision("energia-f3-d2", 2, "Educación energética", "Cambia hábitos de consumo en la población.", 8, 7, 3),
            decision("energia-f3-d3", 3, "Diversificación energética", "Estrategia integral de múltiples fuentes.", 35, 10, 9),
            decision("energia-f3-d4", 4, "Subsidios permanentes", "Mantiene precios bajos sin resolver el problema.", 45, 6, 1),
            decision("energia-f3-d5", 5, "Incentivos a innovación", "Desarrollo de nuevas soluciones energéticas.", 22, 8, 6),
            decision("energia-f3-d6", 6, "Monitoreo inteligente", "Optimiza uso mediante datos en tiempo real.", 13, 8, 7)
          ]
        }
      ]
    },
    {
      id: "residuos",
      title: "Residuos",
      shortTitle: "Gestión de residuos",
      metricLabel: "Reducción de residuos",
      theme: {
        primaryColor: "#22C55E",
        secondaryColor: "#94A3B8",
        backgroundGradient: "linear-gradient(135deg, #052E16 0%, #166534 50%, #CBD5E1 100%)",
        iconName: "Recycle",
        backgroundImagePlaceholder: "/assets/backgrounds/residuos-placeholder.png",
        imagePrompt: "Ciudad moderna de Santa Cruz con contenedores de reciclaje, áreas verdes, limpieza urbana y estilo educativo, sin texto."
      },
      introduction:
        "Santa Cruz crece rápidamente y con ese crecimiento también aumenta la cantidad de basura. Los residuos se acumulan en mercados, barrios, canales y espacios públicos. Esto genera malos olores, contaminación, riesgo sanitario e inundaciones cuando la basura bloquea drenajes.",
      phases: [
        {
          id: "residuos-fase-1",
          title: "Fase 1: Limpieza urgente",
          question: "La basura ya genera riesgos sanitarios y acumulación en puntos críticos. ¿Qué acciones inmediatas tomarías?",
          decisions: [
            decision("residuos-f1-d1", 1, "Puntos críticos de limpieza inmediata", "Brigadas rápidas para retirar basura de canales, mercados y zonas con riesgo sanitario.", 22, 9, 5),
            decision("residuos-f1-d2", 2, "Contenedores temporales", "Contenedores móviles en barrios y avenidas donde la basura se acumula con frecuencia.", 18, 8, 6),
            decision("residuos-f1-d3", 3, "Campaña urgente de limpieza", "Comunicación masiva de corto plazo para reducir disposición inadecuada.", 8, 6, 3),
            decision("residuos-f1-d4", 4, "Multas por disposición ilegal", "Control rápido en canales, lotes y espacios públicos.", 12, 5, 4),
            decision("residuos-f1-d5", 5, "Refuerzo de recolección nocturna", "Aumenta frecuencia en zonas saturadas sin cambiar el sistema.", 24, 8, 7),
            decision("residuos-f1-d6", 6, "Limpieza de drenajes", "Reduce riesgo de inundaciones en temporada de lluvia.", 16, 8, 6)
          ]
        },
        {
          id: "residuos-fase-2",
          title: "Fase 2: Sistema de gestión",
          question: "La ciudad necesita dejar de reaccionar y pasar a un sistema ordenado. ¿Qué inversión priorizas?",
          decisions: [
            decision("residuos-f2-d1", 1, "Rutas inteligentes de recolección", "Optimiza camiones, horarios y cobertura con datos.", 32, 9, 8),
            decision("residuos-f2-d2", 2, "Centros barriales de reciclaje", "Facilita separación y recuperación de materiales.", 25, 8, 7),
            decision("residuos-f2-d3", 3, "Planta de compostaje", "Aprovecha residuos orgánicos de mercados y hogares.", 30, 8, 8),
            decision("residuos-f2-d4", 4, "Nuevo relleno sanitario", "Aumenta capacidad pero no reduce generación.", 45, 7, 7),
            decision("residuos-f2-d5", 5, "Formalización de recicladores", "Integra a trabajadores al sistema municipal.", 18, 9, 6),
            decision("residuos-f2-d6", 6, "Separación en origen", "Instala reglas y contenedores diferenciados.", 22, 8, 8)
          ]
        },
        {
          id: "residuos-fase-3",
          title: "Fase 3: Ciudad limpia y circular",
          question: "Para que la basura no vuelva a desbordar el sistema, ¿qué política permanente implementarías?",
          decisions: [
            decision("residuos-f3-d1", 1, "Educación ambiental permanente", "Cambia hábitos desde colegios, barrios y comercios.", 10, 8, 5),
            decision("residuos-f3-d2", 2, "Economía circular municipal", "Convierte residuos en insumos y empleo local.", 28, 9, 8),
            decision("residuos-f3-d3", 3, "Responsabilidad extendida", "Productores y comercios financian retorno de envases.", 16, 8, 7),
            decision("residuos-f3-d4", 4, "Prohibición gradual de plásticos", "Reduce bolsas y envases desechables.", 18, 7, 8),
            decision("residuos-f3-d5", 5, "Observatorio de residuos", "Monitorea generación, rutas, reciclaje y puntos críticos.", 12, 8, 7),
            decision("residuos-f3-d6", 6, "Incentivos a barrios limpios", "Premia separación, reciclaje y buen uso de contenedores.", 14, 7, 6)
          ]
        }
      ]
    },
    {
      id: "transporte",
      title: "Transporte",
      shortTitle: "Movilidad urbana",
      metricLabel: "Cobertura de movilidad",
      theme: {
        primaryColor: "#3B82F6",
        secondaryColor: "#EF4444",
        backgroundGradient: "linear-gradient(135deg, #020617 0%, #1E40AF 45%, #7F1D1D 100%)",
        iconName: "TrafficCone",
        backgroundImagePlaceholder: "/assets/backgrounds/transporte-placeholder.png",
        imagePrompt: "Avenida moderna de Santa Cruz con tráfico, semáforos inteligentes, buses, ciclovías y luces urbanas, sin texto."
      },
      introduction:
        "El crecimiento urbano de Santa Cruz aumenta la presión sobre calles, avenidas y transporte público. Los baches, la congestión, la mala sincronización de semáforos y la falta de planificación afectan el tiempo de las personas, la productividad y la seguridad vial.",
      phases: [
        {
          id: "transporte-fase-1",
          title: "Fase 1: Emergencia vial",
          question: "La ciudad enfrenta congestión, baches y caos en puntos críticos. ¿Qué acciones rápidas aplicarías?",
          decisions: [
            decision("transporte-f1-d1", 1, "Reparación rápida de baches críticos", "Intervención en avenidas principales.", 20, 9, 8),
            decision("transporte-f1-d2", 2, "Sincronización de semáforos clave", "Restablecer control en intersecciones críticas.", 18, 8, 8),
            decision("transporte-f1-d3", 3, "Agentes de tránsito", "Control manual del flujo vehicular.", 10, 6, 5),
            decision("transporte-f1-d4", 4, "Restricción de circulación", "Limitar tráfico en horas pico.", 12, 5, 6),
            decision("transporte-f1-d5", 5, "Campaña de conducción responsable", "Educación vial básica.", 6, 5, 3),
            decision("transporte-f1-d6", 6, "Rutas alternas temporales", "Desvíos organizados.", 14, 7, 6)
          ]
        },
        {
          id: "transporte-fase-2",
          title: "Fase 2: Reordenamiento del sistema",
          question: "La movilidad sigue siendo ineficiente. ¿Qué solución estructural priorizarías?",
          decisions: [
            decision("transporte-f2-d1", 1, "Rehabilitación integral de vías", "Reconstrucción de avenidas.", 40, 8, 9),
            decision("transporte-f2-d2", 2, "Sistema inteligente de semáforos", "Sincronización automática.", 30, 9, 8),
            decision("transporte-f2-d3", 3, "Reordenamiento transporte público", "Rediseño de rutas.", 45, 9, 9),
            decision("transporte-f2-d4", 4, "Carriles exclusivos", "Prioridad transporte público.", 25, 8, 7),
            decision("transporte-f2-d5", 5, "Expansión vial", "Construcción de nuevas vías.", 50, 8, 8),
            decision("transporte-f2-d6", 6, "Regulación parque automotor", "Control técnico vehicular.", 20, 7, 6)
          ]
        },
        {
          id: "transporte-fase-3",
          title: "Fase 3: Movilidad sostenible",
          question: "Para evitar que el tráfico vuelva a empeorar, ¿qué política de largo plazo implementarías?",
          decisions: [
            decision("transporte-f3-d1", 1, "Planificación urbana integrada", "Diseño coordinado de movilidad.", 25, 10, 9),
            decision("transporte-f3-d2", 2, "Educación vial permanente", "Formación continua.", 10, 7, 4),
            decision("transporte-f3-d3", 3, "Digitalización del tráfico", "Monitoreo en tiempo real.", 18, 8, 8),
            decision("transporte-f3-d4", 4, "Subsidios al transporte público", "Accesibilidad sin eficiencia garantizada.", 30, 7, 5),
            decision("transporte-f3-d5", 5, "Movilidad sostenible", "Bicicletas y transporte alternativo.", 15, 8, 6),
            decision("transporte-f3-d6", 6, "Fortalecimiento institucional", "Mejorar control y cumplimiento.", 20, 9, 7)
          ]
        }
      ]
    },
    {
      id: "burocracia",
      title: "Burocracia",
      shortTitle: "Gestión pública",
      metricLabel: "Cobertura Administrativa",
      theme: {
        primaryColor: "#A855F7",
        secondaryColor: "#38BDF8",
        backgroundGradient: "linear-gradient(135deg, #1E1B4B 0%, #581C87 45%, #0E7490 100%)",
        iconName: "FileText",
        backgroundImagePlaceholder: "/assets/backgrounds/burocracia-placeholder.png",
        imagePrompt: "Oficina pública moderna con trámites digitales, documentos, pantallas y ciudadanos siendo atendidos, sin texto."
      },
      introduction:
        "La burocracia afecta la vida diaria de ciudadanos, empresas e instituciones. Trámites lentos, requisitos repetidos, filas, procesos poco claros y falta de digitalización generan pérdida de tiempo, costos y desconfianza.",
      phases: [
        {
          id: "burocracia-fase-1",
          title: "Fase 1: Descongestión inmediata",
          question: "Los ciudadanos enfrentan filas, demoras y requisitos repetidos. ¿Qué medidas rápidas aplicarías?",
          decisions: [
            decision("burocracia-f1-d1", 1, "Eliminación de requisitos redundantes", "Revisión rápida y eliminación de trámites innecesarios.", 12, 8, 7),
            decision("burocracia-f1-d2", 2, "Ventanilla única temporal", "Centralización física para agilizar trámites.", 18, 9, 6),
            decision("burocracia-f1-d3", 3, "Auditoría express de personal", "Identificación de funciones duplicadas y personal fantasma.", 15, 7, 8),
            decision("burocracia-f1-d4", 4, "Digitalización parcial urgente", "Formularios digitales básicos.", 20, 8, 7),
            decision("burocracia-f1-d5", 5, "Extensión de horarios", "Aumentar horas sin cambiar procesos.", 10, 6, 3),
            decision("burocracia-f1-d6", 6, "Simplificación de pasos clave", "Reducción de pasos en trámites críticos.", 14, 8, 7)
          ]
        },
        {
          id: "burocracia-fase-2",
          title: "Fase 2: Reforma administrativa",
          question: "La atención mejoró parcialmente, pero el sistema sigue lento. ¿Qué reforma estructural aplicarías?",
          decisions: [
            decision("burocracia-f2-d1", 1, "Digitalización completa de trámites", "Sistema digital integral para todos los procesos.", 45, 10, 9),
            decision("burocracia-f2-d2", 2, "Reingeniería de procesos", "Rediseño completo de flujos administrativos.", 30, 9, 9),
            decision("burocracia-f2-d3", 3, "Reducción estructural de personal", "Optimización de la estructura organizacional.", 25, 7, 8),
            decision("burocracia-f2-d4", 4, "Sistema de gestión transparente", "Plataforma pública de seguimiento de trámites.", 28, 9, 8),
            decision("burocracia-f2-d5", 5, "Capacitación masiva", "Mejora capacidades sin cambiar estructura.", 20, 7, 5),
            decision("burocracia-f2-d6", 6, "Externalización de servicios", "Delegar procesos a privados.", 35, 6, 6)
          ]
        },
        {
          id: "burocracia-fase-3",
          title: "Fase 3: Gobierno eficiente y transparente",
          question: "Para evitar que el sistema vuelva a ser lento y opaco, ¿qué política permanente elegirías?",
          decisions: [
            decision("burocracia-f3-d1", 1, "Gobierno digital integrado", "Interconexión total entre instituciones.", 30, 9, 9),
            decision("burocracia-f3-d2", 2, "Cultura de eficiencia pública", "Programas permanentes de mejora institucional.", 15, 8, 6),
            decision("burocracia-f3-d3", 3, "Monitoreo y evaluación continua", "Indicadores y control de desempeño.", 18, 9, 8),
            decision("burocracia-f3-d4", 4, "Subsidios y ampliación de personal", "Más recursos sin optimización.", 35, 6, 3),
            decision("burocracia-f3-d5", 5, "Incentivos por desempeño", "Recompensas a eficiencia en funcionarios.", 20, 8, 7),
            decision("burocracia-f3-d6", 6, "Transparencia y datos abiertos", "Publicación de información institucional.", 12, 9, 7)
          ]
        }
      ]
    }
  ]
};
