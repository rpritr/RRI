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

var walls = [
	{ x: 100, y: 100, w: 200, h: 24 },
	{ x: 450, y: 80, w: 24, h: 160 },
	{ x: 500, y: 300, w: 100, h: 20 },
];
