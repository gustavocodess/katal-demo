import { KatLitElement } from '../shared/base';
/**
 * @component {kat-input} KatalInput An input allows users to input a short amount of free-form text.
 * @guideline Do All input fields should have a label.
 * @guideline Do Allow for extra space for extra characters when localized into other languages.
 * @guideline Do Include brief hint (placeholder) text inside an input field if you need to indicate what the customer should type into the field, however leave the field blank if the label is self-explanatory.
 * @event blur This event fires whenever the input is unselected.
 * @event input This event fires whenever the user types a single character.
 * @event change This event fires whenever the user commits their change.
 * @event focus This event fires whenever the input is selected.
 * @event keydown This event fires whenever the keyboard starts entering a character.
 * @event keyup This event fires whenever the keyboard is finished entering a character.
 * @event mouseup This event fires whenever the mouse button is released.
 * @status Production
 * @theme flo
 * @example Basic {"value": "John Doe", "label":"Name", "type":"text"}
 * @example WithConstraint {"value": "John Doe", "label":"Name", "type":"text","constraint-emphasis":"Attention:", "constraint-label":"This is your first and last name"}
 * @example ErrorState {"value": "", "label":"Name", "type":"text","state-emphasis":"Error:", "state-label":"your name is required", "state": "error"}
 * @example Disabled {"value": "John Doe", "label":"Name", "type":"text", "disabled":"true"}
 * @example WithTooltip {"label": "Input with tooltip", "value": "", "tooltip-text": "Hello world"}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatInput extends KatLitElement {
    /** The input provided by the user that can be edited */
    get value(): string;
    set value(val: string);
    /**
     * The type of input to display to a user.
     * @enum {value} text Collects basic text input from a user.  This is the default option
     * @enum {value} password Allows a user to enter a password
     * @enum {value} number Allows a user to enter in a number only
     * @enum {value} email defines a field for an e-mail address
     * @enum {value} search defines a text field for entering a search string
     * @enum {value} url defines a field for entering a URL.
     */
    type: string;
    /** Label that describes what the input represents */
    label?: string;
    /** Used to associate an external label to an input.  See the kat-label for attribute. */
    uniqueId: string;
    /** Provides a example of what the user is suppose to enter */
    placeholder?: string;
    /** Optional pretext for the constraint label.  Used to provide additional context to the constraint for the input */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the input */
    constraintLabel?: string;
    /**
     * The size of the selected option.
     * @enum {value} large Large input box - Default
     * @enum {value} small Small input box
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
    /** Specifies the intervals numbers can be entered */
    step?: string;
    /** Prevents the user from changing the value of an input, prevents events from being triggered, prevents value collection in a form */
    disabled?: boolean;
    /** Specifies the value of the input when it is sent to the server in a form submission */
    name?: string;
    /** Specifies a regular expression that the value is checked against */
    pattern?: string;
    /** Specifies that the element is read only */
    readOnly?: boolean;
    /**
     * Specifies that the element should receive focus by default
     * @required false
     */
    autofocus: boolean;
    /** Adds a red border around the input area if the user clicks away from that input area without entering any text. This is meant as a visual cue and does not automatically prevent the form from being submitted. */
    required?: boolean;
    /**
     * Specifies the maxlength
     * @type {string | number}
     */
    maxLength?: number;
    /**
     * Specifies a minimum value
     * @type {string | number}
     */
    min?: number;
    /**
     * Specifies a max value
     * @type {string | number}
     */
    max?: number;
    /**
     * Specifies the autocomplete behaviour that a browser should attempt:
     * https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete
     */
    autocomplete?: string;
    /** The label used exclusively by screenreaders as a fallback if the regular label is not specified. */
    katAriaLabel?: string;
    /**
     * Controls whether element may be checked for spelling errors. Defaults to false.
     * See https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/spellcheck#security_and_privacy_concerns before enabling.
     */
    katSpellcheck: boolean;
    /**
     * The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is
     * set.
     */
    tooltipText?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /** Displays an 'x' icon to clear the input. Defaults to `false`. */
    showClear?: boolean;
    /**
     * Hints at the type of data that might be entered by the user while editing the element or its contents. This allows a browser to display an appropriate virtual keyboard.
     * https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode
     * @enum {value} none No virtual keyboard. For when the page implements its own keyboard input control.
     * @enum {value} text (default value) Standard input keyboard for the user's current locale.
     * @enum {value} decimal Fractional numeric input keyboard containing the digits and decimal separator for the user's locale (typically . or ,). Devices may or may not show a minus key (-).
     * @enum {value} numeric Numeric input keyboard, but only requires the digits 0–9. Devices may or may not show a minus key.
     */
    inputMode: string;
    /**
     * Defines what action label (or icon) to present for the enter key on virtual keyboards.
     * If no enterKeyHint is provided, the user agent might use contextual information from the inputmode, type, or pattern attributes to display a suitable enter key label (or icon).
     * https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/enterkeyhint
     * @enum {value} enter typically indicating inserting a new line.
     * @enum {value} done typically meaning there is nothing more to input and the input method editor (IME) will be closed.
     * @enum {value} go typically meaning to take the user to the target of the text they typed.
     * @enum {value} next typically taking the user to the next field that will accept text.
     * @enum {value} previous typically taking the user to the previous field that will accept text.
     * @enum {value} search typically taking the user to the results of searching for the text they have typed.
     * @enum {value} send typically delivering the text to its target.
     */
    enterKeyHint: string;
    static get styles(): import("lit-element").CSSResult[];
    _value: string;
    _input: HTMLDataElement;
    firstUpdated(): void;
    updated(changedProps: any): void;
    isFormInputNeeded(): boolean;
    isSpellCheckFalse(): boolean;
    setupFormInput(input: HTMLInputElement): void;
    _handleChange(e: any): void;
    _handleBlur(): void;
    focus(): void;
    render(): import("lit-element").TemplateResult;
    _handleSearch(): void;
    _onClear(e: any): void;
}
