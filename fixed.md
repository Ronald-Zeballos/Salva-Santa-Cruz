Quiero mejorar la dinámica del juego “Ciudad en Decisión” sin romper la lógica existente.

Actualmente el juego tiene 4 problemas urbanos:
1. Energía
2. Residuos
3. Transporte
4. Burocracia

Cada problema tiene 3 fases y los equipos toman decisiones con presupuesto de 100 créditos por problema. La app tiene las rutas /play, /host y /screen, funcionando en red local con Socket.IO.

Ahora necesito agregar más dinamismo, presión de tiempo, transiciones visuales, sonidos y animaciones temáticas.

IMPORTANTE:
- No cambiar los datos de los problemas ni las opciones.
- No romper el flujo actual.
- No dejar botones sin funcionamiento.
- Todo debe quedar parametrizado.
- Debe quedar lista la estructura de carpetas para que luego yo agregue sonidos, imágenes y animaciones.
- Si un archivo visual o de audio no existe, la app debe usar un fallback bonito y no romperse.

==================================================
1. NUEVA REGLA DE TIEMPO POR PROBLEMA
==================================================

Antes el juego tenía un tiempo total. Ahora quiero que CADA PROBLEMA tenga un tiempo límite de 2 minutos.

Configurar:

gameConfig.timerMode = "PER_PROBLEM"
gameConfig.problemTimeSeconds = 120
gameConfig.transitionTimeSeconds = 5

Cada problema debe durar máximo 120 segundos.

Durante esos 2 minutos:
- Los equipos deben resolver las 3 fases del problema.
- Pueden avanzar fase por fase.
- Pueden confirmar sus decisiones.
- Si un equipo termina antes, queda marcado como “terminado”.
- Los demás equipos pueden seguir jugando hasta que el tiempo del problema termine.
- Cuando el tiempo llega a 0, se bloquea el problema y se guardan automáticamente las selecciones que tenga cada equipo.

El cronómetro debe reiniciarse en cada problema.

==================================================
2. CRONÓMETRO MÁS GRANDE Y MÁS IMPORTANTE
==================================================

Quiero enfatizar mucho más el cronómetro.

En /play:
- Mostrar el cronómetro grande en la parte superior.
- Debe ser fácil de ver desde celular.
- Cuando queden 30 segundos, ponerlo en estado de advertencia.
- Cuando queden 10 segundos, agregar animación de pulso/vibración visual.
- No usar sonidos en /play.

En /screen:
- El cronómetro debe ser uno de los elementos principales.
- Debe aparecer grande, centrado o en una posición muy visible.
- Debe tener animación circular o barra radial.
- Cuando quede poco tiempo debe cambiar visualmente.
- Mostrar texto:
  “Tiempo restante del problema”

En /host:
- Mostrar cronómetro grande.
- Agregar controles:
  - Pausar problema
  - Reanudar problema
  - Saltar al siguiente problema
  - Reiniciar problema actual

==================================================
3. PRIMER EQUIPO EN TERMINAR
==================================================

Cuando el primer equipo termine un problema antes que los demás:

- Detectar automáticamente cuál fue el primer equipo que terminó el problema.
- Mostrar una alerta visual en /screen:
  “¡Primer equipo en terminar!”
  “Equipo: [nombre del equipo]”
- Mostrar su avatar.
- Mostrar una imagen/ícono de alarma.
- Agregar animación llamativa tipo:
  - campana
  - alarma
  - flash
  - confetti pequeño
  - rebote de la tarjeta del equipo

IMPORTANTE:
- Esta alerta aparece solo cuando el primer equipo termina el problema.
- Los otros equipos NO se bloquean.
- Los demás equipos pueden seguir jugando con el tiempo restante.
- Si el tiempo termina y nadie terminó antes, no mostrar alerta de primer equipo.

En /host:
- También mostrar:
  “Primer equipo en terminar este problema: [equipo]”

==================================================
4. TRANSICIÓN ENTRE PROBLEMAS
==================================================

