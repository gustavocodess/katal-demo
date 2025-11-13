import { KatLitElement } from './kat-lit-element';
/**
 * This class exists to allow components to create an "emulated modal" on mobile.
 * To facilitate that, it performs several actions.
 * 1. Toggles css class on body to stop scrolling.
 *      Updates based on derived class `expanded`.
 * 2. Adds the mobile-emulated-modal to the derived class component.
 *      Allows targeted CSS.
 * 3. Queries a components parts and exposes them to a wrapping component.
 *      This defaults to false as it's only needed for nested components like Currency/Region Selector
 */
export declare class KatLitMobileElement extends KatLitElement {
    private static noScrollCssClassname;
    protected expandedPropertyName: string;
    protected mobileEmulatedModal: boolean;
    protected includeExportparts: boolean;
    /** Parts available */
    exportparts?: string;
    connectedCallback(): void;
    firstUpdated(): void;
    updated(changedProperties: Map<string, any>): void;
    protected getMobileHeader(expanded: boolean, handleClick: (e?: Event) => void, ariaLabelClose: string, label?: string): {};
    private getPart;
    protected getPartMask(expanded: boolean, legacyName?: string): (part: import("lit-html").Part) => void;
    protected getPartWrapper(expanded: boolean, legacyName?: string): (part: import("lit-html").Part) => void;
    protected getPartContainer(expanded: boolean, legacyName?: string): (part: import("lit-html").Part) => void;
    protected getPartContent(expanded: boolean, legacyName?: string): (part: import("lit-html").Part) => void;
    protected getPartSearch(expanded: boolean, legacyName?: string): (part: import("lit-html").Part) => void;
    protected getPartItem(expanded: boolean, legacyName?: string): (part: import("lit-html").Part) => void;
    scrollOffset: any;
    scrollElement: HTMLElement;
    private disableBodyScrolling;
    private enableBodyScrolling;
}
