/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatSelectionCardGroup: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/selection-card-group").KatSelectionCardGroup>, never> & KatSelectionCardGroup._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/selection-card-group").KatSelectionCardGroup>>;
export declare namespace KatSelectionCardGroup {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/selection-card-group').KatSelectionCardGroup;
    interface _OwnProps {
        /** Controls whether or not multiple cards can be selected. */
        multiple?: boolean;
        /** An array of options used to populate the group with Selection Cards. Slotted Selection Cards will take precedence. */
        options?: any;
        /** The value or values of the currently selected Selection Card(s). */
        value?: any;
        onChange?: (e: ChangeEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        value: string[];
    }>;
}
