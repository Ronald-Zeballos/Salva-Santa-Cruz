Quiero que desarrolles una aplicación web local tipo Kahoot, pero orientada a decisiones estratégicas y didácticas. El juego se llamará provisionalmente “Ciudad en Decisión”.

La finalidad es que en una sala participen hasta 5 equipos al mismo tiempo. Cada equipo deberá resolver 4 problemas urbanos de Santa Cruz mediante decisiones costo-beneficio. Los problemas son:

1. Energía
2. Residuos
3. Transporte
4. Burocracia

Cada problema tiene 3 fases. Cada equipo cuenta con 100 créditos por problema, acumulados entre sus 3 fases. En cada fase puede seleccionar una o varias decisiones, siempre que el costo total del problema no supere los 100 créditos. El objetivo es maximizar impacto social, cobertura específica y eficiencia de gasto.

IMPORTANTE:
- No quiero una trivia normal de preguntas con una respuesta correcta.
- Quiero un simulador didáctico tipo Kahoot donde los equipos eligen estrategias.
- Debe ser visual, bonito, dinámico, animado y fácil de entender.
- Todo debe funcionar de forma local en la misma red.
- No dejar botones sin funcionamiento.
- Todo botón debe navegar, ejecutar una acción real o estar claramente deshabilitado con explicación.
- La app debe estar bien parametrizada para poder cambiar después textos, tiempos, opciones, fondos e imágenes.

TECNOLOGÍAS SUGERIDAS:
- Frontend: React + Vite + TypeScript.
- Backend local: Node.js + Express + Socket.IO.
- Estado en memoria por ahora, sin base de datos.
- Rutas principales:
  - /host
  - /play
  - /screen

PUERTOS:
- Frontend en 5175.
- Backend en 3001.
- El frontend debe conectarse al backend local usando Socket.IO.
- La app debe poder usarse con la IP local del host, por ejemplo:
  - http://IP-DEL-HOST:5175/host
  - http://IP-DEL-HOST:5175/play
  - http://IP-DEL-HOST:5175/screen

ESTRUCTURA GENERAL DE PANTALLAS:

1. PLAY
Ruta: /play

Esta es la pantalla que usan los equipos.

Flujo:
A. Pantalla de introducción general
B. Crear equipo
C. Lobby
D. Juego por problemas y fases
E. Pantalla de espera cuando el equipo ya envió sus decisiones
F. Resultado final del equipo

Pantalla de introducción:
Debe explicar el juego de forma clara y visual.

Texto sugerido:
“Bienvenido a Ciudad en Decisión. Tu equipo será parte de un gabinete estratégico que debe resolver problemas reales de Santa Cruz. Tendrán 100 créditos por problema y deberán elegir las mejores decisiones para lograr alto impacto social, buena cobertura y eficiencia en el uso del presupuesto.”

Reglas visibles:
- Hay 4 problemas urbanos.
- Cada problema tiene 3 fases.
- Tienen 100 créditos por problema.
- Cada decisión tiene un costo.
- Pueden elegir varias decisiones, pero no pueden superar el presupuesto.
- No siempre la opción más cara es la mejor.
- Gana el equipo con mejor puntaje total y mejor uso del tiempo.

Botón:
“Comenzar”

Crear equipo:
- Campo para escribir nombre del equipo.
- Botón “Unirse al juego”.
- Validar que el nombre no esté vacío.
- Si hay 5 equipos conectados, mostrar mensaje: “La sala ya está llena”.

Lobby:
- Mostrar nombre del equipo.
- Mostrar lista de equipos conectados.
- Mostrar mensaje: “Esperando a que el host inicie la partida…”
- Diseño tipo Kahoot: tarjetas de equipos, colores vivos, animación suave de fondo.

Durante el juego:
- Mostrar problema actual.
- Mostrar introducción del problema.
- Botón “Continuar a la fase 1”.
- En cada fase mostrar:
  - Nombre del problema.
  - Fase actual.
  - Pregunta didáctica de la fase.
  - Presupuesto usado.
  - Presupuesto restante.
  - Cronómetro general.
  - Tarjetas de decisiones.
- Cada decisión debe estar en una tarjeta seleccionable.
- Al seleccionar una decisión:
  - La tarjeta se ilumina.
  - Se descuenta el costo.
  - Se puede deseleccionar.
- Si una decisión hace superar los 100 créditos del problema, no permitir seleccionarla y mostrar aviso:
  “No tienes créditos suficientes para esta decisión.”
- Mostrar los valores individuales de cada tarjeta:
  - Costo
  - Impacto social
  - Cobertura específica
- Pero NO mostrar el impacto total acumulado ni la cobertura total acumulada durante la selección.
- Botón “Confirmar fase”.
- Al terminar las 3 fases de un problema, pasar al siguiente problema.
- Al terminar los 4 problemas, enviar todo y mostrar pantalla de espera o resultado.

