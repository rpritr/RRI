let playerSprite = null;
const playerSpriteImage = new Image();
playerSpriteImage.addEventListener("load", () => {
	playerSprite = playerSpriteImage;
});
playerSpriteImage.addEventListener("error", () => {
	console.error(`Could not load player sprite: ${playerSpriteImage.src}`);
});
playerSpriteImage.src = PLAYER_SPRITE;

function loadEnemyWalkFrames(character) {
	return Array.from({ length: ENEMY_WALK_FRAME_COUNT }, (_, index) => {
		const sprite = new Image();
		sprite.addEventListener("error", () => {
			console.error(`Could not load enemy sprite: ${sprite.src}`);
		});
		sprite.src = `assets/enemy/${character}/Walk-${index + 1}.png`;
		return sprite;
	});
}

const enemySprites = {
	walker: loadEnemyWalkFrames(ENEMY_SPRITE_DIRECTORIES.walker),
	runner: loadEnemyWalkFrames(ENEMY_SPRITE_DIRECTORIES.runner),
};

let backgroundPattern = null;
const backgroundTexture = new Image();
backgroundTexture.addEventListener("load", () => {
	backgroundPattern = world.ctx.createPattern(backgroundTexture, "repeat");
	if (backgroundPattern) {
		const scale = Math.max(
			world.W / backgroundTexture.naturalWidth,
			world.H / backgroundTexture.naturalHeight,
		);
		backgroundPattern.setTransform(
			new DOMMatrix([
				scale,
				0,
				0,
				scale,
				(world.W - backgroundTexture.naturalWidth * scale) / 2,
				(world.H - backgroundTexture.naturalHeight * scale) / 2,
			]),
		);
	} else {
		console.error("Could not create the background texture pattern.");
	}
});
backgroundTexture.addEventListener("error", () => {
	console.error(`Could not load background texture: ${backgroundTexture.src}`);
});
backgroundTexture.src = BACKGROUND_TEXTURE_SOURCE;

let wallPattern = null;
const wallTexture = new Image();
wallTexture.addEventListener("load", () => {
	wallPattern = world.ctx.createPattern(wallTexture, "repeat");
	if (wallPattern) {
		wallPattern.setTransform(new DOMMatrix().scale(WALL_TEXTURE_SCALE));
	} else {
		console.error("Could not create the wall texture pattern.");
	}
});
wallTexture.addEventListener("error", () => {
	console.error(`Could not load wall texture: ${wallTexture.src}`);
});
wallTexture.src = WALL_TEXTURE_SOURCE;

let doorTexture = null;
const doorTextureImage = new Image();
doorTextureImage.addEventListener("load", () => {
	doorTexture = doorTextureImage;
});
doorTextureImage.addEventListener("error", () => {
	console.error(`Could not load door texture: ${doorTextureImage.src}`);
});
doorTextureImage.src = DOOR_TEXTURE_SOURCE;

