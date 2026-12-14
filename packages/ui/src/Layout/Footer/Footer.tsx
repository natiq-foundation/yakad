import * as React from "react";
import classNames from "classnames";
import type { FlexAlign, FlexJustify } from "../Flex/Flex";
import styles from "./Footer.module.css";
import {
    createResponsiveStyleVariables,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export type FooterPosition = "static" | "sticky" | "fixed";
export type FooterScrollBehavior = "none" | "hide-on-scroll";

export interface FooterProps extends React.ComponentPropsWithoutRef<"footer"> {
    align?: FlexAlign;
    justify?: FlexJustify;
    gap?: ResponsiveValue<LayoutSpacingValue>;
    paddingInline?: ResponsiveValue<LayoutSpacingValue>;
    paddingBlock?: ResponsiveValue<LayoutSpacingValue>;
    wrap?: boolean;
    position?: FooterPosition;
    /**
     * `hide-on-scroll` is applied by the client Footer from `@yakad/ui/client`.
     * The server Footer stays visible.
     */
    scrollBehavior?: FooterScrollBehavior;
    blur?: boolean;
    contentMaxWidth?: ResponsiveValue<NonNullable<React.CSSProperties["maxWidth"]>>;
}

interface FooterContentProps extends FooterProps {
    hidden: boolean;
}

export const FooterContent = React.forwardRef<HTMLElement, FooterContentProps>(
    function FooterContent(
        {
            align = "center",
            justify = "between",
            gap = "medium",
            paddingInline,
            paddingBlock,
            wrap = true,
            position = "static",
            scrollBehavior = "none",
            blur = false,
            contentMaxWidth,
            hidden,
            className,
            style,
            children,
            ...restProps
        },
        ref,
    ) {
        const {
            paddingInline: stylePaddingInline,
            paddingBlock: stylePaddingBlock,
            ...otherStyle
        } = style ?? {};
        const footerStyle = {
            ...otherStyle,
            ...createResponsiveStyleVariables(
                paddingInline ?? stylePaddingInline,
                "--yakad-footer-padding-inline",
            ),
            ...createResponsiveStyleVariables(
                paddingBlock ?? stylePaddingBlock,
                "--yakad-footer-padding-block",
            ),
        } as React.CSSProperties;
        const contentStyle = {
            maxWidth: undefined,
            gap: undefined,
            ...createResponsiveStyleVariables(contentMaxWidth, "--yakad-footer-content-max-width"),
            ...createResponsiveStyleVariables(gap, "--yakad-footer-content-gap"),
        } as React.CSSProperties;

        return (
            <footer
                {...restProps}
                ref={ref}
                className={classNames(styles.footer, className)}
                data-position={position}
                data-scroll-behavior={scrollBehavior}
                data-blur={blur}
                data-hidden={hidden}
                data-align={align}
                data-justify={justify}
                data-wrap={wrap}
                style={footerStyle}
            >
                <div className={styles.content} style={contentStyle}>
                    {children}
                </div>
            </footer>
        );
    },
);

FooterContent.displayName = "FooterContent";

/** Static footer. Import the client Footer to hide it while scrolling down. */
export const Footer = React.forwardRef<HTMLElement, FooterProps>(
    function Footer(props, ref) {
        return <FooterContent {...props} hidden={false} ref={ref} />;
    },
);

Footer.displayName = "Footer";
