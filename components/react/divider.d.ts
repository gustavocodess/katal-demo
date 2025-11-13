/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatDivider: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/divider").KatDivider>, never> & KatDivider._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/divider").KatDivider>>;
export declare namespace KatDivider {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/divider').KatDivider;
    interface _OwnProps {
        /** The type of divider to use */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Variant = 
    /** Small divider with the athens color */
    'athens'
    /** Small divider with the eastern color */
     | 'eastern'
    /** Small divider with the nordic color */
     | 'nordic'
    /** Large divider with the zircon color */
     | 'zircon';
}
