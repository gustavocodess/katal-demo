/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBox: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/box").KatBox>, never> & KatBox._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/box").KatBox>>;
export declare namespace KatBox {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/box').KatBox;
    interface _OwnProps {
        /** The Flow-style variant of the box */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Variant = 
    /** Azure box with no border */
    'azure'
    /** Light grey box with no border */
     | 'ltgrey'
    /** Mojito box with no border */
     | 'mojito'
    /** Nordic box with no border and white font color */
     | 'nordic'
    /** white box with a light grey 1px solid border */
     | 'white'
    /** White Junglemist box with no border */
     | 'white-junglemist'
    /** white box with a light grey 1px border and a drop shadow */
     | 'white-shadow'
    /** Zircon box with no border */
     | 'zircon';
}
