/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBadge: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/badge").KatBadge>, never> & KatBadge._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/badge").KatBadge>>;
export declare namespace KatBadge {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/badge').KatBadge;
    interface _OwnProps {
        /** The text that will be displayed to the user */
        label: string;
        /** The type of badge to display to the user */
        type?: Type;
        /** The style of badge to display to users */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Type = 
    /** Items with problems or that have been removed */
    'danger'
    /** Used for a generic status or state */
     | 'default'
    /** Items that are informational */
     | 'info'
    /** Items that have positive meaning */
     | 'success'
    /** Tag-style badges are used when displaying neutral values or messaging. */
     | 'tag'
    /** Items that have negative meaning */
     | 'warning';
    type Variant = 
    /** Badge that fits the corner of an element */
    'angled'
    /** The default state for a badge */
     | 'default';
}
