import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintWorkflowOverview = createReactWrapper<
  KatBlueprintWorkflowOverview.Element,
  KatBlueprintWorkflowOverview.Props
>(
  'kat-blueprint-workflow-overview',
  'KatBlueprintWorkflowOverview',
  {
  },
  {
  },
);

export namespace KatBlueprintWorkflowOverview {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-workflow').KatBlueprintWorkflowOverview;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
