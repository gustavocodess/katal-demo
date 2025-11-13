/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatAccordionItem: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/accordion").KatAccordionItem>, never> & KatAccordionItem._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/accordion").KatAccordionItem>>;
export declare namespace KatAccordionItem {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/accordion').KatAccordionItem;
    interface _OwnProps {
        /** Contents will be used as the header badge. */
        badge?: React.ReactNode;
        /** Text to display in an optional badge */
        badgeLabel?: string;
        /** The type of badge to display to the user */
        badgeType?: BadgeType;
        /** Determines if the content should be displayed */
        expanded?: boolean;
        /** Heading displayed for the accordion item */
        label?: React.ReactNode;
        /** Determines if the content should be remain expanded within an accordion when it's siblings are expanded. */
        remainsExpanded?: boolean;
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
