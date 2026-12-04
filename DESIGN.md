---
name: 717 social creative
description: Estudio independiente de contenido orgánico en Panamá, presentado como un escenario de pantallas verticales.
colors:
  granate: "#8F1D1D"
  granate-deep: "#690608"
  oro: "#D4A373"
  oro-soft: "#E7C9A5"
  crema: "#F7F2EC"
  crema-2: "#EFE6DC"
  tinta: "#211C1A"
  tinta-2: "#2D2623"
  tinta-3: "#3A312D"
  on-granate-muted: "#ECC9BF"
  on-tinta-muted: "#C2B5AA"
  on-crema-muted: "#6B5A52"
typography:
  display: { fontFamily: "Bricolage Grotesque", fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.035em" }
  body: { fontFamily: "Figtree", fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.12rem)", lineHeight: 1.55 }
rounded:
  frame: 22px
  panel: 28px
  pill: 999px
motion:
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
  ease-in-out: "cubic-bezier(0.77, 0, 0.175, 1)"
  ease-drawer: "cubic-bezier(0.32, 0.72, 0, 1)"
---

# 717 social creative — Escenario vertical

La unidad de todo el sitio es el cuadro 9:16 (`.reel`): reels reales en marcos de esquinas 22px con barras de progreso tipo stories. El sitio se recorre como una sucesión de pantallas verticales sobre campos de color a sangre.

Comparte el sistema del sitio de Gaby (`../pagina web gaby`), con el contenido, el logo y los servicios de 717. La dirección anterior, "Billete 717", está guardada en `_versiones/billete-717/`.

## Superficies

Cada sección ocupa un campo de color completo y declara su tono con `data-tone`. El header cambia de color según la sección que tiene debajo.

| Clase | Fondo | Uso |
|---|---|---|
| `.surface-granate` | #8F1D1D | Hero, carril de reels, cabecera de servicios, servicios sueltos |
| `.surface-tinta` | #211C1A | Pasos (stories), preguntas frecuentes, portafolio, pie |
| `.surface-crema` | #F7F2EC | Quiénes somos, testimonios, selector de servicios, cierre |

## Reglas

- **Dorado solo donde se actúa:** REC, barras de progreso, pestaña activa, CTA principal de WhatsApp y respuesta abierta.
- **El trabajo primero:** cada sección muestra reels o fotos reales antes de explicar.
- **9:16 manda:** las piezas nuevas se presentan en marco vertical (`.reel`) o en la tira de fotos 4:5.
- **Todo camino termina en WhatsApp:** cada `[data-wa]` arma el enlace `wa.me` con un mensaje que nombra el servicio. El número está en `WA_NUMBER`, en `main.js`.
- **Orden real:** los números 1–4 solo aparecen en los pasos del proceso, porque ese orden existe.

## Componentes

- **Abanico del hero (`.fan`):** tres reels que se abren con el scroll y giran con resorte siguiendo el cursor.
- **Pasos tipo stories (`[data-stories]`):**
  - Cuatro pasos que avanzan solos cada 7,5 s.
  - Se navega tocando izquierda o derecha y se pausa manteniendo presionado.
  - La tarjeta crema cambia con un desenfoque.
- **Carril (`.rail`):** reels que se reproducen al pasar el cursor; en escritorio se arrastran.
- **Testimonios (`.voice`):** tarjeta crema con un mini cuadro 9:16 que asoma y el resultado en una píldora granate. **El contenido es de ejemplo y está marcado REEMPLAZAR.**
- **Preguntas frecuentes (`.faq`):** filas grandes con un círculo + que gira a ×. Solo una abierta a la vez.
- **Selector de servicios (`[data-plans]`):**
  - 8 servicios en dos grupos.
  - Cada panel tinta tiene un cuadro 9:16 al lado.
  - En móvil el selector pasa a una fila de chips fija arriba.
- **Servicios sueltos (`.extra`):** filas que se llenan de crema al pasar el cursor.
- **Galería y lightbox:** columnas con filtros de píldora deslizante y view transitions. El lightbox se navega con teclado y deslizando.

## Movimiento

- **Curvas y entradas:**
  - Ease-out fuerte en entradas.
  - Los reveals usan clip-path.
  - `scale(0.97)` al presionar.
- **Reproducción de videos:**
  - Se cargan al entrar en pantalla.
  - En escritorio se reproducen al pasar el cursor.
  - En pantallas táctiles se reproducen al quedar centrados.
- **Movimiento reducido:** se quitan transformaciones y bucles y se conservan los fundidos.
