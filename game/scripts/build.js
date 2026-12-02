const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const sourceHtml = fs.readFileSync(path.join(projectRoot, "index.html"), "utf8");
const scriptTags = [
	...sourceHtml.matchAll(
		/^[ \t]*<script src="(js\/[^"]+)"><\/script>[ \t]*$/gm,
	),
];

if (scriptTags.length === 0) {
	throw new Error("No local JavaScript script tags found in index.html.");
}

const scriptSources = scriptTags.map(([, source]) => {
	const filePath = path.resolve(projectRoot, source);
	if (!filePath.startsWith(`${projectRoot}${path.sep}`)) {
		throw new Error(`JavaScript entry is outside the game directory: ${source}`);
	}
	return fs.readFileSync(filePath, "utf8");
});

const bundledHtml = sourceHtml.replace(
	/(?:^[ \t]*<script src="js\/[^"]+"><\/script>[ \t]*\r?\n?)+/gm,
	'  <script src="game.js"></script>\n',
);
if (bundledHtml === sourceHtml) {
	throw new Error("Could not replace the game script tags in index.html.");
}
const bundledScriptTags = [
	...bundledHtml.matchAll(
		/^[ \t]*<script src="([^"]+)"><\/script>[ \t]*$/gm,
	),
];
if (bundledScriptTags.length !== 1 || bundledScriptTags[0][1] !== "game.js") {
	throw new Error("Production HTML must reference exactly one bundled script.");
}

const buildInput = fs.mkdtempSync(
	path.join(projectRoot, ".parcel-build-"),
);
const distDirectory = path.join(projectRoot, "dist");

try {
	fs.writeFileSync(path.join(buildInput, "index.html"), bundledHtml);
	fs.writeFileSync(
		path.join(buildInput, "game.js"),
		scriptSources.join("\n;\n"),
	);
	fs.copyFileSync(
		path.join(projectRoot, "style.css"),
		path.join(buildInput, "style.css"),
	);
	fs.rmSync(distDirectory, { recursive: true, force: true });

	const result = spawnSync(
		process.execPath,
		[
			require.resolve("parcel"),
			"build",
			path.join(buildInput, "index.html"),
			"--dist-dir",
			distDirectory,
			"--public-url",
			"./",
		],
		{ cwd: projectRoot, stdio: "inherit" },
	);

	if (result.error) throw result.error;
	if (result.status !== 0) process.exitCode = result.status ?? 1;
} finally {
	fs.rmSync(buildInput, { recursive: true, force: true });
}
