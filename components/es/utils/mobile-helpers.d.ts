export declare const MOBILE_ENHANCEMENT_INCLUDE_CLASSNAME = "katal-mobile-enhancements-include";
export declare const safeMatchMedia: (((query: string) => MediaQueryList) & typeof matchMedia) | (() => {
    matches: false;
    addEventListener: () => void;
    removeEventListener: () => void;
});
export declare const mobileMediaQuery: MediaQueryList | {
    matches: false;
    addEventListener: () => void;
    removeEventListener: () => void;
};
export declare const isMobile: () => boolean;
export declare const addVisualViewportResizeListener: () => void;
