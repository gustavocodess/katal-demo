/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatAccordion: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/accordion").KatAccordion>, never> & KatAccordion._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/accordion").KatAccordion>>;
export declare namespace KatAccordion {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/accordion').KatAccordion;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