2. HOST
Ruta: /host

Esta es la pantalla del moderador/docente.

Debe incluir:
- Título del juego.
- Estado de la partida:
  - Esperando equipos
  - En juego
  - Pausado
  - Finalizado
- Lista de equipos conectados.
- Botón “Iniciar partida”.
- Botón “Pausar/Reanudar”.
- Botón “Reiniciar partida”.
- Botón “Siguiente fase” solo si se habilita modo manual.
- Botón “Finalizar partida”.
- Problema actual.
- Fase actual.
- Tiempo restante.
- Ranking parcial.
- Decisiones enviadas por equipo.
- Créditos gastados por equipo.
- Indicador de qué equipos ya confirmaron su fase.

El host debe poder:
- Iniciar la partida.
- Pausar el tiempo.
- Reiniciar todo.
- Ver estadísticas.
- Finalizar manualmente.

3. SCREEN
Ruta: /screen

Esta es la pantalla que se proyecta al público.

Debe ser la más visual y bonita.

Debe mostrar:
- Nombre del juego.
- Problema actual.
- Fase actual.
- Cronómetro grande.
- Ranking parcial en vivo.
- Barras de progreso por equipo.
- Créditos gastados por problema.
- Estado de cada equipo:
  - En lobby
  - Analizando problema
  - Fase 1
  - Fase 2
  - Fase 3
  - Terminó
- Gráficas simples y didácticas:
  - Barra de puntaje por equipo.
  - Barra de presupuesto usado.
  - Indicador de avance.
- No sobrecargar la pantalla.
- Usar animaciones suaves.
- Al finalizar, mostrar podio:
  - Primer lugar
  - Segundo lugar
  - Tercer lugar
  - Puntajes finales
  - Tiempo utilizado
  - Mejor eficiencia costo-beneficio

DISEÑO VISUAL:

Estilo:
- Kahoot + simulador urbano + dashboard moderno.
- Visual educativo, juvenil y profesional.
- Usar tarjetas grandes, bordes redondeados, sombras suaves, gradientes y microanimaciones.
- Diseño responsive para laptop, proyector y celulares.
- No usar tablas simples para el jugador; usar cards.
- Las tablas pueden usarse solo en Host.

Colores generales:
- Fondo oscuro moderno con gradientes.
- Texto blanco.
- Tarjetas claras o semi-transparentes.
- Acentos por problema:
  - Energía: amarillo, naranja, azul eléctrico.
  - Residuos: verde, blanco, gris.
  - Transporte: azul, rojo, gris asfalto.
  - Burocracia: morado, celeste, blanco.

IMÁGENES Y FONDOS:
Por ahora no uses imágenes externas obligatorias. Crea fondos visuales con CSS, gradientes, formas y patrones. Pero deja una estructura preparada para que luego podamos reemplazar por imágenes reales generadas.

Crear un objeto visualTheme por problema con:
- primaryColor
- secondaryColor
- backgroundGradient
- iconName
- backgroundImagePlaceholder
- imagePrompt

Ejemplo:
Energía:
- icono: rayo o ciudad iluminada.
- fondo: ciudad nocturna con luces, cables eléctricos, tonos azul y amarillo.
Residuos:
- icono: reciclaje.
- fondo: ciudad limpia, contenedores, hojas verdes.
Transporte:
- icono: semáforo o bus.
- fondo: avenidas, tráfico, luces urbanas.
Burocracia:
- icono: documento digital o edificio institucional.
- fondo: oficinas, formularios, trámites digitales.

TEMPORIZADOR:
- Por defecto usar 8 minutos totales para resolver los 4 problemas.
- Hacerlo parametrizable:
  gameConfig.totalGameTimeSeconds = 480
- También dejar preparado para cambiar a tiempo por problema si luego se necesita:
  gameConfig.timerMode = "TOTAL_GAME" | "PER_PROBLEM"
- Si el tiempo llega a 0:
  - Bloquear nuevas respuestas.
  - Enviar automáticamente lo que cada equipo tenga seleccionado.
  - Pasar a resultados.

PUNTAJE:

Cada decisión tiene:
- costo
- impactoSocial
- cobertura

Cada problema usa 100 créditos.
Para cada problema calcular:
- costoTotal
- impactoSocialTotal
- coberturaTotal
- creditosRestantes
- beneficioTotal = impactoSocialTotal + coberturaTotal

Fórmula recomendada:
problemScore =
  impactoSocialTotal * 10
  + coberturaTotal * 10
  + Math.round((creditosRestantes / 100) * beneficioTotal * 5)

Al final:
- totalScore = suma de problemScore de los 4 problemas + bonoTiempo

Bono de tiempo:
- secondsRemaining = segundos restantes cuando el equipo termina todo.
- timeBonus = Math.round(secondsRemaining / 4)
- Si el equipo no termina antes de que acabe el tiempo, timeBonus = 0.

