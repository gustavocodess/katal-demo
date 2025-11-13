/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatTag: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/tag").KatTag>, never> & KatTag._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/tag").KatTag>>;
export declare namespace KatTag {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/tag').KatTag;
    interface _OwnProps {
        /** Whether or not the tag is disabled. Only available for tags with a type of 'selectable'. Cannot be mixed with 'selected'. Default is false. */
        disabled?: boolean;
        /** Whether or not the tag is dismissed. Only available on tags with a type of 'dismissible'. Default is false. */
        dismissed?: boolean;
        /** Defines the label read to screen-reader users when they select the tag. On dismissible tags, kat-aria-label is placed on the dismiss button instead of the tag. */
        katAriaLabel?: string;
        /** The text that will be displayed to the user. */
        label: string;
        /** Whether or not a tag is selected. Only available on tags with type of 'selectable'. Default is false. */
        selected?: boolean;
        /** The type of tag to display to the user */
        type?: Type;
        onDismiss?: (e: DismissEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type DismissEvent = TypedCustomEvent<Element, {
        dismissed: boolean;
    }>;
    type Type = 
    /** Used to trigger an event. */
    'clickable'
    /** Used to trigger an event. Dismissible tags should be removed from the page on click. */
     | 'dismissible'
    /** Used in a group of two or more to make selections and/or filter content. */
     | 'selectable';
}
