import * as React from "react";
import classNames from "classnames";
import styles from "./Semantic.module.css";
import {
    createResponsiveStyleVariables,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export interface SemanticLayoutProps extends React.HTMLAttributes<HTMLElement> {
    /** Vertical spacing between direct children. Most useful on Section. */
    gap?: ResponsiveValue<LayoutSpacingValue>;
    paddingInline?: ResponsiveValue<LayoutSpacingValue>;
    paddingBlock?: ResponsiveValue<LayoutSpacingValue>;
}

type SemanticTag = "section" | "article" | "header" | "aside" | "nav";

function createSemanticComponent(tag: SemanticTag, displayName: string) {
    const Component = React.forwardRef<HTMLElement, SemanticLayoutProps>(
        function SemanticLayout(
            {
                gap,
                paddingInline,
                paddingBlock,
                className,
                style,
                children,
                ...restProps
            },
            ref,
        ) {
            const semanticStyle = {
                ...style,
                ...createResponsiveStyleVariables(gap, "--yakad-semantic-gap"),
                ...createResponsiveStyleVariables(paddingInline, "--yakad-semantic-padding-inline"),
                ...createResponsiveStyleVariables(paddingBlock, "--yakad-semantic-padding-block"),
            } as React.CSSProperties;

            return React.createElement(
                tag,
                {
                    ...restProps,
                    ref,
                    className: classNames(styles.root, styles[tag], className),
                    style: semanticStyle,
                },
                children,
            );
        },
    );

    Component.displayName = displayName;
    return Component;
}

/** Semantic section with a token-backed vertical content rhythm. */
export const Section = createSemanticComponent("section", "Section");
/** Semantic article region. */
export const Article = createSemanticComponent("article", "Article");
/** Semantic header region; safe to compose with AppBar when appropriate. */
export const Header = createSemanticComponent("header", "Header");
/** Complementary content region. */
export const Aside = createSemanticComponent("aside", "Aside");
/** Navigation landmark. Supply an accessible name when multiple navs exist. */
export const Nav = createSemanticComponent("nav", "Nav");
