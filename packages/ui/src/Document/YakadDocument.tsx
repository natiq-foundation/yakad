import * as React from "react";
import { ThemeScript } from "../Theme/ThemeScript";
import type { ThemeInitScriptOptions } from "../Theme/init-script";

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
    bodyProps?: Omit<React.ComponentPropsWithoutRef<"body">, "children">;
}

/**
 * Server-compatible document root for frameworks that require html/body
 * elements to be returned by the root layout (including Next.js App Router).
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
                {themeScript && <ThemeScript nonce={nonce} {...themeScriptOptions} />}
            </head>
            <body {...bodyProps}>{children}</body>
        </html>
    );
}

YakadDocument.displayName = "YakadDocument";
