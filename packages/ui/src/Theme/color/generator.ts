import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { generatedThemePath } from "../css/paths";
import { createColorThemeCss } from "./theme";

const output = generatedThemePath("colors.css");
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, createColorThemeCss(), "utf8");
