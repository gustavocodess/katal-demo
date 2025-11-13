import { KatLitElement } from '../shared/base';
/**
 * @component {kat-textarea} KatalTextarea A text area allows users to input a large amount of free-form text.
 * @status Production
 * @theme flo
 * @example Empty {"value": "", "placeholder": "", "disabled": "", "label": "", "constraint-label": "", "constraint-emphasis": "", "state": "", "state-emphasis": "", "state-label": ""}
 * @example Placeholder {"value": "", "placeholder": "Place example text here", "disabled": "", "label": "", "constraint-label": "", "constraint-emphasis": "", "state": "", "state-emphasis": "", "state-label": ""}
 * @example Pre-filled {"value": "Lorem ipsum...", "placeholder": "", "disabled": "", "label": "", "constraint-label": "", "constraint-emphasis": "", "state": "", "state-emphasis": "", "state-label": ""}
 * @example Disabled {"value": "Lorem ipsum...", "placeholder": "", "disabled": "true", "label": "", "constraint-label": "", "constraint-emphasis": "", "state": "", "state-emphasis": "", "state-label": ""}
 * @example Complex {"value": "Way back when I was just a little bitty boy living in a box under the stairs of corner of the basement of the house half a block down the street from Jerrys Bait Shop; you know the place...", "disabled": "", "placeholder": "Way back when I was...", "label": "Life Story", "constraint-label": "Must be thorough and dramatic", "constraint-emphasis": "Note", "state": "error", "state-emphasis": "Warning", "state-label": "Stories about New Mexico are too long and not permitted"}
 * @example WithTooltip {"value": "", "placeholder": "Place example text here", "label": "Textarea with Tooltip",
 * "tooltip-text": "tooltip content!"}
 * @example Small {"value": "", "placeholder": "Place example text here", "label": "Small Textarea", "size": "small"}
 * @event blur This event fires whenever the textarea is un-selected.
 * @event input This event fires whenever the user types a single character.
 * @event change This event fires whenever the user commits their change.
 * @event focus This event fires whenever the textarea is selected.
 * @event keydown This event fires whenever the keyboard starts entering a character.
 * @event keyup This event fires whenever the keyboard is finished entering a character.
 * @event mouseup This event fires whenever the mouse button is released.
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatTextarea extends KatLitElement {
    _textarea: HTMLDataElement;
    _value: string;
    /** The id on the inner textarea, only necessary if the user plans to wire up their own label element */
    uniqueId: string;
    /** This is the text that will be displayed to the user */
    get value(): string;
    set value(val: string);
    /** The name that will be submitted in a form */
    name?: string;
    /** The text that will be displayed to the user until the user enters text */
    placeholder?: string;
    /** Label that describes what the input represents */
    label?: string;
    /** Optional pretext for the constraint label.  Used to provide additional context to the constraint for the input */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the input */
    constraintLabel?: string;
    /**
     * The size of the selected option.
     * @enum {value} large Large textarea - Default
     * @enum {value} small Small textarea
     */
    size?: 'large' | 'small';
    /**
     * Setting the state of the input changes its look to give the user more information about what they have entered.  This value must be set for State Labels to show up.
     * @enum {value} error Lets the user know there is a problem with the value they have entered in the input
     */
    state?: string;
    /** Optional pretext for the state label.  Used to provide additional context to the state for the input */
    stateEmphasis?: string;
    /** Provides users with more information about why the input is in the state its in */
    stateLabel?: string;
    /** Prevents the user from changing the value of an input and prevents events from being triggered */
    disabled?: boolean;
    /** Prevents the user from submitting unless provided */
    required?: boolean;
    /** The maximum number of characters allowed in the element */
    maxLength?: number;
    /** The label of the textarea visible only to screenreaders. */
    katAriaLabel?: string;
    /**
     * The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is
     * set.
     */
    tooltipText?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /**
     * Controls whether element may be checked for spelling errors. Defaults to false.
     * See https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/spellcheck#security_and_privacy_concerns before enabling.
     */
    katSpellcheck: boolean;
    static get styles(): import("lit-element").CSSResult[];
    firstUpdated(): void;
    updated(changedProps: any): void;
    isFormInputNeeded(): boolean;
    setupFormInput(input: HTMLTextAreaElement): void;
    _handleChange(e: any): void;
    focus(): void;
    render(): import("lit-element").TemplateResult;
}
