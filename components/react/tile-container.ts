import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTileContainer = createReactWrapper<
  KatTileContainer.Element,
  KatTileContainer.Props
>(
  'kat-tile-container',
  'KatTileContainer',
  {
  },
  {
  },
);

export namespace KatTileContainer {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
