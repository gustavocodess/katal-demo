import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintWorkflowIdentify = createReactWrapper<
  KatBlueprintWorkflowIdentify.Element,
  KatBlueprintWorkflowIdentify.Props
>(
  'kat-blueprint-workflow-identify',
  'KatBlueprintWorkflowIdentify',
  {
  },
  {
  },
);

export namespace KatBlueprintWorkflowIdentify {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-workflow').KatBlueprintWorkflowIdentify;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
