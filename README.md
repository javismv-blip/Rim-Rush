# Rim Rush | Rising Stars

A mobile basketball game for one player against the computer. Play full-court 5-on-5, build a rookie, or run a franchise. The game uses 30 NBA franchise names and 12 original clubs. Players, team ratings and artwork are fictional. This independent project has no NBA affiliation.

Download the [project ZIP](https://github.com/javismv-blip/Rim-Rush/archive/refs/heads/main.zip), extract it and open index.html in a modern browser. For reliable saves, serve the directory over HTTP and use the same browser and address each time.

## First possession

Drag anywhere on the movement half of the screen. Push to the edge to sprint. Follow the attack arrow and hold Shoot until the indicator reaches the target. Release to shoot. On defense, stay in front of the ball and time Block for the release.

| Touch | Keyboard | Action |
| --- | --- | --- |
| Stick | WASD or arrows | Move |
| Shoot / Block | Space | Shoot or contest |
| Pass / Switch | E | Aim with the stick |
| Cross / Steal | Q | Beat the defender or reach in |
| Post | F | Back down a defender |
| Lob | R | Find a finisher near the rim |
| Power percentage | G | Activate at 100% |

For a post fade, tap Post, swipe left from Cross and shoot within 1.6 seconds. Swipe up instead for a hook. See **Game room → Move list** for more combinations and controller bindings.

## Game room

- **Settings** has seven cameras, ten meter options including Off, shot timing, arc, graphics, sound and frame rate targets. Use Pause to adjust controls. Actual frame rate, vibration, announcer voices and controller support depend on the browser and device.
- **Simulation** applies at the next timed game or playoff run. It adds 24/14-second clocks, backcourt and key limits, team fouls and five-minute overtime. Officiating is simplified.
- **Modes** includes 21 formats. Try a one-on-one, a dunk contest, a clutch comeback or Coach mode. In HORSE the CPU attempts a simulated shot each round. Whoever misses while the other scores gets a letter.
- **Front office** runs a separate franchise simulation with a fantasy draft, rotation, salary limits, injuries, trades and postseason. **League** lists rosters and power rankings.
- **Game report** in the match menu includes a shot map and recent highlights. Save clip records the replay canvas without sound when the browser supports recording. Replays are temporary.

## My career

Choose **Game room → Career slots → New player** in an unused slot. Road to the draft has five playable showcases, a school choice and a draft interview. Direct to pros skips the showcases. Pick an 8, 29 or 82-game schedule. Win more than half your games for direct qualification. Choose longer playoff series for a best-of-seven challenge.

Finish games to earn fictional money and progress across 48 badges with six tiers. Some badges contribute shared category bonuses. Spend earnings on 31 attributes in Player lab. Measurements affect caps. Driving dunks require at least 78 and standing dunks require 80. Strength and positioning affect contact finishes.

Open **The Wire** for standings, awards, interviews, shot charts and special abilities. Test your max build in practice. At free agency, sign a new deal or retire to see your career retrospective. You can make a comeback later.

## Saves and tests

Three career slots and one interrupted match are stored locally. Pause before closing for a fresh checkpoint. Use **Game room → Resume** to recover it in the same career slot. Starting another match can replace the checkpoint. Leaving through the in-game menu abandons the game. Clearing site data erases progress. No account or cloud sync is required or enabled.

Run `node test.cjs` from this directory with Node 20 or newer. The harness loads game logic directly from the HTML. It covers 36 seeded matches, mode checks, progression, saves, playoff outcomes and drawing coordinates with a mock canvas. Touch feel, recording support and real-world performance require device testing.
