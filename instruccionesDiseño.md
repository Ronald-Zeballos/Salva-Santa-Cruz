Quiero que mejores y prepares toda la parte estética/visual del proyecto “Ciudad en Decisión”, sin romper la lógica del juego ya creada.

La idea es que el juego se vea como una mezcla entre Kahoot, simulador urbano y dashboard interactivo moderno. Debe verse bonito, didáctico, animado, juvenil y profesional.

IMPORTANTE:
Voy a crear una carpeta dentro del proyecto para guardar imágenes generadas manualmente después. Por ahora NO uses imágenes externas de internet. Solo prepara la estructura para que la app lea las imágenes desde esa carpeta local. Si alguna imagen todavía no existe, la app debe mostrar un fallback visual bonito con gradientes, íconos y formas decorativas.

CARPETA DE IMÁGENES:

Crear o preparar esta estructura:

public/assets/game/
  backgrounds/
    main-bg.png
    lobby-bg.png
    host-bg.png
    screen-bg.png

  problems/
    energia/
      intro.png
      fase-1.png
      fase-2.png
      fase-3.png

    residuos/
      intro.png
      fase-1.png
      fase-2.png
      fase-3.png

    transporte/
      intro.png
      fase-1.png
      fase-2.png
      fase-3.png

    burocracia/
      intro.png
      fase-1.png
      fase-2.png
      fase-3.png

  avatars/
    jaguar.png
    tucan.png
    capibara.png
    mono.png
    paraba.png
    perezoso.png
    zorro.png
    tatu.png

  decorations/
    confetti.png
    trophy.png
    coins.png
    city-map.png
    stars.png
    lightning.png
    recycle.png
    traffic-light.png
    documents.png

  ui/
    card-glow.png
    selected-badge.png
    timer-warning.png
    podium-bg.png

OBJETIVO VISUAL:

1. Fondos:
- Usar imágenes de fondo desde public/assets/game/backgrounds.
- Cada pantalla debe tener un fondo visual distinto:
  - /play: fondo principal divertido y educativo.
  - /host: fondo más sobrio tipo panel de control.
  - /screen: fondo más llamativo para proyector.
  - lobby: fondo animado estilo Kahoot.

2. Imágenes por problema:
Cada problema debe tener una imagen de introducción y una imagen por fase.

Energía:
- intro.png: ciudad con energía, luces, crisis energética.
- fase-1.png: emergencia energética, hospitales, semáforos, generadores.
- fase-2.png: paneles solares, red eléctrica, infraestructura.
- fase-3.png: energía renovable, monitoreo inteligente, futuro sostenible.

Residuos:
- intro.png: ciudad con acumulación de basura y necesidad de reciclaje.
- fase-1.png: brigadas limpiando puntos críticos.
- fase-2.png: reciclaje, compostaje, rutas de recolección.
- fase-3.png: educación ambiental, economía circular, ciudad limpia.

Transporte:
- intro.png: tráfico urbano, avenidas, movilidad.
- fase-1.png: baches, semáforos, agentes de tránsito.
- fase-2.png: transporte público, carriles exclusivos, semáforos inteligentes.
- fase-3.png: movilidad sostenible, bicicletas, planificación urbana.

Burocracia:
- intro.png: oficinas públicas, trámites, filas, documentos.
- fase-1.png: ventanilla única, simplificación de trámites.
- fase-2.png: digitalización, sistemas de gestión, procesos.
- fase-3.png: gobierno digital, transparencia, datos abiertos.

3. Avatares:
Quiero que los equipos puedan elegir un avatar al crear su equipo, parecido a Kahoot.
Los avatares deben ser animalitos animados o tipo mascota, estilo amigable.

Usar estos avatares:
- Jaguar
- Tucán
- Capibara
- Mono
- Paraba
- Perezoso
- Zorro
- Tatú

En la pantalla de crear equipo:
- Campo para nombre del equipo.
- Selector de avatar.
- Mostrar los avatares como tarjetas circulares.
- Si una imagen de avatar no existe, mostrar un círculo con emoji o inicial como fallback.
- No permitir que dos equipos usen exactamente el mismo avatar si todavía quedan otros disponibles.
- Si se llenan los avatares, permitir repetir, pero mostrarlo bien.

