import { KatLitMobileElement } from '../shared/base';
/**
 * @component {kat-date-picker} KatalDatepicker The date picker allows users to enter a date. A date can be input directly into the input box or through the <a href="/components/calendar/">calendar component</a>, which is triggered by the calendar icon within the date picker.
 * @example UnitedStatesLocale {"locale": "en-US", "label": "US English", "value": ""}
 * @example Disabled {"locale": "en-US", "label": "Disabled", "value": "", "disabled": "true"}
 * @example GermanLocale {"locale": "de-DE", "label": "German", "value": "01.01.2018"}
 * @example ChineseLocale {"locale": "zh-CN", "label": "Mandarin", "value": "2019/01/01", "script": ""}
 * @example IsoFormat {"locale": "en-US", "label": "Set by ISO String", "value": "2019-09-21T12:00:00.000Z", "script": ""}
 * @example DisabledWeekends {"locale": "en-US", "label": "Disabled Weekends",
 * "script": "
 *   document.querySelector(\"kat-date-picker\").isDateDisabled = function (date) {
 *     return (date.getDay() === 0 || date.getDay() === 6);
 *   };
 * "}
 * @example ColorCodedDates {"locale": "en-US", "label": "Color coded dates",
 * "script": "
 *   var SCARY_DAY_OF_MONTH = 13;
 *   document.querySelector(\"kat-date-picker\").getDateDecorationConfig = function (date) {
 *     if (date.getDate() === SCARY_DAY_OF_MONTH) {
 *         return {style: 'color-code-01', ariaLabel: 'Do not book today.'};
 *     }
 *     return null;
 *   };
 * "}
 * @example WithTooltip {"locale": "en-US", "label": "Date picker with tooltip", "value": "",
 * "tooltip-text": "Hello world"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatDatePicker extends KatLitMobileElement {
    /**
     * Set the value for the date picker. This will only emit an 'invalid' date if it is not well-formed. No 'change' event is
     * emitted if successfully set
     * @type {string | Date}
     */
    get value(): string;
    set value(value: string);
    /**
     *  The current value as a standard Date object. Setting this attribute/property
     * is exactly the same as setting "value". The "date-value" attribute will not
     * be kept up-to-date automatically.
     * @type {string | Date}
     */
    get dateValue(): string;
    set dateValue(value: string);
    _dateObject: Date;
    showing: boolean;
    focused: boolean;
    /** The locale the calendar should be using */
    get locale(): string;
    set locale(locale: string);
    /** Set the Label for the input */
    label?: string;
    /** Set the name attribute for the input */
    name?: string;
    /** If true, the datepicker will be disabled and unable to be interacted with. */
    disabled?: boolean;
    /**
     * Sets the function used to determine which dates are disabled. Called for each date rendered in the
     * date picker to determine if the date should be disabled. If this function returns true, the given date will be disabled. If the logic of this function is
     * changed, the disabled state will only be displayed after the next time the user opens the date picker calendar. If instead you use this setter to set the
     * function again, the calendar will be re-rendered immediately with the new logic.
     */
    isDateDisabled?: (date: Date) => boolean;
    /** Optional pretext for the constraint label.  Used to provide additional context to the constraint for the date-picker */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the date-picker */
    constraintLabel?: string;
    /**
     * The size of the date picker.
     * @enum {value} large Large date picker - Default
     * @enum {value} small Small date picker
     */
    size?: 'large' | 'small';
    /**
     * Setting the state of the date-picker changes its look to give the user more information about what they have entered.  This value must be set for State Labels to show up.
     * @enum {value} error Lets the user know there is a problem with the value they have entered in the date-picker.
     */
    state?: string;
    /** Optional pretext for the state label. Used to provide additional context to the state for the date-picker */
    stateEmphasis?: string;
    /** Provides users with more information about why the date-picker is in the state it's in. */
    stateLabel?: string;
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
    autocomplete: string;
    /** The label used exclusively by screenreaders as a fallback if the regular label is not specified. */
    katAriaLabel?: string;
    /**
     * The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is
     * set.
     */
    tooltipText?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /** Displays an 'x' icon to clear the input. Defaults to `false`. */
    showClear?: boolean;
    /**
     * Observes mobile viewport width as state so that Breadcrumb only reacts when
     * this changes values, instead of on every resize event.
     */
    isMobileView: boolean;
    static get styles(): import("lit-element").CSSResult[];
    /** Fires when either date is updated. */
    private _change;
    /** Fires when the entered value is not a valid Date. The invalid value will be attached to the event as event.detail.value. */
    private _invalid;
    constructor();
    firstUpdated(): void;
    private handleWindowResize;
    updated(changedProps: Map<string, any>): void;
    isFormInputNeeded(): boolean;
    setupFormInput(input: HTMLInputElement): void;
    updateValueAndDate(val: any, datObj: any): void;
    get placeholder(): string;
    show(): void;
    hide(): void;
    emitChangeEvent(value: any): void;
    private handleMobileHeaderClick;
    render(): import("lit-element").TemplateResult;
    _onClick(e: MouseEvent): void;
    _onInputChange(e: any): void;
    _onFocusIn(): void;
    _onInputFocusIn(e: any): void;
    _onFocusOut(e: any): void;
    /** Triggered when a date is picked from KatCalendar */
    _onCalendarChange(e: any): void;
    /** Triggered when KatCalendar is closed via the Escape key */
    _onCalendarHide(e: any): void;
    _onCalendarFocus(e: any): void;
    _onInputKey(e: any): void;
    focus(): void;
    calendarFocus(): void;
    inputFocus(): void;
    getAriaLabel(): any;
}
