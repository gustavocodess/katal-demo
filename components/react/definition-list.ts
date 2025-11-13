import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatDefinitionList = createReactWrapper<
  KatDefinitionList.Element,
  KatDefinitionList.Props
>(
  'kat-definition-list',
  'KatDefinitionList',
  {
  },
  {
  },
);

export namespace KatDefinitionList {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/definition-list').KatDefinitionList;

  export interface _OwnProps {
    /** Display the definition list vertically. */
    vertical?: boolean;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
