import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatCurrencySelector = createReactWrapper<
  KatCurrencySelector.Element,
  KatCurrencySelector.Props
>(
  'kat-currency-selector',
  'KatCurrencySelector',
  {
    'maxHeight': 'max-height',
    'mobileLabel': 'mobile-label',
    'showClear': 'show-clear',
    'stateEmphasis': 'state-emphasis',
    'stateLabel': 'state-label',
  },
  {
    'onChange': 'change',
    'onCollapse': 'collapse',
    'onExpand': 'expand',
  },
);

export namespace KatCurrencySelector {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/currency-selector').KatCurrencySelector;

  export interface _OwnProps {
    /** Setting disabled stops interactivity. */
    disabled?: boolean;
    /** Array of currency IDs to exclude.  Unsupported currency IDs are ignored. Cannot be combined with include. Defaults to []. */
    exclude?: any;
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /** Array of currency IDs to include.  Unsupported currency IDs are ignored. Cannot be combined with exclude. Defaults to all supported currency IDs. */
    include?: any;
    /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
    locale?: string;
    /** The max height of the selection area. This should be a css value with units, e.g. "8px". */
    maxHeight?: string;
    /** Label used on mobile view. */
    mobileLabel?: string;
    /** Whether single selection shows the clear button. Defaults to `false`. */
    showClear?: boolean;
    /** The size of the selected option. */
    size?: Size;
    /** Setting the state of the input changes its look to give the user more information about what they have entered. This value must be set for State Labels to show up. */
    state?: State;
    /** Optional pretext for the state label. Provides additional context to the state for the input. */
    stateEmphasis?: string;
    /** Provides users with more information about why the input is in the state it is in. */
    stateLabel?: string;
    /** The value of the selected currency. */
    value?: string;

    onChange?: (e: ChangeEvent) => void;
    onCollapse?: (e: CollapseEvent) => void;
    onExpand?: (e: ExpandEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { value: string; values?: string[]; }>;
  export type CollapseEvent = TypedCustomEvent<Element, any>;
  export type ExpandEvent = TypedCustomEvent<Element, any>;

  /** Valid supported currencies. */
  export interface SupportedCurrency {
    /** United Arab Emirates Dirham */
    AED?: string;
    /** Australian Dollar */
    AUD?: string;
    /** Bulgarian Lev */
    BGN?: string;
    /** Brazilian Real */
    BRL?: string;
    /** Canadian Dollar */
    CAD?: string;
    /** Swiss Franc */
    CHF?: string;
    /** Chilean Peso */
    CLP?: string;
    /** Chinese Yuan */
    CNY?: string;
    /** Colombian Peso */
    COP?: string;
    /** Danish Krone */
    DKK?: string;
    /** Egyptian Pound */
    EGP?: string;
    /** Euro */
    EUR?: string;
    /** Pound Sterling */
    GBP?: string;
    /** Hong Kong Dollar */
    HKD?: string;
    /** Israeli Shekel */
    ILS?: string;
    /** Indian Rupee */
    INR?: string;
    /** Japanese Yen */
    JPY?: string;
    /** South Korean Won */
    KRW?: string;
    /** Mexican Peso */
    MXN?: string;
    /** Malaysian Ringgit */
    MYR?: string;
    /** Nigerian Naira */
    NGN?: string;
    /** New Zealand Dollar */
    NZD?: string;
    /** Pakistani Rupee */
    PKR?: string;
    /** Polish Złoty */
    PLN?: string;
    /** Romanian Leu */
    RON?: string;
    /** Saudi Riyal */
    SAR?: string;
    /** Swedish Krona */
    SEK?: string;
    /** Singapore Dollar */
    SGD?: string;
    /** Thai Baht */
    THB?: string;
    /** Turkish Lira */
    TRY?: string;
    /** New Taiwan Dollar */
    TWD?: string;
    /** Ukrainian Hryvnia */
    UAH?: string;
    /** United States Dollars */
    USD?: string;
    /** Vietnamese Dong */
    VND?: string;
    /** South African Rand */
    ZAR?: string;
  }

  export type Size =
    /** Large select box - Default */
    | 'large'
    /** Small select box */
    | 'small';

  export type State =
    /** Lets the user know there is a problem with the value they have entered in the input. */
    | 'error';
}
