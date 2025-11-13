import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBox = createReactWrapper<
  KatBox.Element,
  KatBox.Props
>(
  'kat-box',
  'KatBox',
  {
  },
  {
  },
);

export namespace KatBox {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/box').KatBox;

  export interface _OwnProps {
    /** The Flow-style variant of the box */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Variant =
    /** Azure box with no border */
    | 'azure'
    /** Light grey box with no border */
    | 'ltgrey'
    /** Mojito box with no border */
    | 'mojito'
    /** Nordic box with no border and white font color */
    | 'nordic'
    /** white box with a light grey 1px solid border */
    | 'white'
    /** White Junglemist box with no border */
    | 'white-junglemist'
    /** white box with a light grey 1px border and a drop shadow */
    | 'white-shadow'
    /** Zircon box with no border */
    | 'zircon';
}
