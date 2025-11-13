import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatSelectionCardGroup = createReactWrapper<
  KatSelectionCardGroup.Element,
  KatSelectionCardGroup.Props
>(
  'kat-selection-card-group',
  'KatSelectionCardGroup',
  {
  },
  {
    'onChange': 'change',
  },
);

export namespace KatSelectionCardGroup {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/selection-card-group').KatSelectionCardGroup;

  export interface _OwnProps {
    /** Controls whether or not multiple cards can be selected. */
    multiple?: boolean;
    /** An array of options used to populate the group with Selection Cards. Slotted Selection Cards will take precedence. */
    options?: any;
    /** The value or values of the currently selected Selection Card(s). */
    value?: any;

    onChange?: (e: ChangeEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { value: string[]; }>;
}
