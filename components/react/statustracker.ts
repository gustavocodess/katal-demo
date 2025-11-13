import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatStatustracker = createReactWrapper<
  KatStatustracker.Element,
  KatStatustracker.Props
>(
  'kat-statustracker',
  'KatStatustracker',
  {
  },
  {
  },
);

export namespace KatStatustracker {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/statustracker').KatStatustracker;

  export interface _OwnProps {
    /** An array of states to display the linear steps, in desired order. Valid states are "complete", "error", or "todo" */
    steps: any;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
