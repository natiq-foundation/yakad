import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createColorThemeCss } from "./theme";

const output = resolve(process.cwd(), "dist/theme/color/colors.css");
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, createColorThemeCss(), "utf8");
