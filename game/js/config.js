var GAME_STATES = {
	MENU: "MENU",
	PAUSED: "PAUSED",
	PLAYING: "PLAYING",
	GAME_OVER: "GAME_OVER",
};

var KEY_BINDINGS = {
	moveUp: "w",
	moveLeft: "a",
	moveDown: "s",
	moveRight: "d",
	sprint: "shift",
	pause: "p",
	mute: "m",
	fullscreen: "f",
	restart: "r",
};
var ARROW_KEY_MAPPINGS = {
	arrowup: KEY_BINDINGS.moveUp,
	arrowleft: KEY_BINDINGS.moveLeft,
	arrowdown: KEY_BINDINGS.moveDown,
	arrowright: KEY_BINDINGS.moveRight,
};

var PLAYER_SPEED = 220;
var PLAYER_SPRINT_MULTIPLIER = 1.6;
var PLAYER_SIZE = 32;
var PLAYER_COLOR = "#3b82f6";
var PLAYER_MAX_HP = 10;
var PLAYER_DAMAGE = 1;
var PLAYER_HURT_COOLDOWN = 1;
var PLAYER_WALK_FRAME_COUNT = 4;
var PLAYER_WALK_FRAME_DURATION = 0.12;
var PLAYER_SPRITE = "assets/player.png";
var PLAYER_SPRITE_FRAMES = {
	down: [
		{ x: 144, y: 86, w: 141, h: 203 },
		{ x: 362, y: 86, w: 141, h: 211 },
		{ x: 566, y: 87, w: 142, h: 203 },
		{ x: 768, y: 87, w: 141, h: 211 },
	],
	right: [
		{ x: 143, y: 338, w: 159, h: 185 },
		{ x: 349, y: 334, w: 158, h: 192 },
		{ x: 547, y: 335, w: 159, h: 185 },
		{ x: 746, y: 332, w: 159, h: 199 },
	],
	left: [
		{ x: 132, y: 554, w: 159, h: 185 },
		{ x: 334, y: 553, w: 158, h: 192 },
		{ x: 547, y: 555, w: 159, h: 185 },
		{ x: 735, y: 550, w: 160, h: 199 },
	],
	up: [
		{ x: 142, y: 756, w: 158, h: 185 },
		{ x: 339, y: 754, w: 158, h: 192 },
		{ x: 547, y: 758, w: 159, h: 185 },
		{ x: 736, y: 753, w: 158, h: 192 },
	],
};

var ENEMY_SIZE = 32;
var ENEMY_SPAWN_PADDING = ENEMY_SIZE * 2;
var ENEMY_WALK_FRAME_COUNT = 10;
var ENEMY_WALK_FRAME_DURATION = 0.1;
var ENEMY_WALKER_CHANCE = 2 / 3;
var ENEMY_TYPES = {
	walker: { speed: 70, hp: 5, color: "#22c55e" },
	runner: { speed: 140, hp: 2, color: "#f97316" },
};
var ENEMY_SPRITE_DIRECTORIES = { walker: "male", runner: "female" };

var BULLET_SPEED = 500;
var BULLET_SIZE = 6;
var SHOT_COOLDOWN = 0.25;
var MIN_SHOT_DISTANCE = 0.001;
var POINTS_PER_KILL = 10;

var HEALTH_PICKUP_SIZE = 24;
var HEALTH_PICKUP_AMOUNT = 3;
var HEALTH_PICKUP_WAVE_INTERVAL = 3;
var HEALTH_PICKUP_SPAWN_ATTEMPTS = 100;
var HEALTH_PICKUP_EDGE_PADDING = 40;
var HEALTH_PICKUP_CROSS_THICKNESS = 6;
var HEALTH_PICKUP_CROSS_PADDING = 5;

var DOOR_WIDTH = 32;
var DOOR_HEIGHT = 96;
var DOOR_WAVE_INTERVAL = 2;

var INITIAL_WALLS = [
	{ x: 100, y: 100, w: 200, h: 24 },
	{ x: 450, y: 80, w: 24, h: 160 },
	{ x: 500, y: 300, w: 100, h: 20 },
];
var WALL_GENERATION_COUNT = 6;
var WALL_GENERATION_ATTEMPTS = 40;
var WALL_GENERATION_PADDING = 70;
var WALL_PLAYER_CLEARANCE = 40;
var WALL_HORIZONTAL_MIN_WIDTH = 90;
var WALL_HORIZONTAL_MAX_WIDTH = 200;
var WALL_HORIZONTAL_HEIGHT = 20;
var WALL_VERTICAL_WIDTH = 20;
var WALL_VERTICAL_MIN_HEIGHT = 90;
var WALL_VERTICAL_MAX_HEIGHT = 200;

var SCOREBOARD_KEY = "survivalTheFinalWaveScores";
var SCOREBOARD_LIMIT = 5;
var GAME_LOOP_MAX_DELTA = 0.05;

var BACKGROUND_MUSIC_SOURCE = "assets/bg.mp3";
var BACKGROUND_MUSIC_VOLUME = 0.35;
var BACKGROUND_MUSIC_LOOP = true;
var BACKGROUND_TEXTURE_SOURCE = "assets/bg.jpg";
var WALL_TEXTURE_SOURCE = "assets/wall.jpg";
var WALL_TEXTURE_SCALE = 0.15;
var DOOR_TEXTURE_SOURCE = "assets/door.png";

var GAME_COLORS = {
	backgroundFallback: "#1a1d23",
	wallFallback: "#6b7280",
	doorFallback: "#facc15",
	healthPickup: "#22c55e",
	healthPickupMark: "#ffffff",
	enemyHealthBackground: "#ef4444",
	enemyHealthFill: "#22c55e",
	bullet: "#1e3a8a",
	damageFlash: "#ef4444",
	playerEye: "#93c5fd",
	overlay: "rgba(0, 0, 0, 0.65)",
	text: "#ffffff",
};

var ENEMY_HEALTH_BAR_WIDTH = 32;
var ENEMY_HEALTH_BAR_HEIGHT = 3;
var ENEMY_HEALTH_BAR_TOP_PADDING = 8;
var ENEMY_HEALTH_BAR_OFFSET = 5;
var ENEMY_HEALTH_BAR_GAP = 2;
var PLAYER_SPRITE_EYE_OFFSETS = [8, 18];
var PLAYER_SPRITE_EYE_SIZE = 6;
var GAME_OVER_TITLE_FONT_SIZE = 32;
var HUD_FONT_SIZE = 16;
var HUD_MARGIN = 12;
var HUD_HEALTH_BAR_WIDTH = 120;
var HUD_HEALTH_BAR_HEIGHT = 10;
var HUD_HEALTH_BAR_TOP = 32;
var HUD_TEXT_TOP = 24;
var HUD_WAVE_TEXT_TOP = 46;

var INITIAL_KEYS = {
	[KEY_BINDINGS.moveUp]: false,
	[KEY_BINDINGS.moveLeft]: false,
	[KEY_BINDINGS.moveDown]: false,
	[KEY_BINDINGS.moveRight]: false,
	[KEY_BINDINGS.sprint]: false,
};
