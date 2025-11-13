/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatCheckbox: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/checkbox").KatCheckbox>, never> & KatCheckbox._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/checkbox").KatCheckbox>>;
export declare namespace KatCheckbox {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/checkbox').KatCheckbox;
    interface _OwnProps {
        /** The state of the checkbox. */
        checked?: boolean;
        /** Optional text for the checkbox displayed below the normal label */
        constraintLabel?: string;
        /** Determines if the checkbox is eligible to be clicked or not. */
        disabled?: boolean;
        /** Sets the indeterminate state. */
        indeterminate?: boolean;
        /** Used to label the checkbox when label or constraintLabel doesn't make sense. */
        katAriaLabel?: string;
        /** The id of another element used to label the checkbox for accessibility purposes. */
        katAriaLabelledby?: string;
        /** The text that is displayed to the user. */
        label?: string;
        /** The name that will be used when sending form data. */
        name?: string;
        /** The value that is used when sending form data. Defaults to "on". */
        value?: string;
        onChange?: (e: ChangeEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        checked: boolean;
    }>;
}
