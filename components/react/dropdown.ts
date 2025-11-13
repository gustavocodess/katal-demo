import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatDropdown = createReactWrapper<
  KatDropdown.Element,
  KatDropdown.Props
>(
  'kat-dropdown',
  'KatDropdown',
  {
    'constraintEmphasis': 'constraint-emphasis',
    'constraintLabel': 'constraint-label',
    'katAriaLabel': 'kat-aria-label',
    'maxHeight': 'max-height',
    'mobileLabel': 'mobile-label',
    'multipleHideSelect': 'multiple-hide-select',
    'multipleShowApply': 'multiple-show-apply',
    'multipleStickyApply': 'multiple-sticky-apply',
    'richSelectionLabel': 'rich-selection-label',
    'showClear': 'show-clear',
    'stateEmphasis': 'state-emphasis',
    'stateLabel': 'state-label',
    'tooltipPosition': 'tooltip-position',
    'tooltipText': 'tooltip-text',
    'tooltipTriggerIcon': 'tooltip-trigger-icon',
  },
  {
    'onChange': 'change',
    'onCollapse': 'collapse',
    'onExpand': 'expand',
  },
);

export namespace KatDropdown {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/dropdown').KatDropdown;

  export interface _OwnProps {
    /** Optional pretext for the constraint label.  Used to provide additional context to the constraint for the input. */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the input. */
    constraintLabel?: string;
    /** Setting the select box to disabled stops its interactivity. */
    disabled?: boolean;
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /** The label of the dropdown visible only to screenreaders. */
    katAriaLabel?: string;
    /** The optional field label. */
    label?: string;
    /** Locale for the "no options" text in search bar */
    locale?: string;
    /** The max height of the selection area. This should be a css value with units, e.g. "8px". */
    maxHeight?: string;
    /** Override optional mobile header.  Defaults to label, placeholder, or hidden element. */
    mobileLabel?: string;
    /** Whether multiple selection is available. */
    multiple?: boolean;
    /** Whether multiple selection shows select-all button. Requires `multiple`. Defaults to `false`. */
    multipleHideSelect?: boolean;
    /** Whether multiple selection shows apply/cancel buttons. Requires `multiple`. Defaults to `false`. */
    multipleShowApply?: boolean;
    /** Whether mutliple selection apply/cancel buttons 'stick' to the bottom of the visible dropdown. Requires `multiple` and `multiple-show-apply`. Does not apply if maxHeight property is less than dropdown footer height. Defaults to false. */
    multipleStickyApply?: boolean;
    /** The optional field name, hidden from view. */
    name?: string;
    /** Array of option objects providing the name, value, and optional icon. Each array element represents a single dropdown option. */
    options?: any;
    /** The text that displays to the user as a placeholder. */
    placeholder?: string;
    /** If set to `true`, the selection value will be shown as it appears in the selection option. Otherwise only the selection value will be shown as simple text. Defaults to `false` */
    richSelectionLabel?: boolean;
    /** Setting the select box to searchable adds a filter box to refine the options displayed. */
    searchable?: boolean;
    /** Override function for selection summary. */
    selectionSummaryOverride?: (option: any) => string;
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
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is set. */
    tooltipText?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /** The value of the selected option. */
    value?: string;
    /** The value of the selected options if multiple. */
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
