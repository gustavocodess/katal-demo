import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTableCell = createReactWrapper<
  KatTableCell.Element,
  KatTableCell.Props
>(
  'kat-table-cell',
  'KatTableCell',
  {
  },
  {
  },
);

export namespace KatTableCell {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
