# cart353
Creative Computation III - Final Project

[View this project online](https://bbwinnie.github.io/cart353/)

## Project Introduction
Twinkle Twinkle is an interactive simulation game that explores anxiety, stress, personlaity, and coping strategies through the daily lives of five star-shaped characters.

Each Twinkle has a different personality and independently moves through a shared environments, where they study, work, socialize, rest, and experience different stressful or positive events.

Instead of directly controlling the characters, the player takes the role of an observer and helper. The player needs to understand each character's behavior, choose suitable coping strategies, and provide assistance when necessary.

The game includes 50 different events, 480 coping options, Five personalities, and personalized endings. The events and coping strategies are based on what i learned in PSYC 241 - Stress,Health, and Coping. All JSON content and visual assets were created with the assistance of ChatGPT.

The game uses several computational techniques, including Wave Function Collapse(WFC) Randomized Spanning Tree, Breadth-first Search (BFS), collision detection, basic motion simulation, particle systems, and autonomous character behavior.

Through this game, I want to explore how different people experience and respond to stress, and how anxiety, energy, and health influence each other. 

![start](./assets/screenshot/homePage.jpg)

## Concept & Inspiration
The inspiration for Twinkle Twinkle comes from my PSYC241 course - Stress,Health, and Coping that stress comes from both major life events and amll daily problems, and that people respond differently depending on their personalities and coping strategies.

I wanted tho explore these concepts through an interactive game. The five characters represent individual differences, while the player's limited control reflects the upredictability of real life.

The main message is that we cannot avoid all stress in life, but we can learn how to manage it, understand our own needs, and revognize when we need rest or support.

- [PSYC 241 — Coping Lecture Slides](./reference/Psychological%20Factors%20in%20Stress%20-%202016.pdf)

## How to Play
The game lasts three minutes. Your goal is to help the five Twinkles manage their anxiety, energy, and health.

- ** Observe: Pay attention to each Twinkle's behavior, status bars and speech bubbles.
- ** Click: Click on a Twinkle or its character tage when a major event occurs to choose a coping strategy.
- ** Choose: Select one of the four available coping options before the character leaves the room.
- ** Drag: When a Twinkle is exhausted or experiencing panic, drag it into the Rest Room to help it recover.
- ** Discover: Leran about each Twinkle's personality through its behavior and reactions. All personalities are revealed during the final minute.

At the end of the game, each Twinkle receives a personalized ending based on its final condition and coping history. Click Play Again to start a new game.

![start](./assets/screenshot/intro.png)
![start](./assets/screenshot/started.png)
![start](./assets/screenshot/epilogue.png)

## Game Mechanics

**Character System**
The five Twinkles have different personalities, initial conditions, activity perferences, and coping reactions.Each character has three main attributes: Anxiety, Energy, and Health.

**Movement & Room System**
- ** Characters independently visit rooms or wander around the corridors.
- ** Movement speed increases linearly with anxiety but decreases when energy is low. Walking itseld does not consume energy.
- ** Collisions produce different reactions depending on personality.
- ** Characters consume energy at different rates depending on their personality and room type.
- ** Regular room activities last 12 seconds, while rest lasts 15 seconds. Completing a coping choice allows characters to leave early.

**Event & Coping System**
The game contains 30 major events, 10 daily hassles, and 10 daily uplifts. Low energy increases sensitivity to major stressful events.

Each major event has 16 coping options across four categories: 

- ** Problem-focused Coping
- ** Emotion-focused Coping
- ** social Support
- ** Avoidance

One option is randomly selected from each category. Coping effects depend on personality. Avoidance provides immediate relief but has delayed negative effects.

The game partially pauses during coping selection, whil regular room timers continue.

**Panic & Recovery System**
Unresolved major events may trigger unhealth behaviors, with higher anxiety increasing the probability.

High anxiety causes panic and gradual health loss, while low energy causes exhaustion. Rest restores anxiety, energy, and health, with faster anxiety and health recovery when players provide assistance.

**Ending System**
Each character receives a personalized ending based on its personality, coping history, unhealthy behaviors, and final condition.

All numerical effects and probabilities are designed for gameplay rather than clinical accuray.

## Technical Implementation

### Wave Funcition Collapse(WFC)

**Implementation**
 I used Wave Function Collapse to generate a different map each time the game starts. 

 1. Initialize a 12*7 grid containing 84 cells.
 2. Create 16 tile types based on their four edges. Each edge is eigher open or closed.
 3. Give each cell a set of possible tiles.
 4. Select a cell with the lowest entropy(the fewest remaining possibilities).
 5. Randomly select one of its available tiles. 
 6. Update neighboring cells by removing incompatible tile options.
 7. Repeat the collapse and propagation process until the map is complete.

**Challenges & Solutions**
One of my first challenges was preventing corridors from opening outside the map. I solved this by adding boundary constraints. 

Another challenge was generating four functional rooms within the random map. I added room constraints to keep each room's interior connected while allowing a randomly selected entrance. However, even when all neighboring tiles matched correctly, some areas of the map could still be disconnected. To solve this problem, I introduced a randomized Spanning Tree before the final WfC generation.

**References**
- [Wave Function Collapse — JavaScript Implementation](https://github.com/kchapelier/wavefunctioncollapse)
- [Robert Heaton (2018) — The Wavefunction Collapse Algorithm Explained Very Clearly](https://robertheaton.com/2018/12/17/wavefunction-collapse-algorithm/)

### 2. Randomized Spanning Tree

**Implementation**
I used a randomized Spanning Tree to create a connected corridor network before running WFC.

1. Separate the 24 room cells for the 60 corridor cells.
2. Select the corridor cell outside the first room's entrance as the starting point. 
3. find all unvisited neighboring cells connected to the visited cells.
4. Randomly select one possible connection.
5. Keep the connecting edges open and mark the new cell as visited.
6. Repeat this process until all corridor cells are connected.
7. Connect the entrance of each room to the corridor network.
8. Run WFC using these required connections as additional constraints.

**Challenges & Solutions**
WFC only checks whether neighboring tiles match. It does not guarantee that the entire map is connected.

Initially, I tried to generate maps repeatedly and check their connectivity using BFS. However, this approach relied too much on randomness.

Instead, I used a randomized Spanning Tree to build a connected structure before running WFC. This allowed me to maintain map connectivity while preserving the randomness of the final layout.

**References**
- [Boris the Brave — Wave Function Collapse Tips and Tricks](https://www.boristhebrave.com/2020/02/08/wave-function-collapse-tips-and-tricks/)
- [Tessera — Quality, Performance and Debugging](https://www.boristhebrave.com/docs/tessera/6/articles/quality.html)

### 3. Randomized Spanning Tree
**Implementation**
I used Breadth-First Search(BFS) to check map connectivity and find the shortest path between a character's current position and its destination.

1. Select a starting cell and add it to a queue.
2. Check all reachable neighboring cells.
3. Add unvisited neighbors to the queue and mark them as visited.
4. Record the previous cell for each newly visited cell.
5. Repeat this process until the target cell is reached.
6. Trace the path backward from the destination to the starting cell.
7. Reverse the path and allow the character to follow it.

BFS is also used to check whether all 84 cells are reachable after map generation.

**Challenges & Solutions**
One challenge was that neighboring cells were not always connected, Even if they were next to each other on the grid.

To solve this problem, I adapted BFS to wrok with my WFC-generated map. Characters can only move between cells through connected open edges.
 
Another challenge was turning the search result into an actual movement path. I recorded the previous cell during the search and reconstructed the shortest path once the destination was found.

**References**

- [Red Blob Games — Introduction to the A* Algorithm (Breadth First Search section)](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
- [The Coding Train — Coding Challenge #68: Breadth-First Search](https://thecodingtrain.com/challenges/68-breadth-first-search)

### 4. Particle System - Starfield & Shooting Stars
**Implementation**

I created a particle system to generate an animated starfield and shootimg stars.

1. Randomly generate 150 stars with different positions, sizes, speeds, and animation phases.
2. Update each star's position in every animation frame.
3. Use a sine function to change the opacity of each star, creating a twinkle effect.
4. Reset stars to the opposite side when they move out side the canvas.
5. Generate a shooting star at a random position every five seconds when no shooting star is active.
6. Move the shooting star diagonally and use a linear gradient to create a fading tail.
7. Remove the shooting star when it leaves the canvas.

**Challenges & Solutions**
One challenge was making the stars blink independently rather than at the same time. I solved this by giving each star a random initial animation phase.

Another challenge was creating a natural-looking shooting star. Instead of using an animated image, I combined diagonal movement with a linear gradient to create a fading tail.

This particle system helps create a calm atmosphere and connects the visual design with the game's title, Twinkle Twinkle.

**References**
- [UsmanDevCraft — Grok Shooting Stars](https://github.com/UsmanDevCraft/grok-shooting-stars)

## Visual Design

I chose a pixel art style for the game. All visual assets, including character sprites, map tiles, room backgrounds, and event icons, were generated with the assistance of ChatGPT based on my design ideas.

I also used ChatGPT to help write and adjust the CSS for the game interface, including the layout, status bars, buttons, and pop-up windows.

## Developmwnt Log
| Date | Development Progress |
| --- | --- |
|September 30 - October 6,2026| Set up the basic HTML, CSS, JavaScript, and 2d Canvas enivronment. |
|October 7-13,2026| Created the first character and implemented basic character movement. |
|October 14-20,2026| Expanded the game from one character to five characters. |
|October 28- November 3,2026| Tested personality-based collision reactions, improved collision logic, connected anxiety levels to movement speed, and added character labels and a start button. |
|November 4-10,2026| created the event JSON file, implemented character clicking and the coping choice window, and connected player choices to anxiety changes. |
|November 11-17,2026| developmed different numerical eddects for coping choices. |
|November 18-24,2026| Studied the Wave Function Collapse(WFC) and Breadth-First Search(BFS) algorithms to understand procedural map generation and pathfinding. Designed and prepared visual assets, including map tiles, room backgrounds, characters, and event icons. |
|November 25-30,2026| Implemented WFC map generation, room constraints, BFS pathfinding, autonomous character behavior,personality based energy systems, daily and major events, coping strategies, avoidance effects, unhealthy behaviors, panic and recovery mechanisms, and character dragging. Integrated visual assets into the game. |
|December 1,2026| completed the UI, game timer, personalized epilogue, and restart function. Conducted repeated gameplay testing and balanced anxiety, energy consumption, movement speed, coping effects, room staying duration, collision reactions, and unhealthy behavior probabilities. Implemented the partial pause system and improved exhaustion feedback|


## Reflection
Through this project, I learned how to combine psychology with creative programming. Although learning WFC and BFS was challenging, I gained a better understading of how different algorithms can work together. I also realized that game development is not only about writing code, but also about testing, balancing, and expressing ideas through interaction. I am happy to see my original idea become a playable game.

