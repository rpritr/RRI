let inMemoryScores = [];
let sessionStorageUnavailable = false;

function getSessionScores() {
	if (sessionStorageUnavailable) return inMemoryScores;

	try {
		const scores = JSON.parse(sessionStorage.getItem(SCOREBOARD_KEY));
		inMemoryScores = Array.isArray(scores) ? scores : [];
		return inMemoryScores;
	} catch (error) {
		sessionStorageUnavailable = true;
		console.warn(
			"Session storage is unavailable; scoreboard entries will last until the page is reloaded.",
			error,
		);
		return inMemoryScores;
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
		sessionStorageUnavailable = true;
		console.warn(
			"Could not save the session scoreboard; entries will last until the page is reloaded.",
			error,
		);
	}

	renderSessionScores();
}
