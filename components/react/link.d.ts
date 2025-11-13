/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatLink: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/link").KatLink>, never> & KatLink._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/link").KatLink>>;
export declare namespace KatLink {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/link').KatLink;
    interface _OwnProps {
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
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Target = 
    /** Opens in a new window */
    '_blank'
    /** Opens in the parent browsing context of the current one. If no parent, behaves as _self. */
     | '_parent'
    /** Opens in the current browsing context (default) */
     | '_self'
    /** Opens in the topmost browsing context (the "highest" context that’s an ancestor of the current one). If no ancestors, behaves as _self. */
     | '_top';
    type Variant = 
    /** Displays the link as a button link */
    'button'
    /** Displays as a traditional link - Default */
     | 'link';
}
