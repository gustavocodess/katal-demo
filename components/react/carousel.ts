import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatCarousel = createReactWrapper<
  KatCarousel.Element,
  KatCarousel.Props
>(
  'kat-carousel',
  'KatCarousel',
  {
    'aspectHeight': 'aspect-height',
    'aspectWidth': 'aspect-width',
    'autoCycle': 'auto-cycle',
    'autoCyclePeriodMs': 'auto-cycle-period-ms',
    'disableNavArrows': 'disable-nav-arrows',
    'disableNavDots': 'disable-nav-dots',
    'katAriaLabel': 'kat-aria-label',
  },
  {
    'onSlideEnd': 'slideEnd',
    'onSlideStart': 'slideStart',
  },
);

export namespace KatCarousel {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/carousel').KatCarousel;

  export interface _OwnProps {
    /** Defines the height part of the aspect ratio. Used along side aspect-width to determine the height of the carousel in response to its containers size. */
    aspectHeight?: number;
    /** Defines the width part of the aspect ratio. Used along side aspect-height to determine the height of the carousel in response to its containers size. */
    aspectWidth?: number;
    /** When enabled, the carousel automatically goes to the next panel every so many milliseconds. "auto-cycle-period-ms" Defines the delay. The carousel stops auto-cycling when the user focuses, mouses over, or if the carousel is not fully visible on the screen. */
    autoCycle?: boolean;
    /** Defines the delay for the next time the panel automatically transitions. Depends on "auto-cycle" being enabled. When focus is lost this timer resets. */
    autoCyclePeriodMs?: number;
    /** When set, the arrows that allow the user to navigate to the previous or next panels are removed. Allows client teams to define their own navigation controls. */
    disableNavArrows?: boolean;
    /** When set, the dots that allow the user to navigate to a specific panel are removed. Allows client teams to define their own navigation controls. */
    disableNavDots?: boolean;
    /** Defines the label read to screen-reader users when they select the carousel. */
    katAriaLabel?: string;

    onSlideEnd?: (e: SlideEndEvent) => void;
    onSlideStart?: (e: SlideStartEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type SlideEndEvent = TypedCustomEvent<Element, { previousIndex: number; newIndex: number; }>;
  export type SlideStartEvent = TypedCustomEvent<Element, { previousIndex: number; newIndex: number; }>;
}
