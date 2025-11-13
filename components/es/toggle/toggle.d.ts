import { KatLitElement } from '../shared/base';
/**
 * @component {kat-toggle} KatalToggle Toggles allow the user to switch between two states or to turn something on and off and immediately update the backend state without requiring a "save" or other confirmation action.
 * @guideline Do Only use for binary states such as on/off, visible/hidden, and enabled/disabled.
 * @guideline Dont Don't use toggles for selecting between two choices, for example, red/green. Instead, use radio buttons.
 * @slot default Elements without a named slot attribute appearsinside the default description text slot. Is always visible.
 * @slot checked "Checked" helper text appears inside the toggle description section. Only visible when checked is true.
 * @slot unchecked "Unchecked" helper text appears inside the toggle description section. Only visible when checked is false.
 * @status Production
 * @theme flo
 * @example Slotted {"checked": true, "content": "<kat-statusindicator slot=\"checked\" variant=\"success\" label=\"nice\"></kat-statusindicator><kat-statusindicator slot=\"unchecked\" variant=\"error\" label=\"no go\"></kat-statusindicator>"}
 * @example Disabled {"checked": false, "disabled": true, "content": "<span>Disabled</span>"}
 * @example CheckedText {"checked": true, "text-checked": "visible when the toggle is checked"}
 * @example UncheckedText {"checked": false, "text-unchecked": "visible when the toggle is unchecked"}
 * @a11y {keyboard}
 * @a11y {contrast}
 * @a11y {sr}
 */
export declare class KatToggle extends KatLitElement {
    /** Input name - submitted as a pair with toggle's value as part of the form data. */
    name?: string;
    /** Prohibits toggle click/change events. */
    disabled?: boolean;
    /** Binary state indicating whether the toggle is "on/active" or "off/inactive". */
    checked?: boolean;
    /** Text to display when the toggle is checked. Defaults to empty string. */
    textChecked?: string;
    /** Text to display when the toggle is not checked. Defaults to empty string. */
    textUnchecked?: string;
    /** Input value. Defaults to native checkbox "on". */
    value?: string;
    /** The id on the inner checkbox input, only necessary if the user plans to wire up their own label element */
    uniqueId: string;
    /** Fires whenever the toggle is clicked. */
    private _change;
    static get styles(): import("lit-element").CSSResult[];
    _handleToggle(e: any): void;
    _handleKeyDown(e: any): void;
    /**
     * Call to toggle the toggle "checked" state. Fires the 'change' event.
     * @param {Boolean} toState The checked state to toggle to. If undefined, toggles from the current state.
     * @katalmethod
     */
    toggle(toState?: boolean): Promise<void>;
    render(): import("lit-html").TemplateResult;
    createRenderRoot(): ShadowRoot;
}
