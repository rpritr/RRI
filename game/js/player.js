// --- Igralec ---------------------------------------------------------------
function createPlayer() {
	return {
		x: world.W / 2 - PLAYER_SIZE / 2,
		y: world.H / 2 - PLAYER_SIZE / 2,
		w: PLAYER_SIZE,
		h: PLAYER_SIZE,
		hp: PLAYER_MAX_HP,
		maxHp: PLAYER_MAX_HP,
		hurtTimer: 0,
		speed: PLAYER_SPEED,
		color: PLAYER_COLOR,
		facing: "down",
		frame: 0,
		walkTimer: 0,
		enemyCollision: false,
		flashRed: false,
		shotTimer: 0,
	};
}

function damagePlayer() {
	const { player } = world;
	if (player.hurtTimer > 0) return;

	player.hp = Math.max(0, player.hp - PLAYER_DAMAGE);
	player.hurtTimer = PLAYER_HURT_COOLDOWN;
	player.flashRed = true;
	if (player.hp <= 0) {
		world.state = GAME_STATES.GAME_OVER;
		recordSessionScore();
	}
}

// --- Posodobitev igralca ----------------------------------------------------
/**
 * Premakne igralca glede na WASD in ga omeji na rob platna.
 * @param {number} dt - Čas od zadnjega frejma v sekundah.
 */
function updatePlayer(dt) {
	const { player, keys } = world;
	player.hurtTimer = Math.max(0, player.hurtTimer - dt);
	let dx = 0;
	let dy = 0;

	if (keys[KEY_BINDINGS.moveUp]) dy -= 1;
	if (keys[KEY_BINDINGS.moveDown]) dy += 1;
	if (keys[KEY_BINDINGS.moveLeft]) dx -= 1;
	if (keys[KEY_BINDINGS.moveRight]) dx += 1;

	if (dx !== 0 || dy !== 0) {
		if (Math.abs(dx) > Math.abs(dy)) {
			player.facing = dx > 0 ? "right" : "left";
		} else {
			player.facing = dy > 0 ? "down" : "up";
		}
		player.walkTimer =
			(player.walkTimer + dt) %
			(PLAYER_WALK_FRAME_DURATION * PLAYER_WALK_FRAME_COUNT);
		player.frame = Math.floor(player.walkTimer / PLAYER_WALK_FRAME_DURATION);
	} else {
		player.walkTimer = 0;
		player.frame = 0;
	}

	// Diagonalno premikanje: normaliziraj, da ni hitrejše.
	if (dx !== 0 || dy !== 0) {
		const length = Math.hypot(dx, dy);
		dx /= length;
		dy /= length;
	}

	const speedMultiplier = keys[KEY_BINDINGS.sprint]
		? PLAYER_SPRINT_MULTIPLIER
		: 1;
	const speed = player.speed * speedMultiplier;
	const hitEnemy = moveWithWalls(player, dx * speed * dt, dy * speed * dt);
	player.enemyCollision = hitEnemy;
	if (hitEnemy) damagePlayer();
	// Omejitev na platno (clamp).
	player.x = Math.max(0, Math.min(world.W - player.w, player.x));
	player.y = Math.max(0, Math.min(world.H - player.h, player.y));

	if (world.door && aabbOverlap(player, world.door)) {
		enterNextLevel();
	}

	if (
		world.healthPickup &&
		player.hp < player.maxHp &&
		aabbOverlap(player, world.healthPickup)
	) {
		player.hp = Math.min(player.maxHp, player.hp + HEALTH_PICKUP_AMOUNT);
		world.healthPickup = null;
	}
}
