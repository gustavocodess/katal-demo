/**
 * Check if the given event is either a click, Enter, or Spacebar.
 * @param e The event to check.
 */
export declare function isActionableEvent(e: Event): boolean;
/**
 * Check if the given {@link KeyboardEvent} is tab next (shift key not pressed).
 * @param e The {@link KeyboardEvent} to inspect.
 * @returns True or False
 */
export declare function isTabNext(e: KeyboardEvent): boolean;
/**
 * Check if the given {@link KeyboardEvent} is tab previous (shift key is pressed).
 * @param e The {@link KeyboardEvent} to inspect.
 * @returns True or False
 */
export declare function isTabPrevious(e: KeyboardEvent): boolean;
declare type EventArgs = [string, (e: any) => void, AddEventListenerOptions?];
export interface EventManager {
    /** Add all event listeners to the target. */
    on(target: EventTarget): void;
    /** Remove all event listeners from the target. */
    off(target: EventTarget): void;
    /** Add or remove event listeners based on a boolean. */
    set(target: EventTarget, val: boolean): void;
}
/**
 * Create an {@link EventManager} object which can be used to easily enable and
 * disable an event listener on an element.
 *
 * @param events An array of {@link EventArgs} objects which will all be added/removed
 *     when calling the on/off methods.
 */
export declare function createEventManager(events: EventArgs[]): EventManager;
export {};
