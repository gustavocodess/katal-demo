/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatSummary: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/summary").KatSummary>, never> & KatSummary._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/summary").KatSummary>>;
export declare namespace KatSummary {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/summary').KatSummary;
    interface _OwnProps {
        /** Optional actions for the summary. */
        actions?: React.ReactNode;
        /** Header that will be displayed. */
        header?: string;
        /** Subheader that will be displayed. */
        subheader?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
