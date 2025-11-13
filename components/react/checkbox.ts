import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatCheckbox = createReactWrapper<
  KatCheckbox.Element,
  KatCheckbox.Props
>(
  'kat-checkbox',
  'KatCheckbox',
  {
    'constraintLabel': 'constraint-label',
    'katAriaLabel': 'kat-aria-label',
    'katAriaLabelledby': 'kat-aria-labelledby',
  },
  {
    'onChange': 'change',
  },
);

export namespace KatCheckbox {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/checkbox').KatCheckbox;

  export interface _OwnProps {
    /** The state of the checkbox. */
    checked?: boolean;
    /** Optional text for the checkbox displayed below the normal label */
    constraintLabel?: string;
    /** Determines if the checkbox is eligible to be clicked or not. */
    disabled?: boolean;
    /** Sets the indeterminate state. */
    indeterminate?: boolean;
    /** Used to label the checkbox when label or constraintLabel doesn't make sense. */
    katAriaLabel?: string;
    /** The id of another element used to label the checkbox for accessibility purposes. */
    katAriaLabelledby?: string;
    /** The text that is displayed to the user. */
    label?: string;
    /** The name that will be used when sending form data. */
    name?: string;
    /** The value that is used when sending form data. Defaults to "on". */
    value?: string;

    onChange?: (e: ChangeEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { checked: boolean; }>;
}
