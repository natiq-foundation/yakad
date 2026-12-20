import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { DocumentShell } from "./YakadShowcase";

const shell = new URLSearchParams(window.location.search).has("shell");

createRoot(document.getElementById("root")!).render(
    <StrictMode>{shell ? <DocumentShell /> : <App />}</StrictMode>,
);
