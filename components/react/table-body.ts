import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTableBody = createReactWrapper<
  KatTableBody.Element,
  KatTableBody.Props
>(
  'kat-table-body',
  'KatTableBody',
  {
  },
  {
  },
);

export namespace KatTableBody {
  /** The type of the underlying html element or custom element. */
  export type Element = HTMLElement;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
