/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatTabs: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/tabs").KatTabs>, never> & KatTabs._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/tabs").KatTabs>>;
export declare namespace KatTabs {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/tabs').KatTabs;
    interface _OwnProps {
        /** When true, forces tabs to expand to the full-width the the tab container. When false, tabs will only expand to the width of their inner content. Defaults to false. */
        fullWidthTabs?: boolean;
        /** The name of the tab currently being displayed. Defaults to showing the first tab. */
        selected?: string;
        /** The number of tabs before they start getting put into an overflow tab */
        tabsBeforeOverflow?: number;
        onChange?: (e: ChangeEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        selected: string;
    }>;
}
