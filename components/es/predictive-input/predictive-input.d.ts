import { KatLitMobileElement } from '../shared/base';
declare type OptionsFilter = (element: string, index: number, array: []) => boolean;
/**
 * @component {kat-predictive-input} KatalPredictiveinput A predictive input allows users to enter text and surfaces options that match the text the user has input from a finite pre-defined list of options.
 * @guideline Do Stringify data objects when passing them to attribute data
 * @example Basic {"value": "Test", "label":"Predictive Input", "options":["Test","Test Name","Katal","CXD","Flo"] }
 * @example WithTooltip {"value": "Test", "label":"Predictive Input",
 * "options":["Test","Test Name","Katal","CXD","Flo"],
 * "tooltip-text": "Tooltip content"}
 * @event {{ value: string }} change This event fires when focus on input is gone AND value is different. Detail object contains the current input value.
 * @event {{ value: string }} blur This event fires whenever the inner-input element fires blur. Detail object contains the inner-input value BEFORE focus is gone.
 * @event mouseup This event fires whenever the inner-input element fires mouseup. Detail object is unavailable for this event.
 * @event input This event fires whenever the inner-input element fires input. Detail object contains current input value.
 * @event {{ value: string }} focus This event fires whenever the inner-input element fires focus. Detail object contains the current input value.
 * @event keydown This event fires whenever the inner-input element fires keydown. Detail object is unavailable for this event.
 * @event expand This event fires whenever the options are expanded.
 * @event collapse This event fires whenever the options are collapsed.
 * @event onLoadItems This event fires when the input field is first expanded, when the scroll reaches the end of the options-inner-container, and when the value changes. Detail object contains the event type, and its corresponding information. type: expanded: contains if predictive input is expanded or collapsed, type: value: contains the current value in the input field, type: scroll: nothing
 * @theme flo
 * @status Production
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatPredictiveInput extends KatLitMobileElement {
    _customOptionsFilter?: OptionsFilter;
    /** Specifies the max length of characters allowed in the input */
    maxLength?: number;
    /** Virtualizes options that are not currently in view from the DOM to improve performance for large lists. */
    virtualScroll?: boolean;
    /** Specifies that the element is read only */
    readOnly?: boolean;
    /** Whether single selection shows the clear button. Defaults to `false`. */
    showClear?: boolean;
    /**
     * Specifies that the element should receive focus by default
     * @required false
     */
    autofocus: boolean;
    /** Specifies that the element should receive focus by default */
    required?: boolean;
    /**
     * Sets how the list will be filtered
     * @enum {value} contains Will filter if the result contains the criteria
     * @enum {value} startsWith Will filter if the result starts with the criteria
     */
    filterType: string;
    /** Array of `Option` strings, e.g. ["test","value","testValue","icon"] */
    options: string[];
    private visibleOptions;
    /** The text that will be displayed to the user as a placeholder. */
    placeholder?: string;
    /**
     * The max height of the selection area.
     * This should be a css value with units, e.g. "8px".
     */
    maxHeight?: string;
    /** The optional field label. */
    label?: string;
    /**
     * Label read by assistive technology.
     */
    katAriaLabel?: string;
    /** The optional field name, hidden from view. */
    name?: string;
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /** The value of the selected option. */
    value?: string;
    /**
     * The size of the selected option.
     * @enum {value} large Large select box - Default
     * @enum {value} small Small select box
     */
    size?: 'large' | 'small';
    /** Setting the select box to disabled will stop its interactivity. */
    disabled?: boolean;
    /** Used to associate an external label to an input.  See the kat-label for attribute. */
    uniqueId: string;
    /** Optional pretext for the constraint label.  Used to provide addtional context to the constraint for the input */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the input */
    constraintLabel?: string;
    /**
     * Setting the state of the input changes its look to give the user more information about what they have entered.  This value must be set for State Labels to show up.
     * @enum {value} error Lets the user know there is a problem with the value they have entered in the input
     */
    state?: string;
    /** Optional pretext for the state label.  Used to provide additional context to the state for the input */
    stateEmphasis?: string;
    /** Provides users with more information about why the input is in the state its in */
    stateLabel?: string;
    /**
     * Specifies the autocomplete behavior that a browser should attempt:
     * https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete
     */
    autocomplete?: string;
    /**
     * The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is
     * set.
     */
    tooltipText?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /**
     * Controls whether element may be checked for spelling errors. Defaults to false.
     * See https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/spellcheck#security_and_privacy_concerns before enabling.
     */
    katSpellcheck: boolean;
    /** Set this property if options are being fetched asynchronously. Set to true when fetching and false when complete. */
    isLoading?: boolean;
    connectedCallback(): void;
    /**
     * A function used to filter dropdown options.
     * @callback OptionsFilter
     * @param {string} element The current element being processed in the array.
     * @param {number} index The index of the current element being processed in the array.
     * @param {string[]} options The options being filtered.
     * @returns {boolean} True to keep the option in the array, false to remove it.
     */
    /**
     * Adds a custom function for filtering options
     *
     * @param {OptionsFilter} filter The function called to filter the dropdown options.
     * @katalmethod
     */
    addCustomFilter(filter: OptionsFilter): void;
    /**
     * Remove custom options filter, falling back to filterType property.
     * @katalmethod
     */
    removeCustomFilter(): void;
    static get styles(): import("lit-element").CSSResult[];
    private _onSearchClear;
    firstUpdated(): void;
    updated(changedProperties: any): void;
    isFormInputNeeded(): boolean;
    setupFormInput(input: HTMLInputElement): void;
    calculateVisibleItemCount(): number;
    calculateFirstVisibleOptionIndex(): number;
    virtualizeOptions(): string[];
    assignVisibleOptions(): void;
    renderLoadingStateTop(options?: string[]): {};
    handleFocus(e: any): void;
    renderLoadingStateBottom(options?: string[]): {};
    renderOption: (index: number, option: string | {
        name: string;
        value: string;
    }) => import("lit-element").TemplateResult;
    renderOptions(): import("lit-element").TemplateResult;
    renderInput(isVisible?: boolean): {};
    render(): import("lit-element").TemplateResult;
    selectContainerChange(e: any): void;
    selectOptionClick(event: any): void;
    selectOptionKeydown(evt: any): void;
    inputKeyPress(e: any): void;
    updateValue(value: any): void;
    onInput(evt: any): void;
    inputFocus(e: any): void;
    toggleExpanded(newState: any): Promise<void>;
    fitDropDownWindow(): void;
    setOrUnsetOptionsContainerBottomOffset(): void;
    selectOption(element: any): void;
    filterOptions(): string[];
}
export {};
