import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTileGridContainer = createReactWrapper<
  KatTileGridContainer.Element,
  KatTileGridContainer.Props
>(
  'kat-tile-grid-container',
  'KatTileGridContainer',
  {
  },
  {
  },
);

export namespace KatTileGridContainer {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
