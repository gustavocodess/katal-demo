import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintManageEntityListIdentify = createReactWrapper<
  KatBlueprintManageEntityListIdentify.Element,
  KatBlueprintManageEntityListIdentify.Props
>(
  'kat-blueprint-manage-entity-list-identify',
  'KatBlueprintManageEntityListIdentify',
  {
  },
  {
  },
);

export namespace KatBlueprintManageEntityListIdentify {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityListIdentify;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
