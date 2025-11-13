import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatLink = createReactWrapper<
  KatLink.Element,
  KatLink.Props
>(
  'kat-link',
  'KatLink',
  {
  },
  {
  },
);

export namespace KatLink {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/link').KatLink;

  export interface _OwnProps {
    /** If the attribute has a value, it is used as the pre-filled file name in the Save prompt (the user can still change the file name if they want). */
    download?: string;
    /** The location to navigate to */
    href?: string;
    /** The URL that the hyperlink points to. Links are not restricted to HTTP-based URLs — they can use any URL scheme supported by browsers. */
    hreflang?: string;
    /** The text to display for the link */
    label?: string;
    /** A space-separated list of URLs. When the link is followed, the browser will send POST requests with the body PING to the URLs. */
    ping?: string;
    /** How much of the referrer to send when following the link. */
    referrerpolicy?: string;
    /** The relationship of the linked URL as space-separated link types. */
    rel?: string;
    /** Specifes how to open the link */
    target?: Target;
    /** Hints at the linked URL’s format with a MIME type. No built-in functionality. */
    type?: string;
    /** Sets the visual variant of the link */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Target =
    /** Opens in a new window */
    | '_blank'
    /** Opens in the parent browsing context of the current one. If no parent, behaves as _self. */
    | '_parent'
    /** Opens in the current browsing context (default) */
    | '_self'
    /** Opens in the topmost browsing context (the "highest" context that’s an ancestor of the current one). If no ancestors, behaves as _self. */
    | '_top';

  export type Variant =
    /** Displays the link as a button link */
    | 'button'
    /** Displays as a traditional link - Default */
    | 'link';
}
