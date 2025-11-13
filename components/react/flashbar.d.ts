/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatFlashbar: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/flashbar").KatFlashbar>, never> & KatFlashbar._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/flashbar").KatFlashbar>>;
export declare namespace KatFlashbar {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/flashbar').KatFlashbar;
    interface _OwnProps {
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
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type DismissedEvent = TypedCustomEvent<Element, {
        dismissed: boolean;
    }>;
    type LinkClickEvent = TypedCustomEvent<Element, any>;
    type LinkTarget = 
    /** Opens in a new window */
    '_blank';
    type Variant = 
    /** Danger alert */
    'danger'
    /** Info alert - Default */
     | 'info'
    /** Success alert */
     | 'success'
    /** Warning alert */
     | 'warning';
}
