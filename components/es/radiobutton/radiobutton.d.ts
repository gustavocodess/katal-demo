import { KatLitElement } from '../shared/base';
/**
 * @component {kat-radiobutton} KatalRadiobutton Radio buttons allow users to select a single option from a list of several options. They are collected into groups by the <a href="/components/radiobutton-group/">radio button group component</a>.
 * @guideline Do Group radio buttons by the name attribute. Radio buttons with the same name will function together as a group.
 * @guideline Do Accessibility requirements for Radio buttons require they should be inside an element with role="radiogroup".
 * @example Basic {"label": "Option1", "value":"value1", "checked":"true", "constraint-label":""}
 * @example WithConstraint {"label": "Option1", "value":"value1", "constraint-label":"This is the first option"}
 * @example Disabled {"label": "Option1", "value":"value1", "disabled":"true", "constraint-label":""}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatRadiobutton extends KatLitElement {
    /** The value of the radio button */
    value: string;
    /** The label displayed to the user for */
    label?: string;
    /** Provides users with more information about what they enter into the input */
    constraintLabel?: string;
    /** Whether the radio button is selected or not */
    get checked(): boolean;
    set checked(val: boolean);
    /** The id of the form element */
    get uniqueId(): string;
    set uniqueId(val: string);
    /** The form name of the element */
    name?: string;
    /**
     * The label used for screen readers. By
     * default, screen readers will announce the text from the `label`
     * property. Use `kat-aria-label` when you want screen readers to announce
     * text different from the `label` property.
     */
    katAriaLabel?: string;
    /**
     * The ID of an element used as a
     * label for screen readers. Use this if you are using your own label
     * element as the label of this kat-radiobutton.
     */
    katAriaLabelledby?: string;
    /** Prevents the user from changing the value of an input and prevents events from being triggered */
    disabled?: boolean;
    _thisUniqueId: string;
    _constraintId: string;
    _checked: boolean;
    /** Fires when a radio button has been selected. */
    private _change;
    /** Fires when the user focuses into the radio button. */
    private _focus;
    /** Fires when the user stops focusing the radio button. */
    private _blur;
    static get styles(): import("lit-element").CSSResult[];
    constructor();
    updated(changedProps: any): void;
    handleClick(e: any): void;
    handleFocus(e: any): void;
    handleBlur(e: any): void;
    handleChange(e: any): void;
    /**
     * Call to programmatically focus the radio button.
     * @katalmethod
     */
    focus(): void;
    /**
     * Call to programmatically blur the radio button.
     * @katalmethod
     */
    blur(): void;
    /**
     * Call to programmatically click the radio button.
     * @katalmethod
     */
    click(): void;
    render(): import("lit-element").TemplateResult;
}
