import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintManageEntityListOverview = createReactWrapper<
  KatBlueprintManageEntityListOverview.Element,
  KatBlueprintManageEntityListOverview.Props
>(
  'kat-blueprint-manage-entity-list-overview',
  'KatBlueprintManageEntityListOverview',
  {
  },
  {
  },
);

export namespace KatBlueprintManageEntityListOverview {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityListOverview;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
