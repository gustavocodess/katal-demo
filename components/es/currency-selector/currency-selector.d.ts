import { KatLitMobileElement } from '../shared/base';
/**
 * PLEASE NOTE
 * The currencies are duplicated for support in TypeScript and the docs site.
 */
interface Currency {
    id: string;
    symbol: string;
}
/**
 * Valid supported currencies.
 * @typedef {Object} SupportedCurrency
 * @type {object}
 * @property {string} AED United Arab Emirates Dirham
 * @property {string} AUD Australian Dollar
 * @property {string} BGN Bulgarian Lev
 * @property {string} BRL Brazilian Real
 * @property {string} CAD Canadian Dollar
 * @property {string} CHF Swiss Franc
 * @property {string} CLP Chilean Peso
 * @property {string} CNY Chinese Yuan
 * @property {string} COP Colombian Peso
 * @property {string} DKK Danish Krone
 * @property {string} EGP Egyptian Pound
 * @property {string} EUR Euro
 * @property {string} GBP Pound Sterling
 * @property {string} HKD Hong Kong Dollar
 * @property {string} ILS Israeli Shekel
 * @property {string} INR Indian Rupee
 * @property {string} JPY Japanese Yen
 * @property {string} KRW South Korean Won
 * @property {string} MXN Mexican Peso
 * @property {string} MYR Malaysian Ringgit
 * @property {string} NGN Nigerian Naira
 * @property {string} NZD New Zealand Dollar
 * @property {string} PKR Pakistani Rupee
 * @property {string} PLN Polish Złoty
 * @property {string} RON Romanian Leu
 * @property {string} SAR Saudi Riyal
 * @property {string} SEK Swedish Krona
 * @property {string} SGD Singapore Dollar
 * @property {string} THB Thai Baht
 * @property {string} TRY Turkish Lira
 * @property {string} TWD New Taiwan Dollar
 * @property {string} UAH Ukrainian Hryvnia
 * @property {string} USD United States Dollars
 * @property {string} VND Vietnamese Dong
 * @property {string} ZAR South African Rand
 */
export declare const SUPPORTED_CURRENCIES: Currency[];
declare type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number]['id'];
/**
 * @component {kat-currency-selector} KatCurrencySelector The Currency Selector provides a standard method to allow your end user to select the currency in your product. This component only provides a selection method - it’s up to you to manage the conversions themselves. The currency list is based on the supported currencies for Seller Central and will be updated to match if this changes in the future.
 * @status Production
 * @theme flo
 * @example Basic {"value":"JPY"}
 * @example UsingInclude {"include": "[\"GBP\",\"INR\",\"USD\"]"}
 * @example UsingExclude {"exclude": "[\"AED\",\"AUD\"]"}
 * @example WithShowClear {"value": "JPY", "show-clear": true}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatCurrencySelector extends KatLitMobileElement {
    static get styles(): import("lit-element").CSSResult[];
    /** The value of the selected currency. */
    value?: string;
    /** Array of currency IDs to include.  Unsupported currency IDs are ignored. Cannot be combined with exclude. Defaults to all supported currency IDs. */
    include?: SupportedCurrency[];
    /** Array of currency IDs to exclude.  Unsupported currency IDs are ignored. Cannot be combined with include. Defaults to []. */
    exclude?: SupportedCurrency[];
    /** Label used on mobile view. */
    mobileLabel?: string;
    /**
     * Locale to identify the language used in fixed labels.
     * Use this property/attribute to override the automatic language detection.
     * @type {string}
     */
    locale?: string;
    /** Setting disabled stops interactivity. */
    disabled?: boolean;
    /** Whether single selection shows the clear button. Defaults to `false`. */
    showClear?: boolean;
    /**
     * The size of the selected option.
     * @enum {value} large Large select box - Default
     * @enum {value} small Small select box
     */
    size?: 'large' | 'small';
    /**
     * Setting the state of the input changes its look to give the user more information about what they have entered. This value must be set for State Labels to show up.
     * @enum {value} error Lets the user know there is a problem with the value they have entered in the input.
     */
    state?: string;
    /** Optional pretext for the state label. Provides additional context to the state for the input. */
    stateEmphasis?: string;
    /** Provides users with more information about why the input is in the state it is in. */
    stateLabel?: string;
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /**
     * The max height of the selection area.
     * This should be a css value with units, e.g. "8px".
     */
    maxHeight?: string;
    /** Emits after the region-selector value has changed */
    private _change;
    /** Emits whenever the region-selector is expanded. */
    private _expand;
    /** Emits whenever the region-selector is collapsed. */
    private _collapse;
    constructor();
    shouldUpdate(changedProperties: Map<string, any>): boolean;
    updated(changedProperties: Map<string, any>): void;
    private isValueInvalid;
    private handleChange;
    private handleExpand;
    private handleCollapse;
    private availableCurrencies;
    private updateAvailableCurrencies;
    render(): import("lit-element").TemplateResult;
}
export {};
