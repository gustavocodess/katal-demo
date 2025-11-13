/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatTextarea: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/textarea").KatTextarea>, never> & KatTextarea._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/textarea").KatTextarea>>;
export declare namespace KatTextarea {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/textarea').KatTextarea;
    interface _OwnProps {
        /** Optional pretext for the constraint label.  Used to provide additional context to the constraint for the input */
        constraintEmphasis?: string;
        /** Provides users with more information about what they enter into the input */
        constraintLabel?: string;
        /** Prevents the user from changing the value of an input and prevents events from being triggered */
        disabled?: boolean;
        /** The label of the textarea visible only to screenreaders. */
        katAriaLabel?: string;
        /** Controls whether element may be checked for spelling errors. Defaults to false. See https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/spellcheck#security_and_privacy_concerns before enabling. */
        katSpellcheck?: boolean;
        /** Label that describes what the input represents */
        label?: string;
        /** The maximum number of characters allowed in the element */
        maxlength?: number;
        /** The name that will be submitted in a form */
        name?: string;
        /** The text that will be displayed to the user until the user enters text */
        placeholder?: string;
        /** Prevents the user from submitting unless provided */
        required?: boolean;
        /** The size of the selected option. */
        size?: Size;
        /** Setting the state of the input changes its look to give the user more information about what they have entered.  This value must be set for State Labels to show up. */
        state?: State;
        /** Optional pretext for the state label.  Used to provide additional context to the state for the input */
        stateEmphasis?: string;
        /** Provides users with more information about why the input is in the state its in */
        stateLabel?: string;
        /** The position of the tooltip. Defaults to "top". */
        tooltipPosition?: string;
        /** The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is set. */
        tooltipText?: string;
        /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
        tooltipTriggerIcon?: string;
        /** The id on the inner textarea, only necessary if the user plans to wire up their own label element */
        uniqueId?: string;
        /** This is the text that will be displayed to the user */
        value?: string;
        onBlur?: (e: BlurEvent) => void;
        onChange?: (e: ChangeEvent) => void;
        onFocus?: (e: FocusEvent) => void;
        onInput?: (e: InputEvent) => void;
        onKeydown?: (e: KeydownEvent) => void;
        onKeyup?: (e: KeyupEvent) => void;
        onMouseup?: (e: MouseupEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type BlurEvent = TypedCustomEvent<Element, any>;
    type ChangeEvent = TypedCustomEvent<Element, any>;
    type FocusEvent = TypedCustomEvent<Element, any>;
    type InputEvent = TypedCustomEvent<Element, any>;
    type KeydownEvent = TypedCustomEvent<Element, any>;
    type KeyupEvent = TypedCustomEvent<Element, any>;
    type MouseupEvent = TypedCustomEvent<Element, any>;
    type Size = 
    /** Large textarea - Default */
    'large'
    /** Small textarea */
     | 'small';
    type State = 
    /** Lets the user know there is a problem with the value they have entered in the input */
    'error';
}