4. Decoración general:
Agregar detalles visuales para que no se vea plano:
- Partículas suaves de fondo.
- Figuras flotantes.
- Íconos temáticos.
- Gradientes dinámicos.
- Tarjetas con vidrio translúcido tipo glassmorphism.
- Bordes redondeados grandes.
- Sombras suaves.
- Efectos hover.
- Efectos al seleccionar una decisión.
- Barra de presupuesto animada.
- Cronómetro con animación cuando queda poco tiempo.
- Confetti al terminar.
- Podio final visual.

5. Pantalla Play:
Mejorar visualmente:
- Introducción con imagen grande.
- Tarjetas de reglas.
- Botón principal grande.
- Crear equipo con selector de avatar.
- Lobby con equipos como tarjetas de colores.
- Durante el juego, mostrar imagen del problema/fase arriba o como fondo lateral.
- Las decisiones deben verse como cards modernas, no como tabla.
- Cada card debe tener:
  - Título
  - Descripción
  - Costo
  - Impacto social
  - Cobertura
  - Indicador visual de selección
- Al seleccionar una card, debe iluminarse o elevarse.
- Si no hay presupuesto, mostrar mensaje visual claro.

6. Pantalla Host:
Debe verse como centro de control:
- Panel oscuro moderno.
- Tarjetas estadísticas.
- Lista de equipos.
- Ranking parcial.
- Estado de fase.
- Botones claros.
- Usar menos decoración y más orden.
- Fondo desde public/assets/game/backgrounds/host-bg.png.
- Si no existe, usar gradiente oscuro.

7. Pantalla Screen:
Debe ser la más bonita para proyectar:
- Fondo grande visual desde screen-bg.png.
- Ranking con animaciones.
- Avance por equipo.
- Avatar de cada equipo.
- Barras de progreso.
- Gráficas simples.
- Cronómetro grande.
- Imagen del problema actual.
- Podio final con avatares, trofeo y confetti.
- Texto grande y legible para proyector.

8. Sistema de assets:
Crear un archivo src/data/visualAssets.ts con las rutas de todas las imágenes.

Ejemplo:

export const visualAssets = {
  backgrounds: {
    main: "/assets/game/backgrounds/main-bg.png",
    lobby: "/assets/game/backgrounds/lobby-bg.png",
    host: "/assets/game/backgrounds/host-bg.png",
    screen: "/assets/game/backgrounds/screen-bg.png"
  },
  problems: {
    energia: {
      intro: "/assets/game/problems/energia/intro.png",
      phases: {
        1: "/assets/game/problems/energia/fase-1.png",
        2: "/assets/game/problems/energia/fase-2.png",
        3: "/assets/game/problems/energia/fase-3.png"
      }
    },
    residuos: {
      intro: "/assets/game/problems/residuos/intro.png",
      phases: {
        1: "/assets/game/problems/residuos/fase-1.png",
        2: "/assets/game/problems/residuos/fase-2.png",
        3: "/assets/game/problems/residuos/fase-3.png"
      }
    },
    transporte: {
      intro: "/assets/game/problems/transporte/intro.png",
      phases: {
        1: "/assets/game/problems/transporte/fase-1.png",
        2: "/assets/game/problems/transporte/fase-2.png",
        3: "/assets/game/problems/transporte/fase-3.png"
      }
    },
    burocracia: {
      intro: "/assets/game/problems/burocracia/intro.png",
      phases: {
        1: "/assets/game/problems/burocracia/fase-1.png",
        2: "/assets/game/problems/burocracia/fase-2.png",
        3: "/assets/game/problems/burocracia/fase-3.png"
      }
    }
  },
  avatars: [
    {
      id: "jaguar",
      name: "Jaguar",
      image: "/assets/game/avatars/jaguar.png",
      fallbackEmoji: "🐆"
    },
    {
      id: "tucan",
      name: "Tucán",
      image: "/assets/game/avatars/tucan.png",
      fallbackEmoji: "🦜"
    },
    {
      id: "capibara",
      name: "Capibara",
      image: "/assets/game/avatars/capibara.png",
      fallbackEmoji: "🦫"
    },
    {
      id: "mono",
      name: "Mono",
      image: "/assets/game/avatars/mono.png",
      fallbackEmoji: "🐒"
    },
    {
      id: "paraba",
      name: "Paraba",
      image: "/assets/game/avatars/paraba.png",
      fallbackEmoji: "🦜"
    },
    {
      id: "perezoso",
      name: "Perezoso",
      image: "/assets/game/avatars/perezoso.png",
      fallbackEmoji: "🦥"
    },
    {
      id: "zorro",
      name: "Zorro",
      image: "/assets/game/avatars/zorro.png",
      fallbackEmoji: "🦊"
    },
    {
      id: "tatu",
      name: "Tatú",
      image: "/assets/game/avatars/tatu.png",
      fallbackEmoji: "🛡️"
    }
  ],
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
};

