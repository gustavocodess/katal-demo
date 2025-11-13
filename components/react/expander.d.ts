/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatExpander: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/expander").KatExpander>, never> & KatExpander._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/expander").KatExpander>>;
export declare namespace KatExpander {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/expander').KatExpander;
    interface _OwnProps {
        /** Contents will be used as the header badge. */
        badge?: React.ReactNode;
        /** Text to display in an optional badge */
        badgeLabel?: string;
        /** The type of badge to display to the user */
        badgeType?: BadgeType;
        /** Determines if the content should be displayed */
        expanded?: boolean;
        /** Heading displayed for the expander */
        label?: React.ReactNode;
        /** Contents will be used as the toggle indicator. */
        toggle?: React.ReactNode;
        onCollapse?: (e: CollapseEvent) => void;
        onExpand?: (e: ExpandEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type CollapseEvent = TypedCustomEvent<Element, any>;
    type ExpandEvent = TypedCustomEvent<Element, any>;
    type BadgeType = 
    /** Used for a generic status or state */
    'default'
    /** Items that are actionable */
     | 'info'
    /** Items that have positive meaning */
     | 'success'
    /** Items with problems or that have been removed */
     | 'warning';
}
