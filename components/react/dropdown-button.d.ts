/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatDropdownButton: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/dropdown-button").KatDropdownButton>, never> & KatDropdownButton._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/dropdown-button").KatDropdownButton>>;
export declare namespace KatDropdownButton {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/dropdown-button').KatDropdownButton;
    interface _OwnProps {
        /** If present, the button is not clickable. */
        disabled?: boolean;
        /** Whether the component is currently showing its dropdown options. */
        expanded?: boolean;
        /** Configuration for the buttons shown. The first option displayes as the main button. The rest will be within the dropdown. */
        options?: any;
        /** If present, the button will adjust its appearance on smaller screens. */
        responsive?: boolean;
        /** Whether the first option is displayed in the dropdown. */
        singleTarget?: boolean;
        /** Optional icon to use when in single-target mode. Default is more_horiz. */
        singleTargetIcon?: string;
        /** Optional label to use when in single-target mode. */
        singleTargetLabel?: string;
        /** Specifies the visual size of the button.  Defaults to "base" */
        size?: Size;
        /** Specifies the type of button to be displayed.  Defaults to primary */
        variant?: Variant;
        onAction?: (e: ActionEvent) => void;
        onCollapse?: (e: CollapseEvent) => void;
        onExpand?: (e: ExpandEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ActionEvent = TypedCustomEvent<Element, {
        action: string;
    }>;
    type CollapseEvent = TypedCustomEvent<Element, any>;
    type ExpandEvent = TypedCustomEvent<Element, any>;
    type Size = 
    /** This is the default button size. */
    'base'
    /** This is a smaller button. */
     | 'small';
    type Variant = 
    /** This is the default button type. */
    'primary'
    /** Some other kind button. */
     | 'secondary';
}
