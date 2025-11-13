import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintManageEntityListFocus = createReactWrapper<
  KatBlueprintManageEntityListFocus.Element,
  KatBlueprintManageEntityListFocus.Props
>(
  'kat-blueprint-manage-entity-list-focus',
  'KatBlueprintManageEntityListFocus',
  {
  },
  {
  },
);

export namespace KatBlueprintManageEntityListFocus {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityListFocus;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
