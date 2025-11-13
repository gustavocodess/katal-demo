import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatAccordion = createReactWrapper<
  KatAccordion.Element,
  KatAccordion.Props
>(
  'kat-accordion',
  'KatAccordion',
  {
  },
  {
  },
);

export namespace KatAccordion {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/accordion').KatAccordion;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
