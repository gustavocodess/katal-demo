/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatSpinner: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/spinner").KatSpinner>, never> & KatSpinner._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/spinner").KatSpinner>>;
export declare namespace KatSpinner {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/spinner').KatSpinner;
    interface _OwnProps {
        /** The size of the spinner to display. Defaults to large */
        size?: Size;
        /** The type of spinner to show */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Size = 
    /** A larger size spinner icon.  This is the default size */
    'large'
    /** A smaller size spinner icon */
     | 'small';
    type Variant = 
    /** The default spinner */
    'default'
    /** Inverted colors used for dark themes */
     | 'inverted';
}