// --- Risanje ----------------------------------------------------------------
function draw() {
	const { ctx, W, H, player, enemies, bullets } = world;
	// Počisti platno (temno ozadje — dopolnjuje CSS).
	ctx.fillStyle = backgroundPattern ?? GAME_COLORS.backgroundFallback;
	ctx.fillRect(0, 0, W, H);

	// Zidovi.
	ctx.fillStyle = wallPattern ?? GAME_COLORS.wallFallback;
	for (const wall of world.walls) {
		ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
	}

	// Level door.
	if (world.door) {
		if (doorTexture) {
			ctx.drawImage(
				doorTexture,
				world.door.x,
				world.door.y,
				world.door.w,
				world.door.h,
			);
		} else {
			ctx.fillStyle = GAME_COLORS.doorFallback;
			ctx.fillRect(world.door.x, world.door.y, world.door.w, world.door.h);
		}
	}

	if (world.healthPickup) {
		ctx.fillStyle = GAME_COLORS.healthPickup;
		ctx.fillRect(world.healthPickup.x, world.healthPickup.y, world.healthPickup.w, world.healthPickup.h);
		ctx.fillStyle = GAME_COLORS.healthPickupMark;
		ctx.fillRect(
			world.healthPickup.x + world.healthPickup.w / 2 - HEALTH_PICKUP_CROSS_THICKNESS / 2,
			world.healthPickup.y + HEALTH_PICKUP_CROSS_PADDING,
			HEALTH_PICKUP_CROSS_THICKNESS,
			world.healthPickup.h - HEALTH_PICKUP_CROSS_PADDING * 2,
		);
		ctx.fillRect(
			world.healthPickup.x + HEALTH_PICKUP_CROSS_PADDING,
			world.healthPickup.y + world.healthPickup.h / 2 - HEALTH_PICKUP_CROSS_THICKNESS / 2,
			world.healthPickup.w - HEALTH_PICKUP_CROSS_PADDING * 2,
			HEALTH_PICKUP_CROSS_THICKNESS,
		);
	}

	// Sovražniki.
	for (const enemy of enemies) {
		const sprite = enemySprites[enemy.type]?.[enemy.walkFrame];
		if (sprite?.complete && sprite.naturalWidth > 0 && !enemy.flashRed) {
			const drawHeight = enemy.h;
			const drawWidth =
				(sprite.naturalWidth / sprite.naturalHeight) * drawHeight;
			ctx.save();
			ctx.translate(enemy.x + enemy.w / 2, 0);
			ctx.scale(enemy.facingRight ? 1 : -1, 1);
			ctx.drawImage(
				sprite,
				-drawWidth / 2,
				enemy.y,
				drawWidth,
				drawHeight,
			);
			ctx.restore();
		} else {
			ctx.fillStyle = enemy.flashRed ? GAME_COLORS.damageFlash : enemy.color;
			ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
		}
		enemy.flashRed = false;

		const healthRatio =
			enemy.maxHp > 0
				? Math.max(0, Math.min(1, enemy.hp / enemy.maxHp))
				: 0;
		const barY =
			enemy.y >= ENEMY_HEALTH_BAR_TOP_PADDING
				? enemy.y - ENEMY_HEALTH_BAR_OFFSET
				: enemy.y + enemy.h + ENEMY_HEALTH_BAR_GAP;
		const barX = enemy.x + enemy.w / 2 - ENEMY_HEALTH_BAR_WIDTH / 2;
		ctx.fillStyle = GAME_COLORS.enemyHealthBackground;
		ctx.fillRect(barX, barY, ENEMY_HEALTH_BAR_WIDTH, ENEMY_HEALTH_BAR_HEIGHT);
		ctx.fillStyle = GAME_COLORS.enemyHealthFill;
		ctx.fillRect(barX, barY, ENEMY_HEALTH_BAR_WIDTH * healthRatio, ENEMY_HEALTH_BAR_HEIGHT);
	}

	// Projektili.
	ctx.fillStyle = GAME_COLORS.bullet;
	for (const bullet of bullets) {
		ctx.fillRect(bullet.x, bullet.y, bullet.w, bullet.h);
	}

	// Igralec.
	if (playerSprite && !player.flashRed) {
		const frame = PLAYER_SPRITE_FRAMES[player.facing][player.frame];
		const drawHeight = player.h;
		const drawWidth = (frame.w / frame.h) * drawHeight;
		ctx.save();
		ctx.imageSmoothingEnabled = false;
		ctx.drawImage(
			playerSprite,
			frame.x,
			frame.y,
			frame.w,
			frame.h,
			player.x + (player.w - drawWidth) / 2,
			player.y,
			drawWidth,
			drawHeight,
		);
		ctx.restore();
	} else {
		ctx.fillStyle = player.flashRed ? GAME_COLORS.damageFlash : player.color;
		ctx.fillRect(player.x, player.y, player.w, player.h);
		if (!playerSprite) {
			ctx.fillStyle = GAME_COLORS.playerEye;
			ctx.fillRect(
				player.x + PLAYER_SPRITE_EYE_OFFSETS[0],
				player.y + PLAYER_SPRITE_EYE_OFFSETS[0],
				PLAYER_SPRITE_EYE_SIZE,
				PLAYER_SPRITE_EYE_SIZE,
			);
			ctx.fillRect(
				player.x + PLAYER_SPRITE_EYE_OFFSETS[1],
				player.y + PLAYER_SPRITE_EYE_OFFSETS[0],
				PLAYER_SPRITE_EYE_SIZE,
				PLAYER_SPRITE_EYE_SIZE,
			);
		}
	}
	player.flashRed = false;

	if (
		world.state === GAME_STATES.GAME_OVER ||
		world.state === GAME_STATES.PAUSED
	) {
		const title =
			world.state === GAME_STATES.PAUSED ? "Paused" : "Game Over";
		const message =
			world.state === GAME_STATES.PAUSED
				? "Press P to resume"
				: "Press R to restart";
		ctx.fillStyle = GAME_COLORS.overlay;
		ctx.fillRect(0, 0, W, H);
		ctx.fillStyle = GAME_COLORS.text;
		ctx.textAlign = "center";
		ctx.font = `bold ${GAME_OVER_TITLE_FONT_SIZE}px sans-serif`;
		ctx.fillText(title, W / 2, H / 2);
		ctx.font = `${HUD_FONT_SIZE}px sans-serif`;
		ctx.fillText(message, W / 2, H / 2 + 32);
	}

	const healthRatio = Math.max(0, Math.min(1, player.hp / player.maxHp));
	ctx.fillStyle = GAME_COLORS.text;
	ctx.textAlign = "left";
	ctx.font = `${HUD_FONT_SIZE}px sans-serif`;
	ctx.fillText(`HP: ${player.hp} / ${player.maxHp}`, HUD_MARGIN, HUD_TEXT_TOP);
	ctx.fillStyle = GAME_COLORS.enemyHealthBackground;
	ctx.fillRect(HUD_MARGIN, HUD_HEALTH_BAR_TOP, HUD_HEALTH_BAR_WIDTH, HUD_HEALTH_BAR_HEIGHT);
	ctx.fillStyle = GAME_COLORS.enemyHealthFill;
	ctx.fillRect(HUD_MARGIN, HUD_HEALTH_BAR_TOP, HUD_HEALTH_BAR_WIDTH * healthRatio, HUD_HEALTH_BAR_HEIGHT);

	ctx.fillStyle = GAME_COLORS.text;
	ctx.textAlign = "right";
	ctx.fillText(`Score: ${world.score}`, W - HUD_MARGIN, HUD_TEXT_TOP);
	ctx.fillText(`Wave: ${world.wave}`, W - HUD_MARGIN, HUD_WAVE_TEXT_TOP);
}
