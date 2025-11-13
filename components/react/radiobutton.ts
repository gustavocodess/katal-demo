import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatRadiobutton = createReactWrapper<
  KatRadiobutton.Element,
  KatRadiobutton.Props
>(
  'kat-radiobutton',
  'KatRadiobutton',
  {
    'constraintLabel': 'constraint-label',
    'katAriaLabel': 'kat-aria-label',
    'katAriaLabelledby': 'kat-aria-labelledby',
    'uniqueId': 'unique-id',
  },
  {
    'onBlur': 'blur',
    'onChange': 'change',
    'onFocus': 'focus',
  },
);

export namespace KatRadiobutton {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/radiobutton').KatRadiobutton;

  export interface _OwnProps {
    /** Whether the radio button is selected or not */
    checked?: boolean;
    /** Provides users with more information about what they enter into the input */
    constraintLabel?: string;
    /** Prevents the user from changing the value of an input and prevents events from being triggered */
    disabled?: boolean;
    /** The label used for screen readers. By default, screen readers will announce the text from the `label` property. Use `kat-aria-label` when you want screen readers to announce text different from the `label` property. */
    katAriaLabel?: string;
    /** The ID of an element used as a label for screen readers. Use this if you are using your own label element as the label of this kat-radiobutton. */
    katAriaLabelledby?: string;
    /** The label displayed to the user for */
    label?: string;
    /** The form name of the element */
    name?: string;
    /** The id of the form element */
    uniqueId?: string;
    /** The value of the radio button */
    value: string;

    onBlur?: (e: BlurEvent) => void;
    onChange?: (e: ChangeEvent) => void;
    onFocus?: (e: FocusEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type BlurEvent = TypedCustomEvent<Element, any>;
  export type ChangeEvent = TypedCustomEvent<Element, { checked: boolean; value: string; }>;
  export type FocusEvent = TypedCustomEvent<Element, any>;
}
