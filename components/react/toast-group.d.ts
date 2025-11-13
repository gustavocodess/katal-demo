/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatToastGroup: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/toast-group").KatToastGroup>, never> & KatToastGroup._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/toast-group").KatToastGroup>>;
export declare namespace KatToastGroup {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/toast-group').KatToastGroup;
    interface _OwnProps {
        /** The list of new toasts to display. Do not include toasts that have previously been shown because they will be duplicated. */
        toasts?: any;
        onCtaClicked?: (e: CtaClickedEvent) => void;
        onToastClosed?: (e: ToastClosedEvent) => void;
        onToastOpened?: (e: ToastOpenedEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type CtaClickedEvent = TypedCustomEvent<Element, {
        toast?: Toast;
    }>;
    type ToastClosedEvent = TypedCustomEvent<Element, {
        toast?: Toast;
    }>;
    type ToastOpenedEvent = TypedCustomEvent<Element, {
        toast?: Toast;
    }>;
    interface Toast {
        /** Required.  The text that will be displayed. */
        description?: string;
        /** Required. The id of the toast. Must be unique. */
        id?: string;
        /** Optional. If true, toast will not auto-dismiss. If false, user needs to click X to dismiss it. */
        persistent?: boolean;
        /** Optional. The text to display in the CTA link. */
        actionText?: string;
        /** Optional. The callback that fires when a cta is clicked. */
        ctaClicked?: (t: Toast) => void;
        /** Optional. The callback that fires when a toast is closed. */
        toastClosed?: (t: Toast) => void;
        /** Optional. The callback that fires when a toast is opened. */
        toastOpened?: (t: Toast) => void;
    }
}
