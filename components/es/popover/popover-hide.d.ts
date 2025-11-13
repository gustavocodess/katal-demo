import { KatLitElement } from '../shared/base';
/**
 * @component {kat-popover-hide} KatalPopoverHide A simple wrapper element that binds a click event and closes the popover.
 */
export declare class KatPopoverHide extends KatLitElement {
    static get styles(): import("lit-element").CSSResult;
    constructor();
    _handleClick(): void;
    render(): import("lit-element").TemplateResult;
}
