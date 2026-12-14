import { ThemeScript } from "../Theme/ThemeScript";
import type { ThemeInitScriptOptions } from "../Theme/init-script";
import { robotoFlexLatinPreloadHref } from "../Theme/typography/font";

export interface YakadThemeHeadProps extends ThemeInitScriptOptions {
    /** Adds the pre-paint theme bootstrap. Enabled by default. */
    themeScript?: boolean;
    nonce?: string;
    /**
     * Preloads the shipped Latin Roboto Flex file.
     * Pass a URL when the app serves that file from somewhere other than the package path,
     * or false to skip the hint. The @font-face in the theme CSS still loads the face.
     */
    fontPreloadHref?: string | false;
}

/**
 * Server-compatible pre-paint tags for a Next.js App Router root layout.
 * Renders the font preload and theme bootstrap only. The layout file owns
 * `<html>` and `<body>`, and the Metadata API owns `<title>` and description.
 * React 19 hoists the link and script into `<head>`.
 */
export function YakadThemeHead({
    themeScript = true,
    nonce,
    fontPreloadHref = robotoFlexLatinPreloadHref,
    ...themeScriptOptions
}: YakadThemeHeadProps) {
    return (
        <>
            {fontPreloadHref !== false && (
                <link
                    rel="preload"
                    as="font"
                    type="font/woff2"
                    href={fontPreloadHref}
                    crossOrigin="anonymous"
                />
            )}
            {themeScript && <ThemeScript nonce={nonce} {...themeScriptOptions} />}
        </>
    );
}

YakadThemeHead.displayName = "YakadThemeHead";
