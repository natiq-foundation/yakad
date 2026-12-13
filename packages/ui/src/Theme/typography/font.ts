/** Package-relative path of the preloaded Latin Roboto Flex file. */
export const robotoFlexLatinPreloadHref = "dist/Theme/fonts/roboto-flex-latin.woff2";

/** Arabic and Persian use Noto Sans Arabic. Roboto Flex publishes no glyphs for that script. */
export const arabicFallbackFamily = '"Noto Sans Arabic"';
export const robotoFlexBrandFamily = `"Roboto Flex", ${arabicFallbackFamily}, sans-serif`;
export const robotoFlexPlainFamily = `"Roboto Flex Text", ${arabicFallbackFamily}, sans-serif`;
