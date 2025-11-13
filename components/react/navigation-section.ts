import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatNavigationSection = createReactWrapper<
  KatNavigationSection.Element,
  KatNavigationSection.Props
>(
  'kat-navigation-section',
  'KatNavigationSection',
  {
  },
  {
  },
);

export namespace KatNavigationSection {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/navigation').KatNavigationSection;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
