import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTileGrid = createReactWrapper<
  KatTileGrid.Element,
  KatTileGrid.Props
>(
  'kat-tile-grid',
  'KatTileGrid',
  {
    'gridWidth': 'grid-width',
  },
  {
  },
);

export namespace KatTileGrid {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/tile-grid').KatTileGrid;

  export interface _OwnProps {
    /** This is the text that will be displayed to the user */
    gridWidth: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
