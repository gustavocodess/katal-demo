/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatKpiBar: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/kpi-bar").KatKpiBar>, never> & KatKpiBar._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/kpi-bar").KatKpiBar>>;
export declare namespace KatKpiBar {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/kpi-bar').KatKpiBar;
    interface _OwnProps {
        /** Header for KPI bar. */
        header?: string;
        /** Utility section for KPI filters actions */
        kpiBarUtilityActions?: React.ReactNode;
        /** Sub header for KPI bar. */
        subheader?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
