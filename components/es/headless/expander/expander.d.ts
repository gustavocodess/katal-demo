import { KatLitElement } from '../../shared/base';
export declare class HeadlessExpander extends KatLitElement {
    static styles: import("lit-element").CSSResult[];
    /** Whether the content is displayed or not. */
    open?: boolean;
    /** The icon to display when the expander is open. Defaults to `expand_less`. */
    iconOpen: string;
    /** The icon to display when the expander is closed. Defaults to `expand_more`. */
    iconClose: string;
    /** Fired when the expander changes state. */
    private _toggle;
    private _control;
    focus(): void;
    toggle(open?: boolean): void;
    private _handleToggle;
    render(): import("lit-element").TemplateResult;
}
