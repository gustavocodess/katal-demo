/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatTooltip: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/tooltip").KatTooltip>, never> & KatTooltip._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/tooltip").KatTooltip>>;
export declare namespace KatTooltip {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/tooltip').KatTooltip;
    interface _OwnProps {
        /** Alternative text for the label of the tooltip shown only to screen reader users. */
        katAriaLabel?: string;
        /** Alternative text to describe the tooltip to screen reader users. */
        katAriaTrigger?: string;
        /** The text to display in the tooltip */
        label: string;
        /** Where to place the popover element. Default is top */
        position?: Position;
        /** The size of icon to used when a trigger icon is specified.  Default is large */
        size?: Size;
        /** Displays an icon instead of text to trigger popover.  This takes precedence if set */
        triggerIcon?: string;
        /** The text label that triggers the popover being shown */
        triggerText?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Position = 
    /** Places the hover text below the trigger */
    'bottom'
    /** Places the hover text to the  left of the trigger */
     | 'left'
    /** Places the hover text to the right of the trigger */
     | 'right'
    /** Places the hover text above the trigger */
     | 'top';
    type Size = 
    /** Large */
    'large'
    /** Small */
     | 'small'
    /** Tiny */
     | 'tiny';
}
