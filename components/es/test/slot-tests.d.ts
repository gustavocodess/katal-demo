declare type AcceptableName = string | false | undefined | null;
interface SlotConfig {
    name: string;
    tag?: string | HTMLElement;
}
interface TestSlotOpts {
    hasDefault?: boolean;
}
declare type TestSlotItems = string | SlotConfig;
/**
 * Checks if a light DOM node exists and is assigned to a given slot.
 * Returns success/failure based on results.
 */
export declare function expectSlotIsAssigned(name: AcceptableName, customElement: HTMLElement): Promise<void>;
/**
 * Checks whether a slot element is present. Returns success/failure based on results.
 */
export declare function expectSlotIsPresent(name: AcceptableName, customElement: HTMLElement): Promise<void>;
/**
 * Returns an HTML element assigned to the given slot name - e.g., <div slot="header"></div>.
 * If a slot name is not specified, the slot attribute is not defined.
 */
export declare function createElementForSlot(slot: AcceptableName, element?: string): HTMLElement | (string & Node);
/**
 * Runs 'expectSlotIsPresent' and 'expectSlotIsDefined' functions for each specified slot.
 * Accepts an element tag name (e.g., 'kat-input') and an array/singleton of  slot name string(s) and/or slot config object(s).
 * By default, it will add the unnamed 'default' slot to be checked.
 * Set 'hasDefault' to false to disable this behavior.
 */
export declare function testSlots(tagName: string, slotItems: TestSlotItems[] | TestSlotItems, opts?: TestSlotOpts): void;
export {};
