/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatDateRangePicker: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/date-range-picker").KatDateRangePicker>, never> & KatDateRangePicker._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/date-range-picker").KatDateRangePicker>>;
export declare namespace KatDateRangePicker {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/date-range-picker').KatDateRangePicker;
    interface _OwnProps {
        /** Specifies the autocomplete behavior that a browser should attempt: https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete */
        autocomplete?: string;
        /** Sets the label for the end-date pickers. */
        endLabel: string;
        /** The name of the end field. Used when sending form data to a server. */
        endName?: string;
        /** The second date picker element that represents the end date. */
        endPicker?: HTMLElement;
        /** Sets the end-date value for the date pickers */
        endValue?: string | Date;
        /** Defines a function that is called each time a day is rendered. Passes the date the day represents. Returns a configuration object that contains the date rendering style and accessibility content or null if no specific styling is applicable to the date. style attribute must be one of "color-code-01" | "color-code-02" | "color-code-03" | "color-code-04" | "color-code-05" | "color-code-06" | "color-code-07" | "color-code-08" | "color-code-09" | "color-code-10". Each style must be accompanied with a corresponding accessibility blurb that describes the specifics of the date. E.G. {style: 'color-code-01', ariaLabel: 'Bookings today require payment.'} */
        getDateDecorationConfig?: (date: Date) => {
            style: string;
            ariaLabel: string;
        } | null;
        /** Sets the locale for the date pickers. */
        locale?: string;
        /** The size of the date picker. */
        size?: Size;
        /** Sets the label for the start-date picker.s */
        startLabel: string;
        /** The name of the start field. Used when sending form data to a server. */
        startName?: string;
        /** The first date picker element that represents the start date. */
        startPicker?: HTMLElement;
        /** Sets the start-date value for the date pickers */
        startValue?: string | Date;
        onChange?: (e: ChangeEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        startValue: string | Date;
        endValue: string | Date;
        startDate: string;
        endDate: string;
    }>;
    type Size = 
    /** Large date picker - Default */
    'large'
    /** Small date picker */
     | 'small';
}
