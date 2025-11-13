import { LitElement, PropertyDeclaration } from 'lit-element';
import '../../metrics/register-component-metrics';
declare type ListenerContext = [
    /** The name of the event. */
    string,
    /** The event handler. */
    (...args: any[]) => void,
    /** The event handler options. */
    (boolean | AddEventListenerOptions)?
];
declare type ListenerConfig = ListenerContext | {
    target: HTMLElement | Window;
    listeners: ListenerContext[];
};
/**
 * Our extension of LitElement. Fires an event when the component is connected,
 * and adds additional useful methods.
 */
export declare class KatLitElement extends LitElement {
    /**
     * Listeners declared from the constructor by overriding this property.
     * `_listeners` is an array of two kinds of configs:
     *
     * 1. Events on this element are defined using an array where the elements
     *     correspond to the args of a `addEventListener` call. Listeners defined
     *     this way will be attached once in the component's `firstUpdated`
     *     method.
     *
     * 2. Events on other elements are defined using an object with a `target` and
     *    `listeners` field. The target is the element to attach events to, and
     *    listeners is an array of arrays, taking the same form as in #1.
     *    Listeners defined this way will be attached in `connectedCallback` and
     *    removed in `disconnectedCallback`.
     *
     * Using this to attach events declaratively prevents bugs where events are
     * not removed correctly due to bind calls when attaching.
     */
    protected _listeners: ListenerConfig[];
    /**
     * SIM: https://sim.amazon.com/issues/KAT-6168
     */
    initialize(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    dispatchCustomEvent<T extends Record<string, unknown>>(eventType: string, detail?: T, bubbles?: EventInit | boolean): boolean;
    firstUpdated(): void;
    observeChildren(callback: MutationCallback): MutationObserver;
    observeChildren(parent: HTMLElement, callback: MutationCallback): MutationObserver;
    static createProperty(name: PropertyKey, options?: PropertyDeclaration): void;
    protected static getPropertyDescriptor(name: PropertyKey, key: string | symbol, options: PropertyDeclaration): {
        get(): any;
        set(this: import("lit-element").ReactiveElement, value: unknown): void;
        configurable: boolean;
        enumerable: boolean;
    };
    /**
     * Call `querySelector` on this element's `shadowRoot`.
     * @param selector A query selector.
     * @return The matching html element inside `shadowRoot`.
     */
    protected _shadow(selector: string): Element;
    private __updateRtl;
}
export {};
