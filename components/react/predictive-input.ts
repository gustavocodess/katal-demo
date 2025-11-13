import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPredictiveInput = createReactWrapper<
  KatPredictiveInput.Element,
  KatPredictiveInput.Props
>(
  'kat-predictive-input',
  'KatPredictiveInput',
  {
    'constraintEmphasis': 'constraint-emphasis',
    'constraintLabel': 'constraint-label',
    'filterType': 'filter-type',
    'isLoading': 'is-loading',
    'katAriaLabel': 'kat-aria-label',
    'katSpellcheck': 'kat-spellcheck',
    'maxHeight': 'max-height',
    'showClear': 'show-clear',
    'stateEmphasis': 'state-emphasis',
    'stateLabel': 'state-label',
    'tooltipPosition': 'tooltip-position',
    'tooltipText': 'tooltip-text',
    'tooltipTriggerIcon': 'tooltip-trigger-icon',
    'uniqueId': 'unique-id',
    'virtualScroll': 'virtual-scroll',
  },
  {
    'onBlur': 'blur',
    'onChange': 'change',
    'onCollapse': 'collapse',
    'onExpand': 'expand',
    'onFocus': 'focus',
    'onInput': 'input',
    'onKeydown': 'keydown',
    'onMouseup': 'mouseup',
    'onOnLoadItems': 'onLoadItems',
  },
);

export namespace KatPredictiveInput {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/predictive-input').KatPredictiveInput;

  export interface _OwnProps {
    /** Specifies the autocomplete behavior that a browser should attempt: https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete */
    autocomplete?: string;
    /** Specifies that the element should receive focus by default */
    autofocus?: boolean;
    /** Optional pretext for the constraint label.  Used to provide addtional context to the constraint for the input */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the input */
    constraintLabel?: string;
    /** Setting the select box to disabled will stop its interactivity. */
    disabled?: boolean;
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /** Sets how the list will be filtered */
    filterType?: FilterType;
    /** Set this property if options are being fetched asynchronously. Set to true when fetching and false when complete. */
    isLoading?: boolean;
    /** Label read by assistive technology. */
    katAriaLabel?: string;
    /** Controls whether element may be checked for spelling errors. Defaults to false. See https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/spellcheck#security_and_privacy_concerns before enabling. */
    katSpellcheck?: boolean;
    /** The optional field label. */
    label?: string;
    /** The max height of the selection area. This should be a css value with units, e.g. "8px". */
    maxHeight?: string;
    /** Specifies the max length of characters allowed in the input */
    maxlength?: number;
    /** The optional field name, hidden from view. */
    name?: string;
    /** Array of `Option` strings, e.g. ["test","value","testValue","icon"] */
    options?: any;
    /** The text that will be displayed to the user as a placeholder. */
    placeholder?: string;
    /** Specifies that the element is read only */
    readonly?: boolean;
    /** Specifies that the element should receive focus by default */
    required?: boolean;
    /** Whether single selection shows the clear button. Defaults to `false`. */
    showClear?: boolean;
    /** The size of the selected option. */
    size?: Size;
    /** Setting the state of the input changes its look to give the user more information about what they have entered.  This value must be set for State Labels to show up. */
    state?: State;
    /** Optional pretext for the state label.  Used to provide additional context to the state for the input */
    stateEmphasis?: string;
    /** Provides users with more information about why the input is in the state its in */
    stateLabel?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is set. */
    tooltipText?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /** Used to associate an external label to an input.  See the kat-label for attribute. */
    uniqueId?: string;
    /** The value of the selected option. */
    value?: string;
    /** Virtualizes options that are not currently in view from the DOM to improve performance for large lists. */
    virtualScroll?: boolean;

    onBlur?: (e: BlurEvent) => void;
    onChange?: (e: ChangeEvent) => void;
    onCollapse?: (e: CollapseEvent) => void;
    onExpand?: (e: ExpandEvent) => void;
    onFocus?: (e: FocusEvent) => void;
    onInput?: (e: InputEvent) => void;
    onKeydown?: (e: KeydownEvent) => void;
    onMouseup?: (e: MouseupEvent) => void;
    onOnLoadItems?: (e: OnLoadItemsEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type BlurEvent = TypedCustomEvent<Element, { value: string }>;
  export type ChangeEvent = TypedCustomEvent<Element, { value: string }>;
  export type CollapseEvent = TypedCustomEvent<Element, any>;
  export type ExpandEvent = TypedCustomEvent<Element, any>;
  export type FocusEvent = TypedCustomEvent<Element, { value: string }>;
  export type InputEvent = TypedCustomEvent<Element, any>;
  export type KeydownEvent = TypedCustomEvent<Element, any>;
  export type MouseupEvent = TypedCustomEvent<Element, any>;
  export type OnLoadItemsEvent = TypedCustomEvent<Element, any>;

  /**
   * A function used to filter dropdown options.
   * @param element The current element being processed in the array.
   * @param index The index of the current element being processed in the array.
   * @param options The options being filtered.
   * @return True to keep the option in the array, false to remove it.
   */
  export type OptionsFilter = (
    element: string,
    index: number,
    options: string[],
  ) => boolean;

  export type FilterType =
    /** Will filter if the result contains the criteria */
    | 'contains'
    /** Will filter if the result starts with the criteria */
    | 'startsWith';

  export type Size =
    /** Large select box - Default */
    | 'large'
    /** Small select box */
    | 'small';

  export type State =
    /** Lets the user know there is a problem with the value they have entered in the input */
    | 'error';
}
