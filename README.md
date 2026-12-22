# Rim Rush | Mobile 5v5 Basketball Game

Choose from four fictional teams and 20 players. Control one player at a time, pass to take over the receiver and switch defenders when the other team has the ball.

## Play

[Download the game](https://github.com/javismv-blip/Rim-Rush/archive/refs/heads/main.zip), extract the ZIP and open `index.html` in a modern browser. No dependencies or remote assets. Records, sound and control preferences use local storage. Play in landscape to see more of the court.

## Controls
- Move with the joystick or WASD / arrow keys. Push to the edge for full speed.
- Shoot or block with the large button or Space. Hold and release in green for a timed shot, or tap for a quick attempt. Move left on a midrange shot for a fadeaway.
- E passes or switches. Aim with the stick or tap a teammate.
- Q crosses over or steals. Release the joystick to get defensive positioning help.
- Pause or Esc opens stats, last-basket replay, mirrored controls and audio settings.

## Formats
Race to 11 or 21, a three-minute game with sudden death, solo practice, City Cup against all three opponents, and a one-minute five-spot shooting challenge.

## Verification
Run `node test.cjs` in this directory with Node 20 or later. It runs 36 simulated games across three difficulty levels and checks individual mechanics against the actual inline game logic. The harness stubs UI and audio. Verify rendering and pointer interactions separately in a browser.
