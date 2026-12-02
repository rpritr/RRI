/**
 * P16 — starter igra (teden 1)
 * HTML Canvas + vanilla JS, brez knjižnic.
 *
 * Cilj: igralec (moder pravokotnik) + WASD + zanka igre.
 * Teden 2+: tukaj dodamo sovražnika in trke.
 */
let lastTime = 0;
const SCOREBOARD_KEY = "survivalTheFinalWaveScores";
const SCOREBOARD_LIMIT = 5;

function getSessionScores() {
	try {
		const scores = JSON.parse(sessionStorage.getItem(SCOREBOARD_KEY));
		return Array.isArray(scores) ? scores : [];
	} catch (error) {
		console.error("Could not read the session scoreboard.", error);
		return [];
	}
}

function renderSessionScores() {
	const list = document.getElementById("scoreboard-list");
	if (!list) return;

	const scores = getSessionScores();
	list.replaceChildren();

	if (scores.length === 0) {
		const emptyItem = document.createElement("li");
		emptyItem.textContent = "No completed runs yet";
		list.appendChild(emptyItem);
		return;
	}

	scores.forEach((entry) => {
		const item = document.createElement("li");
		item.textContent = `${entry.score} points — Wave ${entry.wave}`;
		list.appendChild(item);
	});
}

function recordSessionScore() {
	if (world.scoreRecorded) return;
	world.scoreRecorded = true;

	const scores = getSessionScores();
	scores.push({ score: world.score, wave: world.wave });
	scores.sort((a, b) => b.score - a.score);

	try {
		sessionStorage.setItem(
			SCOREBOARD_KEY,
			JSON.stringify(scores.slice(0, SCOREBOARD_LIMIT)),
		);
	} catch (error) {
		console.error("Could not save the session scoreboard.", error);
	}

	renderSessionScores();
}

function createDoor() {
	const doorWidth = 32;
	const doorHeight = 96;
	world.door = {
		x: world.W - doorWidth,
		y: (world.H - doorHeight) / 2,
		w: doorWidth,
		h: doorHeight,
	};
}

function enterNextLevel() {
	world.door = null;
	world.healthPickup = null;
	world.bullets.length = 0;
	walls = generateRandomWalls();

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
	walls = INITIAL_WALLS.map((wall) => ({ ...wall }));
	spawnWave(1);
	world.bullets.length = 0;
	world.score = 0;
	world.scoreRecorded = false;
	world.keys = { w: false, a: false, s: false, d: false, shift: false };
	world.state = GAME_STATES.PLAYING;
	lastTime = 0;
}

resetGame();
renderSessionScores();
bindInput();

window.addEventListener("keydown", (event) => {
	if (event.key.toLowerCase() === "r" && !event.repeat) {
		resetGame();
	}
});

// --- Zanka igre (delta time) -------------------------------------------------
/**
 * Glavna zanka: requestAnimationFrame kliče to funkcijo vsak frejm.
 * @param {number} timestamp - Čas iz rAF v milisekundah.
 */
function update(timestamp) {
	// Prvi frejm: nastavi lastTime, da dt ni ogromen.
	if (!lastTime) lastTime = timestamp;

	// dt v sekundah; omejimo ga, da ob vrnitvi iz zavihka ne "skoči".
	let dt = (timestamp - lastTime) / 1000;
	lastTime = timestamp;
	dt = Math.min(dt, 0.05); // Največji skok ustreza približno 20 FPS.

	if (world.state === GAME_STATES.PLAYING) {
		updatePlayer(dt);
		if (world.state === GAME_STATES.PLAYING) {
			updateEnemies(dt);
			updateBullets(dt);
			// Start the next wave only after every enemy in the current wave is removed.
			if (world.enemies.length === 0) {
				if (world.wave % 2 === 0 && world.door === null) {
					createDoor();
				} else if (world.door === null) {
					spawnWave(world.wave + 1);
				}
			}
		}
	}
	// Kasneje (teden 4+): tukaj posodobiš tudi sovražnike.
	draw();
	requestAnimationFrame(update);
}

// --- Začetek ---------------------------------------------------------------
requestAnimationFrame(update);
