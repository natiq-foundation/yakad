import { defaultThemeStorageKey, type Theme } from "./preferences";

export interface ThemeInitScriptOptions {
    defaultTheme?: Theme;
    storageKey?: string;
}

/** Run in a classic inline script in <head>, before the first paint. */
export function getThemeInitScript({
    defaultTheme = "system",
    storageKey = defaultThemeStorageKey,
}: ThemeInitScriptOptions = {}): string {
    // Prevent user-configurable values from terminating an HTML script element.
    const options = JSON.stringify({ defaultTheme, storageKey })
        .replace(/</g, "\\u003c")
        .replace(/\u2028/g, "\\u2028")
        .replace(/\u2029/g, "\\u2029");

    return `(function(o){
var t=o.defaultTheme;
try { var s=window.localStorage.getItem(o.storageKey);
if(s==="light"||s==="dark"||s==="system")t=s; } catch(e){}
if(t==="system"){
try { t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"; }
catch(e){t="light";}
}
var r=document.documentElement;
r.setAttribute("data-yakad-theme",t);
r.classList.toggle("dark",t==="dark");
r.style.colorScheme=t;
})(${options});`;
}