Cuando termina un problema:
- Ya sea porque se acabó el tiempo o porque el host decide avanzar.
- Debe aparecer una pantalla de transición de 5 segundos antes del siguiente problema.

Configurar:
gameConfig.transitionTimeSeconds = 5

Durante esta transición:

En /screen:
- Mostrar contador grande:
  “Siguiente problema en 5… 4… 3… 2… 1…”
- Mostrar el nombre del siguiente problema.
- Mostrar una animación temática del problema que viene.

En /play:
- Mostrar pantalla de espera:
  “Prepárate para el siguiente problema”
  “Siguiente: [nombre del problema]”
  Contador de 5 segundos.

En /host:
- Mostrar estado:
  “Transición al siguiente problema”
  Contador de 5 segundos.
- Botón para saltar transición.

==================================================
5. ANIMACIONES TEMÁTICAS ANTES DE CADA PROBLEMA
==================================================

Quiero que antes de iniciar cada problema aparezca una animación o imagen dinámica tipo preámbulo.

Ejemplos:
- Energía: rayo, apagón, luces encendiéndose, torre eléctrica.
- Residuos: bolsa de basura cayendo, contenedor, reciclaje, basura acumulándose.
- Transporte: choque leve animado, semáforo cambiando, tráfico, bocinazo visual.
- Burocracia: papeles volando, sello de trámite, fila de personas, carpetas acumuladas.

Estas animaciones se mostrarán principalmente en:
- /screen durante el contador de transición.
- /play como introducción breve al problema.
- /host como vista pequeña opcional.

Preparar estructura para assets:

public/assets/game/animations/
  energia/
    intro-animation.png
    countdown-animation.png
    alert-animation.png

  residuos/
    intro-animation.png
    countdown-animation.png
    alert-animation.png

  transporte/
    intro-animation.png
    countdown-animation.png
    alert-animation.png

  burocracia/
    intro-animation.png
    countdown-animation.png
    alert-animation.png

También preparar soporte para formatos:
- .png
- .gif
- .webp
- .mp4 opcional si es posible

Si no existe el archivo, mostrar fallback animado con CSS:
- Energía: rayo animado
- Residuos: bolsa o ícono de basura rebotando
- Transporte: semáforo parpadeando
- Burocracia: papeles flotando

Crear componente:
ProblemCountdownAnimation

Props:
- problemId
- problemTitle
- secondsRemaining
- animationSrc
- fallbackIcon
- themeColor

==================================================
6. SONIDOS POR PROBLEMA SOLO EN HOST
==================================================

Quiero agregar ambientación sonora por problema, pero SOLO debe reproducirse desde /host.

Motivo:
Solo la computadora del host estará conectada al parlante del evento. No quiero que cada celular reproduzca sonido.

Reglas:
- /play NO reproduce sonidos.
- /screen NO reproduce sonidos, salvo que se pueda desactivar fácilmente. Por defecto, sin sonido.
- /host reproduce sonidos de ambiente y alertas.

Cada problema debe tener un sonido de ambiente:
- Energía: sonido de electricidad, tensión, ciudad nocturna.
- Residuos: ambiente urbano, camión de basura, limpieza.
- Transporte: tráfico, bocinas suaves, ciudad.
- Burocracia: oficina, papeles, murmullos, sellos.

También sonidos globales:
- inicio de partida
- inicio de problema
- últimos 10 segundos
- primer equipo en terminar
- transición de problema
- podio final

Preparar carpetas:

public/assets/game/sounds/
  global/
    game-start.mp3
    countdown-5s.mp3
    last-10-seconds.mp3
    first-team-finished.mp3
    podium.mp3
    click.mp3
    confirm.mp3

  problems/
    energia/
      ambient.mp3
      intro.mp3
      alert.mp3

    residuos/
      ambient.mp3
      intro.mp3
      alert.mp3

    transporte/
      ambient.mp3
      intro.mp3
      alert.mp3

    burocracia/
      ambient.mp3
      intro.mp3
      alert.mp3

