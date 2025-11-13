import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatRadiobuttonGroup = createReactWrapper<
  KatRadiobuttonGroup.Element,
  KatRadiobuttonGroup.Props
>(
  'kat-radiobutton-group',
  'KatRadiobuttonGroup',
  {
    'constraintLabel': 'constraint-label',
    'errorLabel': 'error-label',
  },
  {
    'onBlur': 'blur',
    'onChange': 'change',
    'onFocus': 'focus',
  },
  [
    'label',
  ],
);

export namespace KatRadiobuttonGroup {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/radiobutton-group').KatRadiobuttonGroup;

  export interface _OwnProps {
    /** A message explaining the purpose of the group. */
    constraintLabel?: string;
    /** If set will disable all radio buttons in the group. */
    disabled?: boolean;
    /** The error message to display for the group. */
    errorLabel?: string;
    /** The title of the whole group. */
    label?: React.ReactNode;
    /** The name used to group radio buttons. */
    name: string;
    /** An array of options used to populate the group with radio buttons. Each item in the array is a object and the properties are assigned to the radio buttons as properties. e.g. [{"label":"First","value":"1", "constraintLabel": "secondary label"}, {"label":"Second","value":"2"}] */
    options: any;
    /** If set then the child button with the same value will be selected. */
    value?: string;

    onBlur?: (e: BlurEvent) => void;
    onChange?: (e: ChangeEvent) => void;
    onFocus?: (e: FocusEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type BlurEvent = TypedCustomEvent<Element, any>;
  export type ChangeEvent = TypedCustomEvent<Element, { value: string; }>;
  export type FocusEvent = TypedCustomEvent<Element, any>;
}
