/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatButtonGroup: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/button-group").KatButtonGroup>, never> & KatButtonGroup._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/button-group").KatButtonGroup>>;
export declare namespace KatButtonGroup {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/button-group').KatButtonGroup;
    interface _OwnProps {
        /** Whether group is disabled. */
        disabled?: boolean;
        /** Whether element overflow is expanded. */
        expanded?: boolean;
        /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
        locale?: string;
        /** When true, buttons are automatically moved into the overflow slot. Default false. */
        responsive?: boolean;
        /** Current value based on selected button. */
        value?: string;
        onChange?: (e: ChangeEvent) => void;
        onCollapse?: (e: CollapseEvent) => void;
        onExpand?: (e: ExpandEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        value: string;
    }>;
    type CollapseEvent = TypedCustomEvent<Element, any>;
    type ExpandEvent = TypedCustomEvent<Element, any>;
}
