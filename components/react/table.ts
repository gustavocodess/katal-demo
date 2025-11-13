import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTable = createReactWrapper<
  KatTable.Element,
  KatTable.Props
>(
  'kat-table',
  'KatTable',
  {
  },
  {
  },
);

export namespace KatTable {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/table').KatTable;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
