// --- Platno -----------------------------------------------------------------
const canvas = document.getElementById("game");

// --- Skupno stanje ----------------------------------------------------------
var world = {
	canvas,
	ctx: canvas.getContext("2d"),
	W: canvas.width,
	H: canvas.height,
	state: GAME_STATES.PLAYING,
	music: new Audio("assets/bg.mp3"),
	musicMuted: false,
	// Igralca ustvari glavna datoteka game.js.
	player: null,
	enemies: [],
	bullets: [],
	score: 0,
	wave: 0,
	scoreRecorded: false,
	door: null,
	healthPickup: null,
	// true = tipka je trenutno pritisnjena.
	keys: { w: false, a: false, s: false, d: false, shift: false },
	mouse: { x: 0, y: 0 },
};

world.music.loop = true;
world.music.volume = 0.35;
