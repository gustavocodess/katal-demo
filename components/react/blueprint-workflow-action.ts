import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintWorkflowAction = createReactWrapper<
  KatBlueprintWorkflowAction.Element,
  KatBlueprintWorkflowAction.Props
>(
  'kat-blueprint-workflow-action',
  'KatBlueprintWorkflowAction',
  {
  },
  {
  },
);

export namespace KatBlueprintWorkflowAction {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-workflow').KatBlueprintWorkflowAction;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
