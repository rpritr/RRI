// --- Stanja igre -----------------------------------------------------------
var GAME_STATES = {
	MENU: "MENU",
	PAUSED: "PAUSED",
	PLAYING: "PLAYING",
	GAME_OVER: "GAME_OVER",
};

// --- Nastavitve igralca -----------------------------------------------------
// Hitrost v pikslih na sekundo (delta-time).
var PLAYER_SPEED = 220;
// Množilnik hitrosti, ko je pritisnjen Shift.
var SPRINT_MULTIPLIER = 1.6;
var PLAYER_SIZE = 32;
// Modra barva igralca.
var PLAYER_COLOR = "#3b82f6";
var PLAYER_MAX_HP = 10;
var PLAYER_HURT_COOLDOWN = 1;

// Nastavitve sovražnikov.
var ENEMY_SIZE = 32;
var ENEMY_SPAWN_PADDING = ENEMY_SIZE * 2;
var ENEMY_TYPES = {
	walker: { speed: 70, hp: 5, color: "#22c55e" },
	runner: { speed: 140, hp: 2, color: "#f97316" },
};

// Hitrost projektila v pikslih na sekundo.
var BULLET_SPEED = 500;
var BULLET_SIZE = 6;
var POINTS_PER_KILL = 10;
var HEALTH_PICKUP_SIZE = 24;
var HEALTH_PICKUP_AMOUNT = 3;

var INITIAL_WALLS = [
	{ x: 100, y: 100, w: 200, h: 24 },
	{ x: 450, y: 80, w: 24, h: 160 },
	{ x: 500, y: 300, w: 100, h: 20 },
];

var walls = INITIAL_WALLS.map((wall) => ({ ...wall }));

function generateRandomWalls() {
	const generatedWalls = [];
	const playerCenter = {
		x: world.W / 2 - PLAYER_SIZE / 2,
		y: world.H / 2 - PLAYER_SIZE / 2,
		w: PLAYER_SIZE,
		h: PLAYER_SIZE,
	};

	for (let attempt = 0; attempt < 40 && generatedWalls.length < 6; attempt++) {
		const horizontal = Math.random() < 0.5;
		const wall = horizontal
			? { x: 70 + Math.random() * 560, y: 70 + Math.random() * 310, w: 90 + Math.random() * 110, h: 20 }
			: { x: 70 + Math.random() * 660, y: 70 + Math.random() * 250, w: 20, h: 90 + Math.random() * 110 };

		const tooCloseToCenter =
			aabbOverlap(wall, playerCenter) ||
			aabbOverlap(wall, { x: playerCenter.x - 40, y: playerCenter.y - 40, w: playerCenter.w + 80, h: playerCenter.h + 80 });
		const blocksDoor = aabbOverlap(wall, { x: world.W - 32, y: (world.H - 96) / 2, w: 32, h: 96 });
		const overlapsWall = generatedWalls.some((existing) => aabbOverlap(wall, existing));

		if (!tooCloseToCenter && !blocksDoor && !overlapsWall) {
			generatedWalls.push(wall);
		}
	}

	return generatedWalls;
}
