import { KatLitElement } from '../shared/base';
export declare enum KatFilterBarAction {
    APPLY = "apply",
    CLEAR = "clear",
    FILTERS = "filters",
    SEARCH = "search",
    SETTINGS = "settings",
    SORT = "sort"
}
/**
 * @component {kat-filter-bar} KatFilterBar The filter bar provides a standard UI for controlling the content of lists of items, including tables and grids.
 * @status Production
 * @theme flo
 * @example All {"show-action-search": true,"show-action-apply": true, "show-action-clear": true, "show-action-filters": true, "show-action-settings": true, "show-action-sort": true}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatFilterBar extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /**
     * @classprop {enum} KatFilterBarAction @hidden
     * @enum {value} apply Apply action.
     * @enum {value} clear Clear action.
     * @enum {value} filters Filters action.
     * @enum {value} search Search action.
     * @enum {value} settings Settings action.
     * @private
     */
    /** Enables the search button */
    showActionSearch: boolean;
    /** Enables the Apply action */
    showActionApply: boolean;
    /** Enables the Clear action */
    showActionClear: boolean;
    /** Enables the Filters action */
    showActionFilters: boolean;
    /** Enables the Settings action */
    showActionSettings: boolean;
    /** Enables the Sort action */
    showActionSort: boolean;
    /**
     * Locale to identify the language used in fixed labels.
     * Use this property/attribute to override the automatic language detection.
     * @type {string}
     */
    locale?: string;
    /**
     * Triggers when an action is clicked.
     */
    private _actionEvent;
    private _handleSearchClick;
    private _handleApplyClick;
    private _handleClearClick;
    private _handleFiltersClick;
    private _handleSettingsClick;
    private _handleSortClick;
    private _getRenderedSearch;
    private _getRenderedClear;
    private _getRenderedApply;
    private _getRenderedFilters;
    private _getRenderedSettings;
    private _getRenderedSort;
    render(): import("lit-element").TemplateResult;
}
