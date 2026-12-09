# Blacksmith Bellows: The Gearbound Bridges

A blacksmith-themed mechanical puzzle game built with HTML5, CSS3, modern
JavaScript, and the HTML5 Canvas API. Calibrate narrow bridges, synchronize
coupled gears, and guide multiple rolling marbles through interconnected
routes. The five chambers run entirely in the browser with no backend or
runtime dependencies.

## Run locally

Open `index.html` in a modern browser. You can also serve the folder with any
static file server. Progress and best scores are saved in the browser's
`localStorage`.

The title screen provides **Start game**, **Level selection**,
**Instructions**, and **Exit**. The Exit screen explains how to close the tab;
browsers do not allow a page to close a tab it did not open.

## How to play

1. Select an unlocked chamber and choose a bridge or gear train.
2. Use the screw-thimble controls for five-degree turns, then use the
   micrometer's **−1° / +1°** controls for fine adjustment. **A / D** or the
   arrow keys also turn the selected component; you can select and drag a
   bridge or gear train on the canvas.
3. Align every bridge and gear system to the chamber's displayed tolerance.
   The release control unlocks only after all systems are calibrated.
4. Release the marbles with the button or **Space**. Watch the timer, timed
   drafts, and moving gates; every marble must reach the exit. Use **R** to
   restart instantly and **Esc** to pause.

Complete a chamber to unlock the next one. Completed chambers and each
chamber's best score are saved locally and shown in level selection.

Calibrated bridges and gear systems glow green; systems that still need
adjustment remain bronze. The final Master Blacksmith chamber tightens the
alignment tolerance to a quarter degree.

Marbles roll with slope-based acceleration and friction. Substepped movement
keeps them on each bridge segment; moving gates stop them on collision, and
charcoal gusts push them backward. The countdown ends in a retryable game-over
screen if time expires.

Charcoal drafts warn before each timed gust, then push marbles on exposed
bridges. Draft timing pauses with the game and restarts with each chamber.
Sound effects and synthesized ambient music start after gameplay begins and
can be muted with the in-game sound control.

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
gear arrangement. Animated furnace glow, smoke, gears, rolling marbles, and
draft markers are drawn at runtime on Canvas, so no external assets or network
access are required.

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

Level 5, **The Master Blacksmith**, is the final room. Five puzzle nodes link
eleven bridges and four coupled gear trains to a final master mechanism. Four
marbles travel four routes through timed drafts and moving gates. All sixteen
systems must be aligned to within a quarter degree; completing every route
displays the final victory screen.

Neighboring gears turn in opposite directions according to their tooth ratios.
Each train has a shared alignment target, and the HUD reports synchronization
progress. The final mechanism is included in the release interlock alongside
every bridge and gear train.

## GitHub Pages

The game is a static site and requires no build step. To publish from GitHub,
open the repository's **Settings → Pages**, choose **Deploy from a branch**,
select the branch containing the game and the repository root (`/`), then save.
GitHub Pages serves `index.html` and its relative `style.css` and `script.js`
references directly.

## Browser support

Use a current browser with Canvas 2D, ES6 classes, Pointer Events, Web Audio,
and `localStorage` support. Audio can be muted if Web Audio is unavailable.
