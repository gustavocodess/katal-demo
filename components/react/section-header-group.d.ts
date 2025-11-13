/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatSectionHeaderGroup: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/section-header-group").KatSectionHeaderGroup>, never> & KatSectionHeaderGroup._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/section-header-group").KatSectionHeaderGroup>>;
export declare namespace KatSectionHeaderGroup {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/section-header-group').KatSectionHeaderGroup;
    interface _OwnProps {
        /** Number of columns at L breakpoint. See `Grid` component for default. */
        colsL?: number;
        /** Number of columns at M breakpoint. See `Grid` component for default. */
        colsM?: number;
        /** Number of columns at S breakpoint. See `Grid` component for default. */
        colsS?: number;
        /** Number of columns at XL breakpoint. See `Grid` component for default. */
        colsXl?: number;
        /** Number of columns at XXL breakpoint. See `Grid` component for default. */
        colsXxl?: number;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
