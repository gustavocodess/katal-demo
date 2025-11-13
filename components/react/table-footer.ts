import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTableFooter = createReactWrapper<
  KatTableFooter.Element,
  KatTableFooter.Props
>(
  'kat-table-footer',
  'KatTableFooter',
  {
  },
  {
  },
);

export namespace KatTableFooter {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
