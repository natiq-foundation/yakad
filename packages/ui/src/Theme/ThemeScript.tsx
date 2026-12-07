import {
    getThemeInitScript,
    type ThemeInitScriptOptions,
} from "./init-script";

export interface ThemeScriptProps extends ThemeInitScriptOptions {
    /**
     * CSP nonce for applications using Content Security Policy.
     */
    nonce?: string;
}

/**
 * Renders the Yakad pre-paint theme bootstrap script.
 *
 * Place this component inside the document head during SSR.
 */
export function ThemeScript({
    nonce,
    ...options
}: ThemeScriptProps) {
    return (
        <script
            nonce={nonce}
            dangerouslySetInnerHTML={{
                __html: getThemeInitScript(options),
            }}
        />
    );
}
