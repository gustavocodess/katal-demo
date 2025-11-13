import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatDatePicker = createReactWrapper<
  KatDatePicker.Element,
  KatDatePicker.Props
>(
  'kat-date-picker',
  'KatDatePicker',
  {
    'constraintEmphasis': 'constraint-emphasis',
    'constraintLabel': 'constraint-label',
    'katAriaLabel': 'kat-aria-label',
    'showClear': 'show-clear',
    'stateEmphasis': 'state-emphasis',
    'stateLabel': 'state-label',
    'tooltipPosition': 'tooltip-position',
    'tooltipText': 'tooltip-text',
    'tooltipTriggerIcon': 'tooltip-trigger-icon',
  },
  {
    'onChange': 'change',
    'onInvalid': 'invalid',
  },
);

export namespace KatDatePicker {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/date-picker').KatDatePicker;

  export interface _OwnProps {
    /** Specifies the autocomplete behavior that a browser should attempt: https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete */
    autocomplete?: string;
    /** Optional pretext for the constraint label.  Used to provide additional context to the constraint for the date-picker */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the date-picker */
    constraintLabel?: string;
    /** The current value as a standard Date object. Setting this attribute/property is exactly the same as setting "value". The "date-value" attribute will not be kept up-to-date automatically. */
    datevalue?: string | Date;
    /** If true, the datepicker will be disabled and unable to be interacted with. */
    disabled?: boolean;
    /** Defines a function that is called each time a day is rendered. Passes the date the day represents. Returns a configuration object that contains the date rendering style and accessibility content or null if no specific styling is applicable to the date. style attribute must be one of "color-code-01" | "color-code-02" | "color-code-03" | "color-code-04" | "color-code-05" | "color-code-06" | "color-code-07" | "color-code-08" | "color-code-09" | "color-code-10". Each style must be accompanied with a corresponding accessibility blurb that describes the specifics of the date. E.G. {style: 'color-code-01', ariaLabel: 'Bookings today require payment.'} */
    getDateDecorationConfig?: (date: Date) => { style: string; ariaLabel: string; } | null;
    /** Sets the function used to determine which dates are disabled. Called for each date rendered in the date picker to determine if the date should be disabled. If this function returns true, the given date will be disabled. If the logic of this function is changed, the disabled state will only be displayed after the next time the user opens the date picker calendar. If instead you use this setter to set the function again, the calendar will be re-rendered immediately with the new logic. */
    isDateDisabled?: (date: Date) => boolean;
    /** The label used exclusively by screenreaders as a fallback if the regular label is not specified. */
    katAriaLabel?: string;
    /** Set the Label for the input */
    label?: string;
    /** The locale the calendar should be using */
    locale?: string;
    /** Set the name attribute for the input */
    name?: string;
    /** Displays an 'x' icon to clear the input. Defaults to `false`. */
    showClear?: boolean;
    /** The size of the date picker. */
    size?: Size;
    /** Setting the state of the date-picker changes its look to give the user more information about what they have entered.  This value must be set for State Labels to show up. */
    state?: State;
    /** Optional pretext for the state label. Used to provide additional context to the state for the date-picker */
    stateEmphasis?: string;
    /** Provides users with more information about why the date-picker is in the state it's in. */
    stateLabel?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is set. */
    tooltipText?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /** Set the value for the date picker. This will only emit an 'invalid' date if it is not well-formed. No 'change' event is emitted if successfully set */
    value?: string | Date;

    onChange?: (e: ChangeEvent) => void;
    onInvalid?: (e: InvalidEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { value: string | Date; isoValue: string; dateObject: Date; }>;
  export type InvalidEvent = TypedCustomEvent<Element, { value: string; }>;

  export type Size =
    /** Large date picker - Default */
    | 'large'
    /** Small date picker */
    | 'small';

  export type State =
    /** Lets the user know there is a problem with the value they have entered in the date-picker. */
    | 'error';
}
