# Algoritmos, de 0 a 10

**Abrir la guía: https://ferpotenuclm.github.io/ALGORITMOS_DESIGN/**

Guía interactiva de Diseño de Algoritmos: lecciones desde cero, juegos y animaciones para cada algoritmo, un intérprete de Python en la propia página, vistas 3D y un simulador de exámenes que se corrige solo.

Todo es un único `index.html` sin dependencias ni servidor. El progreso se guarda en el navegador de quien lo usa.

## Modificarla

El código está en `src/`. Para volver a generar `index.html`:

```
node build.mjs
```

| Archivo | Contenido |
|---|---|
| `core.js`, `ui.js`, `gl.js` | controles, navegación, piezas de lección, motor 3D |
| `py.js` | intérprete de Python paso a paso |
| `algos.js` | algoritmos con sus pasos, usados por juegos y exámenes |
| `gen.js`, `exam.js` | generadores de preguntas, exámenes reales, simulador, tarjetas |
| `t0.js` a `t5.js` | lecciones de cada tema |
| `trabajos.js`, `trabajos2.js` | los 21 algoritmos de los trabajos teóricos |
| `lab.js` | Quoridor y Breakthrough contra un agente MCTS |

Tipografías incluidas: Bricolage Grotesque, Atkinson Hyperlegible Next y JetBrains Mono, con licencia SIL Open Font 1.1.

## Autoría

Proyecto de [@ferpotenUCLM](https://github.com/ferpotenUCLM), desarrollado con Claude.
