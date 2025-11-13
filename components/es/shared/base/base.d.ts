import '../../metrics/register-component-metrics';
export declare class KatalComponent extends HTMLElement {
    private _observedAttributes;
    [key: string]: any;
    private _propertiesHaveBeenUpgraded;
    private _observers;
    private _pendingObserverCallbacks;
    constructor(_observedAttributes: string[]);
    connectedCallback(): void;
    disconnectedCallback(): void;
    normalizeAttributeName(attributeName: string): string;
    upgradePropertiesToAttributesOnce(attributeNames: string[]): void;
    protected get propertiesHaveBeenUpgraded(): boolean;
    removeOrSetAttribute(attributeName: string, value: any): void;
    getBooleanAttribute(attributeName: string): boolean;
    setBooleanAttribute(attributeName: string, value: any): void;
    getAttributeOrDefault(attributeName: string, defaultValue: string): string;
    dispatchCustomEvent<T extends Record<string, unknown>>(eventType: string, detail?: T, bubbles?: Omit<CustomEventInit, 'detail'> | boolean): void;
    observeChildren(parentElement: HTMLElement, callback: () => void): MutationObserver;
    /**
     * De-dups changes to the element children list to avoid multiple re-renders.
     */
    _observerCalled(parentElement: HTMLElement, callback: () => void): void;
}
