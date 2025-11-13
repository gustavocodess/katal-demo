import { KatLitElement } from '../shared/base';
/**
 * @component {kat-calendar} KatalCalendar The calendar component allows users to select a date from a graphical calendar view. It is integrated with both the <a href="/components/date-picker/">date picker</a> and <a href="/components/date-range-picker/">date range picker</a> and should not be used on its own.
 * @example USCalendar {"value": "1654196028898", "locale": "en-US"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatCalendar extends KatLitElement {
    /**
     * Accepts timestamp as a string to set a date.
     * @required
     */
    get value(): string;
    set value(value: string);
    /** The locale the calendar should be using */
    locale: string;
    /**
     * Defines a function that is called each time a day is rendered.
     * Function called each time a day is rendered. Passes the date the day represents.
     */
    isDateDisabled?: (date: Date) => boolean;
    /**
     * Defines a function that is called each time a day is rendered.
     * Passes the date the day represents.
     * Returns a configuration object that contains the date rendering style and accessibility content.
     * Returns null if no specific styling is applicable to the date.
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
    current: Date;
    /** Fires when date is chosen. */
    private _change;
    /** Fires when the user hits the escape key. */
    private _hide;
    /** @private */
    private _preclick;
    /** @private */
    private _fullblur;
    static get styles(): import("lit-element").CSSResult[];
    constructor();
    onClickDay(node: any): void;
    navigateMonths(direction: any): void;
    render(): import("lit-element").TemplateResult;
    focusDay(): void;
    firstUpdated(): void;
    shouldUpdate(changedProps: any): boolean;
    updated(): void;
    _renderDays(prevMonth: any, nextMonth: any): any[];
    _calendarDirectionClick(e: any): void;
    _mouseDownEventHandler(e: any): void;
    _clickEventHandler(e: any): void;
    _keyChangeEventHandler(e: any): boolean;
    _monthChangeKeyHandler(e: any): boolean;
    _onFocusOut(evt: any): void;
    /**
     * Returns a label to describe a month such as "February 2020" giving a month index and year number.
     * Adjusts month and year if month specified is outside of [0 ... 11] but doesn't handle if the month is outside of [-11 ... 23] (more than one year distant).
     */
    _getMonthLabel(month: any, fullYear: any): string;
    _memoizeDayLabels(): any;
    getSelectedDate(date: any, current: any): any;
}
