---
name: nexus-arena-brand
description: Identidad visual de NEXUS ARENA, la liga de videojuegos entre amigos (colores, tipografía, logo, formas, rarezas y tono). Úsala al crear o cambiar cualquier pieza de Nexus Arena, como páginas del sitio, componentes, presentaciones, banners, avisos o imágenes. No la uses para otros proyectos.
---

# Marca NEXUS ARENA

HUD de videojuego sobre fondo casi negro: ámbar como protagonista, cian como energía, tipografía monoespaciada y cortes diagonales. Atmósfera de arena mística y tecnológica; nunca de panel corporativo.

Recursos: `assets/tokens.css` (variables), `assets/logo-mark.svg` y `assets/icon-512.png`.
Si trabajas dentro del repositorio del sitio, sus hojas de estilo mandan (`nx/ds.css`, `nx/skin.css`): reutiliza sus variables y, si difieren de esta guía, sigue el código y avisa.

## Colores

| Uso | Variable | Hex |
|---|---|---|
| Fondo | `--bg` | `#0b0d10` |
| Panel / panel profundo | `--p1` / `--p2` | `#1c2228` / `#14191d` |
| Bordes | `--line` | `#343c43` |
| Texto | `--txt` | `#eef0ec` |
| Texto secundario | `--muted` | `#a3adb5` |
| Principal: acción, selección, énfasis | `--amber` | `#ffc266` |
| Texto sobre ámbar | `--amber-ink` | `#1a1306` |
| Energía, foco, información | `--cyan` | `#73dbe4` |
| Apoyo, éxito | `--teal` | `#4fd6b8` |
| Peligro, cierre | `--red` | `#ff7772` |

- El tema es siempre oscuro. Los colores de acento no se leen sobre blanco (contraste menor de 3:1): en una pieza impresa o clara, ponlos sobre un bloque oscuro.
- Ámbar domina y cian acompaña. Una sola acción principal en ámbar por vista.
- Sobre ámbar, el texto va en `--amber-ink`, nunca en blanco.

### Colores con significado

No los uses como decoración: el jugador los lee como información.

- **Rarezas:** Común `#a3adb5`, Rara `#5aa9ff`, Épica `#b57bff`, Nexus `#ffc266`, Anomalía y Reliquia `#ff5c8a`.
- **Medallas:** Bronce `#cd8f5a`, Plata `#c9d1d8`, Oro `#ffc266`, Platino `#9fe7ef`.
- Acompaña siempre el color con el nombre de la rareza o medalla.

### Temporadas

Cada temporada puede teñir la atmósfera (fondo, niebla, partículas). No cambian el logo, los colores de rareza y medalla ni la tipografía. Los especiales con identidad propia, como GOTY, son la excepción y no sirven de modelo para lo demás.

## Tipografía

- **Space Mono 700:** títulos, logo, cifras y contadores. Títulos en mayúsculas con `letter-spacing` de `-.02em` a `-.06em`.
- **Space Mono 400:** microtexto de HUD.
- **Fira Sans 400/500:** textos. Tamaño base 15px, interlineado 1.4.
- **Fira Sans 700/800:** etiquetas y botones, de 10 a 11px, en mayúsculas con `letter-spacing` de `.14em` a `.22em`.
- Alternativas si faltan: Courier New y Arial.

## Logo

- **Símbolo:** rombo ámbar de solo contorno con un círculo cian centrado, ambos con brillo neón. Usa el SVG; no lo redibujes.
- **Nombre:** NEXUS en `--txt` y ARENA en `--amber`, Space Mono 700, mayúsculas. En una línea, o NEXUS sobre ARENA si el espacio es angosto.
- **Eslogan:** "Juega. Supera. Trasciende."
- **Descriptor:** "Friends Competitive Circuit", en Fira Sans 700, `--muted`, con mucho espaciado.
- Los colores del símbolo no cambian con ningún tema. No lo rellenes, deformes ni pongas sobre fondo claro.
- Deja libre alrededor al menos el diámetro del círculo.

## Formas y efectos

- **Botones:** paralelogramo inclinado hacia la derecha.
  `clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)`
- **Paneles:** degradado oscuro, borde de 1px, una esquina cortada y una marca ámbar de 22×2px arriba a la izquierda.
  `clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)`
- **Tarjetas inclinadas:** `skewX(var(--dsk))`, con el contenido enderezado mediante el ángulo contrario.
- **Esquinas:** rectas por defecto en botones, campos y ventanas; círculo solo para el núcleo, los anillos y los indicadores.
- **HUD:** líneas de 1px, escuadras ámbar en las esquinas y líneas de escaneo casi invisibles.
- **Brillo neón:** solo en el logo, la acción principal o lo que está en vivo. Si todo brilla, nada destaca.
- **Movimiento:** lento y ambiental (niebla, partículas, pulso de unos 4.5s). Respeta `prefers-reduced-motion`.
- **Foco de teclado:** contorno cian de 2px.
- **Pixel art:** `image-rendering:pixelated`, sin suavizar.

## Voz

Español, de tú, directa y con tono de juego: "Inicia sesión", "Acepta el reto". Frases cortas. Respeta los términos propios: Desafío Nexus, Retos, Reliquias, Medallas, Command Center, Temporada, Prestigio.

## Presentaciones e imágenes

Fondo `#0b0d10`, título en Space Mono y mayúsculas, texto en Fira Sans, un solo acento ámbar por diapositiva y el símbolo pequeño en una esquina. En gráficos usa ámbar, cian y teal; reserva los colores de rareza para datos de rareza.

## Antes de entregar

1. ¿Fondo oscuro y una sola acción ámbar?
2. ¿Títulos en Space Mono y texto en Fira Sans?
3. ¿Los colores de rareza y medalla solo indican eso?
4. ¿Logo sin alterar?
5. ¿Texto secundario legible y nada importante por debajo de 10px?
