import { KatLitElement } from '../shared/base';
/**
 * @component {kat-radiobutton-group} KatalRadioButtonGroup A radio button group combines multiple radio buttons, allowing users to select a single option from a list of several options.
 * @guideline Do Ensure all input fields have a label.
 * @status Production
 * @theme flo
 * @slot label Static slot. Content to be displayed on top of the component. Defaults to empty.
 * @example Basic {"name": "group1", "value": "one", "label":"Radio Button Group", "options": [{"value": "one", "label": "First option"}, {"value": "two", "label": "Second option"},{"value": "three", "label": "Third option"}]}
 * @example Disabled {"name": "group1", "disabled": true, "value": "one", "label":"Radio Button Group", "options": [{"value": "one", "label": "First option"}, {"value": "two", "label": "Second option"}, {"value": "three", "label": "Third option"}]}
 * @example Complex {"name": "group1", "value": "one", "label":"Radio Button Group", "constraint-label": "Longer description of the group.", "error-label": "Please select a option", "options": [{"value": "one", "label": "First option", "constraintLabel": "secondary label on first option"}, {"value": "two", "label": "Second option (disabled)", "disabled": true}, {"value": "three", "label": "Third option"}]}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatRadiobuttonGroup extends KatLitElement {
    /** The name used to group radio buttons. */
    name: string;
    /** If set then the child button with the same value will be selected. */
    value?: string;
    /** An array of options used to populate the group with radio buttons. Each item in the array is a object and the properties are assigned to the radio buttons as properties. e.g. [{"label":"First","value":"1", "constraintLabel": "secondary label"}, {"label":"Second","value":"2"}] */
    options: {
        name: string;
        disabled?: boolean;
        label: string;
        constraintLabel?: string;
        value: string;
    }[];
    /** The title of the whole group. */
    label?: string;
    /** A message explaining the purpose of the group. */
    constraintLabel?: string;
    /** The error message to display for the group. */
    errorLabel?: string;
    /** If set will disable all radio buttons in the group. */
    disabled?: boolean;
    _groupLabelId: string;
    _groupConstraintLabelId: string;
    /** Fires whenever the selected radio button changes. */
    private _change;
    /** Fires whenever a radio button in the group is focused and the last focused element was outside the group. */
    private _focus;
    /** Fires whenever focus leaves any of the radio buttons in the group to an element outside of the group. */
    private _blur;
    static get styles(): import("lit-element").CSSResult[];
    constructor();
    updated(changedProps: any): void;
    handleRadioChange(e: any): void;
    handleRadioFocus(e: any): void;
    handleRadioBlur(e: any): void;
    /**
     * Programmatically focus the group. Focuses the first radio button.
     * @katalmethod
     */
    focus(): void;
    /**
     * Programmatically blur any focused radio buttons.
     * @katalmethod
     */
    blur(): void;
    render(): import("lit-html").TemplateResult;
}
