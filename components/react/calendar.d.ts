/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatCalendar: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/calendar").KatCalendar>, never> & KatCalendar._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/calendar").KatCalendar>>;
export declare namespace KatCalendar {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/calendar').KatCalendar;
    interface _OwnProps {
        /** Defines a function that is called each time a day is rendered. Passes the date the day represents. Returns a configuration object that contains the date rendering style and accessibility content. Returns null if no specific styling is applicable to the date. style attribute must be one of "color-code-01" | "color-code-02" | "color-code-03" | "color-code-04" | "color-code-05" | "color-code-06" | "color-code-07" | "color-code-08" | "color-code-09" | "color-code-10". Each style must be accompanied with a corresponding accessibility blurb that describes the specifics of the date. E.G. {style: 'color-code-01', ariaLabel: 'Bookings today require payment.'} */
        getDateDecorationConfig?: (date: Date) => {
            style: string;
            ariaLabel: string;
        } | null;
        /** Defines a function that is called each time a day is rendered. Function called each time a day is rendered. Passes the date the day represents. */
        isDateDisabled?: (date: Date) => boolean;
        /** The locale the calendar should be using */
        locale?: string;
        /** Accepts timestamp as a string to set a date. */
        value: string;
        onChange?: (e: ChangeEvent) => void;
        onHide?: (e: HideEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        value: any;
    }>;
    type HideEvent = TypedCustomEvent<Element, any>;
}
