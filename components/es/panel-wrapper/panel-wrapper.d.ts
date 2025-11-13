import { KatLitElement } from '../shared/base';
/**
 * @component {kat-panel-wrapper} KatalPanelWrapper A wrapper for a kat-panel. Controls how the panel interacts with its side-by-side content. The panel is a content container that exists outside the main page structure, like a modal. It provides a space for contextual information and/or actions that would otherwise clutter the page if included in the main body of the page. The panel will remain active until the user explicitly chooses to dismiss it by clicking the close button or completing an action.
 * @subcomponent ./panel.ts
 * @status Production
 * @slot default Main body content.
 * @slot panel Panel content.
 * @example Panel {
 *    "script": "document.querySelector('#toggle-panel').addEventListener('click', () => {
 *      const panel = document.querySelector('kat-panel');
 *
 *      if (panel.visible) {
 *        panel.close();
 *      } else {
 *        panel.open();
 *      }
 *    })",
 *    "content": "
 *      <kat-button id='toggle-panel'>Toggle Panel</kat-button>
 *      <kat-panel slot=\"panel\" header=\"Panel header\">
 *        <p>Main body content. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
 *      </kat-panel>
 *    "}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatPanelWrapper extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** The visibility of the slotted kat-panel. Can also be controlled via the `visible` property on the panel. Defaults to false. */
    panelVisible?: boolean;
    /**
     * The behavior of how the slotted kat-panel interacts with the content. Defaults to overlay.
     * @enum {value} overlay Panel will display over the main body content.
     * @enum {value} slide Panel will push main body content out of the way.
     */
    variant?: 'slide' | 'overlay';
    /** The size of the panel. Defaults to 'small'.
     * @enum {value} small Panel will inhabit a small portion of the screen.
     * @enum {value} large Panel will inhabit a large portion of the screen.
     */
    size?: 'small' | 'large';
    /** Controls whether the background mask is visible.  Only available when variant is overlay. Defaults to false. */
    maskBackground?: boolean;
    constructor();
    private _handlePanelEvent;
    firstUpdated(): void;
    render(): import("lit-element").TemplateResult;
}
