/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBreadcrumbItem: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/breadcrumb").KatBreadcrumbItem>, never> & KatBreadcrumbItem._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/breadcrumb").KatBreadcrumbItem>>;
export declare namespace KatBreadcrumbItem {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/breadcrumb').KatBreadcrumbItem;
    interface _OwnProps {
        /** The link where the breadcrumb item leads */
        href?: string;
        /** Render the breadcrumb item as a katal icon */
        iconName?: string;
        /** The label of your breadcrumb item */
        label?: string;
        /** Aria role filling in for semantic HTML */
        role?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
