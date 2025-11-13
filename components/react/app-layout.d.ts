/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatAppLayout: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/app-layout").KatAppLayout>, never> & KatAppLayout._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/app-layout").KatAppLayout>>;
export declare namespace KatAppLayout {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/app-layout').KatAppLayout;
    interface _OwnProps {
        /** Content below the "default" slot. In "standalone" mode, this will pin to the bottom when the main content fits within the screen. */
        bottom?: React.ReactNode;
        /** The very top of the page. Takes up the size of its content. Should not be used with Mons apps. */
        header?: React.ReactNode;
        /** Reserved for responsive or horizontal "kat-navigation" component. */
        left?: React.ReactNode;
        /** Whether or not the left section is shown. This should typically not be set manually, but rather controlled by the expand/collapse button that appears when both `top` and `left` slots are in use. */
        leftopen?: boolean;
        /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
        locale?: string;
        /** Should be set to `true` for non-mons apps. Within a mons app, the layout must be compatible with the existing trim. When standalone is `true`, the `top`, `header`,  and `left` slots will be sticky. The main content section and left slot will scroll independently of each other. This component's height will be set to 100%, with the `bottom` slot sticking to the bottom of the page when the main content is small enough to fit on the screen. */
        standalone?: boolean;
        /** Reserved for vertical "kat-navigation" component. */
        top?: React.ReactNode;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
