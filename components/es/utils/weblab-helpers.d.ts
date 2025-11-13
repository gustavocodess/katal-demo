export declare const WEBLAB_IDS: {
    group0: string;
    group1: string;
    group2: string;
    group3: string;
    group4: string;
    group5: string;
    group6: string;
};
export declare const VISUAL_REFRESH_CLASSNAME = "katal-visual-refresh-2024";
/**
 * Light wrapper that ensures convertWeblabMetaElement is only called once, when the DOM is ready.
 */
export declare const convertWeblabMetaElementOnceWhenDomReady: () => void;
/**
 * Changes to a <body>'s CSS class won't trigger a re-render of a child component by default.
 *
 * In order to trigger a re-render when a weblab class is added or removed
 * (e.g. when a new icon on a component is under experimentation),
 * attach 'onBodyWeblabClassChange' and 'offBodyWeblabClassChange' to a component's
 * connectedCallback and disconnectedCallback, respectively, passing along a
 * callback to trigger the component's rerender.
 */
declare type RenderCallback = () => void;
export declare const onBodyWeblabClassChange: (cb: RenderCallback) => void;
export declare const offBodyWeblabClassChange: (cb: RenderCallback) => void;
export {};
