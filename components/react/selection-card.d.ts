/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatSelectionCard: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/selection-card").KatSelectionCard>, never> & KatSelectionCard._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/selection-card").KatSelectionCard>>;
export declare namespace KatSelectionCard {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/selection-card').KatSelectionCard;
    interface _OwnProps {
        /** The primary text of the selection card. */
        body?: React.ReactNode;
        /** Whether the Selection Card is selected or not. */
        checked?: boolean;
        /** Controls element interactivity. */
        disabled?: boolean;
        /** Footer text of the selection card. */
        footer?: React.ReactNode;
        /** Title text that will be displayed to the user. A title must be provided by either the header attribute or the default (unnamed) slot. */
        header?: string;
        /** Image element */
        image?: React.ReactNode;
        /** Alt text to include with the image. Does nothing if imageSrc is not provided. */
        imageAlt?: string;
        /** Relative or absolute location from which to retrieve an image. */
        imageSrc?: string;
        /** If `true`, styled as a checkbox for multi selection. Otherwise, styled as a radiobutton. */
        multiple?: boolean;
        /** Additional subheader text to be displayed. */
        subheader?: React.ReactNode;
        /** Value of the option. */
        value: string;
        onChange?: (e: ChangeEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        checked: boolean;
        value: string;
    }>;
}
