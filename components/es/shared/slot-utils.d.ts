/**
 * Looks through the given `el`'s light dom and figures out what slots are being
 * used. Returns an object where the key is the slot name & the value is `true`.
 * If a slot isn't filled, then it won't be in the returned object. Any
 * non-empty text nodes or elements without a `slot` attribute will cause the
 * returned object to have a `default: true` property.
 */
export declare function checkSlots(el: HTMLElement): Record<string, boolean>;
/**
 * Looks through the given `el`'s light dom and figures out what slots are being
 * used. Returns an object where the key is the slot name & the value is the slot node.
 * If a slot isn't filled, then it won't be in the returned object. Any
 * non-empty text nodes or elements without a `slot` attribute will cause the
 * returned object to have a `default: node` property.
 */
export declare function getSlotValues(el: HTMLElement, allowlist?: string[]): {};
/**
 * Determine the slot that the given node is assigned to. If the element is not
 * slottable (comments, empty text nodes), then null is returned. Otherwise, the
 * slot name is returned.
 */
export declare function getNodeSlot(node: Node): string;
/**
 * Remove whitespace from default slot if it only contains text nodes with only whitespace
 */
export declare function cleanDefaultSlot(component: HTMLElement): void;
