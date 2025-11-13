import { Decorator } from '../../utils/decorators';
/**
 * Fires a custom event with the given component name as the detail. Adds the
 * component name to the global `KatalReady` object.
 * @param componentName The name of the component that is ready.
 * @param eventType The name of the event to fire.
 */
export declare function fireReadyEvent(componentName: string, eventType: string): void;
export interface EventEmitter<T = void> {
    emit: (detail: T) => boolean;
}
/**
 * Decorate a class property to be turned into an `EventEmitter` object. The
 * decorated property should be given the `EventEmitter` type.
 *
 * @decorator
 * @param name The name of the event to fire.
 * @param options Customize the initialization of the fired event - bubbles,
 *     cancelable, etc.
 */
export declare const event: (name: string, options?: EventInit | boolean) => Decorator;
