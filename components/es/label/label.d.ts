import { KatLitElement } from '../shared/base';
import './label.flo.theme.scss';
/**
 * @component {kat-label} KatalLabel A label gives the user additional context about another component, such as an input or form field. Many components have this label component built in to them already, but this component can also be used independently to add a label when one is not already included.
 * @status production
 * @slot default Contents will be used as the children of the kat-label element. Takes precedence over text and emphasis properties.
 * @example Basic {"text": "Password", "variant": "", "state":"", "emphasis":""}
 * @example Constraint {"text": "Passwords must contain one of each of the following: letter, number, symbol", "variant": "constraint", "state":""}
 * @example Constraint-Error {"text": "Passwords must contain one of each of the following: letter, number, symbol", "emphasis":"", "variant": "constraint", "state":"error"}
 * @example Constraint-With-Emphasis {"text": "Passwords must contain one of each of the following: letter, number, symbol", "variant": "constraint", "state":"", "emphasis": "Attention"}
 * @example Constraint-With-Emphasis-Error {"text": "Passwords must contain one of each of the following: letter, number, symbol", "emphasis":"Attention", "variant": "constraint", "state":"error"}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatLabel extends KatLitElement {
    /**
     * This ID is given to the inner label used to implement label to component association.
     * Treat this like the id attribute of a regular HTML element.
     */
    uniqueId?: string;
    /** Text that shows before the main content of the label.  Gives addtional context to the message */
    emphasis?: string;
    /** The text that will be displayed to the user */
    text?: string;
    /**
     * The type of label displayed to a user
     * @enum {value} default Normal label used for things such as form inputs
     * @enum {value} constraint Used for providing additional context to a form input such as expected format
     */
    variant: string;
    /**
     * The type of label displayed.
     * @enum {value} default This is a normal label with no state associated with it
     * @enum {value} error Used when the associated content is invalid and the User must take action to correct it.
     */
    state?: string;
    /** The element to associate the label with */
    for?: string;
    /**
     * The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is
     * set.
     */
    tooltipText?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon: string;
    private _slotChanged;
    static get styles(): import("lit-element").CSSResult[];
    constructor();
    updated(changedProperties: any): void;
    firstUpdated(): void;
    render(): import("lit-html").TemplateResult;
}
