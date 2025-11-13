import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTileSecondaryList = createReactWrapper<
  KatTileSecondaryList.Element,
  KatTileSecondaryList.Props
>(
  'kat-tile-secondary-list',
  'KatTileSecondaryList',
  {
  },
  {
  },
);

export namespace KatTileSecondaryList {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
