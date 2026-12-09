# Blacksmith Bellows: The Gearbound Bridges

A blacksmith-themed mechanical puzzle game built with HTML5, CSS3, modern
JavaScript, and the HTML5 Canvas API. Calibrate narrow bridges, synchronize
coupled gears, and guide a rolling marble to the end of each interconnected
route. The game runs entirely in the browser and needs no backend or runtime
dependencies.

## Run locally

Open `index.html` in a modern browser. You can also serve the folder with any
static file server. Progress and best scores are saved in the browser's
`localStorage`.

The title screen provides **Start game**, **Level selection**,
**Instructions**, and **Exit**. The Exit screen explains how to close the tab;
browsers do not allow a page to close a tab it did not open.

## How to play

1. Select an open chamber and choose a bridge or gear pair.
2. Use the screw-thimble controls for five-degree turns, then use the
   micrometer's **−1° / +1°** controls for fine adjustment. **A / D** or the
   arrow keys also turn the selected component; you can select and drag a
   bridge or gear pair on the canvas.
3. Align every bridge and puzzle ring to within half a degree. Gear rings
   rotate together with their connected gears and stop at their mechanical
   limits. The release control unlocks when all rings and the full route are
   calibrated.
4. Release the marble with the button or **Space**. Use **R** to restart and
   **Esc** to pause.

Complete a chamber to unlock the next one. Your best score for each chamber is
kept locally.

Calibrated bridges glow green; bridges that still need adjustment remain
bronze. A bridge is safe within half a degree of its route angle, and the
release control stays locked until every bridge and gear mechanism is safe.

The marble moves with gravity-driven velocity, rolling and air friction, and
substepped collision resolution against the route segments. Restarting a
chamber resets the marble's position, velocity, and rotation.

Charcoal drafts warn before each timed gust, then push the marble while it is
within range. Follow the animated warning and updraft markers, and use the
green safe zones along the route for shelter. Each 7.5-second cycle gives a
1.7-second warning before a 2.2-second gust. Draft timing pauses with the game
and restarts with each chamber.

## Project structure

```text
blacksmith-bellows/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    └── audio/
```

Each chamber has its own foundry wall, furnaces, iron pipework, and decorative
gear arrangement. Animated fire and drifting embers light the charcoal piles,
bronze and iron gears, and riveted metal tracks. The scene is drawn at runtime
on Canvas, so no external assets or network access are required.

## Cinder Maze and Ironworks

Level 3, **The Cinder Maze**, connects three puzzle nodes with narrow,
calibratable bridges and two coupled gear trains. Three marbles take different
routes through the maze. Timed charcoal drafts push marbles back on exposed
bridges; shelter at the nodes and choose the release timing carefully.

Level 4, **The Ironworks Challenge**, connects four puzzle nodes using eight
bridges, including rotating spans, and three coupled gear trains. Three routes
carry marbles past moving gates and timed drafts. Every bridge and gear train
must be calibrated within half a degree before the marbles can be released;
the chamber is complete only when all marbles reach the exit.

Coupled gears are connected in a gear train: neighboring gears turn in opposite
directions according to their tooth-count ratio. Each gear carries an animated
puzzle ring with a reference marker and alignment target. The ring alignment
readout shows progress, while mechanical stops prevent rotation beyond the
train's allowed range. Every ring must align and the train must remain
synchronized before a chamber is calibrated.

## Browser support

Use a current browser with Canvas 2D, ES6 classes, Pointer Events, and
`localStorage` support.
