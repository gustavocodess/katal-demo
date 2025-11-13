import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTile = createReactWrapper<
  KatTile.Element,
  KatTile.Props
>(
  'kat-tile',
  'KatTile',
  {
    'imageHeight': 'image-height',
  },
  {
    'onClick': 'click',
    'onSelected': 'selected',
  },
);

export namespace KatTile {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/tile').KatTile;

  export interface _OwnProps {
    /** Image src url */
    image: string;
    /** Max height the image is allowed to be */
    imageHeight?: string;

    onClick?: (e: ClickEvent) => void;
    onSelected?: (e: SelectedEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ClickEvent = TypedCustomEvent<Element, any>;
  export type SelectedEvent = TypedCustomEvent<Element, any>;
}
