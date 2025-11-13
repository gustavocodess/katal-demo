import { KatLitElement } from '../shared/base';
/**
 * @component {kat-action-bar} KatActionBar The action bar provides a standard way to place and organize multiple actions.
 * @slot default Core action buttons.
 * @slot actions Low priority action buttons.
 * @status Production
 * @example Default {"content": "<kat-button>Positive</kat-button><kat-button variant=\"secondary\">Neutral</kat-button><kat-button variant=\"secondary\">Negative</kat-button><kat-button variant=\"tertiary\" slot=\"low-priority\">Cancel</kat-button>"}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatActionBar extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    render(): import("lit-element").TemplateResult;
}
