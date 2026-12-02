// --- Platno -----------------------------------------------------------------
const canvas = document.getElementById("game");

// --- Skupno stanje ----------------------------------------------------------
var world = {
	canvas,
	ctx: canvas.getContext("2d"),
	W: canvas.width,
	H: canvas.height,
	state: GAME_STATES.PLAYING,
	music: new Audio(BACKGROUND_MUSIC_SOURCE),
	musicMuted: false,
	// Igralca ustvari glavna datoteka game.js.
	player: null,
	enemies: [],
	bullets: [],
	walls: INITIAL_WALLS.map((wall) => ({ ...wall })),
	score: 0,
	wave: 0,
	scoreRecorded: false,
	door: null,
	healthPickup: null,
	// true = tipka je trenutno pritisnjena.
	keys: { w: false, a: false, s: false, d: false, shift: false },
	mouse: { x: 0, y: 0 },
};

world.music.loop = BACKGROUND_MUSIC_LOOP;
world.music.volume = BACKGROUND_MUSIC_VOLUME;

function generateRandomWalls() {
	const generatedWalls = [];
	const playerCenter = {
		x: world.W / 2 - PLAYER_SIZE / 2,
		y: world.H / 2 - PLAYER_SIZE / 2,
		w: PLAYER_SIZE,
		h: PLAYER_SIZE,
	};
	const playerSafeZone = {
		x: playerCenter.x - WALL_PLAYER_CLEARANCE,
		y: playerCenter.y - WALL_PLAYER_CLEARANCE,
		w: playerCenter.w + WALL_PLAYER_CLEARANCE * 2,
		h: playerCenter.h + WALL_PLAYER_CLEARANCE * 2,
	};
	const door = {
		x: world.W - DOOR_WIDTH,
		y: (world.H - DOOR_HEIGHT) / 2,
		w: DOOR_WIDTH,
		h: DOOR_HEIGHT,
	};

	for (
		let attempt = 0;
		attempt < WALL_GENERATION_ATTEMPTS &&
		generatedWalls.length < WALL_GENERATION_COUNT;
		attempt++
	) {
		const horizontal = Math.random() < 0.5;
		const wall = horizontal
			? {
					w:
						WALL_HORIZONTAL_MIN_WIDTH +
						Math.random() *
							(WALL_HORIZONTAL_MAX_WIDTH - WALL_HORIZONTAL_MIN_WIDTH),
					h: WALL_HORIZONTAL_HEIGHT,
				}
			: {
					w: WALL_VERTICAL_WIDTH,
					h:
						WALL_VERTICAL_MIN_HEIGHT +
						Math.random() *
							(WALL_VERTICAL_MAX_HEIGHT - WALL_VERTICAL_MIN_HEIGHT),
				};
		wall.x =
			WALL_GENERATION_PADDING +
			Math.random() *
				Math.max(0, world.W - wall.w - WALL_GENERATION_PADDING * 2);
		wall.y =
			WALL_GENERATION_PADDING +
			Math.random() *
				Math.max(0, world.H - wall.h - WALL_GENERATION_PADDING * 2);

		const blocked =
			aabbOverlap(wall, playerSafeZone) ||
			aabbOverlap(wall, door) ||
			generatedWalls.some((existing) => aabbOverlap(wall, existing));

		if (!blocked) generatedWalls.push(wall);
	}

	return generatedWalls;
}
