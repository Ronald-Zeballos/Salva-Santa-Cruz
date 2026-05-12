# Salva Santa Cruz

Aplicación web local tipo Kahoot para decisiones estratégicas sobre problemas urbanos de Santa Cruz. Incluye frontend React/Vite, backend Node/Express/Socket.IO, estado en memoria, ranking en vivo, temporizador y tres rutas principales.

## Instalación

```bash
npm install
```

## Correr localmente

```bash
npm run dev
```

El frontend queda en `http://localhost:5175` y el backend en `http://localhost:3001`.

Si esos puertos están ocupados por otro proyecto, usa:

```bash
npm run dev:alt
```

En ese modo alternativo:

- Frontend: `http://localhost:5176`
- Backend: `http://localhost:3002`

## Correr dos salas separadas

Puedes correr dos salas independientes usando el mismo proyecto. Cada sala tiene su propio backend en memoria, así que equipos, tiempos y ranking no se mezclan.

Terminal 1:

```bash
npm run dev:sala1
```

Sala 1:

- Frontend: `http://localhost:5181`
- Backend: `http://localhost:3011`
- Play: `http://localhost:5181/play`
- Host: `http://localhost:5181/host`
- Screen: `http://localhost:5181/screen`

Terminal 2:

```bash
npm run dev:sala2
```

Sala 2:

- Frontend: `http://localhost:5182`
- Backend: `http://localhost:3012`
- Play: `http://localhost:5182/play`
- Host: `http://localhost:5182/host`
- Screen: `http://localhost:5182/screen`

Aliases disponibles:

```bash
npm run dev:alt1
npm run dev:alt2
```

Para entrar desde celulares en la misma red, cambia `localhost` por la IP de la computadora host, por ejemplo `http://192.168.0.13:5181/play`.

Rutas:

- `http://localhost:5175/play`: pantalla de equipos.
- `http://localhost:5175/host`: moderador/docente.
- `http://localhost:5175/screen`: pantalla para proyector.

## Entrar desde celulares o computadoras en la misma red

1. Ejecuta `npm run dev` en la computadora host.
2. Busca la IP local de esa computadora. En Windows puedes usar `ipconfig`.
3. Desde otro dispositivo conectado a la misma red entra a:

```text
http://IP-DEL-HOST:5175/play
http://IP-DEL-HOST:5175/screen
http://IP-DEL-HOST:5175/host
```

El host también tiene botones para copiar los enlaces de `Play` y `Screen`.

## Reiniciar la partida

Entra a `/host` y usa el botón `Reiniciar partida`. Esto borra equipos, decisiones, ranking y vuelve al lobby.

## Cambiar problemas, fases y decisiones

Edita [src/data/gameData.ts](</C:/Users/PC/OneDrive/Desktop/Salva Santa Cruz 2/src/data/gameData.ts>). Allí están:

- Título y subtítulo.
- Configuración general.
- Problemas.
- Fases.
- Decisiones.
- Costos, impacto social y cobertura.
- Temas visuales por problema.

## Cambiar el tiempo

En [src/data/gameData.ts](</C:/Users/PC/OneDrive/Desktop/Salva Santa Cruz 2/src/data/gameData.ts>) cambia:

```ts
problemTimeSeconds: 120,
transitionTimeSeconds: 5,
timerMode: "PER_PROBLEM"
```

El juego usa tiempo por problema: cada problema dura 2 minutos y luego aparece una transición de 5 segundos antes del siguiente.

## Flujo dinámico

- El host inicia la partida.
- Aparece un preámbulo visual del problema.
- El problema corre durante `problemTimeSeconds`.
- Cada equipo resuelve sus 3 fases.
- El primer equipo que termina un problema dispara una alerta visual en `/screen` y una señal de audio solo en `/host`.
- Al terminar el tiempo, se confirman automáticamente las selecciones del problema.
- Aparece transición de `transitionTimeSeconds`.
- El flujo se repite hasta el podio final.

## Audio del host

Solo `/host` reproduce sonidos. `/play` y `/screen` no reproducen audio.

Carpeta esperada:

```text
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
    energia/ambient.mp3, intro.mp3, alert.mp3
    residuos/ambient.mp3, intro.mp3, alert.mp3
    transporte/ambient.mp3, intro.mp3, alert.mp3
    burocracia/ambient.mp3, intro.mp3, alert.mp3
```

Si un sonido no existe, la app no se rompe; solo aparece un aviso en consola. En `/host` hay controles para activar/desactivar sonido, volumen, prueba y silenciar todo.

## Assets visuales

La app está preparada para leer imágenes locales desde `public/assets/game/`. No usa URLs externas. Si una imagen no existe, se muestra un fallback visual con gradiente, icono y texto.

Estructura esperada:

```text
public/assets/game/
  backgrounds/
    main-bg.png
    lobby-bg.png
    host-bg.png
    screen-bg.png
  problems/
    energia/intro.png, fase-1.png, fase-2.png, fase-3.png
    residuos/intro.png, fase-1.png, fase-2.png, fase-3.png
    transporte/intro.png, fase-1.png, fase-2.png, fase-3.png
    burocracia/intro.png, fase-1.png, fase-2.png, fase-3.png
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
  ui/
```

Tamaños recomendados:

- Fondos generales: `1920x1080`.
- Imágenes de problema y fase: `1600x900`.
- Avatares: `512x512` con fondo transparente.
- Decoraciones: `512x512` o `1024x1024` con fondo transparente.

Para cambiar rutas, edita [src/data/visualAssets.ts](</C:/Users/PC/OneDrive/Desktop/Salva Santa Cruz 2/src/data/visualAssets.ts>).

## Animaciones, alertas y efectos

La app también deja preparada esta estructura:

```text
public/assets/game/animations/
  energia/intro-animation.png, countdown-animation.png, alert-animation.png
  residuos/intro-animation.png, countdown-animation.png, alert-animation.png
  transporte/intro-animation.png, countdown-animation.png, alert-animation.png
  burocracia/intro-animation.png, countdown-animation.png, alert-animation.png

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
```

Formatos recomendados para animaciones: `.png`, `.gif`, `.webp`. Los videos `.mp4` se pueden agregar luego con un componente específico si se decide usarlos. Si faltan animaciones, se muestra un fallback CSS animado.

## Lógica principal

- Máximo 5 equipos.
- Nombres vacíos y duplicados bloqueados.
- Avatar automático al crear equipo, sin repetirse mientras haya avatares libres.
- No se pueden superar 100 créditos por problema.
- Las decisiones se pueden seleccionar y deseleccionar antes de confirmar fase.
- La fase confirmada queda bloqueada.
- Al acabarse el tiempo del problema, se confirma lo elegido y se pasa a transición.
- Ranking en vivo con desempates por puntaje, beneficio y costo.
