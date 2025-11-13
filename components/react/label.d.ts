/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatLabel: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/label").KatLabel>, never> & KatLabel._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/label").KatLabel>>;
export declare namespace KatLabel {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/label').KatLabel;
    interface _OwnProps {
        /** Text that shows before the main content of the label.  Gives addtional context to the message */
        emphasis?: string;
        /** The element to associate the label with */
        for?: string;
        /** The type of label displayed. */
        state?: State;
        /** The text that will be displayed to the user */
        text?: string;
        /** The position of the tooltip. Defaults to "top". */
        tooltipPosition?: string;
        /** The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is set. */
        tooltipText?: string;
        /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
        tooltipTriggerIcon?: string;
        /** This ID is given to the inner label used to implement label to component association. Treat this like the id attribute of a regular HTML element. */
        uniqueId?: string;
        /** The type of label displayed to a user */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type State = 
    /** This is a normal label with no state associated with it */
    'default'
    /** Used when the associated content is invalid and the User must take action to correct it. */
     | 'error';
    type Variant = 
    /** Used for providing additional context to a form input such as expected format */
    'constraint'
    /** Normal label used for things such as form inputs */
     | 'default';
}
