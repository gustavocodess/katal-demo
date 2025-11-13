import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintManageEntityList = createReactWrapper<
  KatBlueprintManageEntityList.Element,
  KatBlueprintManageEntityList.Props
>(
  'kat-blueprint-manage-entity-list',
  'KatBlueprintManageEntityList',
  {
  },
  {
  },
);

export namespace KatBlueprintManageEntityList {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityList;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
