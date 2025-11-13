import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBlueprintWorkflowFocus = createReactWrapper<
  KatBlueprintWorkflowFocus.Element,
  KatBlueprintWorkflowFocus.Props
>(
  'kat-blueprint-workflow-focus',
  'KatBlueprintWorkflowFocus',
  {
  },
  {
  },
);

export namespace KatBlueprintWorkflowFocus {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/blueprint-workflow').KatBlueprintWorkflowFocus;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
