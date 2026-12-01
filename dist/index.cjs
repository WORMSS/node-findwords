Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
let node_fs = require("node:fs");
let node_path = require("node:path");
// src/index.ts
let words;
function init() {
	if (words === void 0) words = (0, node_fs.readFileSync)((0, node_path.join)(__dirname, "lowercase.txt"), "utf8").replace(/\r\n/g, "\n");
}
function findwords(pattern, wordsList) {
	if (!wordsList) {
		init();
		wordsList = words;
	} else if (Array.isArray(wordsList)) wordsList = wordsList.join("\n");
	return wordsList.match(new RegExp("^" + pattern + "$", "img")) ?? [""];
}
exports.findwords = findwords;
