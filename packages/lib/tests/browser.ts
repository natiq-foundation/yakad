import { JSDOM } from "jsdom";

export function page(host: string, protocol = "https:", jar?: JSDOM["cookieJar"]): JSDOM {
    return new JSDOM("<!doctype html><html><body><div id=\"root\"></div></body></html>", {
        url: `${protocol}//${host}/`,
        cookieJar: jar,
    });
}

export function activate(dom: JSDOM): void {
    const view = dom.window;
    globalThis.window = view as unknown as Window & typeof globalThis;
    globalThis.document = view.document;
    globalThis.localStorage = view.localStorage;
    globalThis.location = view.location;
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
}

export function pair(leftHost: string, rightHost: string, protocol = "https:") {
    const left = page(leftHost, protocol);
    const right = page(rightHost, protocol, left.cookieJar);
    return { left, right };
}