Ranking:
1. Mayor totalScore.
2. Si hay empate, mayor beneficioTotal.
3. Si sigue empate, menor costoTotal.
4. Si sigue empate, menor tiempo usado.

Mostrar explicación de puntaje en Host, no necesariamente en Play.

ESTRUCTURA DE DATOS:

Crear un archivo src/data/gameData.ts o src/data/gameData.json con la siguiente estructura. Usar estos datos completos:

const gameData = {
  title: "Ciudad en Decisión",
  subtitle: "Un simulador didáctico de decisiones urbanas para Santa Cruz",
  config: {
    maxTeams: 5,
    budgetPerProblem: 100,
    totalGameTimeSeconds: 480,
    timerMode: "TOTAL_GAME"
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
        imagePrompt: "Ciudad de Santa Cruz de noche con luces urbanas, red eléctrica, energía renovable, paneles solares y un estilo moderno educativo, colores azul eléctrico, amarillo y naranja, sin texto."
      },
      introduction: "En Santa Cruz todo parece funcionar sin problema: hay luz, transporte y actividad constante. Pero detrás de eso hay algo que casi nadie ve: Bolivia ha dependido por años del gas para producir gran parte de su energía, y ese gas se está agotando. Además, la ciudad crece rápido y cada vez consume más. Esto no significa que todo se apagará mañana, pero sí que comienzan a aparecer señales: problemas con combustibles, posibles cortes de luz y presión sobre la economía. La energía, que siempre fue segura, empieza a volverse un desafío real.",
      phases: [
        {
          id: "energia-fase-1",
          title: "Fase 1: Respuesta inmediata",
          question: "La ciudad empieza a sentir presión energética. ¿Qué medidas urgentes tomarías para evitar una crisis visible en servicios esenciales?",
          decisions: [
            {
              id: "energia-f1-d1",
              number: 1,
              title: "Generadores en zonas críticas",
              description: "Mantiene hospitales, agua y semáforos operativos.",
              cost: 25,
              socialImpact: 9,
              coverage: 5
            },
            {
              id: "energia-f1-d2",
              number: 2,
              title: "Subsidio temporal a combustibles",
              description: "Reduce tensión social pero no aumenta energía disponible.",
              cost: 35,
              socialImpact: 7,
              coverage: 1
            },
            {
              id: "energia-f1-d3",
              number: 3,
              title: "Campaña de ahorro energético",
              description: "Reduce consumo voluntario en hogares y empresas.",
              cost: 8,
              socialImpact: 6,
              coverage: 3
            },
            {
              id: "energia-f1-d4",
              number: 4,
              title: "Racionamiento programado",
              description: "Disminuye demanda mediante cortes organizados.",
              cost: 12,
              socialImpact: 5,
              coverage: 4
            },
            {
              id: "energia-f1-d5",
              number: 5,
              title: "Importación urgente de energía",
              description: "Aumenta oferta a corto plazo desde el exterior.",
              cost: 32,
              socialImpact: 8,
              coverage: 6
            },
            {
              id: "energia-f1-d6",
              number: 6,
              title: "Restricción a industrias intensivas",
              description: "Libera energía reduciendo consumo industrial.",
              cost: 10,
              socialImpact: 6,
              coverage: 5
            }
          ]
        },
        {
          id: "energia-fase-2",
          title: "Fase 2: Solución estructural",
          question: "La emergencia ya fue contenida, pero la ciudad necesita aumentar y estabilizar su oferta energética. ¿Qué inversión estructural elegirías?",
          decisions: [
            {
              id: "energia-f2-d1",
              number: 1,
              title: "Planta solar a gran escala",
              description: "Generación significativa de energía renovable.",
              cost: 50,
              socialImpact: 9,
              coverage: 9
            },
            {
              id: "energia-f2-d2",
              number: 2,
              title: "Incentivos a paneles solares",
              description: "Generación distribuida en hogares y empresas.",
              cost: 28,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "energia-f2-d3",
              number: 3,
              title: "Expansión de termoeléctricas a gas",
              description: "Aumenta oferta pero mantiene dependencia.",
              cost: 38,
              socialImpact: 6,
              coverage: 6
            },
            {
              id: "energia-f2-d4",
              number: 4,
              title: "Modernización de red eléctrica",
              description: "Reduce pérdidas y mejora distribución.",
              cost: 30,
              socialImpact: 9,
              coverage: 7
            },
            {
              id: "energia-f2-d5",
              number: 5,
              title: "Planta hidroeléctrica",
              description: "Gran capacidad, pero lenta y costosa.",
              cost: 60,
              socialImpact: 8,
              coverage: 8
            },
            {
              id: "energia-f2-d6",
              number: 6,
              title: "Importación estructural de energía",
              description: "Asegura suministro externo a largo plazo.",
              cost: 35,
              socialImpact: 7,
              coverage: 6
            }
          ]
        },
        {
          id: "energia-fase-3",
          title: "Fase 3: Prevención y sostenibilidad",
          question: "Ahora debes evitar que la crisis energética se repita. ¿Qué medidas de largo plazo aplicarías para cambiar el sistema?",
          decisions: [
            {
              id: "energia-f3-d1",
              number: 1,
              title: "Regulación de eficiencia energética",
              description: "Reduce consumo estructural en edificios e industrias.",
              cost: 12,
              socialImpact: 9,
              coverage: 6
            },
            {
              id: "energia-f3-d2",
              number: 2,
              title: "Educación energética",
              description: "Cambia hábitos de consumo en la población.",
              cost: 8,
              socialImpact: 7,
              coverage: 3
            },
            {
              id: "energia-f3-d3",
              number: 3,
              title: "Diversificación energética",
              description: "Estrategia integral de múltiples fuentes.",
              cost: 35,
              socialImpact: 10,
              coverage: 9
            },
            {
              id: "energia-f3-d4",
              number: 4,
              title: "Subsidios permanentes",
              description: "Mantiene precios bajos sin resolver el problema.",
              cost: 45,
              socialImpact: 6,
              coverage: 1
            },
            {
              id: "energia-f3-d5",
              number: 5,
              title: "Incentivos a innovación",
              description: "Desarrollo de nuevas soluciones energéticas.",
              cost: 22,
              socialImpact: 8,
              coverage: 6
            },
            {
              id: "energia-f3-d6",
              number: 6,
              title: "Monitoreo inteligente",
              description: "Optimiza uso mediante datos en tiempo real.",
              cost: 13,
              socialImpact: 8,
              coverage: 7
            }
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
        imagePrompt: "Ciudad moderna de Santa Cruz con contenedores de reciclaje, áreas verdes, limpieza urbana, brigadas ambientales y estilo educativo dinámico, colores verdes, blanco y gris, sin texto."
      },
      introduction: "Santa Cruz crece rápidamente y con ese crecimiento también aumenta la cantidad de basura. Los residuos se acumulan en mercados, barrios, canales y espacios públicos. Esto genera malos olores, contaminación, riesgo sanitario e inundaciones cuando la basura bloquea drenajes. El problema no se resuelve solo limpiando más, porque también depende de hábitos ciudadanos, infraestructura, reciclaje y planificación urbana.",
      phases: [
        {
          id: "residuos-fase-1",
          title: "Fase 1: Limpieza urgente",
          question: "La basura ya está generando riesgos sanitarios y acumulación en puntos críticos. ¿Qué acciones inmediatas tomarías?",
          decisions: [
            {
              id: "residuos-f1-d1",
              number: 1,
              title: "Puntos críticos de limpieza inmediata",
              description: "Brigadas rápidas para retirar basura de canales, mercados y zonas con riesgo sanitario.",
              cost: 22,
              socialImpact: 9,
              coverage: 5
            },
            {
              id: "residuos-f1-d2",
              number: 2,
              title: "Contenedores temporales en zonas saturadas",
              description: "Instalar contenedores móviles en barrios y avenidas donde la basura se acumula con mayor frecuencia.",
              cost: 18,
              socialImpact: 8,
              coverage: 6
            },
            {
              id: "residuos-f1-d3",
              number: 3,
              title: "Campaña urgente: no botar basura en calles",
              description: "Comunicación masiva de corto plazo para reducir disposición inadecuada y explicar consecuencias visibles.",
              cost: 8,
              socialImpact: 6,
              coverage: 3
            },
            {
              id: "residuos-f1-d4",
              number: 4,
              title: "Multas inmediatas por disposición ilegal",
              description: "Control y sanción rápida en puntos donde se arroja basura a canales, lotes o espacios públicos.",
              cost: 12,
              socialImpact: 5,
              coverage: 4
            },
            {
              id: "residuos-f1-d5",
              number: 5,
              title: "Recolección extraordinaria nocturna",
              description: "Aumentar temporalmente la frecuencia de recolección en zonas críticas para evitar acumulación.",
              cost: 32,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "residuos-f1-d6",
              number: 6,
              title: "Cierre temporal de canales contaminados",
              description: "Bloquear acceso a canales o espacios afectados para evitar que sigan siendo usados como botaderos.",
              cost: 10,
              socialImpact: 4,
              coverage: 2
            }
          ]
        },
        {
          id: "residuos-fase-2",
          title: "Fase 2: Infraestructura y sistema",
          question: "La limpieza inmediata no basta. ¿Qué soluciones implementarías para reducir la acumulación y mejorar la gestión urbana de residuos?",
          decisions: [
            {
              id: "residuos-f2-d1",
              number: 1,
              title: "Sistema de separación en origen",
              description: "Implementar separación domiciliaria y comercial entre orgánicos, reciclables y residuos generales.",
              cost: 32,
              socialImpact: 9,
              coverage: 8
            },
            {
              id: "residuos-f2-d2",
              number: 2,
              title: "Centros de acopio y reciclaje barriales",
              description: "Crear puntos de recepción para reciclables con conexión a recicladores y empresas procesadoras.",
              cost: 30,
              socialImpact: 8,
              coverage: 8
            },
            {
              id: "residuos-f2-d3",
              number: 3,
              title: "Ampliación de flota de recolección",
              description: "Comprar más camiones y mejorar rutas para cubrir el crecimiento urbano.",
              cost: 38,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "residuos-f2-d4",
              number: 4,
              title: "Planta de compostaje para residuos orgánicos",
              description: "Procesar restos de mercados, hogares y jardines para reducir basura enviada a disposición final.",
              cost: 35,
              socialImpact: 8,
              coverage: 9
            },
            {
              id: "residuos-f2-d5",
              number: 5,
              title: "Nuevo relleno sanitario de gran escala",
              description: "Construir infraestructura final para recibir más residuos, sin cambiar hábitos de generación.",
              cost: 55,
              socialImpact: 7,
              coverage: 6
            },
            {
              id: "residuos-f2-d6",
              number: 6,
              title: "Digitalización de rutas y reportes ciudadanos",
              description: "Optimizar recolección con datos, mapas de puntos críticos y reportes desde la ciudadanía.",
              cost: 24,
              socialImpact: 8,
              coverage: 7
            }
          ]
        },
        {
          id: "residuos-fase-3",
          title: "Fase 3: Cambio de hábitos y prevención",
          question: "Para que la ciudad no vuelva a saturarse de basura, ¿qué medidas permanentes elegirías?",
          decisions: [
            {
              id: "residuos-f3-d1",
              number: 1,
              title: "Educación ambiental continua",
              description: "Programas en colegios, barrios y medios para cambiar hábitos de consumo, separación y disposición.",
              cost: 10,
              socialImpact: 8,
              coverage: 5
            },
            {
              id: "residuos-f3-d2",
              number: 2,
              title: "Norma de separación obligatoria",
              description: "Exigir separación de residuos en hogares, comercios, mercados e instituciones públicas.",
              cost: 15,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "residuos-f3-d3",
              number: 3,
              title: "Incentivos a reciclaje y economía circular",
              description: "Premiar a barrios, empresas y recicladores que reduzcan, reutilicen o transformen residuos.",
              cost: 22,
              socialImpact: 8,
              coverage: 8
            },
            {
              id: "residuos-f3-d4",
              number: 4,
              title: "Sistema de monitoreo de residuos urbanos",
              description: "Medir generación, puntos críticos, rutas y cumplimiento para tomar decisiones con datos.",
              cost: 13,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "residuos-f3-d5",
              number: 5,
              title: "Subsidio permanente a limpieza urbana",
              description: "Aumentar gasto operativo para limpiar más, sin modificar el comportamiento ciudadano.",
              cost: 40,
              socialImpact: 6,
              coverage: 3
            },
            {
              id: "residuos-f3-d6",
              number: 6,
              title: "Restricción gradual a plásticos de un solo uso",
              description: "Reducir envases y bolsas desechables mediante sustitución progresiva y control comercial.",
              cost: 18,
              socialImpact: 7,
              coverage: 8
            }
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
        imagePrompt: "Avenida moderna de Santa Cruz con tráfico, semáforos inteligentes, buses, ciclovías y luces urbanas, estilo dinámico educativo, colores azul, rojo y gris asfalto, sin texto."
      },
      introduction: "El crecimiento urbano de Santa Cruz aumenta la presión sobre calles, avenidas y transporte público. Los baches, la congestión, la mala sincronización de semáforos y la falta de planificación afectan el tiempo de las personas, la productividad y la seguridad vial. Resolver la movilidad no depende solo de construir más vías, sino también de ordenar, educar, controlar y planificar mejor.",
      phases: [
        {
          id: "transporte-fase-1",
          title: "Fase 1: Emergencia vial",
          question: "La ciudad enfrenta congestión, baches y caos en puntos críticos. ¿Qué acciones rápidas aplicarías para mejorar la movilidad inmediata?",
          decisions: [
            {
              id: "transporte-f1-d1",
              number: 1,
              title: "Reparación rápida de baches críticos",
              description: "Intervención en avenidas principales.",
              cost: 20,
              socialImpact: 9,
              coverage: 8
            },
            {
              id: "transporte-f1-d2",
              number: 2,
              title: "Sincronización de semáforos clave",
              description: "Restablecer control en intersecciones críticas.",
              cost: 18,
              socialImpact: 8,
              coverage: 8
            },
            {
              id: "transporte-f1-d3",
              number: 3,
              title: "Agentes de tránsito",
              description: "Control manual del flujo vehicular.",
              cost: 10,
              socialImpact: 6,
              coverage: 5
            },
            {
              id: "transporte-f1-d4",
              number: 4,
              title: "Restricción de circulación",
              description: "Limitar tráfico en horas pico.",
              cost: 12,
              socialImpact: 5,
              coverage: 6
            },
            {
              id: "transporte-f1-d5",
              number: 5,
              title: "Campaña de conducción responsable",
              description: "Educación vial básica.",
              cost: 6,
              socialImpact: 5,
              coverage: 3
            },
            {
              id: "transporte-f1-d6",
              number: 6,
              title: "Rutas alternas temporales",
              description: "Desvíos organizados.",
              cost: 14,
              socialImpact: 7,
              coverage: 6
            }
          ]
        },
        {
          id: "transporte-fase-2",
          title: "Fase 2: Reordenamiento del sistema",
          question: "La emergencia bajó, pero la movilidad sigue siendo ineficiente. ¿Qué solución estructural priorizarías?",
          decisions: [
            {
              id: "transporte-f2-d1",
              number: 1,
              title: "Rehabilitación integral de vías",
              description: "Reconstrucción de avenidas.",
              cost: 40,
              socialImpact: 8,
              coverage: 9
            },
            {
              id: "transporte-f2-d2",
              number: 2,
              title: "Sistema inteligente de semáforos",
              description: "Sincronización automática.",
              cost: 30,
              socialImpact: 9,
              coverage: 8
            },
            {
              id: "transporte-f2-d3",
              number: 3,
              title: "Reordenamiento transporte público",
              description: "Rediseño de rutas.",
              cost: 45,
              socialImpact: 9,
              coverage: 9
            },
            {
              id: "transporte-f2-d4",
              number: 4,
              title: "Carriles exclusivos",
              description: "Prioridad transporte público.",
              cost: 25,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "transporte-f2-d5",
              number: 5,
              title: "Expansión vial",
              description: "Construcción de nuevas vías.",
              cost: 50,
              socialImpact: 8,
              coverage: 8
            },
            {
              id: "transporte-f2-d6",
              number: 6,
              title: "Regulación parque automotor",
              description: "Control técnico vehicular.",
              cost: 20,
              socialImpact: 7,
              coverage: 6
            }
          ]
        },
        {
          id: "transporte-fase-3",
          title: "Fase 3: Movilidad sostenible",
          question: "Para evitar que el tráfico vuelva a empeorar, ¿qué política de largo plazo implementarías?",
          decisions: [
            {
              id: "transporte-f3-d1",
              number: 1,
              title: "Planificación urbana integrada",
              description: "Diseño coordinado de movilidad.",
              cost: 25,
              socialImpact: 10,
              coverage: 9
            },
            {
              id: "transporte-f3-d2",
              number: 2,
              title: "Educación vial permanente",
              description: "Formación continua.",
              cost: 10,
              socialImpact: 7,
              coverage: 4
            },
            {
              id: "transporte-f3-d3",
              number: 3,
              title: "Digitalización del tráfico",
              description: "Monitoreo en tiempo real.",
              cost: 18,
              socialImpact: 8,
              coverage: 8
            },
            {
              id: "transporte-f3-d4",
              number: 4,
              title: "Subsidios al transporte público",
              description: "Accesibilidad sin eficiencia garantizada.",
              cost: 30,
              socialImpact: 7,
              coverage: 5
            },
            {
              id: "transporte-f3-d5",
              number: 5,
              title: "Movilidad sostenible",
              description: "Bicicletas y transporte alternativo.",
              cost: 15,
              socialImpact: 8,
              coverage: 6
            },
            {
              id: "transporte-f3-d6",
              number: 6,
              title: "Fortalecimiento institucional",
              description: "Mejorar control y cumplimiento.",
              cost: 20,
              socialImpact: 9,
              coverage: 7
            }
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
        imagePrompt: "Oficina pública moderna con trámites digitales, documentos, pantallas, ciudadanos siendo atendidos y estética educativa futurista, colores morado, celeste y blanco, sin texto."
      },
      introduction: "La burocracia afecta la vida diaria de ciudadanos, empresas e instituciones. Trámites lentos, requisitos repetidos, filas, procesos poco claros y falta de digitalización generan pérdida de tiempo, costos y desconfianza. Mejorar la administración pública requiere simplificar procesos, usar tecnología, transparentar información y cambiar la cultura institucional.",
      phases: [
        {
          id: "burocracia-fase-1",
          title: "Fase 1: Descongestión inmediata",
          question: "Los ciudadanos enfrentan filas, demoras y requisitos repetidos. ¿Qué medidas rápidas aplicarías para aliviar el problema?",
          decisions: [
            {
              id: "burocracia-f1-d1",
              number: 1,
              title: "Eliminación de requisitos redundantes",
              description: "Revisión rápida y eliminación de trámites innecesarios.",
              cost: 12,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "burocracia-f1-d2",
              number: 2,
              title: "Ventanilla única temporal",
              description: "Centralización física para agilizar trámites.",
              cost: 18,
              socialImpact: 9,
              coverage: 6
            },
            {
              id: "burocracia-f1-d3",
              number: 3,
              title: "Auditoría express de personal",
              description: "Identificación de funciones duplicadas y personal fantasma.",
              cost: 15,
              socialImpact: 7,
              coverage: 8
            },
            {
              id: "burocracia-f1-d4",
              number: 4,
              title: "Digitalización parcial urgente",
              description: "Implementación rápida de formularios digitales básicos.",
              cost: 20,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "burocracia-f1-d5",
              number: 5,
              title: "Extensión de horarios de atención",
              description: "Aumentar horas sin cambiar procesos.",
              cost: 10,
              socialImpact: 6,
              coverage: 3
            },
            {
              id: "burocracia-f1-d6",
              number: 6,
              title: "Simplificación de pasos clave",
              description: "Reducción de pasos en trámites críticos.",
              cost: 14,
              socialImpact: 8,
              coverage: 7
            }
          ]
        },
        {
          id: "burocracia-fase-2",
          title: "Fase 2: Reforma administrativa",
          question: "La atención mejoró parcialmente, pero el sistema sigue siendo lento. ¿Qué reforma estructural aplicarías?",
          decisions: [
            {
              id: "burocracia-f2-d1",
              number: 1,
              title: "Digitalización completa de trámites",
              description: "Sistema digital integral para todos los procesos.",
              cost: 45,
              socialImpact: 10,
              coverage: 9
            },
            {
              id: "burocracia-f2-d2",
              number: 2,
              title: "Reingeniería de procesos",
              description: "Rediseño completo de flujos administrativos.",
              cost: 30,
              socialImpact: 9,
              coverage: 9
            },
            {
              id: "burocracia-f2-d3",
              number: 3,
              title: "Reducción estructural de personal",
              description: "Optimización de la estructura organizacional.",
              cost: 25,
              socialImpact: 7,
              coverage: 8
            },
            {
              id: "burocracia-f2-d4",
              number: 4,
              title: "Sistema de gestión transparente",
              description: "Plataforma pública de seguimiento de trámites.",
              cost: 28,
              socialImpact: 9,
              coverage: 8
            },
            {
              id: "burocracia-f2-d5",
              number: 5,
              title: "Capacitación masiva del personal",
              description: "Mejora de capacidades sin cambiar estructura.",
              cost: 20,
              socialImpact: 7,
              coverage: 5
            },
            {
              id: "burocracia-f2-d6",
              number: 6,
              title: "Externalización de servicios",
              description: "Delegar procesos a privados.",
              cost: 35,
              socialImpact: 6,
              coverage: 6
            }
          ]
        },
        {
          id: "burocracia-fase-3",
          title: "Fase 3: Gobierno eficiente y transparente",
          question: "Para evitar que el sistema vuelva a ser lento y opaco, ¿qué política permanente elegirías?",
          decisions: [
            {
              id: "burocracia-f3-d1",
              number: 1,
              title: "Gobierno digital integrado",
              description: "Interconexión total entre instituciones.",
              cost: 30,
              socialImpact: 9,
              coverage: 9
            },
            {
              id: "burocracia-f3-d2",
              number: 2,
              title: "Cultura de eficiencia pública",
              description: "Programas permanentes de mejora institucional.",
              cost: 15,
              socialImpact: 8,
              coverage: 6
            },
            {
              id: "burocracia-f3-d3",
              number: 3,
              title: "Monitoreo y evaluación continua",
              description: "Indicadores y control de desempeño.",
              cost: 18,
              socialImpact: 9,
              coverage: 8
            },
            {
              id: "burocracia-f3-d4",
              number: 4,
              title: "Subsidios y ampliación de personal",
              description: "Más recursos sin optimización.",
              cost: 35,
              socialImpact: 6,
              coverage: 3
            },
            {
              id: "burocracia-f3-d5",
              number: 5,
              title: "Incentivos por desempeño",
              description: "Recompensas a eficiencia en funcionarios.",
              cost: 20,
              socialImpact: 8,
              coverage: 7
            },
            {
              id: "burocracia-f3-d6",
              number: 6,
              title: "Transparencia y datos abiertos",
              description: "Publicación de información institucional.",
              cost: 12,
              socialImpact: 9,
              coverage: 7
            }
          ]
        }
      ]
    }
  ]
};

COMPONENTES RECOMENDADOS:

Frontend:
- App.tsx
- routes:
  - HostPage.tsx
  - PlayPage.tsx
  - ScreenPage.tsx
- components:
  - IntroScreen.tsx
  - TeamJoinForm.tsx
  - Lobby.tsx
  - ProblemIntro.tsx
  - PhaseDecisionScreen.tsx
  - DecisionCard.tsx
  - BudgetBar.tsx
  - Timer.tsx
  - RankingBoard.tsx
  - TeamProgressCard.tsx
  - Podium.tsx
  - HostControls.tsx
  - ScreenDashboard.tsx
- data:
  - gameData.ts
- logic:
  - scoring.ts
  - gameState.ts
  - socketEvents.ts

Backend:
- server/index.ts
- socket/gameRoom.ts
- socket/events.ts
- logic/scoring.ts

SOCKET EVENTS:

Cliente a servidor:
- team:join
- team:leave
- game:start
- game:pause
- game:resume
- game:reset
- game:finish
- decision:toggle
- phase:confirm
- problem:complete

Servidor a cliente:
- state:update
- team:joined
- team:error
- game:started
- game:paused
- game:resumed
- timer:update
- ranking:update
- screen:update
- game:finished

MODELO DE ESTADO:

gameState debe guardar:
- status: "LOBBY" | "PLAYING" | "PAUSED" | "FINISHED"
- teams
- currentProblemIndex
- currentPhaseIndex
- startedAt
- remainingSeconds
- rankings
- submissions

Cada team:
- id
- name
- avatarColor
- joinedAt
- currentProblemIndex
- currentPhaseIndex
- finished
- finishedAt
- selectionsByProblem
- score

Cada selección:
- problemId
- phaseId
- selectedDecisionIds
- confirmed

VALIDACIONES IMPORTANTES:

1. Máximo 5 equipos.
2. No permitir nombres vacíos.
3. No permitir duplicados exactos de nombre.
4. No permitir seleccionar decisiones si el juego no está en PLAYING.
5. No permitir superar 100 créditos por problema.
6. Permitir deseleccionar una decisión antes de confirmar la fase.
7. Después de confirmar una fase, bloquear cambios de esa fase.
8. Si se termina el tiempo, confirmar automáticamente lo elegido hasta ese momento.
9. Si un equipo termina los 4 problemas, guardar su tiempo de finalización.
10. El ranking debe actualizarse en tiempo real.

UX IMPORTANTE:

En Play:
- La experiencia debe ser simple para celular.
- Botones grandes.
- Texto claro.
- Tarjetas fáciles de tocar.
- Mostrar presupuesto restante de forma muy visible.
- No mostrar tablas largas.
- No mostrar puntaje acumulado durante la toma de decisiones.

En Host:
- Puede ser más técnico.
- Mostrar datos completos.
- Mostrar ranking y estado de equipos.
- Permitir control total del juego.

En Screen:
- Debe verse bien en proyector.
- Texto grande.
- Pocas cosas pero llamativas.
- Ranking animado.
- Podio final atractivo.

ANIMACIONES:
Usar Framer Motion si es posible.
Animaciones recomendadas:
- Entrada de tarjetas.
- Selección de decisión.
- Cambio de fase.
- Ranking que sube/baja.
- Podio final.
- Barra de presupuesto.
- Cronómetro con efecto cuando falte poco tiempo.

CUANDO FALTEN 60 SEGUNDOS:
- El cronómetro debe cambiar visualmente.
- Mostrar alerta en Screen:
  “Último minuto: tomen sus decisiones finales.”
- En Play mostrar aviso:
  “Queda poco tiempo. Confirmen sus fases.”

RESULTADO FINAL:

En la pantalla final mostrar:
- Ranking completo.
- Podio top 3.
- Puntaje total.
- Impacto social total.
- Cobertura total.
- Créditos gastados.
- Bono por eficiencia.
- Bono por tiempo.
- Mensaje didáctico para cada equipo:
  - “Estrategia equilibrada”
  - “Alta cobertura, alto costo”
  - “Muy eficiente en presupuesto”
  - “Fuerte impacto social”
  - “Baja eficiencia costo-beneficio”

EXTRAS BONITOS:
- Generar nombres de avatares o colores para equipos.
- Confetti al finalizar.
- Sonido opcional al iniciar/finalizar fase, pero dejarlo desactivable.
- Modo pantalla completa para /screen.
- Botón en Host para copiar links de Play y Screen.
- Mostrar IP local si es posible o dejar instrucciones visibles.

ENTREGABLE:
Quiero que generes el proyecto completo funcional, con frontend y backend, bien organizado, con instrucciones claras para correrlo localmente.

Scripts esperados:
- npm install
- npm run dev

Si separas frontend y backend, dejar instrucciones:
- cd server && npm install && npm run dev
- cd client && npm install && npm run dev

También crear un README.md con:
- Cómo instalar.
- Cómo correr.
- Cómo entrar desde otros celulares/computadoras en la misma red.
- Qué rutas usar.
- Cómo reiniciar la partida.
- Cómo cambiar los datos de problemas, fases y decisiones.
- Cómo cambiar el tiempo.
- Cómo cambiar fondos o imágenes después.

IMPORTANTE FINAL:
La prioridad es que primero funcione bien la lógica del juego local en tiempo real. Después el diseño debe quedar bonito, moderno y didáctico. No dejar pantallas vacías ni botones sin acción.