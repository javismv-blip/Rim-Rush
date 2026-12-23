# Rim Rush | Pro Season

A mobile 5-on-5 basketball game with 30 NBA franchise names, 12 original clubs, fictional players and original artwork. This unofficial game has no NBA affiliation.

## Play

Download the [project ZIP](https://github.com/javismv-blip/Rim-Rush/archive/refs/heads/main.zip), extract it and open index.html in a modern browser. All artwork, sound and gameplay run locally with no dependencies. Landscape shows more of the court. Use the same browser and origin to keep your save.

## Career

Choose **My career**, draft your player, and sign the in-game contract. You can control the whole team or lock onto your rookie. Move off the ball and tap **Call** for a pass or **Cut** to get open.

- Win five of eight regular-season games to qualify. Win your conference semifinal and final, then win two games in the best-of-three Finals.
- After three games, choose a sponsorship. Before the playoffs, choose a training camp perk.
- The starting salary is $50 per game. Wins pay another $125. Your player earns $20 per point, $15 per assist and $10 per rebound, steal or block. Coach challenges pay $75. Postseason milestones earn extra rewards. All money is fictional.
- Spend earnings on 16 attributes. Tap your measurements in Player lab to preview changes to your caps. Training above a new cap stays banked. Your balance, upgrades, rings and season history carry over.
- The browser saves completed games and purchases locally. Leaving a match forfeits its progress. Clearing browser data erases the save.

## Game day

Career uses 30 NBA team names. Quick play includes 12 extra clubs. Team strengths and all player ratings are fictional.

- Choose quarters from 45 seconds to 12 minutes. Ties add 30-second overtime periods. Tap TO while you have the ball to recover energy. You get two timeouts each half and one per overtime.
- Earn eight badges through made baskets, assists, ankle breakers, rebounds, blocks and steals. Finish the game to save progress. Tiers run from Bronze to Legend.
- Drive into the lane and start shooting near the rim with driving dunk at 78 or higher. For a standing dunk, stop near the rim with standing dunk at 80 or higher. Contact finishes also depend on strength and the defender. Select a signature package in the career hub.
- After three games you can request a trade once per regular season. Free agency opens after the season.
- Pause to substitute a teammate, adjust touch controls or choose a bar, arc, tower or ring meter. Release in green for the best timing, including on free throws.

The included build uses local browser storage. Optional Firebase account integration is inactive without a configured backend. Saves do not move automatically between different URLs or devices.

## Controls

Move with the joystick or WASD / arrows. Hold Shoot and release in green. The window changes with defense, distance, ratings and difficulty. Pull left at midrange to fade away. Tap for a quick shot.

| Action | Offense | Defense |
| --- | --- | --- |
| Space | Shoot | Block |
| E | Pass toward the stick | Switch |
| Q | Crossover | Steal |

Drag anywhere on the joystick half of the screen to move. Tap a teammate on the other half to pass or switch in whole-team mode. Pause or Esc opens stats, replay, hand preference and sound controls.

Quick games include races to 11 and 21, a four-quarter game, practice, City Cup and 3PT Rush.

## Verification

Run `node test.cjs` in this directory with Node 20 or later. Tests use the game logic from the HTML, including 36 deterministic match simulations, qualification and elimination scenarios, saves, payouts, upgrades and control changes. Rendering and touch interactions require browser checks.
