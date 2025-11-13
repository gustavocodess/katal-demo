/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatToggle: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/toggle").KatToggle>, never> & KatToggle._OwnProps & {
    children?: import("react").ReactNode; /** "Unchecked" helper text appears inside the toggle description section. Only visible when checked is false. */
} & import("react").RefAttributes<import("../es/toggle").KatToggle>>;
export declare namespace KatToggle {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/toggle').KatToggle;
    interface _OwnProps {
        /** Binary state indicating whether the toggle is "on/active" or "off/inactive". */
        checked?: React.ReactNode;
        /** Prohibits toggle click/change events. */
        disabled?: boolean;
        /** Input name - submitted as a pair with toggle's value as part of the form data. */
        name?: string;
        /** Text to display when the toggle is checked. Defaults to empty string. */
        textChecked?: string;
        /** Text to display when the toggle is not checked. Defaults to empty string. */
        textUnchecked?: string;
        /** "Unchecked" helper text appears inside the toggle description section. Only visible when checked is false. */
        unchecked?: React.ReactNode;
        /** The id on the inner checkbox input, only necessary if the user plans to wire up their own label element */
        uniqueId?: string;
        /** Input value. Defaults to native checkbox "on". */
        value?: string;
        onChange?: (e: ChangeEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        checked: boolean;
    }>;
}
