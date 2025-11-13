import { KatLitElement } from '../shared/base';
/**
 * @component {kat-panel} KatalPanel The panel is a content container that exists outside the main page structure, like a modal. It provides a space for contextual information and/or actions that would otherwise clutter the page if included in the main body of the page. The panel will remain active until the user explicitly chooses to dismiss it by clicking the close button or completing an action.
 * @status Production
 * @slot default The body content of the panel.
 * @slot header The title of the panel.
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatPanel extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** Determines if the panel is open or closed. Defaults to false. */
    visible?: boolean;
    /** Whether the panel can be dismissed. When true, the panel will render without a close button. Defaults to false. */
    persistent?: boolean;
    /** Title text. Displayed on the same axis as the 'close' button. */
    header?: string;
    /** Defines the label read to screen-reader users */
    katAriaLabel?: string;
    /** Emits when the panel dialog is opened. */
    private _open;
    /** Emits when the panel dialog is closed. */
    private _close;
    open(): Promise<void>;
    close(): Promise<void>;
    handleKeyDown(e: any): void;
    renderHeader(): import("lit-element").TemplateResult;
    render(): import("lit-element").TemplateResult;
}
