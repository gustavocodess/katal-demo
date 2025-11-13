/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatNavigationSection: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/navigation").KatNavigationSection>, never> & KatNavigationSection._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/navigation").KatNavigationSection>>;
export declare namespace KatNavigationSection {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/navigation').KatNavigationSection;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
