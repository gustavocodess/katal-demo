import { TemplateResult } from 'lit-html';
import { KatLitMobileElement } from '../shared/base';
import { KatOption } from './option';
import { KatOptgroup } from './optgroup';
interface KatOptionInput {
    name: string;
    value: string;
    values?: string[];
    icon?: string;
    disabled?: boolean;
}
interface KatOptgroupInput {
    label: string;
    options: KatOptionInput[];
    icon?: string;
    disabled?: boolean;
}
/**
 * @component {kat-dropdown} KatalDropdown Dropdowns allow users to make a single selection from a list of options in a compact space.
 * @subcomponent ./option.ts
 * @subcomponent ./optgroup.ts
 * @guideline Do Stringify data object when passing it to attribute data
 * @guideline Do If possible, pre-select a good default item from the list to help the customer make an informed decision, similar to having a good default input value in an input field.
 * @guideline Do If possible, only include valid options in a dropdown. A user should not be able to choose an option that is invalid.
 * @guideline Do Use flags with caution. Some may cause or add to existing localization issues.
 * @guideline Dont Don't use the descriptions under the labels for each item unless absolutely necessary.
 * @guideline Dont Don't use a flag unless you are certain it will not cause localization issues.
 * @slot default Can be used instead of the `options` property for more control over the options' appearance. Should be filled with `kat-option` or `kat-optgroup` elements.
 * @example Basic {"label": "Basic Dropdown", "value":"testValue2", "options": [{"name":"Value1","value":"testValue","icon":"optional-icon-name"},{"name":"Value2","value":"testValue2","icon":"optional-icon-name-2"},{"name":"disabledValue","value":"disabledValue","icon":"optional-icon-name", "disabled": true}]}
 * @example Large {"value":"", "options": [{"name":"car","value":"carValue"},{"name":"truck","value":"truckValue"},{"name":"house","value":"houseValue"},{"name":"plane","value":"planeValue"},{"name":"cat","value":"catValue"},{"name":"dog","value":"dogValue"},{"name":"fish","value":"fishValue"},{"name":"bird","value":"birdValue"},{"name":"lizard","value":"lizardValue"},{"name":"turtle","value":"turtleValue"},{"name":"bug","value":"bugValue"}]}
 * @example CountriesAsSlots {"rich-selection-label":"true", "constraint-emphasis":"Note:", "constraint-label":"When using slots to provide options, the styling is completely up to you. The Dropdown component will not define or restrain styles for you.", "value": "", "content": "
 *   <style>
 *       .flexed {
 *         display: flex;
 *         align-items: center;
 *       }
 *
 *       .padded {
 *         margin-left: 8px;
 *       }
 *     </style>
 *   <kat-option value=\"ca\">
 *     <div class=\"flexed\">
 *        <kat-icon name=\"flag-ca\" size=\"small\"></kat-icon>
 *         <span class=\"padded\">Canada</span>
 *       </div>
 *     </kat-option>
 *     <kat-option value=\"de\">
 *       <div class=\"flexed\">
 *         <kat-icon name=\"flag-de\" size=\"small\"></kat-icon>
 *         <span class=\"padded\">Germany</span>
 *       </div>
 *     </kat-option>
 *     <kat-option value=\"it\">
 *       <div class=\"flexed\">
 *         <kat-icon name=\"flag-it\" size=\"small\"></kat-icon>
 *         <span class=\"padded\">Italy</span>
 *       </div>
 *     </kat-option>
 *     <kat-option value=\"us\">
 *       <div class=\"flexed\">
 *         <kat-icon name=\"flag-us\" size=\"small\"></kat-icon>
 *         <span class=\"padded\">United States</span>
 *       </div>
 *     </kat-option>
 * "}
 * @example CountriesAsOptions {"rich-selection-label":"true", "placeholder":"Countries", "options": [{"name":"USA","value":"us","icon":"flag-us"},{"name":"Canada","value":"ca","icon":"flag-ca"},{"name":"Mexico","value":"mx","icon":"flag-mx"},{"name":"New Zealand","value":"nz"},{"name":"UAE","value":"uae" }]}
 * @example WithIcons {"options": [{"name":"info","value":"info","icon":"info"},{"name":"input","value":"input","icon":"input"},{"name":"inbox","value":"inbox","icon":"inbox"}]}
 * @example Error {"value": "", "placeholder": "Pick a topping", "state": "error", "options": [{"name":"Pepperoni","value":"pepperoni"},{"name":"Onions","value":"onions"},{"name":"Pineapple","value":"pineapple"}]}
 * @example WithLabels {"value": "", "placeholder": "Pick a topping", "state-label": "Error with selection",
 * "state-emphasis": "Error", "label": "Dropdown with labels", "constraint-emphasis": "Note", "constraint-label": "This is a constraint label",
 * "options": [{"name":"Pepperoni","value":"pepperoni"},{"name":"Onions","value":"onions"},{"name":"Pineapple","value":"pineapple"}]}
 * @example WithTooltip {"label": "Dropdown with tooltip", "tooltip-text": "Hello world",
 * "options": [{"name":"Pepperoni","value":"pepperoni"},{"name":"Onions","value":"onions"},{"name":"Pineapple","value":"pineapple"}]}
 * @example WithShowClear {"show-clear": true, "value":"testValue2", "options": [{"name":"Value1","value":"testValue","icon":"optional-icon-name"},{"name":"Value2","value":"testValue2","icon":"optional-icon-name-2"},{"name":"disabledValue","value":"disabledValue","icon":"optional-icon-name", "disabled": true}]}
 * @example MultipleBasic {"multiple": true, "searchable": true, "label": "Basic Multiple Dropdown", "options": [{"name":"Value1","value":"testValue1","icon":"optional-icon-name"},{"name":"Value2","value":"testValue2","icon":"optional-icon-name-2"},{"name":"disabledValue","value":"disabledValue","icon":"optional-icon-name", "disabled": true},{"name":"Value3","value":"testValue3"}]}
 * @example MultipleShowApply {"multiple": true, "multiple-show-apply": true, "options": [{"name":"Value1","value":"testValue1","icon":"optional-icon-name"},{"name":"Value2","value":"testValue2","icon":"optional-icon-name-2"},{"name":"disabledValue","value":"disabledValue","icon":"optional-icon-name", "disabled": true},{"name":"Value3","value":"testValue3"}]}
 * @example MultipleHideSelectAll {"multiple": true, "multiple-hide-select": true, "options": [{"name":"Value1","value":"testValue1","icon":"optional-icon-name"},{"name":"Value2","value":"testValue2","icon":"optional-icon-name-2"},{"name":"disabledValue","value":"disabledValue","icon":"optional-icon-name", "disabled": true},{"name":"Value3","value":"testValue3"}]}
 * @example DropdownGroupBasic {"label": "Basic Dropdown Group", "placeholder": "Countries", "options": [{"label": "Test Group", "options": [{"name":"India", "value":"in"}, {"name": "Japan", "value":"jp", "icon":"flag-jp"}]},{"name":"USA","value":"us","icon":"flag-us"},{"name":"Canada","value":"ca","icon":"flag-ca"},{"name":"Mexico","value":"mx","icon":"flag-mx"},{"name":"New Zealand","value":"nz"},{"name":"UAE","value":"uae"}]}
 * @example DropdownGroupMultiple {"label": "MultiSelect Dropdown Group", "placeholder": "Countries", "multiple": true, "searchable": true, "options": [{"label": "Test Group One", "icon": "flag-ae", "options": [{"name":"India", "value":"in"}, {"name": "Japan", "value":"jp", "icon":"flag-jp"}, {"name": "Another value", "value": "val"}]},{"label": "Test Group Two - Disabled", "disabled": true, "options": [{"name":"Austria", "value":"at", "icon": "flag-at"}, {"name": "Australia", "value":"au", "icon":"flag-au"}]}, {"name":"USA","value":"us","icon":"flag-us"},{"name":"Canada","value":"ca","icon":"flag-ca"},{ "label": "Test Group Three with a really long name that should overflow", "options": [{"name":"Belgium", "value":"be", "icon": "flag-be"}, {"name": "Bulgaria", "value":"bg", "icon":"flag-bg"}]},{"name":"Mexico","value":"mx","icon":"flag-mx"},{"name":"New Zealand","value":"nz"},{"name":"UAE","value":"uae"}] }
 * @example DropdownGroupSlots {"label": "Dropdown Group with Slots", "placeholder": "Countries", "multiple": true, "content": "<kat-optgroup><span slot=\"label\"><div class=\"flexed\"><kat-icon name=\"work\" size=\"small\"></kat-icon><span class=\"padded\">Not North America</span></div></span><kat-option value=\"ca\"><div class=\"flexed\"><kat-icon name=\"flag-ca\" size=\"small\"></kat-icon><span class=\"padded\">Canada</span></div></kat-option><kat-option value=\"de\"><div class=\"flexed\"><kat-icon name=\"flag-de\" size=\"small\"></kat-icon><span class=\"padded\">Germany</span></div></kat-option></kat-optgroup><kat-option value=\"it\"><div class=\"flexed\"><kat-icon name=\"flag-it\" size=\"small\"></kat-icon><span class=\"padded\">Italy</span></div></kat-option><kat-option value=\"us\"><div class=\"flexed\"><kat-icon name=\"flag-us\" size=\"small\"></kat-icon> <span class=\"padded\">United States</span></div></kat-option>"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatDropdown extends KatLitMobileElement {
    /** Array of option objects providing the name, value, and optional icon. Each array element represents a single dropdown option. */
    options: KatOptionInput[] | KatOptgroupInput[];
    /** The text that displays to the user as a placeholder. */
    placeholder?: string;
    /**
     * The max height of the selection area.
     * This should be a css value with units, e.g. "8px".
     */
    maxHeight?: string;
    /** The optional field name, hidden from view. */
    name?: string;
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /** The value of the selected option. */
    value?: string;
    /** The value of the selected options if multiple. */
    values?: string[];
    /**
     * If set to `true`, the selection value will be shown as it appears in the selection option.
     * Otherwise only the selection value will be shown as simple text.
     * Defaults to `false`
     */
    richSelectionLabel?: boolean;
    /**
     * The size of the selected option.
     * @enum {value} large Large select box - Default
     * @enum {value} small Small select box
     */
    size: 'large' | 'small';
    /** Setting the select box to disabled stops its interactivity. */
    disabled?: boolean;
    /** Whether single selection shows the clear button. Defaults to `false`. */
    showClear?: boolean;
    /** Whether multiple selection is available. */
    multiple?: boolean;
    /** Whether multiple selection shows apply/cancel buttons. Requires `multiple`. Defaults to `false`. */
    multipleShowApply?: boolean;
    /** Whether mutliple selection apply/cancel buttons 'stick' to the bottom of the visible dropdown.
     * Requires `multiple` and `multiple-show-apply`.
     * Does not apply if maxHeight property is less than dropdown footer height.
     * Defaults to false.
     */
    multipleStickyApply?: boolean;
    /** Whether multiple selection shows select-all button. Requires `multiple`. Defaults to `false`. */
    multipleHideSelect?: boolean;
    /** The label of the dropdown visible only to screenreaders. */
    katAriaLabel?: string;
    /** The optional field label. */
    label?: string;
    /** Override optional mobile header.  Defaults to label, placeholder, or hidden element. */
    mobileLabel?: string;
    /**
     * Optional pretext for the constraint label.  Used to
     * provide additional context to the constraint for the input.
     */
    constraintEmphasis?: string;
    /** Provides users with more information about what they enter into the input. */
    constraintLabel?: string;
    /**
     * Setting the state of the input changes its look to give the user more information about what they have entered. This value must be set for State Labels to show up.
     * @enum {value} error Lets the user know there is a problem with the value they have entered in the input.
     */
    state?: string;
    /** Optional pretext for the state label. Provides additional context to the state for the input. */
    stateEmphasis?: string;
    /** Provides users with more information about why the input is in the state it is in. */
    stateLabel?: string;
    /**
     * The text to be shown inside the tooltip placed next to the label text. The tooltip will only appear if this is
     * set.
     */
    tooltipText?: string;
    /** The position of the tooltip. Defaults to "top". */
    tooltipPosition?: string;
    /** The icon that triggers the tooltip next to the label. Defaults to "help_outline". */
    tooltipTriggerIcon?: string;
    /** Setting the select box to searchable adds a filter box to refine the options displayed. */
    searchable?: boolean;
    _searchTerm: string;
    /** Locale for the "no options" text in search bar */
    locale?: string;
    /** Override function for selection summary. */
    selectionSummaryOverride?: (option: any) => string;
    /** Fires after the dropdown value has changed. */
    private _change;
    /** Fires whenever the dropdown is expanded. */
    private _expand;
    /** Fires whenever the dropdown is collapsed. */
    private _collapse;
    /**
     * Programmatically focus the header.
     * @katalmethod
     */
    focus(): void;
    /**
     * Programmatically select a given option. To select a group, repeat for each option in the group.
     * @katalmethod
     */
    selectOption(element: KatOption): Promise<void>;
    static get styles(): import("lit-element").CSSResult[];
    private _jumpToSearch;
    private _jumpToSearchTimeout;
    private _timeoutId;
    private _uniqueId;
    private _selectAllOptionId;
    private _pendingApplyButtonId;
    private _pendingCancelButtonId;
    private _searchInputId;
    private _selectedOptionSlotName;
    private _selectHeaderSelector;
    private _rootContainerClassname;
    private _katOptionTagname;
    private _katOptgroupTagname;
    private _allOptionsAreHidden;
    private _pendingOptionSelections;
    private _lastSelectedSummary;
    private _fitHandler;
    constructor();
    onInputDebounced(searchTerm: string): void;
    updateOptionsAndSelectedSingle(): void;
    updateOptionAndSelectedMultiple(): void;
    setSelectedBasedOnValue(): void;
    setSelectedBasedOnValues(): void;
    calculateGroupClasses(): void;
    onResizeDebounced(): void;
    shouldUpdate(changedProperties: any): boolean;
    updated(changedProperties: any): void;
    isFormInputNeeded(): boolean;
    setupFormInput(select: HTMLSelectElement): void;
    _setSelectionAsRichLabel(): void;
    toggleElementVisibility(): void;
    toggleExpanded(): Promise<void>;
    collapseAndFocus(): Promise<void>;
    collapse(): Promise<void>;
    private matchesSearchTerm;
    searchOptions(autoselect: any): Promise<void>;
    updateValuesFromOption(option: KatOption | KatOptgroup): void;
    setOptionSelected(option: KatOption | KatOptgroup, selected: boolean): void;
    requestUpdateAndEmitValues(): Promise<void>;
    emitValues(bypassMultipleShowApply?: boolean): void;
    clearAllOptions(): Promise<void>;
    setAllOptions(selected: boolean): Promise<void>;
    focusOptionByValue(value: string): boolean;
    /**
     * Calling with no parameters assumes tries to focus in the following order:
     *  - By value for last entry in `values` array.
     *  - By value for the `value` property.
     *  - First item in linked list.
     */
    moveFocus(key?: string, target?: KatOption | KatOptgroup): void;
    fitDropDownWindow(): void;
    setOrUnsetOptionsContainerBottomOffset(): void;
    jumpToSearch(key: any, autoselect: boolean): Promise<void>;
    isOptionHidden(option: KatOptionInput | KatOptgroupInput): boolean;
    _hasSlottedOptions(): boolean;
    _getOptionsSelected(): KatOption[];
    _getOptionsRendered(): KatOption[];
    _getSelectablesRendered(): (KatOption | KatOptgroup)[];
    private isOptgroupInput;
    private isOptgroupElement;
    handleHeaderClick(event: any): void;
    handleHeaderClearClick(event: any): Promise<void>;
    handleSearchBarInput(event: any): void;
    handleSearchClearClick(event: any): void;
    handleSlotChange(): void;
    handleSelectAllClick(event: any): Promise<void>;
    handleOptionClick(event: any): Promise<void>;
    handlePendingCancelClick(): Promise<void>;
    handlePendingApplyClick(): void;
    handleHeaderKeydown(event: any): Promise<void>;
    handlerHeaderClearKeydown(event: any): Promise<void>;
    handleCommonKeydownEvents(event: any): boolean;
    handleSearchBarKeydown(event: any): void;
    handleSelectAllKeydown(event: any): void;
    handleOptionKeydown(event: any): Promise<void>;
    renderMobileHeader(): {};
    renderOption(option: KatOptionInput, index: string, hidden: boolean, parentDisabled?: boolean): TemplateResult;
    renderOptgroup(optgroup: KatOptgroupInput, index: number, hidden: boolean): TemplateResult;
    renderOptions(): {};
    renderSelectHeader(): {};
    renderSelectFooter(): {};
    renderNoOptionsMsg(): {};
    private get _searchInputEmpty();
    private get _searchActionIcon();
    private get _searchActionAriaLabel();
    renderSearchBar(): {};
    private get _renderLabels();
    private _updateSelectedSummaryOverflow;
    /**
     * Retrieves a list of selected options. Used only when multiple is true.
     */
    private filterSelectedOptions;
    /**
     * Retrives the single selected option. Used only when multiple is false.
     */
    private filterSelectedOption;
    private renderSelectedSummary;
    render(): TemplateResult;
}
export {};
