import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatList = createReactWrapper<
  KatList.Element,
  KatList.Props
>(
  'kat-list',
  'KatList',
  {
  },
  {
  },
);

export namespace KatList {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/list').KatList;

  export interface _OwnProps {
    /** This is the type of list - Default is unordered */
    variant: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Variant =
    /** Bulleted list */
    | 'bullet'
    /** Checked list */
    | 'checkmark'
    /** Ordered List */
    | 'ordered'
    /** Unordered List - Default */
    | 'unordered';
}
