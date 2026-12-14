"use client";

import {
    Children,
    createContext,
    forwardRef,
    isValidElement,
    useContext,
    useEffect,
    useRef,
    useState,
    type ButtonHTMLAttributes,
    type HTMLAttributes,
    type ReactNode,
    type RefObject,
} from "react";
import { cva } from "class-variance-authority";
import styles from "./Carousel.module.css";

const carouselItemVariants = cva(styles.item, {
    variants: {
        size: {
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
            full: styles.full,
        },
    },
    defaultVariants: {
        size: "medium",
    },
});

export type CarouselOrientation = "horizontal" | "vertical";
export type CarouselItemSize = "small" | "medium" | "large" | "full";

interface CarouselContextValue {
    contentRef: RefObject<HTMLDivElement | null>;
    orientation: CarouselOrientation;
    activeIndex: number;
    itemCount: number;
    canScrollPrevious: boolean;
    canScrollNext: boolean;
    scroll: (direction: -1 | 1) => void;
    goTo: (index: number) => void;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);
const CarouselSlideContext = createContext<{ index: number; count: number } | null>(null);

function useCarouselContext(component: string): CarouselContextValue {
    const context = useContext(CarouselContext);
    if (!context) throw new Error(`${component} must be used within <Carousel>`);
    return context;
}

export interface CarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    label: string;
    orientation?: CarouselOrientation;
    children: ReactNode;
}

const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
    function Carousel({ label, orientation = "horizontal", className, children, ...props }, ref) {
        const contentRef = useRef<HTMLDivElement>(null);
        const [activeIndex, setActiveIndex] = useState(0);
        const [itemCount, setItemCount] = useState(0);
        const [canScrollPrevious, setCanScrollPrevious] = useState(false);
        const [canScrollNext, setCanScrollNext] = useState(false);

        useEffect(() => {
            const node = contentRef.current;
            if (!node) return;

            const updateScrollState = () => {
                const isRtl = orientation === "horizontal" && window.getComputedStyle(node).direction === "rtl";
                const position = orientation === "horizontal" ? node.scrollLeft : node.scrollTop;
                const maxPosition = orientation === "horizontal"
                    ? node.scrollWidth - node.clientWidth
                    : node.scrollHeight - node.clientHeight;
                if (isRtl) {
                    const minimumScroll = node.clientWidth - node.scrollWidth;
                    setCanScrollPrevious(position < -1);
                    setCanScrollNext(position > minimumScroll + 1);
                } else {
                    setCanScrollPrevious(position > 1);
                    setCanScrollNext(position < maxPosition - 1);
                }

                const slides = Array.from(node.children) as HTMLElement[];
                const containerRect = node.getBoundingClientRect();
                setItemCount(slides.length);
                if (slides.length) {
                    let closestIndex = 0;
                    let closestDistance = Number.POSITIVE_INFINITY;
                    slides.forEach((slide, index) => {
                        const slideRect = slide.getBoundingClientRect();
                        const offset = orientation === "horizontal"
                            ? (isRtl ? containerRect.right - slideRect.right : slideRect.left - containerRect.left)
                            : slideRect.top - containerRect.top;
                        const distance = Math.abs(offset);
                        if (distance < closestDistance) {
                            closestDistance = distance;
                            closestIndex = index;
                        }
                    });
                    setActiveIndex(closestIndex);
                }
            };

            updateScrollState();
            node.addEventListener("scroll", updateScrollState, { passive: true });
            window.addEventListener("resize", updateScrollState);
            const observer = typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(updateScrollState)
                : undefined;
            observer?.observe(node);
            const mutationObserver = typeof MutationObserver !== "undefined"
                ? new MutationObserver(updateScrollState)
                : undefined;
            mutationObserver?.observe(node, { childList: true });
            return () => {
                node.removeEventListener("scroll", updateScrollState);
                window.removeEventListener("resize", updateScrollState);
                observer?.disconnect();
                mutationObserver?.disconnect();
            };
        }, [orientation]);

        const scroll = (direction: -1 | 1) => {
            const node = contentRef.current;
            if (!node) return;
            const distance = (orientation === "horizontal" ? node.clientWidth : node.clientHeight) * 0.82;
            const isRtl = orientation === "horizontal" && window.getComputedStyle(node).direction === "rtl";
            const behavior: ScrollBehavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth";
            node.scrollBy({
                left: orientation === "horizontal" ? distance * direction * (isRtl ? -1 : 1) : 0,
                top: orientation === "vertical" ? distance * direction : 0,
                behavior,
            });
        };

        const goTo = (index: number) => {
            const node = contentRef.current;
            const slide = node?.children.item(index) as HTMLElement | null;
            if (!node || !slide) return;
            const behavior: ScrollBehavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth";
            const containerRect = node.getBoundingClientRect();
            const slideRect = slide.getBoundingClientRect();
            const isRtl = orientation === "horizontal" && window.getComputedStyle(node).direction === "rtl";
            const inlineDelta = isRtl
                ? slideRect.right - containerRect.right
                : slideRect.left - containerRect.left;
            const blockDelta = slideRect.top - containerRect.top;
            node.scrollBy({
                left: orientation === "horizontal" ? inlineDelta : 0,
                top: orientation === "vertical" ? blockDelta : 0,
                behavior,
            });
        };

        return (
            <CarouselContext.Provider
                value={{ contentRef, orientation, activeIndex, itemCount, canScrollPrevious, canScrollNext, scroll, goTo }}
            >
                <div
                    {...props}
                    ref={ref}
                    role="region"
                    aria-label={label}
                    aria-roledescription="carousel"
                    data-slot="carousel"
                    data-orientation={orientation}
                    className={[styles.root, className].filter(Boolean).join(" ")}
                >
                    {children}
                </div>
            </CarouselContext.Provider>
        );
    },
);
Carousel.displayName = "Carousel";

