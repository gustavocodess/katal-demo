import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatCarouselItem = createReactWrapper<
  KatCarouselItem.Element,
  KatCarouselItem.Props
>(
  'kat-carousel-item',
  'KatCarouselItem',
  {
  },
  {
  },
);

export namespace KatCarouselItem {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
