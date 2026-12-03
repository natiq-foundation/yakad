export type YakadSpacing =
    | "none"
    | "micro"
    | "extra-small"
    | "small"
    | "medium"
    | "large"
    | "large-increased"
    | "extra-large"
    | "extra-extra-large"
    | "extra-extra-large-increased"
    | "section"
    | "section-large"
    | "page"
    | "page-large";

export const spacingTokens: Record<YakadSpacing, string> = {
    none: "var(--yakad-spacing-none)",
    micro: "var(--yakad-spacing-micro)",
    "extra-small": "var(--yakad-spacing-extra-small)",
    small: "var(--yakad-spacing-small)",
    medium: "var(--yakad-spacing-medium)",
    large: "var(--yakad-spacing-large)",
    "large-increased": "var(--yakad-spacing-large-increased)",
    "extra-large": "var(--yakad-spacing-extra-large)",
    "extra-extra-large": "var(--yakad-spacing-extra-extra-large)",
    "extra-extra-large-increased": "var(--yakad-spacing-extra-extra-large-increased)",
    section: "var(--yakad-spacing-section)",
    "section-large": "var(--yakad-spacing-section-large)",
    page: "var(--yakad-spacing-page)",
    "page-large": "var(--yakad-spacing-page-large)",
};