/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatRadiobutton: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/radiobutton").KatRadiobutton>, never> & KatRadiobutton._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/radiobutton").KatRadiobutton>>;
export declare namespace KatRadiobutton {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/radiobutton').KatRadiobutton;
    interface _OwnProps {
        /** Whether the radio button is selected or not */
        checked?: boolean;
        /** Provides users with more information about what they enter into the input */
        constraintLabel?: string;
        /** Prevents the user from changing the value of an input and prevents events from being triggered */
        disabled?: boolean;
        /** The label used for screen readers. By default, screen readers will announce the text from the `label` property. Use `kat-aria-label` when you want screen readers to announce text different from the `label` property. */
        katAriaLabel?: string;
        /** The ID of an element used as a label for screen readers. Use this if you are using your own label element as the label of this kat-radiobutton. */
        katAriaLabelledby?: string;
        /** The label displayed to the user for */
        label?: string;
        /** The form name of the element */
        name?: string;
        /** The id of the form element */
        uniqueId?: string;
        /** The value of the radio button */
        value: string;
        onBlur?: (e: BlurEvent) => void;
        onChange?: (e: ChangeEvent) => void;
        onFocus?: (e: FocusEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type BlurEvent = TypedCustomEvent<Element, any>;
    type ChangeEvent = TypedCustomEvent<Element, {
        checked: boolean;
        value: string;
    }>;
    type FocusEvent = TypedCustomEvent<Element, any>;
}
