// Regenerates model/model.js from model/model.json (index.html loads the .js
// so the app also works when opened from disk via file://).
//   node tools/build-model.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = JSON.parse(readFileSync(join(root, "model/model.json"), "utf8"));
const body = JSON.stringify(json, null, 1);
writeFileSync(join(root, "model/model.json"), body + "\n");
writeFileSync(join(root, "model/model.js"), "/* generated from model.json - do not edit */\nwindow.DOSELEARN_MODEL = " + body + ";\n");
console.log("model/model.js written");
