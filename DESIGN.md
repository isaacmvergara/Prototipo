---
name: 717 social creative
description: Estudio creativo independiente en Panamá, presentado como una cartelera editorial de bandas rojo y marfil.
colors:
  rojo: "#4C0304"
  vino: "#400000"
  marfil: "#F3E7DA"
  marfil-claro: "#F8F0E0"
  carbon: "#181008"
  taupe: "#A08078"
typography:
  display: "Anton (mayúsculas, condensada)"
  body: "Figtree 400–700"
---

# 717 social creative — dirección "Cartelera"

Reemplaza a "Escenario vertical" (copia en `_versiones/escenario-vertical/`) y a "Billete 717" (`_versiones/billete-717/`).

## Idea
Una cartelera impresa: bandas alternas de rojo profundo y marfil, titulares condensados en mayúsculas a gran escala y fotografía teñida de rojo. La marca firma con su propio nombre a todo el ancho de la pantalla.

## Color
- **Rojo #4C0304**: hero, portafolio, nosotros, cierre. Lleva viñeta y grano suave (`.surface-rojo`).
- **Vino #400000**: footer y menú (`.surface-vino`).
- **Marfil #F3E7DA**: secciones claras (`.surface-marfil`); los titulares van en rojo.
- **Marfil claro #F8F0E0**: texto y botones sobre rojo.
- **Carbón #181008**: texto sobre marfil. **Taupe #A08078**: detalles y estado activo sobre rojo/vino (solo texto grande).
- Texto secundario: mezcla del color de texto con el fondo (`--texto-2-claro`, `--texto-2-oscuro`), nunca gris.

## Tipografía
- `.giant`: palabra gigante que JS ajusta al ancho exacto de la columna (hero e interiores).
- `.display`: titulares de sección, Anton en mayúsculas, interlineado 0.94.
- `.lead-caps`: bajadas cortas en Anton.
- Cuerpo en Figtree; etiquetas en mayúsculas espaciadas (`.rule-row`, `.link-arrow`).

## Componentes
- Botón píldora con círculo de flecha (`.btn` + `.btn__dot`; variantes `--light`, `--dark/--rojo`, `--outline`, `--xl`).
- Filas numeradas con flecha circular (`.svc-row`, `.extra`), proceso en 4 columnas con barra de progreso (`[data-process]`).
- Carril de tarjetas de portafolio (`.rail`, `.work-card`), selector de servicios (`[data-plans]`), FAQ en acordeón, galería con filtros y visor.
- Header con navegación en píldoras; cambia de tono según la banda y se esconde al bajar. Menú a pantalla completa que se abre en círculo desde el botón.

## Movimiento
- Momento principal: la palabra gigante sube palabra por palabra mientras la foto se descubre con `clip-path`.
- Foto del hero con parallax de scroll y resorte del cursor; botón "Hablemos" magnético.
- Revelado con desenfoque al entrar; la foto de Nosotros se descubre de izquierda a derecha.
- Curvas: `--ease-out` (0.23,1,0.32,1), `--ease-in-out` (0.77,0,0.175,1). Respeta `prefers-reduced-motion`.

## Imágenes
Las fotos de Unsplash (hero, tarjetas de portafolio, Nosotros y tres servicios) son de ejemplo y están marcadas en el HTML con `IMAGEN DE EJEMPLO — REEMPLAZAR`. Por ahora no se usan videos.
