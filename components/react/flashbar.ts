import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatFlashbar = createReactWrapper<
  KatFlashbar.Element,
  KatFlashbar.Props
>(
  'kat-flashbar',
  'KatFlashbar',
  {
    'linkHref': 'link-href',
    'linkLabel': 'link-label',
    'linkPreventDefault': 'link-prevent-default',
    'linkTarget': 'link-target',
  },
  {
    'onDismissed': 'dismissed',
    'onLinkClick': 'link-click',
  },
);

export namespace KatFlashbar {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/flashbar').KatFlashbar;

  export interface _OwnProps {
    /** The secondary text that displays. */
    description?: string;
    /** Whether the flashbar has been dismissed - Default is false */
    dismissed?: boolean;
    /** The main text that displays. */
    header: string;
    /** The location to navigate to. */
    linkHref?: string;
    /** The text to display for the link. */
    linkLabel?: string;
    /** Whether the default link click action should be prevented. Set this to true when using the "link-click" event to prevent page navigation. */
    linkPreventDefault?: boolean;
    /** Specifies how to open the link */
    linkTarget?: LinkTarget;
    /** The state of the flashbar - Default is info */
    variant?: Variant;

    onDismissed?: (e: DismissedEvent) => void;
    onLinkClick?: (e: LinkClickEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type DismissedEvent = TypedCustomEvent<Element, { dismissed: boolean; }>;
  export type LinkClickEvent = TypedCustomEvent<Element, any>;

  export type LinkTarget =
    /** Opens in a new window */
    | '_blank';

  export type Variant =
    /** Danger alert */
    | 'danger'
    /** Info alert - Default */
    | 'info'
    /** Success alert */
    | 'success'
    /** Warning alert */
    | 'warning';
}
