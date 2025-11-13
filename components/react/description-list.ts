import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatDescriptionList = createReactWrapper<
  KatDescriptionList.Element,
  KatDescriptionList.Props
>(
  'kat-description-list',
  'KatDescriptionList',
  {
  },
  {
  },
);

export namespace KatDescriptionList {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/description-list').KatDescriptionList;

  export interface _OwnProps {
    /** Display the description list vertically. */
    vertical?: boolean;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