9. Componente reutilizable:
Crear un componente llamado SafeImage o VisualImage.

Debe:
- Recibir src, alt, className.
- Intentar cargar la imagen.
- Si falla, mostrar fallback visual bonito:
  - Gradiente.
  - Emoji o ícono.
  - Texto opcional.
- Así la app no se rompe si todavía no existen las imágenes.

10. Componentes visuales nuevos:
Crear o mejorar estos componentes:

- AvatarPicker
- TeamAvatar
- ProblemHeroImage
- PhaseIllustration
- DecorativeBackground
- AnimatedBudgetBar
- VisualTimer
- PodiumWithAvatars
- FloatingDecorations
- EmptyImageFallback

11. Avatares en el estado del equipo:
Actualizar el modelo de equipo para guardar:
- avatarId
- avatarName
- avatarImage
- avatarColor

Cuando un equipo se une, debe mandar también su avatar seleccionado.

12. Mejoras visuales por problema:
Cada problema debe cambiar el color de la interfaz automáticamente usando su theme.

Energía:
- Amarillo, naranja, azul eléctrico.
- Efectos de luz y rayos.
- Íconos de energía.

Residuos:
- Verde, blanco, gris.
- Hojas, reciclaje, contenedores.
- Efecto limpio y ecológico.

Transporte:
- Azul, rojo, gris asfalto.
- Líneas de carretera, semáforos, movimiento.
- Efecto de velocidad.

Burocracia:
- Morado, celeste, blanco.
- Documentos, pantallas, formularios.
- Efecto digital/institucional.

13. No sobrecargar:
Aunque se vea bonito, debe seguir siendo claro.
Prioridad:
1. Legibilidad.
2. Funcionalidad.
3. Estética.
4. Animaciones.

No quiero pantallas llenas de cosas que confundan a los equipos.

14. Responsive:
- /play debe funcionar bien en celular.
- /screen debe verse bien en proyector.
- /host debe verse bien en laptop.

15. Animaciones:
Usar Framer Motion si ya está instalado o instalarlo.
Animaciones sugeridas:
- Entrada de pantallas con fade y slide.
- Cards que aparecen una por una.
- Avatar seleccionado con rebote suave.
- Barra de presupuesto animada.
- Ranking animado.
- Podio final con entrada por posiciones.
- Confetti final.

16. README:
Actualizar el README con una sección llamada “Assets visuales”.
Debe explicar:
- Dónde colocar las imágenes.
- Qué nombres deben tener.
- Qué tamaño aproximado se recomienda.
- Qué pasa si una imagen no existe.
- Cómo cambiar avatares.
- Cómo cambiar fondos.

Tamaños recomendados:
- Fondos generales: 1920x1080.
- Imágenes de problema: 1600x900.
- Imágenes de fase: 1600x900.
- Avatares: 512x512 fondo transparente.
- Decoraciones: 512x512 o 1024x1024 fondo transparente.

17. Importante:
No generes imágenes.
No uses URLs externas.
No rompas la lógica existente.
No dejes botones sin funcionamiento.
No cambies los datos del juego.
Solo mejora y prepara la capa visual para que después podamos insertar imágenes generadas en la carpeta local.

Al finalizar, quiero que la app se vea bien incluso sin imágenes reales, usando fallbacks visuales bonitos, pero que quede lista para reemplazar esos fallbacks con imágenes dentro de public/assets/game/.