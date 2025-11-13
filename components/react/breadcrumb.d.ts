/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBreadcrumb: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/breadcrumb").KatBreadcrumb>, never> & KatBreadcrumb._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/breadcrumb").KatBreadcrumb>>;
export declare namespace KatBreadcrumb {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/breadcrumb').KatBreadcrumb;
    interface _OwnProps {
        /** Displays a dedicated home icon link, with the URL provided */
        homeHref?: string;
        /** Aria role filling in for semantic HTML */
        role?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
