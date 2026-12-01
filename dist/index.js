import path, { join } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
// node_modules/tsdown/esm-shims.js
const getFilename = () => fileURLToPath(import.meta.url);
const getDirname = () => path.dirname(getFilename());
const __dirname = /* @__PURE__ */ getDirname();
// src/index.ts
let words;
function init() {
	if (words === void 0) words = readFileSync(join(__dirname, "lowercase.txt"), "utf8").replace(/\r\n/g, "\n");
}
function findwords(pattern, wordsList) {
	if (!wordsList) {
		init();
		wordsList = words;
	} else if (Array.isArray(wordsList)) wordsList = wordsList.join("\n");
	return wordsList.match(new RegExp("^" + pattern + "$", "img")) ?? [""];
}
export { findwords };
