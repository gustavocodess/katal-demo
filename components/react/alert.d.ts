/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatAlert: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/alert").KatAlert>, never> & KatAlert._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/alert").KatAlert>>;
export declare namespace KatAlert {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/alert').KatAlert;
    interface _OwnProps {
        /** Contents will appear in the top-right corner of the alert. See guidelines for how this should be used. */
        cta?: React.ReactNode;
        /** The secondary text that will be displayed. May also be set via the `default` slot. */
        description?: string;
        /** Whether or not the alert is dismissed - Default is false */
        dismissed?: boolean;
        /** The main text that will be displayed. May also be set via the `header` slot. */
        header?: React.ReactNode;
        /** Whether the alert can be dismissed. When true, the alert will render without a close button. Defaults to false. */
        persistent?: boolean;
        /** The state of the alert - Default is info */
        variant?: Variant;
        onDismiss?: (e: DismissEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type DismissEvent = TypedCustomEvent<Element, {
        dismissed: boolean;
    }>;
    type Variant = 
    /** Danger alert */
    'danger'
    /** Info alert - Default */
     | 'info'
    /** Success alert */
     | 'success'
    /** Warning alert */
     | 'warning';
}
