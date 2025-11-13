/**
 * Create a function that sets the innerText of the given element, and after a
 * timeout, clears the text. The given element should have the attribute
 * `aria-live="polite"` so that it will announce dynamic changes to screen
 * readers.
 * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions
 * @param el The element to write text to.
 * @return A function that can be used to announce changes.
 */
export declare function createAnnouncer(el: HTMLElement): (msg: string) => void;
