"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { FooterContent, type FooterProps, type FooterScrollBehavior } from "./Footer";

export type { FooterPosition, FooterProps, FooterScrollBehavior } from "./Footer";

function useHideOnScroll(scrollBehavior: FooterScrollBehavior) {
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

    return hidden;
}

export const Footer = forwardRef<HTMLElement, FooterProps>(function Footer(props, ref) {
    const hidden = useHideOnScroll(props.scrollBehavior ?? "none");
    return <FooterContent {...props} hidden={hidden} ref={ref} />;
});

Footer.displayName = "Footer";
