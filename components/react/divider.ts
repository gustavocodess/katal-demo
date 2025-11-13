import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatDivider = createReactWrapper<
  KatDivider.Element,
  KatDivider.Props
>(
  'kat-divider',
  'KatDivider',
  {
  },
  {
  },
);

export namespace KatDivider {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/divider').KatDivider;

  export interface _OwnProps {
    /** The type of divider to use */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Variant =
    /** Small divider with the athens color */
    | 'athens'
    /** Small divider with the eastern color */
    | 'eastern'
    /** Small divider with the nordic color */
    | 'nordic'
    /** Large divider with the zircon color */
    | 'zircon';
}
