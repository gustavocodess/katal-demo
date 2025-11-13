/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatStatusindicator: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/statusindicator").KatStatusindicator>, never> & KatStatusindicator._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/statusindicator").KatStatusindicator>>;
export declare namespace KatStatusindicator {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/statusindicator').KatStatusindicator;
    interface _OwnProps {
        /** The label used for screen readers. If omitted, the `label` will be used. */
        katAriaLabel?: string;
        /** The text that will be displayed to the user. */
        label: string;
        /** The type of indicator to display to the user. */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Variant = 
    /** alert */
    'alert'
    /** error */
     | 'error'
    /** information */
     | 'information'
    /** loading */
     | 'loading'
    /** pending */
     | 'pending'
    /** success */
     | 'success';
}
