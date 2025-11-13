import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatRegionSelector = createReactWrapper<
  KatRegionSelector.Element,
  KatRegionSelector.Props
>(
  'kat-region-selector',
  'KatRegionSelector',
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

export namespace KatRegionSelector {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/region-selector').KatRegionSelector;

  export interface _OwnProps {
    /** Setting disabled stops interactivity. */
    disabled?: boolean;
    /** Array of country IDs to exclude. Unsupported countries are ignored. Cannot be combined with include. Defaults to [] */
    exclude?: any;
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /** Array of country IDs to include. Unsupported countries are ignored. Cannot be combined with exclude. Defaults to all supported country IDs. */
    include?: any;
    /** The value of the label option. This is the label for the kat-dropdown */
    label?: string;
    /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
    locale?: string;
    /** The max height of the selection area. This should be a css value with units, e.g. "8px". */
    maxHeight?: string;
    /** Label used on mobile view. */
    mobileLabel?: string;
    /** Indicates whether the region selector should allow multiple selections. */
    multiple?: boolean;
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
    /** The value of the selected option. Propagated from the internal KatDropdown. */
    value?: string;
    /** The value of the selected options if multiple. Propagated from the internal KatDropdown. */
    values?: any;

    onChange?: (e: ChangeEvent) => void;
    onCollapse?: (e: CollapseEvent) => void;
    onExpand?: (e: ExpandEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { value: string; values?: string[]; }>;
  export type CollapseEvent = TypedCustomEvent<Element, any>;
  export type ExpandEvent = TypedCustomEvent<Element, any>;

  export type Size =
    /** Large select box - Default */
    | 'large'
    /** Small select box */
    | 'small';

  export type State =
    /** Lets the user know there is a problem with the value they have entered in the input. */
    | 'error';
}