Crear sistema de audio en Host:
- Componente HostAudioController
- Solo se monta en /host.
- Debe tener controles visibles:
  - Activar/desactivar sonido
  - Volumen general
  - Reproducir prueba de sonido
  - Parar sonido
- Guardar preferencia en localStorage.
- Volumen por defecto: 60%.
- Si un sonido no existe, no debe romper la app. Solo mostrar warning en consola.

Comportamiento:
- Al iniciar partida: reproducir game-start.mp3
- Al iniciar cada problema: reproducir intro.mp3 del problema.
- Durante el problema: reproducir ambient.mp3 en loop suave.
- Cuando queden 10 segundos: reproducir last-10-seconds.mp3
- Cuando primer equipo termina: reproducir first-team-finished.mp3
- En transición: reproducir countdown-5s.mp3
- En podio final: reproducir podium.mp3

IMPORTANTE:
- No reproducir múltiples audios encima sin control.
- El audio ambiente debe detenerse cuando cambia el problema.
- El audio ambiente debe pausarse si el host pausa el juego.
- El audio debe reanudarse cuando el host reanuda.
- Debe haber botón “Silenciar todo”.

==================================================
7. AVATARES AUTOMÁTICOS PARA EVITAR REPETICIONES
==================================================

Actualmente los equipos pueden elegir avatar. Ahora quiero que el avatar se asigne automáticamente para evitar repeticiones.

Nuevo comportamiento:
- El jugador solo escribe el nombre del equipo.
- Al unirse, el sistema asigna automáticamente un avatar disponible.
- No mostrar selector manual de avatar.
- El sistema debe elegir de la lista de avatares disponibles:
  - jaguar
  - tucan
  - capibara
  - mono
  - paraba
  - perezoso
  - zorro
  - tatu

Reglas:
- No repetir avatar mientras existan avatares libres.
- Si hay más equipos que avatares, recién ahí permitir repetición.
- Como el máximo de equipos es 5 y hay 8 avatares, no debería repetirse.
- Mostrar el avatar asignado después de unirse.
- En el lobby, mostrar:
  - Nombre del equipo
  - Avatar asignado
  - Color asignado

Actualizar lógica de team:join:
- El cliente manda solo teamName.
- El servidor asigna:
  - avatarId
  - avatarName
  - avatarImage
  - avatarColor

Eliminar o desactivar AvatarPicker si ya no se usa, pero no borrar el componente si puede servir después. Se puede dejar como componente no utilizado o comentado en README.

==================================================
8. NUEVO ESTADO DE JUEGO
==================================================

Actualizar gameState para soportar:

status:
- LOBBY
- PROBLEM_INTRO
- PLAYING_PROBLEM
- PROBLEM_FINISHED
- TRANSITION
- FINISHED
- PAUSED

Agregar:
- currentProblemIndex
- currentProblemStartedAt
- currentProblemEndsAt
- problemRemainingSeconds
- transitionRemainingSeconds
- firstFinishedTeamByProblem
- problemResults
- isAudioEnabledHostOnly

Cada equipo debe tener:
- currentProblemIndex
- currentPhaseIndex
- finishedCurrentProblem
- finishedCurrentProblemAt
- finishedAllProblems
- avatarId
- avatarName
- avatarImage
- avatarColor

==================================================
9. SOCKET EVENTS NUEVOS O ACTUALIZADOS
==================================================

Agregar o actualizar eventos:

Cliente a servidor:
- team:join
- problem:phase-confirm
- problem:finish
- host:start-game
- host:pause
- host:resume
- host:skip-transition
- host:next-problem
- host:reset-game

Servidor a cliente:
- state:update
- timer:problem-update
- timer:transition-update
- problem:intro
- problem:started
- problem:first-team-finished
- problem:finished
- transition:started
- transition:ended
- game:finished
- audio:host-cue

IMPORTANTE:
El evento audio:host-cue solo debe ser usado por /host para reproducir sonidos.
Los clientes /play y /screen deben ignorarlo.

==================================================
10. COMPONENTES NUEVOS O A MODIFICAR
==================================================

