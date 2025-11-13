import { KatLitElement } from '../shared/base';
/**
 * @component {kat-panel-wrapper} KatalPanelWrapper A wrapper for a kat-panel. Controls how the panel interacts with its side-by-side content.
 * @subcomponent ./panel.ts
 * @status Production
 * @slot default Main body content.
 * @slot panel Panel content.
 * @example Panel {"content": "<p>Main body content. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doeiusmod tempor incididunt ut labore et dolore magna aliqua.</p><kat-panel slot=\"panel\" header=\"Panel header\">Panel Content.</kat-panel>"}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatPanelWrapper extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** The visibility of the slotted kat-panel. Can also be controlled via the `visible` property on the panel. Defaults to false. */
    panelVisible?: boolean;
    /** The behavior of how the slotted kat-panel interacts with the content. Defaults to overlay. */
    variant?: 'slide' | 'overlay';
    /** The size of the panel. Defaults to 'small'. */
    size?: 'small' | 'large';
    constructor();
    private _handlePanelEvent;
    firstUpdated(): void;
    render(): import("lit-element").TemplateResult;
}
