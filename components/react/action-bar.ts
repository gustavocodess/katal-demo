import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatActionBar = createReactWrapper<
  KatActionBar.Element,
  KatActionBar.Props
>(
  'kat-action-bar',
  'KatActionBar',
  {
  },
  {
  },
  [
    'actions',
  ],
);

export namespace KatActionBar {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/action-bar').KatActionBar;

  export interface _OwnProps {
    /** Low priority action buttons. */
    actions?: React.ReactNode;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
