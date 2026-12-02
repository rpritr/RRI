const fs = require("node:fs");
const path = require("node:path");

fs.cpSync("assets", "dist/assets", {
	recursive: true,
	filter: (source) => !path.basename(source).startsWith("."),
});
