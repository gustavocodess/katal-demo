/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatCarouselItems: import("react").ForwardRefExoticComponent<Omit<BaseProps<HTMLElement>, never> & KatCarouselItems._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<HTMLElement>>;
export declare namespace KatCarouselItems {
    /** The type of the underlying html element or custom element. */
    type Element = HTMLElement;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
