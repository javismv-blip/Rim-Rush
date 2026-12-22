# Rim Rush | Career Edition

A mobile 5-on-5 basketball game with 30 NBA franchise names, four original clubs, fictional players and original artwork. This unofficial game has no NBA affiliation.

## Play

Download the [project ZIP](https://github.com/javismv-blip/Rim-Rush/archive/refs/heads/main.zip), extract it and open index.html in a modern browser. All artwork, sound and gameplay run locally with no dependencies. Landscape shows more of the court. Use the same browser and origin to keep your save.

## Career

Choose **My career**, draft your player, and sign the in-game contract. You can control the whole team or lock onto your rookie. Move off the ball and tap **Call** for a pass or **Cut** to get open.

- Win five of eight regular-season games to qualify. Win your conference semifinal and final, then win two games in the best-of-three Finals.
- After three games, choose a sponsorship. Before the playoffs, choose a training camp perk.
- Wins pay $125. Your player earns $20 per point, $15 per assist and $10 per rebound, steal or block. Coach challenges pay $75. Postseason milestones earn extra rewards. All money is fictional.
- Spend earnings on shooting, finishing, speed and defense, up to 99. Your balance, upgrades, rings and season history carry over.
- The browser saves completed games and purchases locally. Leaving a match forfeits its progress. Clearing browser data erases the save.

## Controls

Move with the joystick or WASD / arrows. Hold Shoot and release in green. The window changes with defense, distance, ratings and difficulty. Pull left at midrange to fade away. Tap for a quick shot.

| Action | Offense | Defense |
| --- | --- | --- |
| Space | Shoot | Block |
| E | Pass toward the stick | Switch |
| Q | Crossover | Steal |

Tap a teammate to pass or switch in whole-team mode. Pause or Esc opens stats, replay, hand preference and sound controls.

Quick games include races to 11 and 21, a timed game, practice, City Cup and 3PT Rush.

## Verification

Run `node test.cjs` in this directory with Node 20 or later. Tests use the game logic from the HTML, including 36 deterministic match simulations, qualification and elimination scenarios, saves, payouts, upgrades and control changes. Rendering and touch interactions require browser checks.
