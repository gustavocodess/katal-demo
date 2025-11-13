import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPopoverTrigger = createReactWrapper<
  KatPopoverTrigger.Element,
  KatPopoverTrigger.Props
>(
  'kat-popover-trigger',
  'KatPopoverTrigger',
  {
  },
  {
  },
);

export namespace KatPopoverTrigger {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/popover').KatPopoverTrigger;

  export interface _OwnProps {
    /** The id of a popover on the page for this trigger to be associated with. The popover will be anchored to this trigger. */
    for: string;
    /** Determines where the popover will be anchored to this trigger. The popover will anchor the side specified and centered Defaults to "bottom". If the popover would be clipped by the window at the specified position it will automatically move to another adjacent position that isn't clipped. */
    position?: Position;
    /** Determines how a user triggers the associated popover to show and hide when interacting with this trigger. Defaults to click. */
    type?: Type;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Position =
    /** Positions the popover below the trigger. */
    | 'bottom'
    /** Positions the popover to the left of the trigger. */
    | 'left'
    /** Positions the popover to the right of the trigger. */
    | 'right'
    /** Positions the popover above the trigger. */
    | 'top';

  export type Type =
    /** When clicked and the popover is hidden the popover will be shown and vice-versa. */
    | 'click'
    /** When an element inside the trigger is focused the popover appears. If the element is blurred the popover closes. */
    | 'focus'
    /** Show the popover when an element inside the trigger is hovered. If the trigger is clicked, the popover will remain open until it loses focus. Otherwise, it will close when no longer hovered. */
    | 'hover';
}
