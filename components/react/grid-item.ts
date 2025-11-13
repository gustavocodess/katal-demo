import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatGridItem = createReactWrapper<
  KatGridItem.Element,
  KatGridItem.Props
>(
  'kat-grid-item',
  'KatGridItem',
  {
  },
  {
  },
);

export namespace KatGridItem {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/grid').KatGridItem;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
