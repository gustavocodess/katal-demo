import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintManageEntityListAction = createReactWrapper<
  KatBlueprintManageEntityListAction.Element,
  KatBlueprintManageEntityListAction.Props
>(
  'kat-blueprint-manage-entity-list-action',
  'KatBlueprintManageEntityListAction',
  {
  },
  {
  },
);

export namespace KatBlueprintManageEntityListAction {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityListAction;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
