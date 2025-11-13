/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatProgressbar: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/progressbar").KatProgressbar>, never> & KatProgressbar._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/progressbar").KatProgressbar>>;
export declare namespace KatProgressbar {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/progressbar').KatProgressbar;
    interface _OwnProps {
        /** The text to display in the progress bar. If attribute is missing the current value will be displayed. */
        label?: string;
        /** The percentage complete of the operation. Accepts 0-100. */
        value?: string | number;
        /** The mode for the bar - Primary is default */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Variant = 
    /** Primary - Default */
    'primary'
    /** Secondary */
     | 'secondary';
}
