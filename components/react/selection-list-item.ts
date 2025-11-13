import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatSelectionListItem = createReactWrapper<
  KatSelectionListItem.Element,
  KatSelectionListItem.Props
>(
  'kat-selection-list-item',
  'KatSelectionListItem',
  {
  },
  {
  },
);

export namespace KatSelectionListItem {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/selection-list').KatSelectionListItem;

  export interface _OwnProps {
    /** Text to appear within the default slot. Is overridden if slot content exists. */
    name?: string;
    /** Role attribute. */
    role?: string;
    /** Whether the list item is selected */
    selected?: boolean;
    /** Associated value. Used by parent selection list when selected */
    value?: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
