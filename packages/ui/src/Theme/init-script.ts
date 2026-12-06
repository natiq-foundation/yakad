import {
    defaultThemeStorageKey,
    type Theme,
} from "./preferences";

import { sourceColor } from "./color/source";
import { bootstrapColorStateAttribute } from "./color/document";
import {
    createColorScheme,
    resolveColorOptions,
    type ColorThemeOptions,
} from "./color/scheme";
import { getColorRoles } from "./color/roles";
import { createColorVariables } from "./color/tokens";

export interface ThemeInitScriptOptions extends ColorThemeOptions {
    defaultTheme?: Theme;
    storageKey?: string;
}

/**
 * Generates a deterministic pre-paint theme bootstrap.
 *
 * Resolves the saved preference, system appearance and
 * optional custom colors before the browser's first paint.
 */
export function getThemeInitScript({
    defaultTheme = "system",
    storageKey = defaultThemeStorageKey,
    seedColor,
    colorScheme,
    contrastLevel,
}: ThemeInitScriptOptions = {}): string {
    const resolvedColors = resolveColorOptions({
        seedColor,
        colorScheme,
        contrastLevel,
    });

    const hasCustomColors =
        resolvedColors.seedColor !== sourceColor.toLowerCase() ||
        resolvedColors.colorScheme !== "expressive" ||
        resolvedColors.contrastLevel !== 0;

    const colors = hasCustomColors
        ? {
            light: createColorVariables(
                getColorRoles(createColorScheme(false, resolvedColors)),
            ),
            dark: createColorVariables(
                getColorRoles(createColorScheme(true, resolvedColors)),
            ),
        }
        : null;

    // Prevent user-configurable values from terminating an HTML script element.
    const options = JSON.stringify({
        defaultTheme,
        storageKey,
        colors,
    })
        .replace(/</g, "\\u003c")
        .replace(/\u2028/g, "\\u2028")
        .replace(/\u2029/g, "\\u2029");

    return `(function(o){
var t=o.defaultTheme;
var r=document.documentElement;
var stateAttribute=${JSON.stringify(bootstrapColorStateAttribute)};

// Restore a previous bootstrap run before applying the next one.
var previousState=r.getAttribute(stateAttribute);
if(previousState){
    try {
        var previousEntries=JSON.parse(previousState);
        if(Array.isArray(previousEntries)){
            for(var i=0;i<previousEntries.length;i++){
                var entry=previousEntries[i];
                if(!Array.isArray(entry)||entry.length!==4) continue;
                var name=entry[0];
                if(typeof name!=="string"||name.indexOf("--md-sys-color-")!==0) continue;
                if(r.style.getPropertyValue(name)!==entry[1]||r.style.getPropertyPriority(name)!=="") continue;
                if(entry[2]) r.style.setProperty(name,entry[2],entry[3]);
                else r.style.removeProperty(name);
            }
        }
    } catch(e){}
    r.removeAttribute(stateAttribute);
}

try {
    var s=window.localStorage.getItem(o.storageKey);
    if(s==="light"||s==="dark"||s==="system") t=s;
} catch(e){}

if(t==="system"){
    try {
        t=window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    } catch(e){
        t="light";
    }
}

r.setAttribute("data-yakad-theme",t);
r.classList.toggle("dark",t==="dark");
r.style.colorScheme=t;

var c=o.colors && o.colors[t];

if(c){
    var state=[];
    for(var k in c){
        if(Object.prototype.hasOwnProperty.call(c,k)){
            state.push([
                k,
                c[k],
                r.style.getPropertyValue(k),
                r.style.getPropertyPriority(k)
            ]);
            r.style.setProperty(k,c[k]);
        }
    }
    r.setAttribute(stateAttribute,JSON.stringify(state));
}

})(${options});`;
}
