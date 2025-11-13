import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTilePrimaryList = createReactWrapper<
  KatTilePrimaryList.Element,
  KatTilePrimaryList.Props
>(
  'kat-tile-primary-list',
  'KatTilePrimaryList',
  {
  },
  {
  },
);

export namespace KatTilePrimaryList {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
