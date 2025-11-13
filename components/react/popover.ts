import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPopover = createReactWrapper<
  KatPopover.Element,
  KatPopover.Props
>(
  'kat-popover',
  'KatPopover',
  {
    'disableMobileFullWidth': 'disable-mobile-full-width',
    'hideBehavior': 'hide-behavior',
    'katAriaBehavior': 'kat-aria-behavior',
    'triggerType': 'trigger-type',
  },
  {
    'onHide': 'hide',
    'onShow': 'show',
  },
  [
    'trigger',
  ],
);

export namespace KatPopover {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/popover').KatPopover;

  export interface _OwnProps {
    /** On small-width screens, a KatPopover will expand to the width of the viewport. Setting this property to true will cause KatPopovers to expand only to the width of their content, as they do for desktop-sized screens. Defaults to false. */
    disableMobileFullWidth?: boolean;
    /** If present, the popover will not render. Child content is still rendered. */
    disabled?: boolean;
    /** Determines how the user can hide the popover. Defaults to "click". */
    hideBehavior?: HideBehavior;
    /** Defines how accessibility controls are designed for the popover and associated trigger. Defaults to "interactive". Use "interactive" if your popover has interactive controls. This option will automatically create an invisible close button for screen readers and will associate the popover with triggers that control it. Use "tooltip" if your popover is not interactive, e.g. it is text-only. This option will associate the popover to the trigger and adds settings that should make screen readers announce the contents of the popover when displayed. Use "none" when your use-case for the popover and trigger aren't covered by the other options. If you choose this option you should be careful to implement accessibility controls correctly. */
    katAriaBehavior?: KatAriaBehavior;
    /** Determines which side of the trigger the popover will be anchored to. The popover will try to anchor the side specified, unless there isn't enough room - then it will automatically flip to the other side. Defaults to "bottom". */
    position?: Position;
    /** Optional, the contents will be used as the element that "triggers" the popover. The popover anchors to this element. It can be anchored to a sub-element of the trigger by adding a `data-popover-anchor` attribute on the desired anchor element. */
    trigger?: React.ReactNode;
    /** Determines how a user triggers the associated popover to show and hide when interacting with this trigger. Defaults to click. */
    triggerType?: TriggerType;
    /** Determines the visual style of the popover. At present only affects the background and border color. */
    variant?: Variant;
    /** Determines if the popover is currently visible. This can be set to true/false if the popover has a trigger slot. Otherwise, `show` should be called, passing in the element to anchor to as the first argument. */
    visible?: boolean;

    onHide?: (e: HideEvent) => void;
    onShow?: (e: ShowEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type HideEvent = TypedCustomEvent<Element, any>;
  export type ShowEvent = TypedCustomEvent<Element, any>;

  export type HideBehavior =
    /** Clicks outside the popover or its trigger will cause the popover to hide. */
    | 'click'
    /** Popover will only hide when its trigger is clicked or unfocused, or the hide() method is called. */
    | 'manual';

  export type KatAriaBehavior =
    /**  */
    | 'interactive'
    /**  */
    | 'none'
    /**  */
    | 'tooltip';

  export type Position =
    /** Position where there is the most space */
    | 'auto'
    /** Position where there is the most space, towards the end of the trigger */
    | 'auto-end'
    /** Position where there is the most space, towards the start of the trigger */
    | 'auto-start'
    /** Position below */
    | 'bottom'
    /** Position below and to the right */
    | 'bottom-end'
    /** Position below and to the left */
    | 'bottom-start'
    /** Position to the left */
    | 'left'
    /** Position to the left, near the bottom of the trigger */
    | 'left-end'
    /** Position to the left, near the top of the trigger */
    | 'left-start'
    /** Position to the right */
    | 'right'
    /** Position to the right, near the bottom of the trigger */
    | 'right-end'
    /** Position to the right, near the top of the trigger */
    | 'right-start'
    /** Position above */
    | 'top'
    /** Position above and to the right */
    | 'top-end'
    /** Position above and to the left */
    | 'top-start';

  export type TriggerType =
    /** When clicked and the popover is hidden the popover will be shown and vice-versa. */
    | 'click'
    /** When an element inside the trigger is focused the popover appears. If the element is blurred the popover closes. */
    | 'focus'
    /** Show the popover when an element inside the trigger is hovered. If the trigger is clicked, the popover will remain open until it loses focus. Otherwise, it will close when no longer hovered. */
    | 'hover';

  export type Variant =
    /** Used to represent a warning. */
    | 'alert'
    /** Non-semantic style with an off-white background and a blue border. */
    | 'azure'
    /** Used to represent an error or invalid state. */
    | 'error'
    /** Used for a standard neutral informational popover. */
    | 'info'
    /** Non-semantic style with a green background and no border. */
    | 'jungle-mist'
    /** Non-semantic style with an off-white background and a grey border. */
    | 'snow'
    /** Used to represent a successful state. */
    | 'success'
    /** Use when the popover is purely informational. */
    | 'tooltip'
    /** Non-semantic style with a white background and blue border. */
    | 'white'
    /** Non-semantic style with a grey background and no border. */
    | 'zircon';
}
