import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatCarouselItems = createReactWrapper<
  KatCarouselItems.Element,
  KatCarouselItems.Props
>(
  'kat-carousel-items',
  'KatCarouselItems',
  {
  },
  {
  },
);

export namespace KatCarouselItems {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
