let lastTime = 0;
function createDoor() {
	world.door = {
		x: world.W - DOOR_WIDTH,
		y: (world.H - DOOR_HEIGHT) / 2,
		w: DOOR_WIDTH,
		h: DOOR_HEIGHT,
	};
}

function enterNextLevel() {
	world.door = null;
	world.healthPickup = null;
	world.bullets.length = 0;
	world.walls = generateRandomWalls();

	world.player.x = world.W / 2 - world.player.w / 2;
	world.player.y = world.H / 2 - world.player.h / 2;
	spawnWave(world.wave + 1);
}

function resetGame() {
	world.player = createPlayer();
	world.enemies = [];
	world.wave = 0;
	world.door = null;
	world.healthPickup = null;
	world.walls = INITIAL_WALLS.map((wall) => ({ ...wall }));
	spawnWave(1);
	world.bullets.length = 0;
	world.score = 0;
	world.scoreRecorded = false;
	world.keys = { ...INITIAL_KEYS };
	world.state = GAME_STATES.PLAYING;
	lastTime = 0;
}

resetGame();
renderSessionScores();
bindInput();

window.addEventListener("keydown", (event) => {
	if (event.key.toLowerCase() === KEY_BINDINGS.restart && !event.repeat) {
		resetGame();
	}
});

// Main loop uses delta time to keep movement consistent across frame rates.
function update(timestamp) {
	if (!lastTime) lastTime = timestamp;

	let dt = (timestamp - lastTime) / 1000;
	lastTime = timestamp;
	dt = Math.min(dt, GAME_LOOP_MAX_DELTA);

	if (world.state === GAME_STATES.PLAYING) {
		updatePlayer(dt);
		if (world.state === GAME_STATES.PLAYING) {
			updateEnemies(dt);
			updateBullets(dt);
			// Start the next wave only after every enemy in the current wave is removed.
			if (world.enemies.length === 0) {
				if (world.wave % DOOR_WAVE_INTERVAL === 0 && world.door === null) {
					createDoor();
				} else if (world.door === null) {
					spawnWave(world.wave + 1);
				}
			}
		}
	}
	draw();
	requestAnimationFrame(update);
}

requestAnimationFrame(update);
