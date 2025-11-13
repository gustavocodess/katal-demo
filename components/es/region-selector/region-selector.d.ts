import { KatLitMobileElement } from '../shared/base';
/**
 * @component {kat-region-selector} KatRegionSelector Dropdown for selecting a supported country/region.
 * @status Production
 * @theme flo
 * @example BasicSingle {"value": "US"}
 * @example BasicMultiple {"multiple": true, "values": "['US', 'BR']"}
 * @example UsingInclude {"include": "['US', 'IN', 'BR', 'AE']"}
 * @example UsingExclude {"exclude": "['US', 'BR']"}
 * @example WithShowClear {"value": "US", "show-clear": true}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
interface Country {
    id: string;
    name: string;
    icon: string;
    regionId: Region['id'];
}
interface Region {
    id: 'AMER' | 'APAC' | 'EURO' | 'MENA' | 'SSA';
    label: string;
}
export declare function getSupportedCountries(locale: any): Country[];
export declare function getSupportedRegions(locale: any): Region[];
export declare class KatRegionSelector extends KatLitMobileElement {
    static get styles(): import("lit-element").CSSResult[];
    /** Indicates whether the region selector should allow multiple selections. */
    multiple?: boolean;
    /** Array of country IDs to include. Unsupported countries are ignored. Cannot be combined with exclude. Defaults to all supported country IDs. */
    include?: string[];
    /** Array of country IDs to exclude. Unsupported countries are ignored. Cannot be combined with include. Defaults to [] */
    exclude?: string[];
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
    /** Label used on mobile view. */
    mobileLabel?: string;
    /**
     * Locale to identify the language used in fixed labels.
     * Use this property/attribute to override the automatic language detection.
     * @type {string}
     */
    locale?: string;
    /** The value of the selected option. Propagated from the internal KatDropdown. */
    value?: string;
    /** The value of the selected options if multiple. Propagated from the internal KatDropdown. */
    values?: string[];
    /**The value of the label option. This is the label for the kat-dropdown */
    label?: string;
    /** Emits after the region-selector value has changed */
    private _change;
    /** Emits whenever the region-selector is expanded. */
    private _expand;
    /** Emits whenever the region-selector is collapsed. */
    private _collapse;
    constructor();
    shouldUpdate(changingProperties: Map<string, any>): boolean;
    updated(changedProperties: Map<string, any>): void;
    handleLocaleUpdate(): void;
    /**
     * Used for single select only.
     * @returns Boolean value for validity of selected option; controlled by selected option's presence in available options list.
     */
    private isValueInvalid;
    /**
     * Used for multi-select only.
     * @returns The list of valid selected country ids from those that have been attempted to be selected.
     */
    private validateValues;
    private availableCountries;
    private availableRegions;
    private updateOptions;
    private handleChange;
    private handleExpand;
    private handleCollapse;
    private selectionSummaryOverride;
    private renderCountry;
    private renderRegion;
    render(): import("lit-element").TemplateResult;
}
export {};
