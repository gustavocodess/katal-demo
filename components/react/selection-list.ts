import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatSelectionList = createReactWrapper<
  KatSelectionList.Element,
  KatSelectionList.Props
>(
  'kat-selection-list',
  'KatSelectionList',
  {
  },
  {
    'onChange': 'change',
  },
  [
    'title',
  ],
);

export namespace KatSelectionList {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/selection-list').KatSelectionList;

  export interface _OwnProps {
    /** An array of list item objects to be displayed. Items must be objects with name and value properties, e.g.: { name: "name", value: "value"}. Attribute: requires stringified JSON Property: requires an array */
    items?: any;
    /** Role attribute. */
    role?: string;
    /** Value of currently-selected list item */
    selected?: string;
    /** The text to display for the selection list */
    title?: React.ReactNode;

    onChange?: (e: ChangeEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { selected: string; }>;
}
