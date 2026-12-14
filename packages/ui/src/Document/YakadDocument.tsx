import * as React from "react";
import { ThemeScript } from "../Theme/ThemeScript";
import type { ThemeInitScriptOptions } from "../Theme/init-script";
import { robotoFlexLatinPreloadHref } from "../Theme/typography/font";

export interface YakadDocumentProps extends Omit<
    React.ComponentPropsWithoutRef<"html">,
    "children" | "lang" | "dir"
> {
    children: React.ReactNode;
    lang?: string;
    dir?: "ltr" | "rtl" | "auto";
    title?: string;
    description?: string;
    /** Adds the pre-paint theme bootstrap. Enabled by default. */
    themeScript?: boolean;
    themeScriptOptions?: ThemeInitScriptOptions;
    nonce?: string;
    /**
     * Preloads the shipped Latin Roboto Flex file.
     * Pass a URL when the app serves that file from somewhere other than the package path,
     * or false to skip the hint. The @font-face in the theme CSS still loads the face.
     */
    fontPreloadHref?: string | false;
    bodyProps?: Omit<React.ComponentPropsWithoutRef<"body">, "children">;
}

/**
 * Server-compatible document root for shells that render their own html document,
 * such as a static host or a PWA shell. It owns `<html>`, `<head>`, and `<body>`.
 * Next.js App Router layouts should keep those elements in the layout file and
 * render `YakadThemeHead` instead, so the Metadata API keeps `<title>` and `<meta>`.
 * Import the YAKAD stylesheet once in the application entry point separately.
 */
export function YakadDocument({
    children,
    lang = "en",
    dir = "ltr",
    title,
    description,
    themeScript = true,
    themeScriptOptions,
    nonce,
    fontPreloadHref = robotoFlexLatinPreloadHref,
    bodyProps,
    suppressHydrationWarning,
    ...htmlProps
}: YakadDocumentProps) {
    return (
        <html
            {...htmlProps}
            lang={lang}
            dir={dir}
            suppressHydrationWarning={suppressHydrationWarning ?? true}
        >
            <head>
                {title && <title>{title}</title>}
                {description && <meta name="description" content={description} />}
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
            </head>
            <body {...bodyProps}>{children}</body>
        </html>
    );
}

YakadDocument.displayName = "YakadDocument";
