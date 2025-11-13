/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatGridItem: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/grid").KatGridItem>, never> & KatGridItem._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/grid").KatGridItem>>;
export declare namespace KatGridItem {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/grid').KatGridItem;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
