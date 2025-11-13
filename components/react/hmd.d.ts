/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatHmd: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/hmd").KatHmd>, "title"> & KatHmd._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/hmd").KatHmd>>;
export declare namespace KatHmd {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/hmd').KatHmd;
    interface _OwnProps {
        /** Feedback provided by the user */
        comment?: string;
        /** Error text to display */
        error?: string;
        /** Locale for the prompt text */
        locale?: string;
        /** The mode of the HMD - Default is modal */
        mode?: Mode;
        /** Numeric HMD sentiment rating (0-5), defaults to 0 for unselected */
        rating?: string | number;
        /** The style of the HMD rating- Default is emoji */
        ratingStyle?: RatingStyle;
        /** Show success message instead of form */
        state?: State;
        /** Subject provided by the user */
        subject?: string;
        /** The title of the form. Defaults to "Rate This Page" */
        title?: string;
        /** Determines if the HMD is visible to the user */
        visible?: boolean;
        /** Warning text to display */
        warning?: string;
        onClose?: (e: CloseEvent) => void;
        onOpen?: (e: OpenEvent) => void;
        onSubmit?: (e: SubmitEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type CloseEvent = TypedCustomEvent<Element, {
        visible: boolean;
    }>;
    type OpenEvent = TypedCustomEvent<Element, {
        visible: boolean;
    }>;
    type SubmitEvent = TypedCustomEvent<Element, {
        rating: number;
        comment: string;
        subject: string;
    }>;
    type Mode = 
    /** HMD will load as an inline form */
    'inline'
    /** HMD will load as a modal - Default */
     | 'modal';
    type RatingStyle = 
    /** rating use emoji to rate - Default */
    'emoji'
    /** rating use numbers to rate */
     | 'numerical'
    /** rating use stars to rate */
     | 'stars';
    type State = 
    /** Shows the HMD form, covered by a loading spinner to show that submission is in progress */
    'busy'
    /** Shows the HMD form */
     | 'normal'
    /** Shows a thank you message. */
     | 'success';
}