Crear/modificar:

TimerBig.tsx
- Cronómetro grande.
- Modo normal, warning y danger.
- Animación cuando queda poco tiempo.

ProblemTransitionScreen.tsx
- Muestra siguiente problema.
- Contador de 5 segundos.
- Animación temática.

FirstFinishedAlert.tsx
- Alerta de primer equipo en terminar.
- Muestra avatar del equipo.
- Muestra alarma visual.
- Animación fuerte pero elegante.

HostAudioController.tsx
- Control de audio solo para host.
- Volumen.
- Mute.
- Test sound.
- Stop all.

ProblemAudioManager.ts
- Utilidades para reproducir sonidos.
- Cargar audio con fallback.
- Controlar loops.
- Detener audio anterior.

AutoAvatarService.ts
- Asignar avatar automático.
- Evitar repetidos.

ProblemCountdownAnimation.tsx
- Animación visual del problema entrante.
- Fallback CSS si no hay imagen/gif.

==================================================
11. CARPETAS NUEVAS A CREAR
==================================================

Crear esta estructura aunque esté vacía:

public/assets/game/sounds/
  global/
  problems/
    energia/
    residuos/
    transporte/
    burocracia/

public/assets/game/animations/
  energia/
  residuos/
  transporte/
  burocracia/

public/assets/game/alerts/
  alarm.png
  first-team.png
  warning.png

public/assets/game/countdowns/
  energia-countdown.png
  residuos-countdown.png
  transporte-countdown.png
  burocracia-countdown.png

public/assets/game/effects/
  lightning.png
  trash-bag.png
  car-crash.png
  papers.png
  stamp.png
  siren.png

README:
Agregar una sección explicando estas carpetas:
- dónde poner sonidos
- nombres exactos esperados
- formatos recomendados
- qué sonidos se reproducen en cada momento
- dónde poner animaciones de transición
- qué pasa si faltan assets

==================================================
12. COMPORTAMIENTO COMPLETO DEL NUEVO FLUJO
==================================================

Flujo actualizado:

1. Equipos entran a /play.
2. Escriben nombre del equipo.
3. El servidor les asigna avatar automático.
4. Entran al lobby.
5. Host inicia partida.
6. Aparece introducción del problema 1.
7. Aparece contador/preámbulo visual del problema.
8. Empieza el problema con cronómetro de 2 minutos.
9. Equipos resuelven las 3 fases.
10. Si un equipo termina primero:
    - Se muestra alerta visual en /screen.
    - Se reproduce sonido en /host.
    - Los demás siguen jugando.
11. Al llegar a 0:
    - Se bloquea el problema.
    - Se guardan respuestas.
    - Se calculan resultados del problema.
12. Aparece transición de 5 segundos:
    “Siguiente problema en…”
13. Inicia el siguiente problema.
14. Repetir hasta terminar los 4 problemas.
15. Mostrar podio final.

==================================================
13. DISEÑO VISUAL
==================================================

Mantener estilo:
- Kahoot + simulador urbano + dashboard educativo.
- Grande, dinámico y claro.
- El cronómetro debe ser protagonista.
- Las transiciones deben sentirse como mini escenas.
- La alerta del primer equipo debe sentirse emocionante.

No sobrecargar:
- Las animaciones deben mejorar la experiencia, no tapar la información.
- En /play priorizar claridad.
- En /screen priorizar espectáculo visual.
- En /host priorizar control y sonido.

==================================================
14. ENTREGABLE
==================================================

Al finalizar quiero:
- Código funcional.
- Nuevos componentes creados.
- Cronómetro por problema funcionando.
- Transición de 5 segundos funcionando.
- Alerta de primer equipo funcionando.
- Sonido solo en /host preparado.
- Avatares automáticos sin repetirse.
- Carpetas de sonidos, animaciones, alertas y efectos creadas.
- README actualizado.
- Fallbacks visuales si faltan imágenes/sonidos.
- Nada debe romperse si todavía no agregué los assets reales.