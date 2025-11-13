/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatChangeoverAnchor: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/changeover-anchor").KatChangeoverAnchor>, never> & KatChangeoverAnchor._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/changeover-anchor").KatChangeoverAnchor>>;
export declare namespace KatChangeoverAnchor {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/changeover-anchor').KatChangeoverAnchor;
    interface _OwnProps {
        /** Defines how the changeover is aligned horizontally inside the anchor. */
        alignX?: AlignX;
        /** Defines how the changeover is aligned vertically inside the anchor. */
        alignY?: AlignY;
        /** Contents will appear on the right of the text in the changeover. See guidelines for how this should be used. */
        cta?: React.ReactNode;
        /** Specifies how many milliseconds the changeover displays for until it is automatically hidden. This attribute is the fallback value, the dismissDelay specified when calling the "show" method take precedence. Defaults to 5000. */
        dismissDelay?: number;
        /** Determines whether to show or hide the changeover's close icon */
        dismissable?: boolean;
        /** Locale for the dismissable button label string */
        locale?: string;
        onChange?: (e: ChangeEvent) => void;
        onHide?: (e: HideEvent) => void;
        onShow?: (e: ShowEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, any>;
    type HideEvent = TypedCustomEvent<Element, any>;
    type ShowEvent = TypedCustomEvent<Element, any>;
    /** Contains the configuration of the changeover. */
    interface ChangeOverConfig {
        /** The type of icon to display (shown on the left side). */
        icon?: string;
        /** The label to display (shown on the right side). Truncates with an ellipsis if larger than the container. */
        label?: string;
        /** The label read to screenreader users. Should be used to describe both the icon and context. */
        ariaLabel?: string;
        /** If true, then the changeover displays until it's changed or hidden. Takes precedence over dismissDelay. Defaults to false. */
        sticky?: boolean;
        /** Specifies how many milliseconds the changeover will display for until it is automatically hidden. */
        dismissDelay?: number;
    }
    type AlignX = 
    /** Align to the center. This is the default. */
    'center'
    /** Align to the left side. */
     | 'left'
    /** Align to the right side. */
     | 'right';
    type AlignY = 
    /** Align to the bottom side. */
    'bottom'
    /** Align to the center. This is the default. */
     | 'center'
    /** Align to the top side. */
     | 'top';
}
