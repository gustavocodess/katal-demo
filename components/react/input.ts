import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatInput = createReactWrapper<
  KatInput.Element,
  KatInput.Props
>(
  'kat-input',
  'KatInput',
  {
    'constraintEmphasis': 'constraint-emphasis',
    'constraintLabel': 'constraint-label',
    'katAriaLabel': 'kat-aria-label',
    'katSpellcheck': 'kat-spellcheck',
    'showClear': 'show-clear',
    'stateEmphasis': 'state-emphasis',
    'stateLabel': 'state-label',
    'tooltipPosition': 'tooltip-position',
    'tooltipText': 'tooltip-text',
    'tooltipTriggerIcon': 'tooltip-trigger-icon',
    'uniqueId': 'unique-id',
  },
  {
    'onBlur': 'blur',
    'onChange': 'change',
    'onFocus': 'focus',
    'onInput': 'input',
    'onKeydown': 'keydown',
    'onKeyup': 'keyup',
    'onMouseup': 'mouseup',
  },
);

export namespace KatInput {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/input').KatInput;

  export interface _OwnProps {
    /** Specifies the autocomplete behaviour that a browser should attempt: https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete */
    autocomplete?: string;
    /** Specifies that the element should receive focus by default */
    autofocus?: boolean;
    /** Optional pretext for the constraint label.  Used to provide additional context to the constraint for the input */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the input */
    constraintLabel?: string;
    /** Prevents the user from changing the value of an input, prevents events from being triggered, prevents value collection in a form */
    disabled?: boolean;
    /** Defines what action label (or icon) to present for the enter key on virtual keyboards. If no enterKeyHint is provided, the user agent might use contextual information from the inputmode, type, or pattern attributes to display a suitable enter key label (or icon). https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/enterkeyhint */
    enterkeyhint?: Enterkeyhint;
    /** Hints at the type of data that might be entered by the user while editing the element or its contents. This allows a browser to display an appropriate virtual keyboard. https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode */
    inputmode?: Inputmode;
    /** The label used exclusively by screenreaders as a fallback if the regular label is not specified. */
    katAriaLabel?: string;
    /** Controls whether element may be checked for spelling errors. Defaults to false. See https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/spellcheck#security_and_privacy_concerns before enabling. */
    katSpellcheck?: boolean;
    /** Label that describes what the input represents */
    label?: string;
    /** Specifies a max value */
    max?: string | number;
    /** Specifies the maxlength */
    maxlength?: string | number;
    /** Specifies a minimum value */
    min?: string | number;
    /** Specifies the value of the input when it is sent to the server in a form submission */
    name?: string;
    /** Specifies a regular expression that the value is checked against */
    pattern?: string;
    /** Provides a example of what the user is suppose to enter */
    placeholder?: string;
    /** Specifies that the element is read only */
    readonly?: boolean;
    /** Adds a red border around the input area if the user clicks away from that input area without entering any text. This is meant as a visual cue and does not automatically prevent the form from being submitted. */
    required?: boolean;
    /** Displays an 'x' icon to clear the input. Defaults to `false`. */
    showClear?: boolean;
    /** The size of the selected option. */
    size?: Size;
    /** Setting the state of the input changes its look to give the user more information about what they have entered.  This value must be set for State Labels to show up. */
    state?: State;
    /** Optional pretext for the state label.  Used to provide additional context to the state for the input */
    stateEmphasis?: string;
    /** Provides users with more information about why the input is in the state its in */
    stateLabel?: string;
    /** Specifies the intervals numbers can be entered */
    step?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is set. */
    tooltipText?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /** The type of input to display to a user. */
    type?: Type;
    /** Used to associate an external label to an input.  See the kat-label for attribute. */
    uniqueId?: string;
    /** The input provided by the user that can be edited */
    value?: string;

    onBlur?: (e: BlurEvent) => void;
    onChange?: (e: ChangeEvent) => void;
    onFocus?: (e: FocusEvent) => void;
    onInput?: (e: InputEvent) => void;
    onKeydown?: (e: KeydownEvent) => void;
    onKeyup?: (e: KeyupEvent) => void;
    onMouseup?: (e: MouseupEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type BlurEvent = TypedCustomEvent<Element, any>;
  export type ChangeEvent = TypedCustomEvent<Element, any>;
  export type FocusEvent = TypedCustomEvent<Element, any>;
  export type InputEvent = TypedCustomEvent<Element, any>;
  export type KeydownEvent = TypedCustomEvent<Element, any>;
  export type KeyupEvent = TypedCustomEvent<Element, any>;
  export type MouseupEvent = TypedCustomEvent<Element, any>;

  export type Enterkeyhint =
    /** typically meaning there is nothing more to input and the input method editor (IME) will be closed. */
    | 'done'
    /** typically indicating inserting a new line. */
    | 'enter'
    /** typically meaning to take the user to the target of the text they typed. */
    | 'go'
    /** typically taking the user to the next field that will accept text. */
    | 'next'
    /** typically taking the user to the previous field that will accept text. */
    | 'previous'
    /** typically taking the user to the results of searching for the text they have typed. */
    | 'search'
    /** typically delivering the text to its target. */
    | 'send';

  export type Inputmode =
    /** Fractional numeric input keyboard containing the digits and decimal separator for the user's locale (typically . or ,). Devices may or may not show a minus key (-). */
    | 'decimal'
    /** No virtual keyboard. For when the page implements its own keyboard input control. */
    | 'none'
    /** Numeric input keyboard, but only requires the digits 0–9. Devices may or may not show a minus key. */
    | 'numeric'
    /** (default value) Standard input keyboard for the user's current locale. */
    | 'text';

  export type Size =
    /** Large input box - Default */
    | 'large'
    /** Small input box */
    | 'small';

  export type State =
    /** Lets the user know there is a problem with the value they have entered in the input */
    | 'error';

  export type Type =
    /** defines a field for an e-mail address */
    | 'email'
    /** Allows a user to enter in a number only */
    | 'number'
    /** Allows a user to enter a password */
    | 'password'
    /** defines a text field for entering a search string */
    | 'search'
    /** Collects basic text input from a user.  This is the default option */
    | 'text'
    /** defines a field for entering a URL. */
    | 'url';
}
