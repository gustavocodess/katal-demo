/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatPanel: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/panel-wrapper").KatPanel>, never> & KatPanel._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/panel-wrapper").KatPanel>>;
export declare namespace KatPanel {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/panel-wrapper').KatPanel;
    interface _OwnProps {
        /** Title text. Displayed on the same axis as the 'close' button. */
        header?: React.ReactNode;
        /** Defines the label read to screen-reader users */
        katAriaLabel?: string;
        /** Whether the panel can be dismissed. When true, the panel will render without a close button. Defaults to false. */
        persistent?: boolean;
        /** Determines if the panel is open or closed. Defaults to false. */
        visible?: boolean;
        onClose?: (e: CloseEvent) => void;
        onOpen?: (e: OpenEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type CloseEvent = TypedCustomEvent<Element, {
        visible: boolean;
    }>;
    type OpenEvent = TypedCustomEvent<Element, {
        visible: boolean;
    }>;
}
