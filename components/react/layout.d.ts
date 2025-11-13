/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatLayout: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/layout").KatLayout>, never> & KatLayout._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/layout").KatLayout>>;
export declare namespace KatLayout {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/layout').KatLayout;
    interface _OwnProps {
        /** Specifies even or weighted. Defaults to false with weighted spacing 25% 50% 25% split. If set to true, the content areas will be split evenly 33% 33% 33%. */
        even?: boolean;
        /** Add left column by adding content to the left slot. */
        left?: React.ReactNode;
        /** Main content area is always filled. */
        main?: React.ReactNode;
        /** Add right column by adding content to the right slot. */
        right?: React.ReactNode;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
