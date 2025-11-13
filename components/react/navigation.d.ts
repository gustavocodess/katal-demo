/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatNavigation: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/navigation").KatNavigation>, never> & KatNavigation._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/navigation").KatNavigation>>;
export declare namespace KatNavigation {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/navigation').KatNavigation;
    interface _OwnProps {
        /** Place a "span" element here.  This represents the clicked item from the global nav, and needs to be manually updated as the selected navigation element changes. */
        label?: React.ReactNode;
        /** How the navigation element should render and respond to screen size. Possible values are: * **responsive** (default) The navigation element will flip from vertical to horizontal at the small breakpoint. This should be used when only a left nav is needed, and this element should be placed in `kat-app-layout`'s `left` slot. * **horizontal** The navigation element will always display horizontally, regardless of the screen size. When either _only top nav_ is needed, or _both left and top nav_ are needed, the top nav element should have `mode` set to `horizontal` so that it doesn't try to adjust on larger screens. A `horizontal` nav element should be placed in `kat-app-layout`'s `top` slot. * **vertical** The navigation element will always display vertically, regardless of the screen size. When using both a top and left nav, the left nav element should have `mode` set to `vertical` so that it doesn't try to adjust on smaller screens. A `vertical` nav element should be placed in `kat-app-layout`'s `left` slot. */
        mode?: Mode;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Mode = 
    /** Always display horizontally, regardless of screen size. */
    'horizontal'
    /** Flip to horizontal nav at the small breakpoint. */
     | 'responsive'
    /** Always display vertically, regardless of screen size. */
     | 'vertical';
}
