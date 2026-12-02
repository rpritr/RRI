// --- Platno -----------------------------------------------------------------
const canvas = document.getElementById("game");

// --- Skupno stanje ----------------------------------------------------------
var world = {
	canvas,
	ctx: canvas.getContext("2d"),
	W: canvas.width,
	H: canvas.height,
	state: GAME_STATES.PLAYING,
	// Igralca ustvari glavna datoteka game.js.
	player: null,
	enemies: [],
	bullets: [],
	score: 0,
	wave: 0,
	// true = tipka je trenutno pritisnjena.
	keys: { w: false, a: false, s: false, d: false, shift: false },
	mouse: { x: 0, y: 0 },
};
