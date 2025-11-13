import { KatLitElement } from '../shared/base';
/**
 * @component {kat-checkbox} KatalCheckbox Checkboxes offer users an independent, binary choice. When used in a group, checkboxes allow users to evaluate each option independently and select one, multiple, or none.
 * @slot default The contents of the checkbox label
 * @status Production
 * @theme flo
 * @example Basic {"label": "Are you sure?", "checked":"false", "constraint-label": ""}
 * @example Constraint {"label": "Are you Sure", "constraint-label":"This means an action will happen", "checked":"true"}
 * @guideline Do Use checkboxes to allow customers to select any number independent of options including zero, one, or several.
 * @guideline Do Use sentence case with clear, concise labels.
 * @guideline Do Use at least one of these labels: label, constriant-label, aria-label, or aria-labelledby to for screen readers.
 * @guideline The label used for screen readers will use the first available attribute in this order: aria-label, aria-labelledby, label, constraint-label.
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatCheckbox extends KatLitElement {
    /** The name that will be used when sending form data. */
    name?: string;
    /** The value that is used when sending form data. Defaults to "on". */
    value: string;
    /** The text that is displayed to the user. */
    label?: string;
    /** Optional text for the checkbox displayed below the normal label */
    constraintLabel?: string;
    /** Used to label the checkbox when label or constraintLabel doesn't make sense. */
    katAriaLabel?: string;
    /** The id of another element used to label the checkbox for accessibility purposes. */
    katAriaLabelledby?: string;
    /** The state of the checkbox. */
    checked?: boolean;
    /** Determines if the checkbox is eligible to be clicked or not. */
    disabled?: boolean;
    /** Sets the indeterminate state. */
    indeterminate: boolean;
    static get styles(): import("lit-element").CSSResult[];
    /** Fires whenever the checkbox value is changed. */
    private _change;
    constructor();
    updated(changedProperties: any): void;
    isFormInputNeeded(): boolean;
    setupFormInput(input: HTMLInputElement): void;
    onKeyDown(evt: any): void;
    onClick(evt: any): void;
    focus(): void;
    render(): import("lit-element").TemplateResult;
}
