/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatRadiobuttonGroup: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/radiobutton-group").KatRadiobuttonGroup>, never> & KatRadiobuttonGroup._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/radiobutton-group").KatRadiobuttonGroup>>;
export declare namespace KatRadiobuttonGroup {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/radiobutton-group').KatRadiobuttonGroup;
    interface _OwnProps {
        /** A message explaining the purpose of the group. */
        constraintLabel?: string;
        /** If set will disable all radio buttons in the group. */
        disabled?: boolean;
        /** The error message to display for the group. */
        errorLabel?: string;
        /** The title of the whole group. */
        label?: React.ReactNode;
        /** The name used to group radio buttons. */
        name: string;
        /** An array of options used to populate the group with radio buttons. Each item in the array is a object and the properties are assigned to the radio buttons as properties. e.g. [{"label":"First","value":"1", "constraintLabel": "secondary label"}, {"label":"Second","value":"2"}] */
        options: any;
        /** If set then the child button with the same value will be selected. */
        value?: string;
        onBlur?: (e: BlurEvent) => void;
        onChange?: (e: ChangeEvent) => void;
        onFocus?: (e: FocusEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type BlurEvent = TypedCustomEvent<Element, any>;
    type ChangeEvent = TypedCustomEvent<Element, {
        value: string;
    }>;
    type FocusEvent = TypedCustomEvent<Element, any>;
}
