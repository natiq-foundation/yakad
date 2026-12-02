import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createCssRule } from "../utils/css";
import { createColorVariables } from "./tokens";
import { darkColorRoles, lightColorRoles } from "./roles";

const css = [
    createCssRule(":root, :root[data-yakad-theme=\"light\"]", createColorVariables(lightColorRoles)),
    createCssRule(".dark, :root[data-yakad-theme=\"dark\"]", createColorVariables(darkColorRoles)),
].join("\n\n");

const output = resolve(
    process.cwd(),
    "dist/theme/color/colors.css"
);

mkdirSync(dirname(output), { recursive: true });

writeFileSync(output, `${css}\n`, "utf8");