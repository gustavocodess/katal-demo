import { KatLitMobileElement } from '../shared/base';
import { KatDatePicker } from '../date-picker';
/**
 * @component {kat-date-range-picker} KatalDaterangepicker The date range picker allows users to enter a date range either by typing into the input directly or through the graphical calendar interface. The component is composed of two identical <a href="/components/date-picker/">date pickers</a>: one for the start date and one for the end date.
 * @guideline Do Best used when you want to collect a range of dates
 * @example UsLocale {"locale": "en-US"}
 * @example GermanLocale {"locale": "de-DE"}
 * @example DisabledWeekends {"id": "disabled-weekends", "locale": "en-US", "start-label": "Disabled Weekends",
 * "script": "
 *   var rangePicker = document.querySelector(\"kat-date-range-picker\");
 *   var disableWeekends = function (date) {
 *     return (date.getDay() === 0 || date.getDay() === 6);
 *   };
 *   rangePicker.startPicker.isDateDisabled = disableWeekends;
 *   rangePicker.endPicker.isDateDisabled = disableWeekends;
 * "}
 *  @example ColorCodedDates {"locale": "en-US", "label": "Color coded dates",
 * "script": "
 *   var SCARY_DAY_OF_MONTH = 13;
 *   document.querySelector(\"kat-date-range-picker\").getDateDecorationConfig = function (date) {
 *     if (date.getDate() === SCARY_DAY_OF_MONTH) {
 *         return {style: 'color-code-01', ariaLabel: 'Do not book today.'};
 *     }
 *     return null;
 *   };
 * "}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatDateRangePicker extends KatLitMobileElement {
    /** Sets the start-date value for the date pickers */
    startValue?: string | Date;
    /** Sets the end-date value for the date pickers */
    endValue?: string | Date;
    /**
     * The name of the start field. Used when
     * sending form data to a server.
     */
    startName?: string;
    /**
     * The name of the end field. Used when
     * sending form data to a server.
     */
    endName?: string;
    /**
     * The size of the date picker.
     * @enum {value} large Large date picker - Default
     * @enum {value} small Small date picker
     */
    size?: 'large' | 'small';
    /** Sets the locale for the date pickers. */
    locale: string;
    /** Sets the label for the end-date pickers. */
    endLabel: string;
    /** Sets the label for the start-date picker.s */
    startLabel: string;
    /**
     * Defines a function that is called each time a day is rendered.
     * Passes the date the day represents.
     * Returns a configuration object that contains the date rendering style and accessibility content
     * or null if no specific styling is applicable to the date.
     * style attribute must be one of "color-code-01" | "color-code-02" | "color-code-03" | "color-code-04" | "color-code-05" |
     * "color-code-06" | "color-code-07" | "color-code-08" | "color-code-09" | "color-code-10".
     *
     * Each style must be accompanied with a corresponding accessibility blurb that describes the specifics of the date.
     *
     * E.G. {style: 'color-code-01', ariaLabel: 'Bookings today require payment.'}
     */
    getDateDecorationConfig?: (date: Date) => {
        style: string;
        ariaLabel: string;
    } | null;
    /**
     * Specifies the autocomplete behavior that a browser should attempt:
     * https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete
     */
    autocomplete?: string;
    /**
     * @classprop {HTMLElement} startPicker The first date picker element that represents the start date.
     */
    readonly startPicker: KatDatePicker;
    /**
     * @classprop {HTMLElement} endPicker The second date picker element that represents the end date.
     */
    readonly endPicker: KatDatePicker;
    /** Fires when either date updates. */
    private _change;
    get updateComplete(): Promise<[unknown, unknown]>;
    static get styles(): import("lit-element").CSSResult[];
    _startDateChange(e: any): void;
    _endDateChange(e: any): void;
    _getRangeState(): {
        startValue: string | Date;
        endValue: string | Date;
        startDate: any;
        endDate: any;
    };
    updated(changedProperties: any): void;
    render(): import("lit-element").TemplateResult;
}
