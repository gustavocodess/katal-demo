/**
 * Find the first dom node that matches the given `predicate` by walking up the
 * DOM. This method can return the `start` node if it matches.
 *
 * @param start The node to start the search from.
 * @param predicate A predicate function receiving the current DOM node, or a
 *     string. If a string is passed, it will be compared against elements using
 *     `matches`.
 * @param stopParent The node to stop the search at. If this is reached before a
 *     node is found, `null` is returned. Defaults to the `document`.
 *
 * @return The first matching node, or `null` if none is found before
 *     `stopParent` is reached.
 */
export declare function getFirstMatchingParent(start: HTMLElement, predicate: (el: HTMLElement) => boolean, stopParent?: HTMLElement): HTMLElement | null;
export declare function getContainingShadowRoot(el: HTMLElement): ShadowRoot | null;
export declare function createElement(tagName: string, attributes?: Record<string, string>, children?: HTMLElement[]): HTMLElement;
export declare function prependChild(parent: HTMLElement, child: HTMLElement): void;
/**
 * Create an array of items by evaluating the given `cb` function for
 * every number from [0, `steps`).
 * @param steps The number of items to create.
 * @param cb Called for every step.
 * @return An array of results from calling `cb`.
 */
export declare function rangeMap<T>(steps: number, cb: (step: number) => T): T[];
/**
 * Standalone function equivalent of calling `Object.hasOwnProperty`.
 * @param obj The object to check for a property on.
 * @param prop The property to check for.
 * @return Whether `obj` has its own `prop`.
 */
export declare function has(obj: any, prop: string): any;
/**
 * Breadth first search for a text node that isn't just whitespace and return it's content. Otherwise return null.
 * @param ele The element to search inside of.
 * @return The content of the first text node found or null.
 */
export declare function getContentOfFirstTextNode(ele: HTMLElement): any;
/**
 * Will try to find the element with the given ID by looking both globally on the page and in any
 * shadowRoots that are an ancestor of the source element.
 */
export declare function getElementByIdThroughShadow(source: HTMLElement, id: string): HTMLElement;
/**
 * Attempts to focus the given element, returns true if succeeds, false if not. Also handles
 * webcomponents that are likely to focus an inner element rather than the root. Also handles
 * shadow roots that have their own activeElement.
 * @param ele The element to focus.
 * @return Whether the element was focused or not.
 */
export declare function attemptToFocus(ele: HTMLElement): boolean;
/**
 * Returns the KatalComponent that currently has focus (because an inner element has focus)
 * otherwise just returns the current active element.
 * @param omit Optional element to omit when searching for Katal components. Useful to omit the
 * current component as it would always be returned if the activeElement is a child.
 */
export declare function getActiveComponentOrElement(omit: HTMLElement): HTMLElement;
/**
 * Visits all descendant nodes by calling the visitor function for each node. Traverses depth
 * first. Will stop when the visitor callback returns true. If inReverse is true then traversal
 * happens backwards from the last child forward.
 * @param root Element whose descendants to visit.
 * @param visitor Callback function called with each node visited. Can return true to cause
 * traversal to stop.
 * @param inReverse Optionally determine if traversal should happen in reverse.
 * @return Returns true if the traversal was ended by the visitor callback. Otherwise returns false.
 */
export declare function visitChildrenDepthFirst(root: HTMLElement, visitor: (HTMLElement: any) => boolean, inReverse?: boolean): boolean;
/**
 * Returns true if the given element is a KatalComponent, a webcomponent using our base class.
 * @param ele The element to check.
 * @return True if the given element is a KatalComponent. Otherwise, false.
 */
export declare function isKatalComponent(ele: HTMLElement): boolean;
export declare function hasChildren(el?: HTMLElement): boolean;
/**
 * Returns the first non-null result when calling the given `fns` in order. Null
 * may be returned if none of the fns return a non-null value.
 * @param fns An array of functions to call.
 * @return The first non-null result.
 */
export declare function firstNonNull<T>(fns: (() => T)[]): T;
/**
 * Checks if the given event `e` originated inside the `target` element. If the
 * event is composed, then it walks the composed path. Simply checking if
 * `target.contains(e.target)` is not sufficient, because if `target` is nested
 * inside of another element's shadowRoot, then `e.target` will be the
 * shadowRoot's host.
 */
export declare function eventOriginatedInside(target: Element, e: Event): boolean;
export declare function eventToPromise(el: Element, event: string): Promise<unknown>;
export declare class _Emitter<T = void> {
    listeners: Set<(t: T) => void>;
    addListener(listener: (t: T) => void): void;
    removeListener(listener: (t: T) => void): void;
    emit: (t: T) => boolean;
}
export declare function truncateString(message: any, max: any, wordBreak?: boolean): any;
export declare function isSafari(): boolean;
export declare function isChrome(): boolean;
export declare function isFirefox(): boolean;