export interface CarouselContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

const CarouselContent = forwardRef<HTMLDivElement, CarouselContentProps>(
    function CarouselContent({ className, children, ...props }, forwardedRef) {
        const { contentRef, orientation } = useCarouselContext("CarouselContent");
        const setRef = (node: HTMLDivElement | null) => {
            (contentRef as { current: HTMLDivElement | null }).current = node;
            if (typeof forwardedRef === "function") forwardedRef(node);
            else if (forwardedRef) forwardedRef.current = node;
        };
        const slides = Children.toArray(children);
        return (
            <div
                {...props}
                ref={setRef}
                role="list"
                tabIndex={0}
                aria-label="Carousel slides"
                data-slot="carousel-content"
                data-orientation={orientation}
                className={[styles.content, className].filter(Boolean).join(" ")}
            >
                {slides.map((child, index) => (
                    <CarouselSlideContext.Provider key={isValidElement(child) && child.key ? child.key : index} value={{ index, count: slides.length }}>
                        {child}
                    </CarouselSlideContext.Provider>
                ))}
            </div>
        );
    },
);
CarouselContent.displayName = "CarouselContent";

export interface CarouselItemProps extends HTMLAttributes<HTMLDivElement> {
    size?: CarouselItemSize;
}

const CarouselItem = forwardRef<HTMLDivElement, CarouselItemProps>(
    function CarouselItem({ size = "medium", className, ...props }, ref) {
        const slide = useContext(CarouselSlideContext);
        return (
            <div
                {...props}
                ref={ref}
                role="listitem"
                aria-roledescription="slide"
                aria-label={slide ? `${slide.index + 1} of ${slide.count}` : undefined}
                data-slot="carousel-item"
                className={carouselItemVariants({ size, className })}
            />
        );
    },
);
CarouselItem.displayName = "CarouselItem";

export type CarouselControlProps = ButtonHTMLAttributes<HTMLButtonElement>;

const CarouselPrevious = forwardRef<HTMLButtonElement, CarouselControlProps>(
    function CarouselPrevious({ className, onClick, "aria-label": label = "Previous slide", ...props }, ref) {
        const { canScrollPrevious, orientation, scroll } = useCarouselContext("CarouselPrevious");
        return (
            <button
                {...props}
                ref={ref}
                type="button"
                aria-label={label}
                disabled={props.disabled || !canScrollPrevious}
                data-slot="carousel-previous"
                className={[styles.control, className].filter(Boolean).join(" ")}
                onClick={(event) => { scroll(-1); onClick?.(event); }}
            >
                <span aria-hidden="true">{orientation === "horizontal" ? "‹" : "⌃"}</span>
            </button>
        );
    },
);
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = forwardRef<HTMLButtonElement, CarouselControlProps>(
    function CarouselNext({ className, onClick, "aria-label": label = "Next slide", ...props }, ref) {
        const { canScrollNext, orientation, scroll } = useCarouselContext("CarouselNext");
        return (
            <button
                {...props}
                ref={ref}
                type="button"
                aria-label={label}
                disabled={props.disabled || !canScrollNext}
                data-slot="carousel-next"
                className={[styles.control, className].filter(Boolean).join(" ")}
                onClick={(event) => { scroll(1); onClick?.(event); }}
            >
                <span aria-hidden="true">{orientation === "horizontal" ? "›" : "⌄"}</span>
            </button>
        );
    },
);
CarouselNext.displayName = "CarouselNext";

function CarouselIndicators({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    const { itemCount, activeIndex, goTo } = useCarouselContext("CarouselIndicators");
    return (
        <div {...props} role="group" aria-label="Choose slide" data-slot="carousel-indicators" className={[styles.indicators, className].filter(Boolean).join(" ")}>
            {Array.from({ length: itemCount }, (_, index) => (
                <button
                    key={index}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    data-active={activeIndex === index ? "true" : "false"}
                    onClick={() => goTo(index)}
                    className={styles.indicator}
                />
            ))}
        </div>
    );
}
CarouselIndicators.displayName = "CarouselIndicators";

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselIndicators };
