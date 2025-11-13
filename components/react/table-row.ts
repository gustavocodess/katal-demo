import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTableRow = createReactWrapper<
  KatTableRow.Element,
  KatTableRow.Props
>(
  'kat-table-row',
  'KatTableRow',
  {
  },
  {
  },
);

export namespace KatTableRow {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
