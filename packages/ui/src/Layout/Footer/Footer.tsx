"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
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
    scrollBehavior?: FooterScrollBehavior;
    blur?: boolean;
    contentMaxWidth?: ResponsiveValue<NonNullable<React.CSSProperties["maxWidth"]>>;
}

export const Footer = React.forwardRef<HTMLElement, FooterProps>(
    function Footer(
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
            className,
            style,
            children,
            ...restProps
        },
        ref,
    ) {
        const [hidden, setHidden] = useState(false);
        const lastScrollY = useRef(0);

        useEffect(() => {
            if (scrollBehavior === "none") {
                setHidden(false);
                return;
            }

            const handleScroll = () => {
                const currentScrollY = Math.max(0, window.scrollY);
                const previousScrollY = lastScrollY.current;

                if (currentScrollY > previousScrollY && currentScrollY > 64) {
                    setHidden(true);
                } else if (currentScrollY < previousScrollY || currentScrollY <= 64) {
                    setHidden(false);
                }

                lastScrollY.current = currentScrollY;
            };

            lastScrollY.current = Math.max(0, window.scrollY);
            handleScroll();
            window.addEventListener("scroll", handleScroll, { passive: true });

            return () => window.removeEventListener("scroll", handleScroll);
        }, [scrollBehavior]);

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

Footer.displayName = "Footer";
